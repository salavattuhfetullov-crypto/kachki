import {cloud} from './cloud.js'
const noop = () => {}
const id = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), n=>n.toString(16).padStart(2,'0')).join('')

// One frame in flight. Any failure of the socket falls back to the same
// request/response protocol over HTTPS, preserving event serial numbers.
class LiveChannel {
  constructor(client) {
    this.client=client
    this.serial=0
    this.instance=client._generation
  }
  request(action,data) {
    return new Promise((resolve,reject)=>{
      const client=this.client, id=++this.serial
      if(this.instance!==client._generation || !client._token)return reject(new Error('Closed'))
      this.wait={id,resolve,reject}
      const send=()=>{
        if(this.wait?.id!==id || this.instance!==client._generation)return this.close()
        const auth=this.authorized?undefined:'Bearer '+client._token
        try {this.ws.send(JSON.stringify({id,action,data,auth}))}
        catch {this.close()}
      }
      this.timer=setTimeout(()=>this.close(),this.ws?3400:2500)
      if(this.ws?.readyState===1)return send()
      try {
        const ws=this.ws=new WebSocket(client.base.replace(/^http/,'ws')+'/api/v3/live')
        ws.onopen=send
        ws.onerror=ws.onclose=()=>this.close()
        ws.onmessage=e=>{
          let o
          try {o=JSON.parse(e.data)} catch {return this.close()}
          const task=this.wait
          if(!task || task.id!==o?.id)return
          this.wait=null
          clearTimeout(this.timer)
          if(o.error)return task.reject(Object.assign(new Error(o.error.message),o.error))
          this.authorized=true
          task.resolve(o.result)
        }
      } catch {this.close()}
    })
  }
  close() {
    clearTimeout(this.timer)
    if(this.ws) {
      this.ws.onopen=this.ws.onerror=this.ws.onclose=this.ws.onmessage=null
      try {this.ws.close()}catch{}
    }
    this.ws=null
    this.authorized=false
    this.wait?.reject(new Error('Socket closed'))
    this.wait=null
  }
}

// Party-compatible, but the live server assigns the seat, relays events
// and keeps the room alive without the owner. Never falls back to public
// brokers or discloses a private world code when the API is unavailable.
export class CloudParty {
  constructor({onStatus=noop,onMessage=noop,onSeat=noop,onPlayers=noop,client=cloud}={}) {
    Object.assign(this,{onStatus,onMessage,onSeat,onPlayers,client})
    this.players = []
    this._wake = () => {
      if (this.instance && !globalThis.document?.hidden) {
        this.retry = 0
        this.dirty = !!this.pose
        this._schedule(0)
      }
    }
    this._hide = e => { if (!e.persisted) this.close() }
  }
  get transport() {return this.status === 'connected' ? 'server' : ''}
  async start(ref) {
    this.close()
    const token = this.instance = id()
    this._set('connecting','Входим в мир')
    this.epoch = ''
    this.pose = null
    this.pending = []
    this.players = []
    this.serial = this.cursor = this.retry = 0
    this.nextSocket = this.nextPose = this.due = 0
    this.seat = -1
    this.dirty = false
    this._live = false
    try {
      let w = this.client.currentWorld
      if (!w || (ref && w.id !== ref && w.code !== ref)) w = await this.client.enter(ref)
      if (this.instance !== token) return
      this.worldId = w.id
      this.generation = this.client._generation
      globalThis.addEventListener?.('online',this._wake)
      globalThis.addEventListener?.('pageshow',this._wake)
      globalThis.addEventListener?.('pagehide',this._hide)
      globalThis.document?.addEventListener('visibilitychange',this._wake)
      await this._step(token)
    } catch (e) {
      if (this.instance === token) this._set(e.code==='FULL'?'full':'error',e.message)
    }
  }
  _set(status, detail) {
    if (status === this.status) return
    this.status = status
    this.onStatus(status, detail)
  }
  _schedule(ms) {
    if (!this.instance || this._live) return
    const when=Date.now()+ms
    if(this.due && this.due<=when)return
    this.due=when
    clearTimeout(this.timer)
    const token = this.instance
    this.timer = setTimeout(()=>{this.due=0;this._step(token)},ms)
  }
  async _exchange(token,data) {
    const c=this.client, action=this.epoch?'pulse':'connect'
    if (c.sockets && typeof WebSocket==='function' && Date.now()>=this.nextSocket) {
      const channel=this.channel || (this.channel=new LiveChannel(c))
      try {
        const r=await channel.request(action,data)
        if(!c.online && this.generation===c._generation){c.online=true;c._emit()}
        return r
      } catch(e) {
        if(e.status || token!==this.instance || this.generation!==c._generation) {
          if(e.status===401 && this.generation===c._generation){c._forget();c._emit()}
          throw e
        }
        channel.close()
        this.channel=null
        this.nextSocket=Date.now()+60000
      }
    }
    return c._request(action,data,{timeout:5500})
  }
  async _step(token) {
    if (token !== this.instance || this._live) return
    const c = this.client
    if (c._generation !== this.generation || c.currentWorld?.id !== this.worldId) {
      this._set('error','Профиль или мир изменился')
      this.close()
      return
    }
    this._live = true
    let delay = 300
    const sent = this.dirty ? this.pose : null
    try {
      const r = await this._exchange(token,{
        worldId:this.worldId, instance:token, since:this.cursor, epoch:this.epoch,
        pose:sent, events:this.pending.slice(0,16), serial:this.serial
      })
      if (token !== this.instance) return
      const fresh = this.epoch !== r.epoch
      this.epoch = r.epoch
      if (sent === this.pose) this.dirty = false
      if (fresh && !sent && this.pose) this.dirty = true
      while (this.pending.length && this.pending[0].n <= r.ack) this.pending.shift()
      if (r.seat !== this.seat) {
        this.seat = r.seat
        this.onSeat(r.seat)
      }
      if (this.players.join() !== r.players.join()) {
        this.players = r.players
        this.onPlayers(this.players.slice())
      }
      if (r.version > c.version && !c.stale && !c._busy) {c.stale = true; c._emit()}
      this.worldVersion = r.worldVersion
      this.retry = 0
      this._set('connected',this.players.length>1 ? 'Вместе в зале' : 'Мир открыт')
      if (token !== this.instance) return
      this.cursor = r.since
      for (const event of [...r.events,...r.poses].sort((a,b)=>a.s-b.s)) {
        if (token !== this.instance) return
        this.onMessage(event.m,event.seat)
      }
      const slow=c.sockets && !this.channel
      const gap=slow?310:90
      this.nextPose=Date.now()+gap
      delay=globalThis.document?.hidden ? 4000 : this.pending.length ? 40 :
        this.players.length<2 ? 1100 : this.dirty ? gap : slow?380:165
    } catch (e) {
      if (token !== this.instance) return
      if (e.code === 'REJOIN') {this.epoch=''; this.cursor=0; this.dirty=!!this.pose}
      else if (e.status && e.status<500 && e.status!==429) {
        this._set('error', e.message)
        this.close()
        return
      }
      this._set('reconnecting','Восстанавливаем связь с миром')
      delay = Math.min(8000,400*2**Math.min(5,this.retry++))
    } finally {
      if (token === this.instance) {this._live=false; this._schedule(delay)}
    }
  }
  send(m) {
    if (this.status !== 'connected' || !this.instance || !m || typeof m.t !== 'string') return false
    if (this.seat === 2 && !['s','titan','boss'].includes(m.t)) return false
    let data
    try {
      const raw = JSON.stringify(m)
      if (raw.length > 2048) return false
      data = JSON.parse(raw)
    } catch {return false}
    if (m.t === 's') {
      this.pose = data
      this.dirty = true
      if (this.players.length>1 && !this.retry && !globalThis.document?.hidden)
        this._schedule(Math.max(15,this.nextPose-Date.now()))
    } else {
      if (this.pending.length >= 32) return false
      this.pending.push({n:++this.serial, m:data})
      this._schedule(0)
    }
    return true
  }
  close() {
    const instance = this.instance, worldId = this.worldId
    this.instance = null
    this.worldId = ''
    this.status = ''
    this.channel?.close()
    this.channel=null
    this.players = []
    this._live = false
    clearTimeout(this.timer)
    globalThis.removeEventListener?.('online',this._wake)
    globalThis.removeEventListener?.('pageshow',this._wake)
    globalThis.removeEventListener?.('pagehide',this._hide)
    globalThis.document?.removeEventListener('visibilitychange',this._wake)
    if (instance && worldId && this.client._generation === this.generation) {
      return this.client._request('depart',{instance,worldId},{keepalive:true,timeout:2500}).catch(()=>{})
    }
  }
}
