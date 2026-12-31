import { DurableObject } from 'cloudflare:workers'
import { Api, cors, findAction, limits, reject } from './api.mjs'
import { EdgeStore } from './edge-store.mjs'
import { Live } from './live.mjs'
import { check } from './store.mjs'
import { trainGain, threshold } from '../src/balance.js'
import worlds from './migrations/001-worlds.sql'
import gifts from './migrations/002-transfers.sql'
import races from './migrations/003-races.sql'

const sources=[['001-worlds.sql',worlds],['002-transfers.sql',gifts],['003-races.sql',races]]
const singleton='kachki-v3-production' // stable across deployments
const ipOf=req=>req.headers.get('CF-Connecting-IP') || 'direct'

export class KachkiWorld extends DurableObject {
  constructor(ctx,env) {
    super(ctx,env)
    const db=new EdgeStore(ctx.storage,sources)
    this.api=new Api(db,{rules:{trainGain,threshold},sockets:true,allowed:env.KACHKI_ORIGIN||''})
    this.live=new Live(this.api)
  }
  async fetch(request) {
    const ip=ipOf(request)
    if(new URL(request.url).pathname!=='/api/v3/live')return this.api.fetch(request,ip)
    let headers
    try {
      headers=cors(request,this.api.allowed)
      this.api.maintain()
      this.api.rate('ws:'+ip,30,60000)
      check(request.headers.get('Upgrade')?.toLowerCase()==='websocket' && request.method==='GET',
        'UPGRADE','Нужен WebSocket',400)
      const pair=new WebSocketPair()
      this.ctx.acceptWebSocket(pair[1])
      return new Response(null,{status:101,webSocket:pair[0]})
    } catch(e) {return reject(e,headers)}
  }
  webSocketMessage(ws,raw) {this.live.frame(ws,raw)}
  webSocketClose(ws) {
    // A close can be followed by an HTTP retry from the same instance and
    // must not delete its event queue. Presence ends via depart or its TTL.
    try {ws.close(1000,'Closed')} catch {}
  }
  webSocketError(ws) {try {ws.close(1011,'Reconnect')} catch {}}
}

export default {
  async fetch(request,env) {
    let headers
    try {
      headers=cors(request,env.KACHKI_ORIGIN||'')
      const action=findAction(request.url)
      if(request.method==='OPTIONS')return new Response(null,{status:204,headers})
      const ws=action==='live'
      const getHealth=action==='health' && request.method==='GET'
      check(ws ? request.method==='GET' && request.headers.get('Upgrade')?.toLowerCase()==='websocket'
        : request.method==='POST'||getHealth,'METHOD','Неподдерживаемый метод',405)
      const n=Number(request.headers.get('content-length')||0)
      check(n>=0 && n<=limits(action),'TOO_LARGE','Слишком большой запрос',413)
      const id=env.KACHKI_WORLD.idFromName(singleton)
      return await env.KACHKI_WORLD.get(id).fetch(request)
    } catch (e) {return reject(e,headers)}
  }
}
