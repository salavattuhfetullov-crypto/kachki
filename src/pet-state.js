import {petCode, isSpecies, isPetCode, petInfo, EGG_AT, eggOdds} from './pet-data.js';
const nat=(n,max=1e12)=>Number.isFinite(n)&&n>0?Math.min(max,Math.floor(n)):0;
const arr=x=>Array.isArray(x)?x:[];
const idOK=id=>typeof id==='string' && /^[a-zA-Z0-9_-]{1,80}$/.test(id);
const normalized=new WeakMap();
const registry=new WeakMap();
const track=(x,max)=>Array.from({length:24},(_,i)=>nat(x?.[i],max));
const value=(fn,p)=>typeof fn==='function'?fn(p):fn;
export const isOffline=(p,opt)=>p.offline===true || !!value(opt?.offline,p);

function newId() {
  const c=globalThis.crypto;
  if (c?.randomUUID) return c.randomUUID();
  if (!c?.getRandomValues) throw new Error('Создание нового питомца недоступно на этом устройстве.');
  const b=c.getRandomValues(new Uint8Array(16));
  b[6]=(b[6]&15)|64;
  b[8]=(b[8]&63)|128;
  return Array.from(b,(n,i)=> ([4,6,8,10].includes(i)?'-':'')+n.toString(16).padStart(2,'0')).join('');
}
function createPet(species,shiny=false,level=1,locked=false) {
  return {id:newId(),species,shiny,level:Math.max(1,nat(level,100)),locked,reserved:false};
}
function savePet(row) {
  return {id:row.id,species:row.species,shiny:row.shiny===true,level:Math.max(1,nat(row.level,100)),
    locked:row.locked===true,reserved:row.reserved===true};
}
function remember(s,pet) {
  const code=petCode(pet);
  if (!s.seen.includes(code)) s.seen.push(code);
}
function insert(s,pet) {
  s.list.push(pet);
  remember(s,pet);
  registry.get(s)?.set(pet.id,s.list.length-1);
}
function setFinalPet(p,s) {
  if (nat(p.rebirth)<8 || s.raven) return;
  const raven=createPet(13);
  insert(s,raven);
  s.raven=true;
  if (s.active.length<3 && !s.active.some(id=>byId(s,id)?.species===13)) s.active.push(raven.id);
}
function current(p) {
  if (!p.pets || normalized.get(p)!==p.pets) return initPets(p);
  setFinalPet(p,p.pets);
  return p.pets;
}
function byId(s,id) {
  const map=registry.get(s);
  // Cloud responses normally replace the profile; support an in-place list update too.
  if (!map || map.size!==s.list.length || map.list!==s.list || s.list[map.get(id)]?.id!==id) {
    const next=new Map(s.list.map((o,i)=>[o.id,i]));
    next.list=s.list;
    registry.set(s,next);
    return s.list[next.get(id)];
  }
  return s.list[map.get(id)];
}
export function inUse(o,options={}) {
  if (!o || o.reserved===true || options.isReserved?.(o.id)) return true;
  const ids=value(options.reserved);
  return ids instanceof Set ? ids.has(o.id) : arr(ids).includes(o.id);
}
function sanitizeTeam(s,ids,options={}) {
  const used=new Set(), team=[];
  for(const id of arr(ids)) {
    const pet=byId(s,id);
    if (!isSpecies(pet?.species)||used.has(pet.species)||inUse(pet,options)) continue;
    used.add(pet.species);
    team.push(id);
    if (team.length===3) break;
  }
  return team;
}
export function initPets(p) {
  const x=p.pets && typeof p.pets==='object'?p.pets:{};
  const s={v:3,list:[],active:[],first:x.first===true,raven:x.raven===true,
    pity:track(x.pity,19),opens:track(x.opens),history:[],seen:[],skip:x.skip===true};
  const seen=new Set(arr(x.seen).filter(isPetCode));
  s.seen=[...seen];
  let active=x.active;
  if (Array.isArray(x.list) || x.v===3) {
    const ids=new Set();
    for(const raw of arr(x.list)) {
      if (!idOK(raw?.id)||!isSpecies(raw.species)||ids.has(raw.id)) continue;
      ids.add(raw.id);
      insert(s,savePet(raw));
    }
    for (const h of arr(x.history)) {
      if (!idOK(h?.id)||!EGG_AT(h.egg)||!isSpecies(h.species)) continue;
      s.history.push({id:h.id,egg:h.egg,species:h.species,at:nat(h.at,8640000000000000),guaranteed:h.guaranteed===true});
      if (h.egg===-1) s.first=true;
    }
  } else if (x.box && typeof x.box==='object') {
    // V2 used stacks 1..13 and 17..29. Never interpret a V3 species 17 as a shiny dog.
    const firstOf=new Map();
    for(let species=1;species<=13;species++) for(const shiny of [false,true]) {
      const old=species+(shiny?16:0), count=nat(x.box[old]);
      if (count+s.list.length>100000) throw new RangeError('Проверь старое сохранение. Слишком много питомцев для импорта.');
      for(let j=0;j<count;j++) {
        const pet=createPet(species,shiny,x.levels?.[old]??1,arr(x.locked).includes(old));
        if (!j) firstOf.set(old,pet.id);
        insert(s,pet);
      }
    }
    active=arr(x.active).map(code=>firstOf.get(code));
    if (firstOf.has(1)||firstOf.has(17)) s.first=true;
    if (firstOf.has(13)||firstOf.has(29)) s.raven=true;
  }
  s.active=sanitizeTeam(s,active);
  setFinalPet(p,s);
  p.pets=s;
  normalized.set(p,s);
  return s;
}
export function freeEgg(p) {
  return nat(p.reps)>=10 && !current(p).first;
}
export function activePets(p,options={}) {
  const s=current(p);
  return sanitizeTeam(s,s.active,options).map(id=>petCode(byId(s,id)));
}
export function teamBuff(team) {
  let power=100,money=100,precision=100,save=false;
  const types=new Set();
  for(const o of team) {
    const k=petInfo(o);
    if (!k || types.has(k.species) || o?.reserved) continue;
    types.add(k.species);
    power+=k.points;
    money+=k.money;
    precision+=k.precision;
    save ||= k.save;
    if (types.size===3) break;
  }
  return {power:Math.min(400,power)/100,money:money/100,precision:precision/100,save};
}
export function petBuff(p,options={}) {return teamBuff(activePets(p,options))}
export function petPreview(p,ids,base=1,options={}) {
  const s=current(p);
  const a=petBuff(p,options);
  const b=teamBuff(sanitizeTeam(s,ids,options).map(id=>byId(s,id)));
  const unit=Number.isFinite(base)&&base>0?base:1;
  const round=n=>Math.round(n*100)/100;
  return {before:a.power,after:b.power,base:unit,from:round(unit*a.power),to:round(unit*b.power),a,b};
}
export function teamWith(p,id,slot=-1,options={}) {
  const s=current(p),item=byId(s,id);
  if (inUse(item,options)) return null;
  const ids=sanitizeTeam(s,s.active,options);
  const old=ids.findIndex(key=>byId(s,key).species===item.species);
  if (old>=0) ids[old]=id;
  else if (ids.length<3) ids.push(id);
  else if (Number.isInteger(slot)&&slot>=0&&slot<3) ids[slot]=id;
  else return null;
  return ids;
}
export function equipPet(p,id,slot=-1,options={}) {
  if (isOffline(p,options)) return false;
  const s=current(p);
  const team=teamWith(p,id,slot,options);
  if (!team) return false;
  s.active=team;
  return true;
}
export function unequipPet(p,id,options={}) {
  if(isOffline(p,options)) return false;
  const s=current(p);
  if(!s.active.includes(id)||inUse(byId(s,id),options)) return false;
  s.active=s.active.filter(x=>x!==id);
  return true;
}
export function bestPets(p,options={}) {
  const s=current(p);
  const best=new Map();
  for(const item of s.list) {
    if (inUse(item,options)) continue;
    const k=petInfo(item);
    const score=k.points*100000+(k.money+k.precision+24*Number(k.save))*1000+item.level*2+Number(s.active.includes(item.id));
    if (!best.has(k.species)||score>best.get(k.species).score) best.set(k.species,{score,id:item.id});
  }
  return [...best.values()].sort((a,b)=>b.score-a.score).slice(0,3).map(o=>o.id);
}
export function equipBest(p,options={}) {
  if(isOffline(p,options)) return false;
  const s=current(p),next=bestPets(p,options);
  if (next.length===s.active.length&&next.every(id=>s.active.includes(id))) return false;
  s.active=next;
  return true;
}
export function lockPet(p,id,locked,options={}) {
  if(isOffline(p,options)||typeof locked!=='boolean') return false;
  const item=byId(current(p),id);
  if (inUse(item,options)||item.locked===locked) return false;
  item.locked=locked;
  return true;
}
export function mergePreview(p,id,options={}) {
  const s=current(p),a=byId(s,id);
  if (inUse(a,options)||a.locked||a.shiny) return null;
  const others=s.list.filter(o=>o.id!==id&&o.species===a.species&&!o.locked&&!o.shiny&&!inUse(o,options))
    .sort((x,y)=>Number(s.active.includes(x.id))-Number(s.active.includes(y.id))||x.level-y.level);
  if (others.length<2) return null;
  const group=[a,others[0],others[1]];
  return {ids:group.map(o=>o.id),species:a.species,level:Math.max(...group.map(o=>o.level)),shiny:true,
    replace:group.some(o=>s.active.includes(o.id))};
}
export function mergePets(p,ids,options={}) {
  if (isOffline(p,options)||!Array.isArray(ids)||ids.length!==3||new Set(ids).size!==3) return null;
  const s=current(p),parts=ids.map(id=>byId(s,id));
  if (parts.some(o=>inUse(o,options)||o.locked||o.shiny||o.species!==parts[0]?.species)) return null;
  const result=createPet(parts[0].species,true,Math.max(...parts.map(o=>o.level)));
  s.list=s.list.filter(o=>!ids.includes(o.id));
  registry.delete(s);
  s.active=s.active.map(id=>ids.includes(id)?result.id:id);
  insert(s,result);
  return result;
}
function trialWins(p,world) {
  // One non-transferable opening per completed boss phase. Previous chapters are already clear.
  return Math.max(nat(p.rebirth)>world?3:0,nat(p.bosses?.[world],3))+
    Number(p.route?.[world]?.mini===true)+Number(p.quests?.[world]===3);
}
export function getEgg(p,index,options={}) {
  const egg=EGG_AT(index);
  if (!egg) return null;
  const s=current(p);
  const {world,currency,price}=egg;
  const free=index===-1;
  const allowedWorld=world<=Math.max(nat(p.stage,7),nat(p.rebirth,7));
  const pity=free?0:s.pity[index],opens=free?Number(s.first):s.opens[index];
  const balance=free?Number(freeEgg(p)):currency==='trial'?Math.max(0,trialWins(p,world)-opens):nat(p[currency]);
  const funded=free?balance:Math.floor(balance/price);
  let reason='';
  if (isOffline(p,options)) reason='Нет связи. Дождись синхронизации.';
  else if (!allowedWorld) reason='Открой мир '+(world+1);
  else if (free && s.first) reason='Подарок уже получен';
  else if (free && !balance) reason='Сделай 10 повторов · '+nat(p.reps,10)+'/10';
  else if (!funded && currency==='trial') reason='Заверши испытание в этом мире';
  else if (!funded) reason='Не хватает '+(price-balance)+(currency==='coins'?' монет':' кубков');
  return {...egg,odds:eggOdds(index,pity),pity,opens,guaranteed:pity===19,ready:!reason,
    balance,reason,triple:!reason&&funded>=3,available:reason?0:funded};
}
function randomSpecies(odds,rng) {
  const n=rng();
  if (!Number.isFinite(n)||n<0||n>=1) throw new RangeError('Число вне диапазона');
  let ticket=Math.floor(n*100);
  for (const [id,pct] of odds) {
    ticket-=pct;
    if (ticket<0) return id;
  }
  throw new RangeError('Проверь сумму шансов яйца');
}
export function hatchPets(p,index,quantity=1,options={}) {
  if(quantity!==1&&quantity!==3) return [];
  const egg=getEgg(p,index,options);
  if(!egg?.ready||egg.available<quantity) return [];
  const s=current(p),free=index===-1;
  const batch=[],events=[];
  let dry=egg.pity;
  // Stage every roll before spending. A guarantee may trigger in the middle of a triple.
  for(let n=0;n<quantity;n++) {
    const species=free?1:randomSpecies(eggOdds(index,dry),options.rng||Math.random);
    const pet=createPet(species);
    batch.push(pet);
    events.push({id:pet.id,egg:index,species,at:Date.now(),guaranteed:dry===19});
    dry=petInfo(pet).rank>=3?0:dry+1;
  }
  if (free) s.first=true;
  else {
    if (egg.currency!=='trial') p[egg.currency]-=egg.price*quantity;
    s.pity[index]=dry;
    s.opens[index]+=quantity;
  }
  for(const item of batch) insert(s,item);
  s.history.unshift(...events.reverse());
  return batch;
}
export function hatchPet(p,index,options={}) {
  return hatchPets(p,index,1,options)[0]||null;
}
export function giftPet(p,id,options={}) {
  if (isOffline(p,options)) return null;
  const s=current(p),pet=byId(s,id);
  if (inUse(pet,options)||pet.locked||s.active.includes(id)) return null;
  const estimate=petPreview(p,s.active,value(options.base,p),options);
  return {...pet,...petInfo(pet),before:estimate.from,after:estimate.to,beforeMult:estimate.before,afterMult:estimate.after};
}
// Carry in hundredths when callers accumulate many identical integer hits.
// Existing game rules have their own accumulator and should only read petBuff(p).power.
export function petGain(p,base,count=1,carry=0) {
  const n=nat(count);
  const hundredths=Math.round(100*petBuff(p).power);
  const raw=nat(base)*n*hundredths+nat(carry,99);
  return {gain:Math.floor(raw/100),carry:raw%100};
}
