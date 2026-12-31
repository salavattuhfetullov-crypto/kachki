import { check, isKey, key, code } from './store.mjs'

const prices={forge:3,station:5,road:8}
const buildings={forge:'кузницы',station:'станции',road:'дороги'}
const steps=['armor','shield','strike']
const moves=['Снятие брони','Удержание щита','Финальный удар']
const hall=()=>({metal:0,trophies:0,forge:0,station:0,road:0})
const boss=round=>({round,hp:3,maxHp:3,phase:'armor',contributors:[],slots:{}})
const relay=round=>({round,step:0,contributors:[]})
const permitted=x=>check(x,'NOT_MEMBER','Ты не состоишь в этом мире',403)
const owner=x=>check(x,'OWNER_ONLY','Это может сделать только владелец мира',403)
const privacy=x=>check(['private','invite'].includes(x),'PRIVACY','Выбери доступ по коду или закрытый мир')
const shifted=()=>check(false,'WORLD_CHANGED','Зал изменился. Обнови его и повтори действие',409)
function displayName(x) {
  const name=typeof x==='string'?x.normalize('NFKC').trim().replace(/ +/g,' '):''
  check(/^[а-яёa-z0-9 _!.,«»()'’:-]{1,36}$/i.test(name) && /[а-яёa-z0-9]/i.test(name),'INVALID_WORLD','Назови мир. До 36 букв и цифр')
  return name
}
const stamp = (wid,uid,seat,slot,now)=>[wid,uid,seat,slot,now,now]
export class Worlds {
  constructor(db,profiles,gifts,realtime) {
    Object.assign(this,{db,profiles,gifts,realtime})
  }
  newCode() {
    let candidate
    do {candidate=code()} while(this.db.get('SELECT 1 FROM worlds WHERE code=?',candidate))
    return candidate
  }
  log(wid,uid,text) {
    this.db.run('INSERT INTO journal(wid,uid,at,text) VALUES(?,?,?,?)',wid,uid,this.db.now(),text)
    this.db.run('UPDATE worlds SET version=version+1 WHERE id=?',wid)
  }
  member(auth,wid,checkSlot=false) {
    check(isKey(wid))
    const row=this.db.get('SELECT w.*,m.uid,m.seat,m.slot,m.visited FROM worlds w JOIN members m ON w.id=m.wid WHERE w.id=? AND m.uid=?',wid,auth.uid)
    permitted(row)
    if(checkSlot) check(row.slot===auth.slot,'SLOT_CHANGED','Войди в мир с текущим слотом заново',409)
    return row
  }
  currentBoss(row) {
    const b=JSON.parse(row.boss)
    return !b.hp && this.db.now()>=b.readyAt ? boss(b.round+1) : b
  }
  view(auth,wid) {
    const row=this.member(auth,wid)
    const members=this.db.all("SELECT m.uid AS id,u.name,m.seat,m.visited AS lastVisit,json_extract(p.body,'$.stage') AS stage,json_extract(p.body,'$.best') AS best FROM members m JOIN users u ON u.id=m.uid JOIN profiles p ON p.uid=m.uid AND p.slot=m.slot WHERE m.wid=? ORDER BY m.seat",wid)
    for (const m of members) {
      m.role=m.id===row.owner?'owner':'member'
      m.online=this.realtime.active(wid,m.id)
    }
    const self=members.find(x=>x.id===auth.uid)
    const log=this.db.all('SELECT j.at,u.name,j.text FROM journal j JOIN users u ON u.id=j.uid WHERE j.wid=? ORDER BY j.seq DESC LIMIT 30',wid)
    const ghost=this.db.get('SELECT u.name,r.stage,r.seconds,r.trace FROM races r JOIN members m ON m.uid=r.uid AND m.wid=r.wid AND m.slot=r.slot JOIN users u ON u.id=r.uid WHERE r.wid=? ORDER BY r.stage<>?,r.uid=?,r.seconds,r.recorded LIMIT 1',wid,self.stage,auth.uid)
    if(ghost)ghost.trace=JSON.parse(ghost.trace)
    const current=this.currentBoss(row)
    delete current.slots
    return {
      id:wid, name:row.name, ownerId:row.owner, code:row.privacy==='invite'?row.code:'',
      privacy:row.privacy,version:row.version,seat:row.seat,role:self.role,lastVisit:row.visited,
      stage:self.stage,members,online:members.filter(x=>x.online).length,
      hall:JSON.parse(row.hall),relay:JSON.parse(row.relay),boss:current,ghost:ghost||null,log
    }
  }
  list(auth) {
    return this.db.all('SELECT wid FROM members WHERE uid=? ORDER BY visited DESC,rowid DESC',auth.uid)
      .map(x=>this.view(auth,x.wid))
  }
  admit(auth,wid,seat) {
    check(this.db.get('SELECT COUNT(*) AS n FROM members WHERE uid=?',auth.uid).n<30,
      'WORLD_LIMIT','В профиле уже 30 миров',409)
    this.db.run('INSERT INTO members(wid,uid,seat,slot,joined,visited) VALUES(?,?,?,?,?,?)',
      ...stamp(wid,auth.uid,seat,auth.slot,this.db.now()))
  }
  create(auth,data) {
    const name=displayName(data.name)
    privacy(data.privacy)
    const id=key('w_')
    this.db.run('INSERT INTO worlds(id,owner,name,code,privacy,version,created,hall,boss,relay) VALUES(?,?,?,?,?,0,?,?,?,?)',
      id,auth.uid,name,this.newCode(),data.privacy,this.db.now(),
      JSON.stringify(hall()),JSON.stringify(boss(1)),JSON.stringify(relay(1)))
    this.admit(auth,id,0)
    this.log(id,auth.uid,'Создание общего зала')
    return {worldId:id}
  }
  enter(auth,data) {
    check(typeof data.ref==='string' && data.ref.length<=100)
    const ref=data.ref.trim(), invite=ref.toUpperCase().replace(/[\s-]/g,'')
    const byId=ref.startsWith('w_')
    const row=byId
      ? this.db.get('SELECT id FROM worlds WHERE id=? AND EXISTS(SELECT 1 FROM members WHERE wid=worlds.id AND uid=?)',ref,auth.uid)
      : this.db.get("SELECT id FROM worlds WHERE code=? AND privacy='invite'",invite)
    check(row,'BAD_INVITE','Проверь код. Возможно, приглашение отозвано',404)
    const wid=row.id
    const members=this.db.all('SELECT uid,seat FROM members WHERE wid=?',wid)
    const member=members.find(x=>x.uid===auth.uid)
    if(!member) {
      check(!byId)
      check(members.length<3,'FULL','В мире уже три участника',409)
      const seat=[1,2].find(i=>!members.some(x=>x.seat===i))
      this.admit(auth,wid,seat)
      this.log(wid,auth.uid,'Вступление в мир')
    } else {
      this.db.run('UPDATE members SET slot=?,visited=? WHERE wid=? AND uid=?',auth.slot,this.db.now(),wid,auth.uid)
    }
    return {worldId:wid}
  }
  admin(auth,data,action) {
    const wid=data.worldId
    const row=this.member(auth,wid)
    owner(row.owner===auth.uid)
    if(action==='kick') {
      const uid=data.userId
      check(isKey(uid) && uid!==auth.uid,'INVALID_PLAYER','Выбери другого участника')
      permitted(this.db.get('SELECT 1 FROM members WHERE wid=? AND uid=?',wid,uid))
      this.gifts.removed(wid,uid)
      this.db.run('DELETE FROM members WHERE wid=? AND uid=?',wid,uid)
      // Old invitations cannot be used to circumvent a removal.
      this.log(wid,auth.uid,'Состав участников обновлён. Код приглашения изменён')
    } else if (action==='privacy') {
      privacy(data.privacy)
      this.log(wid,auth.uid,data.privacy==='invite'?'Открыт вход по новому коду':'Вход по приглашению закрыт')
    } else this.log(wid,auth.uid,'Приглашение отозвано')
    this.db.run('UPDATE worlds SET code=?,privacy=? WHERE id=?',this.newCode(),action==='privacy'?data.privacy:row.privacy,wid)
    return {worldId:wid}
  }
  afterSave(auth,wid) {
    if(!wid)return
    this.member(auth,wid,true)
    const {uid,slot}=auth
    const p=this.profiles.read(uid,slot)
    const flag=p.route?.[Math.min(7,p.stage)]?.flag||0
    const prior=this.db.get('SELECT stage,flag FROM checkpoints WHERE wid=? AND uid=? AND slot=?',wid,uid,slot)
    if(prior?.stage===p.stage && prior.flag===flag)return
    this.db.run('INSERT INTO checkpoints(wid,uid,slot,stage,flag) VALUES(?,?,?,?,?) ON CONFLICT(wid,uid,slot) DO UPDATE SET stage=excluded.stage,flag=excluded.flag',wid,uid,slot,p.stage,flag)
    if(flag && prior?.flag!==flag) this.log(wid,uid,'Пройден этап '+(Math.min(7,p.stage)*5+flag))
    else if(prior && prior.stage<p.stage) this.log(wid,uid,'Переход в новую главу')
  }
  record(auth,data) {
    const {worldId:wid,trace,seconds}=data
    this.member(auth,wid,true)
    check(Number.isFinite(seconds) && seconds>0 && seconds<=86400 &&
      Array.isArray(trace) && trace.length>=2 && trace.length<=64 &&
      trace.every(q=>Array.isArray(q) && q.length===2 && q.every(Number.isFinite) &&
        Math.abs(q[0])<=24 && q[1]>=-750 && q[1]<=23),'TRACE','Проверь маршрут и время забега')
    const {uid,slot}=auth
    const stage=this.profiles.read(uid,slot).stage
    const prev=this.db.get('SELECT seconds FROM races WHERE wid=? AND uid=? AND slot=? AND stage=?',wid,uid,slot,stage)
    if (!prev || seconds<prev.seconds) {
      this.db.run('INSERT INTO races(wid,uid,slot,stage,seconds,trace,recorded) VALUES(?,?,?,?,?,?,?) ON CONFLICT(wid,uid,slot,stage) DO UPDATE SET seconds=excluded.seconds,trace=excluded.trace,recorded=excluded.recorded',
        wid,uid,slot,stage,seconds,JSON.stringify(trace),this.db.now())
      this.log(wid,uid,'Новый личный рекорд забега · '+seconds.toFixed(2).replace('.',',')+' с')
    }
    return {worldId:wid}
  }
  contribute(auth,data) {
    const {worldId:wid,kind}=data
    const {uid,slot}=auth
    const row=this.member(auth,wid,true)
    check(typeof kind==='string')
    const h=JSON.parse(row.hall),b=this.currentBoss(row),r=JSON.parse(row.relay)
    let text
    if(kind==='metal') {
      const p=JSON.parse(this.profiles.expect(auth,data).body)
      const n=Math.min(5,p.metal)
      check(n>0,'NO_METAL','Сначала заработай металл',409)
      p.metal-=n
      h.metal+=n
      this.profiles.write(uid,slot,p)
      text='Вклад в общий зал · '+n+' металла'
    } else if(Object.hasOwn(prices,kind)) {
      if(data.expected!==undefined && data.expected!==h[kind]) shifted()
      check(h[kind]<3,'MAX_LEVEL','Постройка уже готова',409)
      check(h.metal>=prices[kind],'NO_METAL','Не хватает металла в общем зале',409)
      h.metal-=prices[kind]
      h[kind]++
      text='Улучшение '+buildings[kind]+' · уровень '+h[kind]
    } else if(kind==='relay') {
      if(!r.contributors.includes(uid))r.contributors.push(uid)
      r.step++
      text='Этап эстафеты '+r.step+' из 3'
      if(r.step===3) {
        h.trophies++
        text='Эстафета завершена · зал получает кубок'
        Object.assign(r,relay(r.round+1))
      }
    } else {
      check(steps.includes(kind))
      check(b.hp>0,'COOLDOWN','Следующий босс появится через 30 секунд',409)
      if(kind!==b.phase || (data.round!==undefined && data.round!==b.round)) shifted()
      if(!b.contributors.includes(uid)) {
        b.contributors.push(uid)
        b.slots[uid]=slot
      }
      text=moves[steps.indexOf(kind)]
      b.hp--
      b.phase=steps[3-b.hp]||'done'
      if(!b.hp) {
        b.readyAt=this.db.now()+30000
        for(const participant of b.contributors) {
          if(!this.db.get('SELECT 1 FROM members WHERE uid=? AND wid=?',participant,wid)) continue
          const save=b.slots[participant]
          const p=this.profiles.read(participant,save)
          this.profiles.award(participant,save,'group:'+wid+':'+b.round,15)
          p.metal=Math.min(1e12,p.metal+15)
          p.trophies=Math.min(1e12,p.trophies+1)
          this.profiles.write(participant,save,p)
        }
        h.trophies++
        text='Общий босс побеждён · за вклад 15 металла и кубок'
      }
    }
    this.db.run('UPDATE worlds SET hall=?,relay=?,boss=? WHERE id=?',JSON.stringify(h),JSON.stringify(r),JSON.stringify(b),wid)
    this.log(wid,uid,text)
    return {worldId:wid}
  }
}
