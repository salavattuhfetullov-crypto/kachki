import { check, isKey, key } from './store.mjs'
import { petCode } from '../src/pet-data.js'

const lifetime = 48*60*60*1000
const states = {accept:'accepted',decline:'declined',cancel:'cancelled'}
const joined = 'SELECT g.*,a.name AS fromName,b.name AS toName FROM gifts g JOIN users a ON a.id=g.sender JOIN users b ON b.id=g.recipient '
function receipt(row) {
  return {
    id:row.id,receipt:row.receipt,worldId:row.wid,petId:row.pet_id,pet:JSON.parse(row.pet),
    from:{id:row.sender,name:row.fromName},to:{id:row.recipient,name:row.toName},
    status:row.status,createdAt:row.created,expiresAt:row.expires,closedAt:row.closed
  }
}
function allowed(ok) {
  check(ok,'GIFT_UNAVAILABLE','Предложение не найдено или недоступно',404)
}

export class Gifts {
  constructor(db,profiles) {
    this.db=db
    this.profiles=profiles
  }
  get({uid},id) {
    const row=this.db.get(joined+'WHERE g.id=? AND (g.sender=? OR g.recipient=?)',id,uid,uid)
    allowed(row)
    return receipt(row)
  }
  inbox({uid}) {
    return this.db.all(joined+"WHERE g.sender=? OR g.recipient=? ORDER BY (g.status='pending') DESC,g.created DESC,g.rowid DESC LIMIT 200",uid,uid).map(receipt)
  }
  // The pending row is the reservation. Don't maintain a second mutable bit.
  // Expiration runs before request processing, independently from client clocks.
  expire() {
    const rows=this.db.all("SELECT * FROM gifts WHERE status='pending' AND expires<=?",this.db.now())
    if(rows.length) this.db.transaction(()=>{for(const r of rows)this.close(r,'expired')})
  }
  removed(wid,uid) {
    for(const row of this.db.all("SELECT * FROM gifts WHERE status='pending' AND wid=? AND (sender=? OR recipient=?)",wid,uid,uid))
      this.close(row,'cancelled')
  }
  offer(auth,data) {
    const {uid,slot}=auth
    const {worldId,petId,to}=data
    check(isKey(worldId) && isKey(petId) && isKey(to) && to!==uid)
    const members=this.db.all('SELECT uid,slot FROM members WHERE wid=?',worldId)
    const member=members.find(x=>x.uid===to)
    check(member && members.some(x=>x.uid===uid && x.slot===slot),'NOT_MEMBER','Нужны два участника одного мира',403)
    const row=this.profiles.expect(auth,data)
    const p=JSON.parse(row.body)
    const pet=p.pets.list.find(x=>x.id===petId)
    const record=this.db.get('SELECT * FROM copies WHERE id=? AND uid=? AND slot=? AND retired=0',petId,uid,slot)
    check(pet && record,'NOT_OWNER','Выбери своего питомца',403)
    check(!record.locked && !pet.locked,'LOCKED','Сначала сними защиту с питомца',409)
    check(!p.pets.active.includes(petId),'EQUIPPED','Сначала убери питомца из отряда',409)
    check(!this.db.get("SELECT 1 FROM gifts WHERE pet_id=? AND status='pending'",petId),
      'RESERVED','Этот питомец уже ждёт передачи',409)
    for (const id of [uid,to]) {
      const n=this.db.get("SELECT COUNT(*) AS n FROM gifts WHERE status='pending' AND (sender=? OR recipient=?)",id,id).n
      check(n<40,'TOO_MANY_GIFTS','Сначала закройте предыдущие предложения',409)
    }
    const now=this.db.now(), id=key('g_')
    this.db.run("INSERT INTO gifts(id,receipt,wid,pet_id,pet,sender,sender_slot,recipient,recipient_slot,status,created,expires) VALUES(?,?,?,?,?,?,?,?,?,'pending',?,?)",
      id,key('R-'),worldId,petId,JSON.stringify({...pet,reserved:false}),uid,slot,to,member.slot,now,now+lifetime)
    this.profiles.bump(uid,slot)
    return {giftId:id}
  }
  respond(auth,{id,action}) {
    check(isKey(id) && typeof action==='string' && Object.hasOwn(states,action))
    const row=this.db.get('SELECT * FROM gifts WHERE id=?',id)
    const sender=action==='cancel'
    allowed(row && (sender ? row.sender===auth.uid : row.recipient===auth.uid))
    const status=states[action]
    if(row.status!==status) {
      check(row.status==='pending','GIFT_CLOSED','Предложение уже закрыто. Обнови входящие',409)
      check(row.expires>this.db.now(),'EXPIRED','Срок предложения истёк',409)
      check(auth.slot===(sender?row.sender_slot:row.recipient_slot),
        'WRONG_SLOT','Вернись к слоту, в котором был оформлен подарок',409)
      this.close(row,status)
    }
    return {giftId:id}
  }
  // Called only inside the same transaction as the reply, expiry or kick.
  close(row,status) {
    const {sender:a,sender_slot:sa,recipient:b,recipient_slot:sb,pet_id:id}=row
    const state=this.db.get('SELECT status FROM gifts WHERE id=?',row.id)
    check(state.status==='pending','GIFT_CLOSED','Подарок уже закрыт',409)
    if (status==='accepted') {
      const count=this.db.get('SELECT COUNT(*) AS n FROM members WHERE wid=? AND uid IN (?,?)',row.wid,a,b)
      check(count.n===2,'NOT_MEMBER','Оба игрока должны быть участниками этого мира',403)
      const pet=this.db.get('SELECT * FROM copies WHERE id=? AND uid=? AND slot=? AND retired=0 AND locked=0',id,a,sa)
      const before=this.profiles.read(a,sa)
      const after=this.profiles.read(b,sb)
      const item=before.pets.list.find(x=>x.id===id)
      check(pet && item && !item.locked && !before.pets.active.includes(id) && !after.pets.list.some(x=>x.id===id),
        'NOT_OWNER','Проверь владельца этой копии',409)
      check(after.pets.list.length<4096,'NO_SPACE','Нет места в коллекции',409)
      before.pets.list=before.pets.list.filter(x=>x.id!==id)
      after.pets.list.push({...item,reserved:false})
      if(!after.pets.seen.includes(petCode(item))) after.pets.seen.push(petCode(item))
      this.db.run('UPDATE copies SET uid=?,slot=? WHERE id=? AND uid=? AND slot=? AND retired=0',b,sb,id,a,sa)
      this.profiles.write(a,sa,before)
      this.profiles.write(b,sb,after)
    } else this.profiles.bump(a,sa)
    this.db.run("UPDATE gifts SET status=?,closed=? WHERE id=? AND status='pending'",status,this.db.now(),row.id)
  }
}
