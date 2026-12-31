import { Auth } from './auth.mjs'
import { Profiles } from './profiles.mjs'
import { Gifts } from './gifts.mjs'
import { Worlds } from './worlds.mjs'
import { Realtime } from './realtime.mjs'
import { check, fail, isKey, isObject } from './store.mjs'

const actions=new Set(['save','import','slot','hatch','merge','create','enter','kick','revoke','privacy','record','contribute','gift','respond'])
const reads=new Set(['profile','world','worlds','inbox','backup','connect','pulse','depart','leave','logout'])
const pulse=new Set(['connect','pulse','depart'])
export const limits = action=>action==='save'||action==='import'?512*1024:pulse.has(action)?16384:4096

// Only the front end's public origin may read cross-origin replies.
// Clients send Authorization explicitly, never ambient cookies.
export function cors(request,allowed='') {
  const origin=request.headers.get('origin')
  const headers={
    'Cache-Control':'private, no-store',
    'Content-Type':'application/json; charset=utf-8',
    'X-Content-Type-Options':'nosniff',
    'Referrer-Policy':'no-referrer',
    'Vary':'Origin'
  }
  if(origin) {
    const list=String(allowed).split(',').map(s=>s.trim()).filter(Boolean)
    check(origin===new URL(request.url).origin || list.includes(origin),
      'ORIGIN','Этот адрес игры не разрешён на сервере',403)
    headers['Access-Control-Allow-Origin']=origin
    headers['Access-Control-Allow-Methods']='POST, OPTIONS'
    headers['Access-Control-Allow-Headers']='Content-Type, Authorization'
    headers['Access-Control-Max-Age']='7200'
  }
  return headers
}

export function asError(error) {
  if(error?.status>=400 && error.status<500 && typeof error.code==='string')
    return {status:error.status,code:error.code,message:error.message}
  return {status:500,code:'SERVER',message:'Сервер временно недоступен. Повтори попытку'}
}
export function json(data,headers={},status=200) {
  return new Response(JSON.stringify(data),{status,headers:{
    'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store',...headers}})
}
export function reject(error,headers) {
  const data=asError(error)
  return json({code:data.code,message:data.message},headers,data.status)
}
export function findAction(url) {
  const u=new URL(url)
  const match=/^\/api\/v3\/([a-z]+)$/.exec(u.pathname)
  check(match && !u.search,'NOT_FOUND','Такого маршрута нет',404)
  return match[1]
}
async function readJson(request,limit) {
  check(/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(request.headers.get('content-type')||''),
    'FORMAT','Нужен JSON',415)
  const size=Number(request.headers.get('content-length')||0)
  check(size>=0 && size<=limit,'TOO_LARGE','Слишком большой запрос',413)
  check(request.body)
  const reader=request.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true})
  let bytes=0,text=''
  try {
    for(;;) {
      const {done,value}=await reader.read()
      if(done)break
      bytes+=value.byteLength
      if(bytes>limit) {
        reader.cancel().catch(()=>{})
        fail(413,'TOO_LARGE','Слишком большой запрос')
      }
      text+=decoder.decode(value,{stream:true})
    }
    text+=decoder.decode()
    return JSON.parse(text)
  } catch(e) {
    if(e.status)throw e
    fail(400,'JSON','Повреждены данные запроса')
  } finally {reader.releaseLock()}
}

export class Api {
  constructor(db,{rules,allowed='',sockets=false,debug=false}={}) {
    this.db=db
    this.allowed=allowed
    this.sockets=sockets
    this.debug=debug
    this.profiles=new Profiles(db,rules)
    this.auth=new Auth(db,this.profiles)
    this.gifts=new Gifts(db,this.profiles)
    this.realtime=new Realtime(db)
    this.worlds=new Worlds(db,this.profiles,this.gifts,this.realtime)
    this.checkAt=0
    this.rates=new Map()
  }
  rate(bucket,max,ms=1000) {
    const now=this.db.now()
    let r=this.rates.get(bucket)
    if(!r || r.until<=now) {
      check(this.rates.size<20000,'RATE','Сервер занят',429)
      r={until:now+ms,n:0}
      this.rates.set(bucket,r)
    }
    check(++r.n<=max,'RATE','Слишком много запросов. Попробуй позже',429)
  }
  maintain() {
    const now=this.db.now()
    if(now<this.checkAt)return
    this.auth.maintain()
    this.realtime.maintain()
    for (const [k,v] of this.rates) if(v.until<=now)this.rates.delete(k)
    this.checkAt=now+15000
  }
  async fetch(request,ip='local') {
    let headers
    try {
      headers=cors(request,this.allowed)
      const action=findAction(request.url)
      if(request.method==='OPTIONS')return new Response(null,{status:204,headers})
      if(request.method==='GET' && action==='health')return json({ok:true,api:3,sockets:this.sockets},headers)
      check(request.method==='POST','METHOD','Нужен POST',405)
      this.maintain()
      this.rate('ip:'+ip,100)
      const data=await readJson(request,limits(action))
      const result=await this.dispatch(action,data,request.headers.get('authorization'),ip)
      return json(result,headers)
    } catch (e) {
      if(this.debug && !e.status)console.warn(e)
      return reject(e,headers)
    }
  }
  async dispatch(action,data,header,ip) {
    check(isObject(data))
    if(action==='health')return {ok:true,api:3,sockets:this.sockets}
    if(action==='login'||action==='register') {
      this.gifts.expire()
      return {sockets:this.sockets,...await this.auth.sign(action,data,ip)}
    }
    check(actions.has(action)||reads.has(action),'NOT_FOUND','Такого действия нет',404)
    const auth=this.auth.require(header)
    const {db,realtime,profiles,gifts,worlds}=this
    if(pulse.has(action)) {
      this.rate('live:'+auth.uid,30)
      if(action==='depart') {
        check(isKey(data.worldId) && isKey(data.instance))
        realtime.remove(data.worldId,auth.uid,auth.sid,data.instance)
        return {ok:true}
      }
      return realtime.pulse(auth,data,action==='connect')
    }
    this.rate('api:'+auth.uid,40)
    gifts.expire()
    switch(action) {
      case 'profile':return {sockets:this.sockets,...profiles.view(auth)}
      case 'world':return {world:worlds.view(auth,data.worldId)}
      case 'worlds':return {worlds:worlds.list(auth)}
      case 'backup':return {backup:profiles.backup(auth)}
      case 'inbox':return {inbox:gifts.inbox(auth)}
      case 'logout':
        realtime.logout(auth)
        return this.auth.logout(auth)
      case 'leave':
        check(isKey(data.worldId))
        realtime.remove(data.worldId,auth.uid,auth.sid)
        db.run('UPDATE members SET visited=? WHERE wid=? AND uid=? AND slot=?',db.now(),data.worldId,auth.uid,auth.slot)
        return {ok:true}
    }
    if(action==='enter') this.rate('codes:'+auth.uid,28,60000)
    const result=db.operation(auth,action,data,()=>{
      check(data.slot===auth.slot,'SLOT_CHANGED','Активный слот изменился',409)
      switch(action) {
        case 'slot':return profiles.useSlot(auth,data)
        case 'import':return profiles.import(auth,data)
        case 'merge':return profiles.merge(auth,data)
        case 'hatch':return profiles.hatch(auth,data)
        case 'save': {
          const ref=profiles.save(auth,data)
          worlds.afterSave(auth,data.worldId)
          return ref
        }
        case 'record':return worlds.record(auth,data)
        case 'create':return worlds.create(auth,data)
        case 'enter':return worlds.enter(auth,data)
        case 'kick':case 'revoke':case 'privacy':return worlds.admin(auth,data,action)
        case 'contribute':return worlds.contribute(auth,data)
        case 'gift':return gifts.offer(auth,data)
        case 'respond':return gifts.respond(auth,data)
        default:fail(404,'NOT_FOUND','Такого действия нет')
      }
    })
    if(action==='slot') {
      realtime.logout(auth)
      auth.slot=this.auth.lookup(auth.sid).slot
    }
    if(action==='kick' && !db.get('SELECT 1 FROM members WHERE wid=? AND uid=?',result.worldId,data.userId))
      realtime.remove(result.worldId,data.userId)
    if(action==='create'||action==='enter') {
      const membership=worlds.member(auth,result.worldId,true)
      realtime.lobby(result.worldId,auth,membership.seat)
    }
    const response=profiles.view(auth)
    if(result.worldId)response.world=worlds.view(auth,result.worldId)
    if(result.giftId)response.gift=gifts.get(auth,result.giftId)
    if(result.pet)response.pet=result.pet
    if(result.pets)response.pets=result.pets
    return response
  }
}
