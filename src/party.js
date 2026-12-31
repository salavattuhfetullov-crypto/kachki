// Three-player star. The host owns two independent encrypted Room links.
// Each guest needs only one. Guests cannot choose the sender of a packet.
import {Room} from './net.js'
import {bossEvent,unpack, titanEvent, titanValue} from './sync.js'
export {createCode} from './net.js'

const noop = () => {}
const terminal = s => s === 'waiting' || s === 'error' || s === 'full'
const roster = '~seats', relay = '~arena'
const reserved = t => t === roster || t === relay
const counter = n => Number.isSafeInteger(n) && n > 0

// Keep the original twelve numbers in v so cached two-player builds can
// render a new player. New clients restore the extension before dispatch.
function frame(v) {
  const m = {t: 's', v: v.slice(0, 12)}
  if (v.length > 12) m.x = v.slice(12)
  return m
}
function readFrame(m) {
  let a = m.v
  if (!Array.isArray(a)) return null
  if (m.x !== undefined) {
    if (a.length !== 12 || !Array.isArray(m.x) || m.x.length < 5 || (m.x.length > 8 && m.x.length!==20)) return null
    a = a.concat(m.x)
  }
  return unpack(a) ? a : null
}

export class Party {
  constructor({onStatus = noop, onMessage = noop, onPlayers = noop, onSeat = noop, relayOnly = false} = {}) {
    Object.assign(this, {onStatus, onMessage, onPlayers, onSeat, relayOnly})
    this.links = []
    this.players = []
  }

  get transport() {
    const active = this.links.map(x => x.transport)
    return active.includes('relay') ? 'relay' : active.includes('rtc') ? 'rtc' : ''
  }

  async start(code, host) {
    this.close()
    this.code = code
    this.host = !!host
    this.seat = host ? 0 : 1
    this.status = ''
    this.states = []
    this.frames = []
    this.revisions = [0, 0, 0]
    this.epoch = 0
    this.onSeat(this.seat)
    this.members(1 << this.seat)
    return this.open(1)
  }

  open(i) {
    const link = new Room({
      secondSeat: i === 2, relayOnly: this.relayOnly,
      onStatus: (s, detail) => {
        if (this.links[i] === link) this.change(i, s, detail)
      },
      onMessage: m => {
        if (this.links[i] === link && this.states[i] === 'connected') this.input(i, m)
      }
    })
    this.links[i] = link
    return link.start(this.code, this.host)
  }

  close() {
    const old = this.links
    this.links = []
    this.players = []
    this.mask = 0
    this.status = ''
    this.frames = []
    this.code = ''
    for (const link of old) link?.close()
  }

  members(mask) {
    if (this.mask === mask) return
    this.mask = mask
    this.players = [0, 1, 2].filter(i => mask & (1 << i))
    this.onPlayers(this.players.slice())
  }

  change(i, s, detail) {
    this.states[i] = s
    if (!this.host) {
      if (s === 'full' && i === 1) {
        // A public invitation is the same for everyone. Only a genuine
        // occupied-seat reply lets the next guest try the second link.
        const old = this.links[1]
        delete this.links[1]
        old.close()
        this.seat = 2
        this.onSeat(2)
        this.members(4)
        this.open(2)
        return
      }
      if (s !== 'connected') {
        this.epoch = 0
        this.revisions.fill(0)
      }
      this.members((1 << i) | (s === 'connected' ? 1 : 0))
      if (s === 'full') detail = 'В комнате уже трое'
    } else {
      if (terminal(s)) this.frames[i] = null
      const mask = 1 | (this.states[1] === 'connected' ? 2 : 0) | (this.states[2] === 'connected' ? 4 : 0)
      if (this.mask !== mask) {
        ++this.epoch
        this.members(mask)
        for (const id of [1, 2]) {
          if (!(mask & (1 << id))) continue
          this.links[id]?.send({t: roster, p: mask, e: this.epoch})
          this.publish(id)
        }
      }
      if (mask !== 1) {
        s = 'connected'
        detail = 'Вместе в зале'
      } else if (this.states.includes('reconnecting')) {
        s = 'reconnecting'
        detail = 'Восстанавливаем связь'
      } else if (this.states[1] === 'waiting') {
        s = 'waiting'
        detail = 'Ждём друзей'
      } else if (i !== 1) return
    }
    if (s !== this.status || this.detail !== detail) {
      this.status = s
      this.detail = detail
      this.onStatus(s, detail)
    }
    // Keep an empty room as light as the original two-player game.
    if (this.host && this.links[1] && this.states[1] === 'connected' && !this.links[2]) this.open(2)
  }

  // Both sources travel in ONE coalescible state per destination. Separate
  // state messages would overwrite each other inside Room's throttle.
  publish(to) {
    if (!this.links[to] || this.states[to] !== 'connected') return false
    const other = 3 - to
    const m = this.frames[0] ? frame(this.frames[0]) : {t:'s'}
    m.h = this.revisions[0]
    m.p = this.mask
    m.e = this.epoch
    if (this.frames[other] && this.states[other] === 'connected') {
      m.r = this.frames[other]
      m.q = this.revisions[other]
    }
    return (m.v || m.r) ? this.links[to].send(m) : false
  }

  send(m) {
    if (this.status !== 'connected' || !m || typeof m.t !== 'string' || reserved(m.t)) return false
    if (m.t === 's') {
      const a = readFrame(m)
      if (!a) return false
      if (!this.host) return this.links[this.seat].send(frame(a))
      this.frames[0] = a.slice()
      ++this.revisions[0]
      const first = this.publish(1), second = this.publish(2)
      return first || second
    }
    if(m.t==='boss'){
      const ev=bossEvent(m)
      if(!ev)return false
      if(!this.host)return this.links[this.seat].send(ev)
      const a=this.links[1]?.send(ev),b=this.links[2]?.send(ev)
      return !!(a||b)
    }
    if (m.t === 'titan') {
      const event = titanEvent(m.v)
      if (!event) return false
      if (!this.host) return this.links[this.seat].send(event)
      const first = this.links[1]?.send(event), second = this.links[2]?.send(event)
      return !!(first || second)
    }
    // Legacy duels are strictly one-on-one between host and first guest.
    return this.seat !== 2 && !!this.links[1]?.send(m)
  }

  remoteMembers(m) {
    if (!counter(m.e) || m.e < this.epoch || ![3,5,7].includes(m.p) || !(m.p & (1 << this.seat))) return false
    this.epoch = m.e
    this.members(m.p)
    return true
  }

  input(i, m) {
    if (!m || typeof m.t !== 'string') return
    const other = 3 - i
    if (m.t === 's') {
      const a = readFrame(m)
      if (this.host) {
        if (!a) return
        this.frames[i] = a.slice()
        ++this.revisions[i]
        this.publish(other)
        this.onMessage({t:'s', v:a}, i)
        return
      }
      if (m.e !== undefined && !this.remoteMembers(m)) return
      if (a && (m.h === undefined || (counter(m.h) && m.h > this.revisions[0]))) {
        if (m.h !== undefined) this.revisions[0] = m.h
        this.onMessage({t:'s', v:a}, 0)
      }
      if (this.mask === 7 && counter(m.q) && m.q > this.revisions[other] && unpack(m.r)) {
        this.revisions[other] = m.q
        this.onMessage({t:'s', v:m.r}, other)
      }
      return
    }
    if(m.t==='boss'){
      const ev=bossEvent(m)
      if(!ev)return
      if(this.host&&this.states[other]==='connected')this.links[other].send({...ev,relayed:true,e:this.epoch})
      this.onMessage(ev,this.host?i:m.relayed&&m.e===this.epoch?other:0)
      return
    }
    if (m.t === 'titan') {
      const n = titanValue(m)
      if (n === null) return
      if (this.host && this.states[other] === 'connected') {
        this.links[other].send({t:relay, v:n, e:this.epoch})
      }
      this.onMessage(titanEvent(n), this.host ? i : 0)
      return
    }
    if (m.t === roster) {
      if (!this.host) this.remoteMembers(m)
      return
    }
    if (m.t === relay) {
      const ev = titanEvent(m.v)
      if (!this.host && this.mask === 7 && this.epoch === m.e && ev) this.onMessage(ev, other)
      return
    }
    if (i === 1) this.onMessage(m, this.host ? 1 : 0)
  }
}
