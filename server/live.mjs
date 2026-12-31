import {asError} from './api.mjs'
import {check,isInt,isObject} from './store.mjs'

// A WebSocket carries only volatile poses/events; no mutation affecting
// inventory or rewards is reachable on this wire. Bearer tokens never enter
// URLs, logs or subprotocol names. Only the digest persists after attachment.
export class Live {
  constructor(api) {this.api=api}
  frame(ws,raw) {
    const api=this.api
    let id=0
    try {
      check(typeof raw==='string' && raw.length<=16384,'FRAME','Неверный размер пакета',413)
      let frame
      try {frame=JSON.parse(raw)}catch{check(false)}
      check(isObject(frame) && isInt(frame.id,1e12,1) && isObject(frame.data))
      id=frame.id
      check(frame.action==='connect'||frame.action==='pulse')
      api.maintain()
      const prev=ws.deserializeAttachment()
      const auth=prev?.sid ? api.auth.lookup(prev.sid) : api.auth.require(frame.auth)
      api.rate('live:'+auth.uid,30)
      const {worldId,instance}=frame.data
      check(!prev?.sid || (worldId===prev.worldId && instance===prev.instance),'SCOPE','Сессия комнаты изменилась',409)
      const result=api.realtime.pulse(auth,frame.data,frame.action==='connect')
      if(!prev?.sid)ws.serializeAttachment({sid:auth.sid,worldId,instance})
      ws.send(JSON.stringify({id,result}))
    } catch (e) {
      const error=asError(e)
      try {
        ws.send(JSON.stringify({id,error}))
        if(error.status===401 || error.status===403 || !id)ws.close(1008,'Request denied')
      }catch{}
    }
  }
}
