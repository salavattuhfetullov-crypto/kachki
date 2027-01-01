// Optional first-party backend. Never discover a server from a room link,
// and never send a player's session token to a different configured origin.
const storage = k => { try { return globalThis[k] } catch { return null } }
const get = (s,k) => { try { return s?.getItem(k) || '' } catch { return '' } }
const put = (s,k,v) => { try { if (v == null) s?.removeItem(k); else s?.setItem(k,v) } catch {} }
const clone = x => JSON.parse(JSON.stringify(x))
const serverKey = 'kachki.v3.server'
const sessionKey = 'kachki.v3.session'
const local = host => ['127.0.0.1','localhost','[::1]'].includes(host)
const problem = (status,code,message) => Object.assign(new Error(message), {status, code})
const op = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), x => x.toString(16).padStart(2,'0')).join('')

function url(value) {
  const raw = String(value || '').trim()
  if (!raw) return ''
  try {
    const u = new URL(raw)
    if ((u.protocol === 'https:' || (u.protocol === 'http:' && local(u.hostname))) &&
        !u.username && !u.password && !u.search && !u.hash &&
        ['/', '/api', '/api/'].includes(u.pathname)) return u.origin
  } catch {}
  throw problem(400,'BAD_URL','Укажите адрес сервера HTTPS без логина, пароля и параметров')
}
function defaultBase() {
  // The phone layout runs in our same-origin srcdoc. Its own location.origin is "null".
  // Only the game's landscape shell may inherit the self-hosted page's API origin.
  const inside = globalThis.location?.href === 'about:srcdoc' &&
    globalThis.frameElement?.id === 'kachki-landscape' && globalThis.kachkiPage === globalThis.parent
  const loc = inside ? globalThis.kachkiPage?.location : globalThis.location
  const meta = globalThis.document?.querySelector?.('meta[name="kachki-api"]')?.content
  if (meta === 'self' || (loc && local(loc.hostname) && loc.port === '8787')) return url(loc?.origin)
  if (globalThis.KACHKI_API) return url(globalThis.KACHKI_API)
  return ''
}

export class Cloud {
  constructor({base, fetch: fetchFn, session, cache} = {}) {
    this._session = session === undefined ? storage('sessionStorage') : session
    this._cache = cache === undefined ? storage('localStorage') : cache
    this._fetch = fetchFn || ((...args) => globalThis.fetch(...args))
    this._listeners = new Set()
    this._queue = Promise.resolve()
    this._generation = this._busy = 0
    this._default = ''
    try {
      this._default = base === undefined ? defaultBase() : url(base)
      this.base = base === undefined ? url(get(this._cache, serverKey)) || this._default : this._default
    } catch { this.base = '' }
    this._reset()
    this._restore()
  }

  get enabled() { return !!this.base }
  get authenticated() { return !!(this.user && this._token) }
  get status() { return this._busy ? 'syncing' : (this.online && !this.stale ? 'saved' : 'offline') }
  isReserved(id) { return this.reserved.includes(id) }
  subscribe(fn) { this._listeners.add(fn); return () => this._listeners.delete(fn) }
  _emit() { for (const fn of this._listeners) { try { fn(this) } catch (e) { console.error(e.message) } } }
  _reset() {
    ++this._generation
    this.user = this.profile = this.currentWorld = null
    this.version = this.slot = 0
    this.online = this.imported = this.stale = this.sockets = false
    this._token = ''
    this.reserved = []
  }
  _restore() {
    try {
      const session = JSON.parse(get(this._session,sessionKey))
      if (this.base && this.base === session?.base && /^[a-zA-Z0-9_-]{43}$/.test(session.token)) this._token = session.token
    } catch {}
  }
  configure(value) {
    const next = url(value)
    const chosen = next || this._default
    put(this._cache, serverKey, next || null)
    if (chosen === this.base) return this.base
    this._forget()
    this.base = chosen
    this._emit()
    return this.base
  }
  _forget() {
    put(this._session, sessionKey, null)
    this._reset()
  }
  _apply(data) {
    if(typeof data.sockets==='boolean') this.sockets=data.sockets
    if (data.token) {
      this._token = data.token
      put(this._session, sessionKey, JSON.stringify({base:this.base, token:data.token}))
    }
    if (data.user && data.profile) {
      this.user = data.user
      this.profile = data.profile
      this.version = data.version
      this.slot = data.slot
      this.reserved = data.reserved || []
      this.imported = !!data.imported
      this.stale = false
      put(this._cache, 'kachki.v3.confirmed:'+this.base+':'+this.user.id+':'+this.slot,
        JSON.stringify({version:this.version, profile:this.profile, savedAt:Date.now()}))
    }
    if (data.world) this.currentWorld = data.world
    this._emit()
    return data
  }

  async _request(action, data = {}, opts = {}) {
    const generation = this._generation
    if (!this.base) throw problem(0,'DISABLED','Сервер не подключён')
    const anonymous = ['register','login','health'].includes(action)
    if (!anonymous && !this._token) throw problem(401,'UNAUTHORIZED','Сначала войдите в профиль')
    const headers = {'Content-Type':'application/json'}
    if (!anonymous) headers.Authorization = 'Bearer ' + this._token
    const controller = new AbortController()
    const timer = setTimeout(()=>controller.abort(), opts.timeout || 12000)
    try {
      const response = await this._fetch(this.base+'/api/v3/'+action, {
        method:'POST', headers, body:JSON.stringify(data), signal:controller.signal,
        mode:'cors', cache:'no-store', credentials:'omit', referrerPolicy:'no-referrer',
        redirect:'error', keepalive:!!opts.keepalive
      })
      const body = await response.json()
      if (generation !== this._generation) throw problem(409,'CHANGED','Сеанс уже изменился')
      const changed = !this.online
      this.online = true
      if (!response.ok) {
        if (response.status === 401 && !anonymous) this._forget()
        if (body.code === 'CONFLICT') this.stale = true
        this._emit()
        throw problem(response.status,body.code || 'SERVER',body.message || 'Ошибка сервера')
      }
      if (changed) this._emit()
      return body
    } catch (e) {
      if (e.code && typeof e.status === 'number') throw e
      if (generation === this._generation) {
        this.online = false
        this._emit()
      }
      throw problem(0,'OFFLINE','Нет связи с сервером. Проверьте подключение')
    } finally { clearTimeout(timer) }
  }
  // Serialize state changes: a queued save picks up the version confirmed
  // by its predecessor, while another device must still satisfy server CAS.
  _job(fn) {
    const generation = this._generation
    const task = this._queue.then(async () => {
      if (generation !== this._generation) throw problem(409,'CHANGED','Сеанс уже изменился')
      ++this._busy
      this._emit()
      try { return await fn() } finally { --this._busy; this._emit() }
    })
    this._queue = task.catch(()=>{})
    return task
  }
  _change(action, data, opId, result) {
    const operation = opId || op()
    const body = clone(data)
    return this._job(async () => {
      const p = {...body, op:operation, version:this.version, slot:this.slot}
      const generation = this._generation
      let r
      try { r = await this._request(action,p) }
      catch (e) {
        // Only retry an interrupted write once, with exactly the same op ID.
        if (e.code !== 'OFFLINE' || generation !== this._generation || globalThis.navigator?.onLine === false) throw e
        r = await this._request(action,p)
      }
      this._apply(r)
      return r[result]
    })
  }
  async init() {
    if (!this.enabled) return null
    try {
      if (this._token) await this.loadProfile()
      else this._apply(await this._request('health', {}, {timeout:3000}))
    } catch (e) {
      if (!['UNAUTHORIZED','OFFLINE'].includes(e.code)) throw e
    }
    return this.user
  }
  _sign(action, name, password) {
    return this._job(async () => {
      const data = await this._request(action, {name,password},{timeout:20000})
      this._forget()
      this.online = true
      return this._apply(data).user
    })
  }
  register(name,password) {return this._sign('register', name, password)}
  login(name,password) {return this._sign('login', name, password)}
  async logout() {
    try { if (this._token) await this._request('logout', {}, {timeout:3000}) }
    finally { this._forget(); this._emit() }
  }
  loadProfile() {
    return this._job(async () => this._apply(await this._request('profile')).profile)
  }
  save(profile, opId) {
    return this._change('save',{profile, worldId:this.currentWorld?.id},opId,'profile')
  }
  importProfile(profile, opId) {return this._change('import',{profile},opId,'profile')}
  hatch(index, count=1, opId) {return this._change('hatch',{index,count},opId,'pets')}
  merge(ids, opId) {return this._change('merge',{ids},opId,'pet')}
  async useSlot(slot, opId) {
    if (this.currentWorld) await this.leave()
    return this._change('slot',{target:slot},opId,'profile')
  }
  async backup() {return (await this._request('backup')).backup}
  async worlds() {return (await this._request('worlds')).worlds}
  create(name,privacy='invite',opId) {return this._change('create',{name,privacy},opId,'world')}
  enter(codeOrId,opId) {return this._change('enter',{ref:codeOrId},opId,'world')}
  world(worldId=this.currentWorld?.id) {
    return this._job(async()=>this._apply(await this._request('world',{worldId})).world)
  }
  async leave() {
    const worldId = this.currentWorld?.id
    this.currentWorld = null
    this._emit()
    if (worldId && this._token) await this._request('leave',{worldId})
  }
  async members(worldId=this.currentWorld?.id) {return (await this._request('world',{worldId})).world.members}
  async friends(worldId) {return (await this.members(worldId)).filter(x=>x.id !== this.user?.id)}
  revoke(worldId=this.currentWorld?.id, opId) {return this._change('revoke',{worldId},opId,'world')}
  privacy(privacy, opId) {return this._change('privacy',{worldId:this.currentWorld?.id,privacy},opId,'world')}
  kick(userId, opId) {return this._change('kick',{worldId:this.currentWorld?.id,userId},opId,'world')}
  contribute(kind, opId) {
    const w=this.currentWorld
    const expected=['station','forge','road'].includes(kind)?w?.hall?.[kind]:undefined
    return this._change('contribute',{worldId:w?.id,kind,expected},opId,'world')
  }
  record(trace, seconds, opId) {
    // Keep the full replay in the personal slot. The shared ghost preserves
    // both endpoints and samples the intervening 110-point trail evenly.
    const points=Array.isArray(trace) && trace.length>64
      ? Array.from({length:64},(_,i)=>trace[Math.round(i*(trace.length-1)/63)]) : trace
    return this._change('record',{worldId:this.currentWorld?.id,trace:points,seconds},opId,'world')
  }
  async inbox() {return (await this._request('inbox')).inbox}
  gift(petId, to, opId) {return this._change('gift',{worldId:this.currentWorld?.id,petId,to},opId,'gift')}
  respond(id, action, opId) {return this._change('respond',{id,action},opId,'gift')}
  accept(id,opId) {return this.respond(id,'accept',opId)}
  decline(id,opId) {return this.respond(id,'decline',opId)}
  cancel(id,opId) {return this.respond(id,'cancel',opId)}
}

export const cloud = new Cloud()
