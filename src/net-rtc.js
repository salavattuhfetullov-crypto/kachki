// One reliable, ordered RTCDataChannel. No camera, microphone, permission
// prompts, accounts, TURN allocation or third-party scripts. The relay
// stays usable throughout ICE gathering and if the devices are behind NAT.
export class Direct {
  constructor(token, signal, up, receive, down) {
    this.token = token
    this.signal = signal
    this.up = up
    this.receive = receive
    this.down = down
    this.pc = new RTCPeerConnection({
      iceServers: [{urls: 'stun:stun.cloudflare.com:3478'}]
    })
    this.pc.oniceconnectionstatechange = () => {
      if (['failed', 'closed', 'disconnected'].includes(this.pc.iceConnectionState)) this.fail()
    }
    this.pc.onconnectionstatechange = () => {
      if (['closed', 'failed'].includes(this.pc.connectionState)) this.fail()
    }
    this.pc.ondatachannel = e => this.bind(e.channel)
    this.timeout = setTimeout(() => this.fail(), 17000)
  }

  bind(dc) {
    if (this.closed || this.dc || dc.label !== 'iron/1') return dc.close()
    this.dc = dc
    dc.binaryType = 'arraybuffer'
    dc.onclose = dc.onerror = () => this.fail()
    dc.onmessage = ({ data }) => {
      if (!this.closed && data instanceof ArrayBuffer && data.byteLength <= 15500) {
        this.receive(this, new Uint8Array(data))
      }
    }
    const ready = () => {
      if (this.closed || this.ready || dc.readyState !== 'open') return
      clearTimeout(this.timeout)
      this.ready = true
      this.up(this)
    }
    dc.onopen = ready
    ready()
  }

  async start(offer) {
    try {
      const pc = this.pc
      if (offer) {
        await pc.setRemoteDescription({type: 'offer', sdp: offer})
      } else {
        this.bind(pc.createDataChannel('iron/1'))
      }
      if (this.closed) return
      const desc = offer ? await pc.createAnswer() : await pc.createOffer()
      await pc.setLocalDescription(desc)
      if (this.closed) return
      // Send a single bounded SDP instead of flooding the shared broker
      // with individual candidates. Never wait on STUN to start gameplay.
      if (pc.iceGatheringState !== 'complete') {
        await new Promise(resolve => {
          this.gathered = resolve
          this.limit = setTimeout(resolve, 2100)
          pc.onicegatheringstatechange = () => {
            if (pc.iceGatheringState === 'complete') resolve()
          }
        })
        clearTimeout(this.limit)
      }
      if (this.closed) return
      pc.onicegatheringstatechange = null
      this.signal(this, pc.localDescription.sdp)
    } catch { this.fail() }
  }

  async answer(sdp) {
    if (this.closed || this.answered) return
    this.answered = true
    try {
      await this.pc.setRemoteDescription({type: 'answer', sdp})
    } catch { this.fail() }
  }

  send(bytes) {
    if (this.ready && this.dc.readyState === 'open' && this.dc.bufferedAmount < 32768) {
      try {
        this.dc.send(bytes)
        return true
      } catch { /* use relay */ }
    }
    this.fail()
    return false
  }

  fail() {
    if (this.closed) return
    this.close()
    this.down(this)
  }

  close() {
    if (this.closed) return
    this.closed = true
    this.ready = false
    clearTimeout(this.timeout)
    clearTimeout(this.limit)
    this.gathered?.()
    if (this.dc) {
      this.dc.onopen = this.dc.onclose = this.dc.onerror = this.dc.onmessage = null
      this.dc.close()
    }
    this.pc.ondatachannel = this.pc.onicegatheringstatechange =
      this.pc.onconnectionstatechange = this.pc.oniceconnectionstatechange = null
    this.pc.close()
  }
}
