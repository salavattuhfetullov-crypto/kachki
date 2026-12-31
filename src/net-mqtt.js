// Only the MQTT 3.1.1 clean-session, QoS 0 subset. No offline storage,
// retained messages, wildcard subscriptions, telemetry or extra downloads.
// OASIS spec §§2.2, 3.1–3.3, 3.8–3.9, 3.12–3.14 and 6.
export const BROKERS = [
  { url: 'wss://demo.tbmq.io/mqtt', user: 'demo' },
  { url: 'wss://broker.emqx.io:8084/mqtt' }
]

const MAX = 16384
const utf8 = new TextEncoder()
const str = s => {
  const b = utf8.encode(s)
  return [b.length >> 8, b.length & 255, ...b]
}

function packet(type, a, b = []) {
  let n = a.length + b.length
  const head = [type]
  do {
    const low = n & 127
    n >>>= 7
    head.push(low | (n ? 128 : 0))
  } while (n)
  const bytes = new Uint8Array(head.length + a.length + b.length)
  bytes.set(head)
  bytes.set(a, head.length)
  bytes.set(b, head.length + a.length)
  return bytes
}

// The room schedules ticks and keeps only one relay once paired.
export class Wire {
  constructor(broker, id, inbound, outbound, ready, receive, down) {
    this.broker = broker
    this.id = id
    this.inbound = str(inbound)
    this.outbound = str(outbound)
    this.onReady = ready
    this.receive = receive
    this.onDown = down
    this.failures = this.retryAt = 0
    this.ready = false
  }

  tick(now) {
    if (!this.ws) {
      if (now >= this.retryAt) this.dial(now)
      return
    }
    if (this.deadline && now > this.deadline) return this.drop()
    if (this.ready && now >= this.nextPing) {
      this.nextPing = now + 18000
      this.deadline = now + 9000
      this.write(new Uint8Array([0xc0, 0]))
    }
  }

  dial(now) {
    this.deadline = now + 9500
    this.buf = new Uint8Array(0)
    this.subscribing = false
    const {url, user} = this.broker
    try {
      const ws = this.ws = new WebSocket(url, 'mqtt')
      ws.binaryType = 'arraybuffer'
      ws.onopen = () => {
        if (ws !== this.ws) return
        this.write(packet(0x10, [
          ...str('MQTT'), 4, user ? 0x82 : 2, 0, 36, ...str(this.id),
          ...(user ? str(user) : [])
        ]))
      }
      ws.onmessage = event => {
        if (ws === this.ws) this.ingest(new Uint8Array(event.data))
      }
      ws.onerror = ws.onclose = () => {
        if (ws === this.ws) this.drop()
      }
    } catch { this.drop() }
  }

  write(bytes) {
    const ws = this.ws
    if (!ws || ws.readyState !== 1) return false
    if (ws.bufferedAmount > 32768) {
      this.drop()
      return false
    }
    try {
      ws.send(bytes)
      return true
    } catch {
      this.drop()
      return false
    }
  }

  send(bytes) {
    return this.ready && bytes.length < MAX - this.outbound.length &&
      this.write(packet(0x30, this.outbound, bytes))
  }

  // A WS frame can contain several packets or part of a single one.
  ingest(chunk) {
    if (!chunk.length || chunk.length > MAX * 4) return this.drop()
    if (this.buf.length) {
      const joined = new Uint8Array(this.buf.length + chunk.length)
      joined.set(this.buf)
      joined.set(chunk, this.buf.length)
      chunk = joined
    }
    this.buf = chunk
    while (this.buf.length >= 2 && this.ws) {
      let size = 0, i = 1, b
      do {
        if (i > 3) return this.drop()
        if (this.buf.length <= i) return
        b = this.buf[i]
        size |= (b & 127) << (7 * (i++ - 1))
      } while (b & 128)
      if (size > MAX) return this.drop()
      if (this.buf.length < i + size) return
      const type = this.buf[0], body = this.buf.subarray(i, i + size)
      this.buf = this.buf.subarray(i + size)
      if (!this.ready && !this.subscribing && type === 0x20) {
        if (size !== 2 || body[0] !== 0 || body[1] !== 0) return this.drop()
        this.subscribing = true
        this.write(packet(0x82, [0, 1, ...this.inbound, 0]))
      } else if (this.subscribing && type === 0x90) {
        if (size !== 3 || body[0] !== 0 || body[1] !== 1 || body[2] !== 0) return this.drop()
        this.subscribing = false
        this.ready = true
        this.failures = this.deadline = 0
        this.nextPing = Date.now() + 18000
        this.onReady(this)
      } else if (this.ready && type === 0xd0 && size === 0) {
        this.deadline = 0
      } else if (this.ready && type === 0x30 && size > this.inbound.length &&
                 this.inbound.every((v, j) => v === body[j])) {
        this.receive(this, body.subarray(this.inbound.length))
      }
      // In particular, do not accept retained packets (PUBLISH flag 0x01).
    }
  }

  drop() {
    this.close()
    const base = Math.min(30000, 1150 * 2 ** Math.min(this.failures++, 5))
    this.retryAt = Date.now() + base * (0.85 + Math.random() * 0.3)
    this.onDown(this)
  }

  close() {
    const ws = this.ws
    this.ws = null
    this.ready = false
    this.buf = new Uint8Array(0)
    if (!ws) return
    ws.onmessage = ws.onclose = ws.onerror = ws.onopen = null
    try {
      if (ws.readyState === 1) ws.send(new Uint8Array([0xe0, 0]))
      ws.close()
    } catch { /* already closed */ }
  }
}
