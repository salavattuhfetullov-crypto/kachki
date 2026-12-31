import { check, isInt, isKey, isObject, key } from './store.mjs'

const PRESENCE = 12000
const RETAIN = 45000
const DUEL = new Set(['ask','cancel','start','yes','score'])
export function message(m, seat) {
  check(isObject(m) && typeof m.t === 'string')
  const {t} = m
  if (t === 's') {
    const v = m.v
    check(Array.isArray(v) && v.length >= 12 && v.length <= 34 &&
      v.every(x=>Number.isSafeInteger(x) && Math.abs(x) <= 1e12) &&
      isInt(v[0],2500,-2500) && isInt(v[1],2450,-76000) &&
      isInt(v[3],64) && isInt(v[4],100) && isInt(v[5],100),
      'POSE','Некорректная поза')
    return {t,v}
  }
  if (t === 'titan' && isInt(m.v,999999)) return {t,v:m.v}
  if (t === 'boss') {
    const {w,f,k,i,x,z,a,s=0,d=0} = m
    check(isInt(w,7) && isInt(f,2) && ['attack','charge','cast','jump','assist'].includes(k) &&
      isKey(i) && i.length<=100 && isInt(s,100) && isInt(d,104) &&
      Number.isFinite(x) && Math.abs(x)<=25 && Number.isFinite(z) && z>=-760 && z<=25 &&
      isInt(a,15), 'BOSS_EVENT','Событие босса отклонено')
    return {t,w,f,k,i,x,z,a,s,d}
  }
  check(seat !== 2 && DUEL.has(t) && typeof m.id === 'string' && /^[a-z0-9-]{3,19}$/.test(m.id),
    'EVENT','Недоступное действие',403)
  if (t !== 'score') return {t,id:m.id}
  check(isInt(m.i,8) && isInt(m.n,96))
  return {t,id:m.id,i:m.i,n:m.n}
}

// Ephemeral data never changes balance. Membership and seat are re-read
// for every pulse. The room creator is not a relay and need not be online.
export class Realtime {
  constructor(db) {
    this.db = db
    this.rooms = new Map()
  }
  get(wid) {
    if (!this.rooms.has(wid)) this.rooms.set(wid, {epoch:key(), players:new Map(), seq:0, events:[], touched:this.db.now()})
    return this.rooms.get(wid)
  }
  active(wid, uid) {
    const p = this.rooms.get(wid)?.players.get(uid)
    return !!p && this.db.now() - p.last < PRESENCE
  }
  lobby(wid, auth, seat) {
    const room = this.get(wid)
    const p = room.players.get(auth.uid)
    if (!p?.instance || !this.active(wid,auth.uid)) {
      room.players.set(auth.uid,{sid:auth.sid, seat, last:this.db.now()})
    }
  }
  remove(wid,uid,sid,instance) {
    const room = this.rooms.get(wid)
    const p = room?.players.get(uid)
    if (!p || (sid && p.sid !== sid) || (instance && p.instance !== instance)) return
    room.players.delete(uid)
    room.events = room.events.filter(e=>e.from !== uid)
  }
  logout(auth) {
    for (const [wid] of this.rooms) this.remove(wid, auth.uid, auth.sid)
  }
  pulse(auth, data, join) {
    const {worldId:wid, instance, events = [], pose, since=0} = data
    check(isKey(wid) && isKey(instance) && instance.length >= 12 && isInt(since,1e15))
    const m = this.db.get('SELECT m.seat,m.slot,w.version AS worldVersion,p.version FROM members m JOIN worlds w ON w.id=m.wid JOIN profiles p ON p.uid=m.uid AND p.slot=m.slot WHERE m.wid=? AND m.uid=?', wid,auth.uid)
    check(m, 'NOT_MEMBER','Доступ в этот мир закрыт',403)
    check(m.slot === auth.slot,'SLOT_CHANGED','Активный слот изменился. Войдите в мир заново',409)
    const room = this.get(wid)
    const now = this.db.now()
    const clean = pose == null ? null : message(pose,m.seat)
    check(!clean || clean.t === 's')
    check(Array.isArray(events) && events.length <= 16)
    const batch = events.map(e => {
      check(isObject(e) && isInt(e.n,1e12,1) && e.m?.t !== 's')
      return {n:e.n,m:message(e.m,m.seat)}
    })
    let self = room.players.get(auth.uid)
    if (!join && (!self?.instance || data.epoch !== room.epoch)) check(false,'REJOIN','Подключитесь снова',409)
    if (!self?.instance || self.instance !== instance || self.sid !== auth.sid) {
      check(join, 'MOVED','Этот профиль уже играет на другом устройстве',409)
      const previous = isInt(data.serial,1e12) ? data.serial : 0
      self = {seat:m.seat, sid:auth.sid, instance, ack:batch.length ? batch[0].n-1 : previous, last:now}
      room.players.set(auth.uid,self)
    }
    const cursor = data.epoch === room.epoch && since <= room.seq ? since : 0
    // Validate the entire sequence before broadcasting anything.
    let next = self.ack
    for (const e of batch) {
      if (e.n <= next) continue
      check(e.n === next+1,'SEQUENCE','Не хватает события',409)
      ++next
    }
    if (!self.limit || now >= self.limit) {self.limit = now + 1000; self.used = 0}
    check(self.used + next-self.ack <= 32,'RATE','Слишком много действий',429)
    self.used += next-self.ack
    self.last = room.touched = now
    const peers = [...room.players.entries()].filter(([,p])=>p.instance && now - p.last < PRESENCE)
    for (const e of batch) {
      if (e.n <= self.ack) continue
      self.ack = e.n
      const targets = peers.filter(([uid,p])=>uid!==auth.uid && (!DUEL.has(e.m.t) || p.seat<2))
        .map(([uid,p])=>[uid,p.instance])
      if (targets.length) room.events.push({s:++room.seq, at:now, from:auth.uid, seat:m.seat, m:e.m, targets})
    }
    if (clean) self.pose = {s:++room.seq, m:clean, seat:m.seat}
    if (room.events.length > 384) room.events.splice(0,room.events.length-384)
    return {
      epoch:room.epoch, seat:m.seat, version:m.version, worldVersion:m.worldVersion,
      players:peers.map(([,p])=>p.seat).sort(), since:room.seq, ack:self.ack,
      events:room.events.filter(e=>e.s>cursor && now-e.at<RETAIN && e.targets.some(([uid,inst])=>uid===auth.uid && inst===instance))
        .map(({s,seat,m})=>({s,seat,m})),
      poses:peers.filter(([uid,p])=>uid!==auth.uid && p.pose?.s>cursor).map(([,p])=>p.pose)
    }
  }
  maintain() {
    const now = this.db.now()
    for (const [wid,room] of this.rooms) {
      for (const [uid,p] of room.players) if (now - p.last > RETAIN) room.players.delete(uid)
      room.events = room.events.filter(e=>now-e.at<RETAIN)
      if (!room.players.size && now - room.touched > RETAIN) this.rooms.delete(wid)
    }
  }
}
