import {petInfo} from './pet-data.js';
import {clean} from './rules.js';
import {once,same,ready,seatOf,inspectPet,identity,list,unfasten,canRespond} from './social-core.js';

export function required(ok,msg){
  if(!ok)throw Error(msg);
}
export function guard(c,scope,worldId){
  required(identity(c)===scope,'Профиль изменился. Открой окно заново.');
  required(ready(c),c.status==='syncing'?'Дождись сохранения.':'Нет связи. Сначала обнови профиль.');
  if(worldId!=null)required(same(c.currentWorld?.id,worldId),'Открыт другой мир. Выбери участников заново.');
}
export function multiplier(profile,except){
  const bag=profile?.pets;
  const ids=new Set(list(bag?.active));
  let sum=100;
  for(const pet of list(bag?.list)){
    if(ids.has(pet.id)&&!pet.reserved&&!same(pet.id,except))sum+=petInfo(pet)?.points||0;
  }
  return Math.min(400,sum);
}
const precise=new Intl.NumberFormat('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2});
const points=x=>Number.isInteger(x)?x.toLocaleString('ru-RU'):precise.format(x);
const factor=x=>'×'+(x/100).toFixed(2).replace('.',',');
export function strength(profile,pet){
  const before=multiplier(profile),after=multiplier(profile,pet.id);
  if(Number.isFinite(pet.before)&&Number.isFinite(pet.after)&&pet.before>=0&&pet.after>=0)
    return points(pet.before)+' → '+points(pet.after);
  return factor(before)+' → '+factor(after);
}
export function planGift(c,world,friend,pet,profile){
  const scope=identity(c);
  guard(c,scope,world?.id);
  required(world?.id && friend?.id && !same(friend.id,c.user.id) && seatOf(world,friend.id),'Выбери друга из этого мира.');
  const check=inspectPet(c,profile,pet);
  required(!check.error,check.error);
  required(petInfo(check.item),'Неизвестный вид питомца.');
  return {scope,world:world.id,to:friend.id,pet:{...check.item},check,change:strength(profile,pet)};
}

// Explicit confirmations are tied to the exact copy, owner, slot and world.
// Save the caller's progress first. The server-confirmed profile is authoritative.
export async function offer(c,plan,consent,hooks={}){
  const {scope,world,to,pet}=plan;
  function verify(){
    guard(c,scope,world);
    required(!same(c.user.id,to)&&seatOf(c.currentWorld,to),'Друг больше не в этом мире.');
    required(hooks.live?.()!==false,'Окно уже закрыто.');
  }
  function approve(check){
    required(!check.error,check.error);
    required(!check.active||consent.unequip,'Подтверди снятие из отряда.');
    required(!check.locked||consent.unlock,'Подтверди снятие защиты.');
  }
  verify();
  approve(plan.check);
  if(hooks.save)required(await hooks.save()!==false,'Не удалось сохранить прогресс. Подарок не отправлен.');
  verify();
  const check=inspectPet(c,c.profile,pet);
  approve(check);
  required(check.active===plan.check.active&&check.locked===plan.check.locked,
    'Защита или отряд изменились. Выбери копию заново.');
  if(check.locked||check.active){
    const safe=unfasten(clean(c.profile),pet.id);
    await once(c,['prepare',world,pet.id,c.version],op=>c.save(safe,op));
    guard(c,scope,world);
    hooks.updated?.(c.profile);
    verify();
  }
  const last=inspectPet(c,c.profile,pet);
  required(!last.error&&!last.active&&!last.locked,last.error||'Изменения ещё не подтверждены сервером.');
  const receipt=await once(c,['gift',world,pet.id,to],op=>c.gift(pet.id,to,op));
  if(identity(c)===scope)hooks.updated?.(c.profile);
  required(identity(c)===scope&&receipt?.id&&same(receipt.petId,pet.id)&&same(receipt.from?.id,c.user.id)&&
    same(receipt.to?.id,to)&&same(receipt.worldId,world),'Не удалось сверить квитанцию. Проверь исходящие подарки.');
  return receipt;
}
export async function answer(c,gift,action,scope){
  guard(c,scope);
  required(canRespond(gift,c.user.id,action),'Это предложение уже закрыто или принадлежит другому игроку.');
  const result=await once(c,['respond',gift.id,action],op=>c.respond(gift.id,action,op));
  required(same(result?.id,gift.id)&&same(result.from?.id,gift.from.id)&&same(result.to?.id,gift.to.id),
    'Квитанция изменилась. Обнови входящие.');
  return result;
}
export function canImport(c){
  const p=c.profile;
  return !!p&&!c.imported&&c.slot===0&&!p.rebirth&&!p.reps&&!p.best&&!p.power&&
    !p.coins&&!p.metal&&!p.trophies&&!p.duels&&!p.pets?.first&&!list(p.pets?.list).length&&
    ![p.claimed,p.claims,p.missions].some(xs=>list(xs).length);
}
