import { randomInt } from 'node:crypto'
import { check, isInt, isObject } from './store.mjs'
import { normalize, validateProgress } from './progress.mjs'
import { initPets, hatchPets, mergePets, petBuff, getEgg } from '../src/pet-state.js'
import { isSpecies } from '../src/pet-data.js'

const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const checkInventory = value => check(value,'INVENTORY','Коллекция изменилась. Загрузи актуальное сохранение',409)
function bounded(raw) {
  const size=new TextEncoder().encode(raw).byteLength
  check(size<=480*1024,'TOO_LARGE','Сохранение превышает допустимый размер',413)
  return raw
}
function pets(p, prior=null) {
  const source=p.pets
  const list=source.list || []
  const active=source.active || []
  checkInventory(Array.isArray(list) && list.length<=4096 && Array.isArray(active) && active.length<=3)
  if (source.box) {
    checkInventory(!prior && (isObject(source.box) || (Array.isArray(source.box) && source.box.length<=30)))
    let total=0
    for(const n of Object.values(source.box)) {
      checkInventory(isInt(n,4096))
      total+=n
    }
    checkInventory(total<=4096)
  }
  for(const pet of list) {
    checkInventory(isObject(pet) && typeof pet.id==='string' && /^[a-zA-Z0-9_-]{1,80}$/.test(pet.id) &&
      isSpecies(pet.species) && isInt(pet.level??1,100,1))
    if (prior?.reserved.includes(pet.id)) {
      check(!pet.locked && !active.includes(pet.id),'RESERVED','Этот питомец ожидает передачи',409)
      pet.reserved=true
    } else pet.reserved=false
  }
  if(prior) {
    checkInventory(!prior.pets.raven || source.raven===true)
    checkInventory(source.v===3 && typeof source.first==='boolean')
  }
  const normalized=initPets(p)
  if (Array.isArray(source.list)) {
    checkInventory(list.length===new Set(list.map(x=>x.id)).size)
    checkInventory(active.every((x,i)=>normalized.active[i]===x))
  }
  return normalized
}

export class Profiles {
  constructor(db,rules) {
    this.db=db
    this.rules=rules
  }
  create(uid,slot) {
    const p=normalize({})
    initPets(p)
    const now=this.db.now()
    this.db.run('INSERT INTO profiles(uid,slot,body,updated,last_training) VALUES(?,?,?,?,?)',uid,slot,JSON.stringify(p),now,now)
  }
  row(uid,slot) {
    const r=this.db.get('SELECT * FROM profiles WHERE uid=? AND slot=?',uid,slot)
    check(r,'NO_PROFILE','Сохранение не найдено',404)
    return r
  }
  read(uid,slot) {return JSON.parse(this.row(uid,slot).body)}
  reserved(uid,slot) {
    return this.db.all("SELECT pet_id FROM gifts WHERE sender=? AND sender_slot=? AND status='pending'",uid,slot).map(x=>x.pet_id)
  }
  view({uid,slot,name}) {
    const r=this.row(uid,slot)
    const profile=JSON.parse(r.body)
    const reserved=this.reserved(uid,slot)
    const ids=new Set(reserved)
    for (const pet of profile.pets.list) pet.reserved=ids.has(pet.id)
    const imported=!!this.db.get('SELECT 1 FROM imports WHERE uid=?',uid)
    return {user:{id:uid,name},profile,slot,imported,reserved,version:r.version,buff:petBuff(profile)}
  }
  expect(auth,data) {
    const row=this.row(auth.uid,auth.slot)
    check(data.slot===auth.slot && data.version===row.version,'CONFLICT','Есть более новое сохранение. Сначала загрузи его',409)
    return row
  }
  write(uid,slot,p,credit) {
    // Reservation state belongs to the pending offer, never a saved flag.
    // A profile may have been saved between offering and cancelling a gift.
    for (const pet of p.pets.list) pet.reserved=false
    const raw=bounded(JSON.stringify(p))
    if(credit===undefined) {
      this.db.run('UPDATE profiles SET body=?,version=version+1,updated=? WHERE uid=? AND slot=?',raw,this.db.now(),uid,slot)
    } else {
      const now=this.db.now()
      this.db.run('UPDATE profiles SET body=?,version=version+1,updated=?,training_credit=?,last_training=? WHERE uid=? AND slot=?',
        raw,now,credit,now,uid,slot)
    }
  }
  bump(uid,slot) {
    this.db.run('UPDATE profiles SET version=version+1,updated=? WHERE uid=? AND slot=?',this.db.now(),uid,slot)
  }
  insert(uid,slot,pet) {
    checkInventory(!this.db.get('SELECT 1 FROM copies WHERE id=?',pet.id))
    this.db.run('INSERT INTO copies(id,uid,slot,created,species,shiny,level,locked) VALUES(?,?,?,?,?,?,?,?)',
      pet.id,uid,slot,this.db.now(),pet.species,+pet.shiny,pet.level,+pet.locked)
  }
  award(uid,slot,source,value) {
    check(!this.db.get('SELECT 1 FROM rewards WHERE uid=? AND slot=? AND source=?',uid,slot,source),
      'DUPLICATE_REWARD','Эта награда уже выдана',409)
    this.db.run('INSERT INTO rewards(uid,slot,source,value,at) VALUES(?,?,?,?,?)',uid,slot,source,value,this.db.now())
  }
  backup({uid}) {
    const record=this.db.get('SELECT backup FROM imports WHERE uid=?',uid)
    return record?JSON.parse(record.backup):null
  }
  useSlot({sid,uid},{target}) {
    check(isInt(target,1))
    this.db.run('UPDATE sessions SET slot=? WHERE sid=?',target,sid)
    this.db.run('UPDATE users SET last_slot=? WHERE id=?',target,uid)
    return {slot:target}
  }
  import(auth,data) {
    const {uid,slot}=auth
    check(slot===0 && !this.db.get('SELECT 1 FROM imports WHERE uid=?',uid),'IMPORTED','Импорт доступен один раз в основной слот',409)
    const row=this.expect(auth,data)
    const orig=JSON.parse(row.body)
    check(!row.version || (!orig.reps && !orig.power && !orig.best && !orig.rebirth && !orig.coins &&
      !orig.trophies && !orig.metal && !orig.duels && !orig.pets.list.length && !orig.pets.first &&
      !orig.claimed.length && !orig.claims.length && !orig.missions.length &&
      !this.db.get('SELECT 1 FROM rewards WHERE uid=? AND slot=0',uid) &&
      !this.db.get('SELECT 1 FROM gifts WHERE sender=? OR recipient=?',uid,uid)),
      'NOT_EMPTY','Импорт в непустой профиль невозможен',409)
    const p=normalize(data.profile,true)
    const parsed=pets(p)
    const backup=bounded(JSON.stringify(data.profile))
    this.db.run('INSERT INTO imports(uid,imported_at,backup) VALUES(?,?,?)',uid,this.db.now(),backup)
    for(const pet of parsed.list) this.insert(uid,slot,pet)
    this.write(uid,slot,p)
    return {}
  }
  merge(auth,data) {
    const {uid,slot}=auth
    const {ids}=data
    check(Array.isArray(ids) && ids.length===3 && ids.every(x=>typeof x==='string'))
    const row=this.expect(auth,data)
    const prev=JSON.parse(row.body)
    const next=structuredClone(prev)
    const pet=mergePets(next,ids,{reserved:this.reserved(uid,slot)})
    check(pet,'MERGE','Выбери три одинаковые незащищённые копии без резерва',409)
    this.inventory(auth,prev,next)
    this.write(uid,slot,next)
    return {pet}
  }
  hatch(auth,data) {
    const {uid,slot}=auth
    const {index,count}=data
    check(isInt(index,23,-1) && (count===1||count===3))
    const row=this.expect(auth,data)
    const p=JSON.parse(row.body)
    const egg=getEgg(p,index)
    check(egg && egg.ready && egg.available>=count,'EGG',egg?.reason || 'Недостаточно ресурсов для открытия',409)
    checkInventory(p.pets.list.length+count<=4096 && p.pets.history.length+count<=4096)
    const batch=hatchPets(p,index,count,{rng:()=>randomInt(0,1000000)/1000000})
    checkInventory(batch.length===count)
    for (const pet of batch) this.insert(uid,slot,pet)
    for (const event of p.pets.history.slice(0,count)) event.at=this.db.now()
    this.write(uid,slot,p)
    return {pets:batch}
  }
  inventory(auth,before,after) {
    const {uid,slot}=auth
    const prior=before.pets
    const reserved=this.reserved(uid,slot)
    const next=pets(after,{pets:prior,reserved})
    for (const k of ['first','opens','pity','history']) checkInventory(same(next[k],prior[k]))
    const old=new Map(prior.list.map(x=>[x.id,x]))
    const current=new Map(next.list.map(x=>[x.id,x]))
    // SQL ownership is independent from IDs in the request, including copies
    // consumed by a merge and those that have left this account.
    for (const x of prior.list) {
      const pet=current.get(x.id)
      if (!pet) continue
      checkInventory(pet.species===x.species && pet.shiny===x.shiny && pet.level===x.level)
      if (pet.locked!==x.locked) {
        checkInventory(!reserved.includes(x.id))
        this.db.run('UPDATE copies SET locked=? WHERE id=? AND uid=? AND slot=? AND retired=0',+pet.locked,x.id,uid,slot)
      }
    }
    const removed=prior.list.filter(x=>!current.has(x.id))
    const added=next.list.filter(x=>!old.has(x.id))
    const born=added.filter(x=>!x.shiny)
    const ravens=Number(after.rebirth===8 && !prior.raven)
    checkInventory(next.raven===!!(prior.raven||ravens) && born.length===ravens &&
      born.every(x=>x.species===13 && x.level===1))
    const merges=added.filter(x=>x.shiny).sort((a,b)=>b.level-a.level)
    checkInventory(removed.length===merges.length*3)
    const stock=new Map()
    for (const pet of removed) {
      checkInventory(!pet.locked && !pet.shiny && !reserved.includes(pet.id))
      if(!stock.has(pet.species)) stock.set(pet.species,[])
      stock.get(pet.species).push(pet)
    }
    for (const stack of stock.values()) stack.sort((a,b)=>a.level-b.level)
    for (const shiny of merges) {
      const stack=stock.get(shiny.species)
      checkInventory(stack?.length>=3 && stack.pop().level===shiny.level)
      stack.splice(0,2)
    }
    if (added.length||removed.length) {
      for (const x of removed) {
        checkInventory(this.db.get('SELECT 1 FROM copies WHERE id=? AND uid=? AND slot=? AND retired=0 AND locked=0',x.id,uid,slot))
        this.db.run('UPDATE copies SET retired=1 WHERE id=?',x.id)
      }
      for (const x of added) this.insert(uid,slot,x)
    }
    // Never let a client rewrite its discovery log by sending only a partial list.
    const extra=added.map(x=>x.species+(x.shiny?64:0))
    next.seen=[...new Set([...prior.seen,...extra])]
  }
  save(auth,data) {
    const {uid,slot}=auth
    const row=this.expect(auth,data)
    const prev=JSON.parse(row.body)
    const p=normalize(data.profile)
    this.inventory(auth,prev,p)
    const now=this.db.now()
    const {credit,earned,trophiesDue}=validateProgress(prev,p,row,now,this.rules)
    for(const x of earned) this.award(uid,slot,x.source,x.value)
    if(trophiesDue) {
      const due=this.db.all("SELECT source FROM rewards WHERE uid=? AND slot=? AND source LIKE 'personal-boss:%' AND value=0 ORDER BY at,source",uid,slot)
      check(trophiesDue<=due.length,'REWARD','Эти кубки уже были выданы',409)
      for(const entry of due.slice(0,trophiesDue))
        this.db.run('UPDATE rewards SET value=1 WHERE uid=? AND slot=? AND source=?',uid,slot,entry.source)
    }
    this.write(uid,slot,p,credit)
    return {}
  }
}
