// Two players, one temporary invitation. Both the WebRTC negotiation and
// the fallback game packets use WebCrypto before touching a public topic.
// There is no local-tab transport or server state to keep in sync.
import { ALPHABET, makeChannel, nonce } from './net-packets.js'
import { BROKERS, Wire } from './net-mqtt.js'
import { Direct } from './net-rtc.js'
export { createCode } from './net-packets.js'

const now = () => Date.now()
const validId = id => typeof id === 'string' && /^[0-9a-f]{20}$/.test(id)
const positive = n => Number.isSafeInteger(n) && n > 0
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value)
const MAX_GAME = 2048
const encode = new TextEncoder()

export class Room {
  constructor({ onStatus = () => {}, onMessage = () => {}, relayOnly = false, secondSeat = false } = {}) {
    this.secondSeat = secondSeat
    this.onStatus = onStatus
    this.onMessage = onMessage
    this.relayOnly = relayOnly
  }

  get transport() {
    return this.session?.transport || ''
  }

  async start(code, host) {
    this.close()
    const run = this.run = {}
    code = String(code || '').trim().toUpperCase().replace(/[\s-]/g, '')
    if (code.length !== 8 || !Array.from(code).every(c => ALPHABET.includes(c))) {
      this.onStatus('error', 'Проверь код комнаты из восьми символов')
      return
    }
    if (!globalThis.crypto?.subtle || !globalThis.WebSocket) {
      this.onStatus('error', 'Открой игру по HTTPS в Safari или Chrome')
      return
    }
    this.onStatus('connecting', 'Подключаемся')
    try {
      // Separate WebCrypto key and topic for each seat. Keep the primary
      // input byte-for-byte compatible with two-player releases.
      const channel = await makeChannel(this.secondSeat ? 'seat2/' + code : code, !!host)
      if (this.run !== run) return
      this.session = new Session(this, channel, !!host)
      this.session.start()
    } catch {
      if (this.run !== run) return
      this.close()
      this.onStatus('error', 'Не удалось создать защищённое соединение')
    }
  }

  // State snapshots supersede one another. All other game messages are
  // ordered, acknowledged, and retransmitted while this match exists.
  send(message) {
    return this.session?.send(message) || false
  }

  close() {
    this.run = null
    this.session?.stop(true)
    this.session = null
  }
}

class Session {
  constructor(room, channel, host) {
    this.room = room
    this.channel = channel
    this.host = host
    this.id = nonce()
    this.rtc = !room.relayOnly && typeof RTCPeerConnection === 'function'
    this.started = now()
    this.hiddenSince = document.hidden ? this.started : 0
    this.expandAt = this.started + (host ? 5000 : 2800)
    this.discovery = 0
    this.invitations = new Map()
    this.pending = 0
    this.rx = this.tx = Promise.resolve()
    this.wires = BROKERS.map(b => new Wire(
      b, 'id' + nonce(), channel.inbound, channel.outbound,
      w => this.up(w), (w, bytes) => this.receive(w, bytes), w => this.down(w)
    ))
    this.tick = () => this.update(now())
    this.resume = () => {
      if (this.stopped || document.hidden) return
      this.hiddenSince = 0
      if (this.asleep || (this.peer && now() - this.peer.seen > 5500)) {
        this.pause()
        this.asleep = false
        this.expandAt = this.discovery = 0
        if (this.peer) this.peer.nextRtc = 0
      }
      // When the page originally opened offline there was no 'offline'
      // event. Don't wait for the backoff timer once connectivity returns.
      if (!this.relay?.ready) {
        for (const w of this.wires) w.retryAt = 0
      }
      this.tick()
      this.flush(now(), true)
    }
    this.visibility = () => {
      if (document.hidden) this.hiddenSince = now()
      else this.resume()
    }
    this.pagehide = event => {
      if (event.persisted) this.pause()
      else this.stop(true)
    }
    this.offline = () => this.pause()
    this.listeners = [
      [document, 'visibilitychange', this.visibility],
      [window, 'pageshow', this.resume], [window, 'pagehide', this.pagehide],
      [window, 'offline', this.offline], [window, 'online', this.resume]
    ]
  }

  start() {
    for (const [obj, name, fn] of this.listeners) obj.addEventListener(name, fn)
    this.timer = setInterval(this.tick, 120)
    this.tick()
  }

  get transport() {
    if (this.stopped || !this.connected) return ''
    if (this.direct?.ready) return 'rtc'
    return this.relay?.ready ? 'relay' : ''
  }

  status(status, detail) {
    if (this.stopped || (status === this.lastStatus && detail === this.lastDetail)) return
    this.lastStatus = status
    this.lastDetail = detail
    this.room.onStatus(status, detail)
  }

  up(w) {
    if (!this.relay?.ready) this.relay = w
    if (!this.connected && !this.host) {
      this.write(w, ['join', this.id, '', this.rtc])
      this.discovery = now() + 3200
    }
    this.report(now())
  }

  down(w) {
    if (this.relay === w) {
      this.relay = this.wires.find(x => x.ready)
      this.expandAt = this.discovery = 0
      if (!this.direct?.ready) this.connected = false
    } else if (!this.relay) {
      this.expandAt = 0
    }
    this.report(now())
  }

  report(t) {
    if (this.transport) return this.status('connected', 'Вместе в зале')
    const waiting = !this.peer || t - this.peer.seen > 20000
    if (waiting && this.relay?.ready) {
      this.status('waiting', this.host ? 'Ждём друга' :
        (t - this.started < 17000 ? 'Ищем комнату' : 'Проверь код. Хозяин комнаты должен быть в игре'))
    } else if (this.peer || this.asleep || this.lastStatus === 'waiting' || t - this.started > 8500) {
      this.status('reconnecting', 'Восстанавливаем связь')
    }
  }

  update(t) {
    if (this.stopped || this.asleep) return
    if (this.hiddenSince && t - this.hiddenSince > 35000) return this.pause()
    const age = this.peer ? t - this.peer.seen : 0
    if (this.connected && age > 4900) {
      // A DataChannel can remain 'open' for a while after a network switch.
      if (this.direct?.ready) {
        this.removeDirect()
        this.flush(t, true)
      }
      this.expandAt = 0
      if (age > 8000) {
        this.connected = false
        this.discovery = 0
      }
    }

    for (const w of this.wires) {
      if (this.connected && this.relay?.ready && age < 4900) {
        if (w !== this.relay) {
          // Don't cancel a spare socket in the middle of its TLS handshake.
          if (w.ws && (w.ws.readyState !== 0 || t >= w.deadline)) w.close()
          continue
        }
      } else if (w !== this.wires[0] && t < this.expandAt) continue
      w.tick(t)
      if (this.stopped) return
    }
    if (!this.host && !this.connected && t >= this.discovery) {
      for (const w of this.wires) {
        if (w.ready) this.write(w, ['join', this.id, '', this.rtc])
      }
      this.discovery = t + (t - this.started > 60000 ? 7200 : 3200)
    }
    this.report(t)
    if (!this.transport) return
    if (this.host && this.rtc && this.peer.rtc && !this.direct &&
        this.relay?.ready && this.peer.nextRtc <= t && age < 4000) this.openDirect(nonce())
    this.flush(t)
  }

  pause() {
    if (this.stopped || this.asleep) return
    this.asleep = true
    this.connected = false
    this.removeDirect()
    for (const w of this.wires) w.close()
    this.report(now())
  }

  stop(notify) {
    if (this.stopped) return
    this.stopped = true
    clearInterval(this.timer)
    for (const [obj, name, fn] of this.listeners) obj.removeEventListener(name, fn)
    if (notify && this.peer?.bye) {
      // Prepared when paired so pagehide never has to wait on a promise.
      this.relay?.send(this.peer.bye)
      if (this.direct?.ready) this.direct.send(this.peer.bye)
    }
    this.removeDirect()
    for (const w of this.wires) w.close()
    this.peer = null
  }

  // A null route follows the active player over RTC, with relay fallback.
  // An explicit wire is used for discovery and negotiation only.
  write(route, packet) {
    const recipient = packet[2]
    this.tx = this.tx.then(async () => {
      if (this.stopped) return
      const bytes = await this.channel.seal(packet)
      if (this.stopped || (!route && this.peer?.id !== recipient)) return
      if (route) route.send(bytes)
      else if (!this.direct?.ready || !this.direct.send(bytes)) this.relay?.send(bytes)
    }).catch(() => {
      if (this.stopped) return
      this.stop(false)
      this.room.onStatus('error', 'Ошибка защищённого соединения')
    })
  }

  receive(route, bytes) {
    if (this.stopped || this.pending >= 25) return
    ++this.pending
    this.rx = this.rx.then(async () => {
      if (this.stopped) return
      const m = await this.channel.read(bytes)
      if (this.stopped || this.asleep || !route.ready || !Array.isArray(m)) return
      this.read(route, m)
    }).catch(error => console.error('Room callback:', error.message))
      .finally(() => { --this.pending })
  }

  // A fresh challenge binds the choice of guest to this live host. Merely
  // listening or sending a discovery packet never occupies the second slot.
  read(route, [type, from, to, a, b]) {
    const t = now()
    if (!validId(from) || from === this.id || (to !== this.id && !(to === '' && type === 'join'))) return
    // Bound replies to repeated discovery packets on shared topics.
    if (type !== 'game' && type !== 'leave') {
      if (!this.controlUntil || t >= this.controlUntil) {
        this.controlUntil = t + 1500
        this.controls = 0
      }
      if (++this.controls > 10) return
    }
    if (this.host && (type === 'join' || type === 'accept')) {
      if (route === this.direct) return
      if (this.peer && from !== this.peer.id && t - this.peer.seen < 15000) {
        this.write(route, ['full', this.id, from])
        return
      }
      if (type === 'join') {
        let invite = this.invitations.get(from)
        if (!invite || invite.end < t) {
          if (this.invitations.size >= 8) this.invitations.delete(this.invitations.keys().next().value)
          invite = {code: nonce(), end: t + 12000}
          this.invitations.set(from, invite)
        }
        this.write(route, ['invite', this.id, from, invite.code, this.rtc])
      } else {
        const invite = this.invitations.get(from)
        if (!invite || a !== invite.code || t >= invite.end) return
        this.invitations.delete(from)
        this.write(route, ['ready', this.id, from, a, this.rtc])
        this.pair(from, b === true, route, t)
      }
      return
    }
    if (!this.host && !this.connected && route !== this.direct) {
      if (type === 'full') {
        this.stop(false)
        this.room.onStatus('full', 'В комнате уже двое')
        return
      }
      if (type === 'invite' && validId(a)) {
        this.invite = {id: from, code: a}
        this.write(route, ['accept', this.id, from, a, this.rtc])
        return
      }
      if (type === 'ready' && this.invite?.id === from && this.invite.code === a) {
        this.pair(from, b === true, route, t)
        return
      }
    }
    const p = this.peer
    if (!p || from !== p.id) return
    if (type === 'leave') {
      this.invitations.clear()
      this.peer = this.invite = null
      this.connected = false
      this.removeDirect()
      this.started = t
      this.expandAt = t + 4000
      this.discovery = t + 600
      this.report(t)
      return
    }
    if (type === 'sdp' && this.rtc && p.rtc && this.connected && validId(a) &&
        typeof b === 'string' && b.length < 11000 && /^m=application /m.test(b) &&
        (b.match(/^m=/gm) || []).length === 1) {
      if (this.host) {
        if (a === this.direct?.token) this.direct.answer(b)
      } else if (!this.direct?.ready && this.direct?.token !== a) this.openDirect(a, b)
      return
    }
    if (type !== 'game' || !positive(a) || a <= p.high || !Array.isArray(b)) return
    const [ack, snapshot, first, events, version, stateAck] = b
    if (!Number.isSafeInteger(ack) || ack < 0 || ack > p.sent ||
        !Number.isSafeInteger(stateAck) || stateAck < 0 || stateAck > p.version ||
        (snapshot !== null && (!positive(version) || !object(snapshot) || snapshot.t !== 's')) ||
        !Array.isArray(events) || events.length > 12 ||
        (events.length && (!positive(first) || events.some(e => !object(e) || e.t === 's')))) return
    p.high = a
    p.seen = t
    if (route !== this.direct) this.relay = route
    this.connected = true
    this.report(t)
    if (this.peer !== p) return

    if (p.events.length && p.events[0].i <= ack) {
      while (p.events.length && p.events[0].i <= ack) p.events.shift()
      if (p.events.length && p.events[0].i > p.transmitted) p.urgent = true
    }
    if (stateAck === p.version) p.unconfirmed = null
    // Never replay a transient event after a retry, route switch or resume.
    for (let i = 0; i < events.length; ++i) {
      if (first + i === p.received + 1) {
        p.received++
        this.room.onMessage(events[i])
        if (this.peer !== p) return
      }
    }
    if (events.length && !p.ackAt) p.ackAt = t + 110
    if (snapshot && version > p.seenVersion) {
      p.seenVersion = version
      this.room.onMessage(snapshot)
    }
  }

  pair(id, rtc, route, t) {
    if (id !== this.peer?.id) {
      this.removeDirect()
      const p = this.peer = {
        id, rtc, nextRtc: 0, high: 0, seq: 0, sent: 0, received: 0,
        events: [], transmitted: 0, version: 0, seenVersion: 0,
        snapshot: null, nextState: 0, nextEvent: 0, retryAt: 0, ackAt: 0
      }
      this.channel.seal(['leave', this.id, id]).then(bytes => { p.bye = bytes }).catch(() => {})
    }
    this.peer.seen = t
    this.invite = null
    this.relay = route
    this.connected = true
    this.report(t)
    this.flush(t, true)
  }

  openDirect(token, offer) {
    this.removeDirect()
    this.peer.nextRtc = now() + 120000
    try {
      const direct = this.direct = new Direct(token, (link, sdp) => {
        if (this.direct === link && this.relay?.ready && sdp.length < 11000) {
          this.write(this.relay, ['sdp', this.id, this.peer.id, token, sdp])
        }
      }, () => this.flush(now(), true), (link, bytes) => this.receive(link, bytes), link => {
        if (link !== this.direct || this.stopped) return
        this.direct = null
        if (!this.relay?.ready) this.connected = false
        this.flush(now(), true)
        this.report(now())
      })
      direct.start(offer)
    } catch {
      this.rtc = false
    }
  }

  removeDirect() {
    this.direct?.close()
    this.direct = null
  }

  send(message) {
    const p = this.peer
    if (!p || !this.connected || this.stopped || !object(message)) return false
    let size
    try {
      const json = JSON.stringify(message)
      size = encode.encode(json).length
      if (size > MAX_GAME) return false
      message = JSON.parse(json)
    } catch { return false }
    if (!object(message)) return false
    if (message.t === 's') {
      ++p.version
      p.unconfirmed = message
      p.snapshot = message
    } else {
      if (p.events.length >= 32) return false
      p.events.push({i: ++p.sent, message, size})
      p.urgent = true
    }
    this.flush(now())
    return true
  }

  flush(t, force = false) {
    const p = this.peer
    if (!p || !this.transport) return
    const direct = this.transport === 'rtc'
    const eventsDue = p.events.length && (force || (p.urgent && t >= p.nextEvent) || t >= p.retryAt)
    // Even the final idle pose must survive a network switch. Reuse normal
    // game packets/heartbeats to confirm it, never ACK every frame separately.
    if (p.unconfirmed && (force || t >= p.retryState)) p.snapshot = p.unconfirmed
    const stateDue = p.snapshot && (force || eventsDue || t >= p.nextState)
    if (!force && !eventsDue && !stateDue && !(p.ackAt && t >= p.ackAt) && t < p.heartbeat) return
    const events = []
    if (eventsDue) {
      let size = 0
      for (const item of p.events) {
        if (events.length === 12 || size + item.size > 4600) break
        size += item.size
        events.push(item.message)
      }
      p.urgent = false
      p.transmitted = p.events[0].i + events.length - 1
      p.nextEvent = t + (direct ? 50 : 220)
      p.retryAt = t + (direct ? 750 : 1350)
    }
    this.write(null, ['game', this.id, p.id, ++p.seq, [
      p.received, stateDue ? p.snapshot : null, events.length ? p.events[0].i : 0,
      events, stateDue ? p.version : 0, p.seenVersion
    ]])
    if (stateDue) {
      p.snapshot = null
      p.retryState = t + 4800
      p.nextState = t + (direct ? 120 : 450)
    }
    p.ackAt = 0
    p.heartbeat = t + 2350
  }
}
