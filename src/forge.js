import {WEAPONS,initGear,equipWeapon,improveWeapon,upgradeCost,hasWeapon,weaponAction} from './boss-gear.js'
export {WEAPONS,initGear,equipWeapon,improveWeapon,upgradeCost,hasWeapon,weaponAction,exploreWeapon} from './boss-gear.js'

// Силуэты предметов рисуются локально. Цвет металла и вставки меняются с мастерством.
const marks=[
 '<path d="M17 53 11 35 14 15 22 13 24 28 24 9 32 8 34 27 36 11 43 12 43 30 48 19 54 22 48 40 39 48 39 55Z"/><path class="f3-s" d="M15 42 43 39 47 54 19 60Z"/><path class="f3-a" d="m19 30 9-6 12 4-2 8-14 3Z"/>',
 '<path fill="none" stroke-width="6" stroke="currentColor" d="M14 54c20-5 40-6 37-29S7 6 11 29c4 19 33 16 32-2s-25-14-24 0q1 10 14 6"/><path class="f3-s" d="m9 52 15-6 3 8-13 6Z"/><path class="f3-a" d="m42 9 9 3 1 11-7 6-7-8 9 1Z"/>',
 '<path d="M32 5 54 14 52 38 44 49 32 59 20 49 12 38 10 14Z"/><path class="f3-s" d="M32 11 48 18 46 36 32 50 18 36 16 18Z"/><path class="f3-a" d="M32 14 41 30 32 47 23 30Z"/><path fill="none" stroke="#fff" d="M32 16v26"/>',
 '<ellipse cx="38" cy="24" rx="21" ry="12" transform="rotate(-23 38 24)"/><ellipse class="f3-s" cx="37" cy="23" rx="10" ry="5" transform="rotate(-23 37 23)"/><path class="f3-a" d="M6 38Q21 27 54 37L52 46Q28 62 8 48Z"/><ellipse class="f3-s" cx="30" cy="39" rx="20" ry="6"/><ellipse cx="30" cy="39" rx="7" ry="3"/>',
 '<path class="f3-s" d="m8 43 7-14 20-5 14 9-10 15-14 9Z"/><path d="m13 34 2-17L29 5l-7 26Zm12 0 6-19L45 4 33 34Zm12 3 9-16 13-7-12 25Z"/><path class="f3-a" d="M13 44 39 37 25 52Z"/>',
 '<path class="f3-s" d="M8 52 41 19 46 25 14 59Z"/><path d="m30 18 28-14-9 30-10-5Z"/><path class="f3-a" d="M31 19 58 4 39 28Z"/><path fill="none" stroke="currentColor" stroke-width="5" d="m14 43 8 9m-3-15 8 10"/>',
 '<path class="f3-s" d="m13 43 1-19 6-11 12-6 14 5 7 11 2 17-11 15-22 1Z"/><path d="m17 20 15-9 16 9 3 19-9 10-19 2-7-13Z"/><circle class="f3-a" cx="33" cy="31" r="13"/><circle cx="33" cy="31" r="7"/><path d="M16 40 9 36 6 19 14 16Z"/>',
 '<path class="f3-s" d="m7 40 26-25 16-2 9 10-9 14-14 7-4 13-10-3-2-10Z"/><path d="m11 31 16-18 17 10-15 20Z"/><path class="f3-a" d="m21 18 16 12-6 7-16-12Z"/><path d="M36 15 45 7 60 17 53 27Z"/><ellipse class="f3-a" cx="51" cy="16" rx="6" ry="4" transform="rotate(36 51 16)"/>',
 '<path d="m9 41-4-14 7-17 11-3 9 5 12-3 11 12 2 17-9 6-5 13-21-1Z"/><path class="f3-s" d="m11 11 9 1 5 19-11 1Zm13-1 10 4 3 14-11 3Zm14 5 8-3 8 12-15 6Z"/><path class="f3-a" d="m12 35 11-2 9 4 14-5 8 6-21 6Z"/>',
 '<path class="f3-s" d="M9 49 32 25 41 33 16 58Z"/><path d="M19 18 30 7 47 6 58 16 54 34 41 43 25 38 17 28Z"/><path class="f3-a" d="m29 11 22 21-7 7-22-20Z"/><path d="M10 44 21 55 15 60 5 49Z"/>',
 '<circle stroke="currentColor" stroke-width="5" fill="none" cx="27" cy="33" r="19"/><ellipse stroke="#fff" stroke-width="3" fill="none" cx="35" cy="31" rx="12" ry="29" transform="rotate(-37 35 31)"/><path class="f3-a" d="M32 12 45 31 32 48 20 31Z"/><path d="M32 21 37 31 32 40 26 31Z"/>',
 '<path class="f3-s" d="M12 54 35 19 41 23 19 59Z"/><path d="M30 7 28 19 34 24 44 28 53 18 54 6 60 23 45 37 24 29 20 13Z"/><path class="f3-a" d="m44 3 6 14-10 7-6-12Z"/><path d="M10 49 23 55 17 61 8 55Z"/>',
 '<g transform="rotate(27 32 32)"><path class="f3-s" d="M27 21H37V55H27Z"/><path d="M7 10 14 5H50L57 11V26L49 32H15L7 26Z"/><path class="f3-a" d="M13 7H20V30H13ZM44 7H51V30H44Z"/><path class="f3-s" d="m34 7-11 13h8l-3 10 13-14h-9Z"/><path d="M25 51H39V58H25Z"/></g>',
 '<path class="f3-s" d="M13 55 41 5 48 10 21 60Z"/><path d="M13 5Q24 23 46 14L60 23Q44 51 20 38Z"/><path class="f3-a" d="M16 20Q30 36 55 23L50 31 30 40 20 38Z"/><path d="m32 16 10 5-6 12-10-5Z"/>',
 '<path class="f3-s" d="M29 12H36L38 57H26Z"/><path d="m4 8 14 5 14-9 14 9 14-5-3 23-22 5-9-1-19-4Z"/><path class="f3-a" d="m32 7 12 14-12 14-12-14Z"/><path fill="none" stroke="white" d="M32 10v20m-7-10 7 6 7-6"/><path d="M23 51H41V59H23Z"/>',
 '<path d="M14 51 8 31 11 20 18 22 22 32 21 10 28 6 31 22 33 5 40 7 40 23 46 11 53 15 52 31 57 23 60 28 49 45 42 53Z"/><path class="f3-s" d="M15 43 46 41 43 57 21 59Z"/><path class="f3-a" d="m19 30 14-11 15 11-13 13Z"/><circle cx="34" cy="31" r="5"/>'
]
const metalIcon='<svg class="f3-ore" viewBox="0 0 36 26" aria-hidden="true"><path fill="#477094" d="M2 19 10 4 29 4 35 15 27 23 7 23Z"/><path fill="#ecf8ff" d="M2 19 10 4 29 4 21 13Z"/><path fill="#89cfe7" d="M2 19 21 13 27 23 7 23Z"/><path fill="#6796bd" d="M21 13 29 4 35 15 27 23Z"/></svg>'
const lock='<svg viewBox="0 0 20 22" width="13" height="15" aria-hidden="true"><path d="M5 10V7a5 5 0 0 1 10 0v3M3 10h14v10H3Z" stroke="#d4e5fa" stroke-width="2.5" fill="#192741"/></svg>'
// Защита при быстром закрытии и повторном открытии до ответа сохранения.
const open=new WeakMap(),pending=new WeakSet()
const colors=['#c5edfe','#c2ffdf','#bbdeff','#ffdf81']
const slots=(n)=>'<span class="f3-slots" aria-hidden="true">'+[0,1,2].map(j=>'<i class="'+(j<n?'done':'')+'"></i>').join('')+'</span>'
const accent=id=>'#'+WEAPONS[id].color.toString(16).padStart(6,'0')
export function weaponIcon(id,tier=0){
 if(!Number.isInteger(id)||!WEAPONS[id])return ''
 return '<svg class="f3-symbol" aria-hidden="true" viewBox="0 0 64 64" style="color:'+accent(id)+'"><g fill="'+(colors[tier]||colors[0])+'" stroke="#061225" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">'+marks[id]+'</g></svg>'
}
export function lockReason(p,id){
 const w=id>>1
 if(hasWeapon(p,id))return ''
 if(w>Math.min(8,p.rebirth||0))return 'Открой мир '+(w+1)
 return id%2?'Побочная цепочка · '+(p.quests[w]||0)+' из 3':'Победи босса мира '+(w+1)+' · фазы '+(p.bosses[w]||0)+'/3'
}
// Публичные методы пригодны и для основного инвентаря без открытия окна.
export function forgeEntry(p,id){
 const w=WEAPONS[id]
 if(!Number.isInteger(id)||!w)return null
 const tier=p.weaponMastery[id],cost=upgradeCost(id,tier),owned=hasWeapon(p,id)
 return {w,tier,cost,owned,equipped:p.weapon===id,reason:lockReason(p,id),
   possible:owned&&cost>0&&p.metal>=cost}
}
const compact=n=>n.toLocaleString('ru-RU')
export function openForge(p,o={}){
 if(open.has(p))return open.get(p)
 initGear(p)
 const last=document.activeElement,root=document.createElement('section')
 root.className='f3-forge'
 root.setAttribute('role','dialog');root.setAttribute('aria-modal','true')
 root.setAttribute('aria-label','Кузница')
 root.innerHTML='<div class="f3-panel"><header><div><h2>Кузница</h2><small data-f="count"></small></div><div class="f3-balance">'+metalIcon+'<b data-f="balance"></b></div><button data-f="exit" type="button" aria-label="Закрыть кузницу">×</button></header>'+
 '<div class="f3-content"><div class="f3-grid" data-f="grid" role="group" aria-label="Оружие по мирам"></div><section class="f3-info" data-f="info"></section></div>'+
 '<footer><div role="status" data-f="tip"></div><div class="f3-buttons"><button type="button" data-f="equip"></button><button type="button" class="f3-go" data-f="upgrade"></button></div></footer></div>'
 const el=k=>root.querySelector('[data-f="'+k+'"]')
 const grid=el('grid'),info=el('info'),up=el('upgrade'),equip=el('equip'),exit=el('exit'),tip=el('tip')
 const cells=WEAPONS.map(w=>{
  const b=document.createElement('button')
  b.type='button';b.dataset.item=String(w.id);b.style.setProperty('--gear',accent(w.id))
  grid.appendChild(b);return b
 })
 let id=p.weapon,done=false
 const spendable=()=>typeof o.canSpend==='function'?o.canSpend()===true:o.canSpend!==false
 const setStatus=text=>{tip.textContent=text}
 function refresh(message=''){
  const busy=pending.has(p)
  const {w,tier,cost,owned,equipped,reason,possible}=forgeEntry(p,id)
  const unlocked=WEAPONS.reduce((sum,k)=>sum+Number(hasWeapon(p,k.id)),0)
  el('count').textContent='Открыто '+unlocked+' из 16'
  el('balance').textContent=compact(p.metal)
  el('balance').setAttribute('aria-label','Металл · '+p.metal)
  for(const item of WEAPONS){
    const j=item.id,c=cells[j],v=p.weaponMastery[j],got=hasWeapon(p,j)
    c.className='f3-slot'+(!got?' f3-locked':'')+(j===p.weapon?' f3-current':'')
    c.setAttribute('aria-pressed',String(j===id))
    c.setAttribute('aria-label',item.name+', мир '+(item.world+1)+', '+(got?'мастерство '+v+' из 3':'закрыто')+(j===p.weapon?', в руках':''))
    c.title=item.name;c.disabled=busy
    c.innerHTML='<span class="f3-index">'+(item.world+1)+'</span>'+weaponIcon(j,v)+slots(v)+(!got?'<span class="f3-tag">'+lock+'</span>':j===p.weapon?'<b class="f3-tag">✓</b>':'')
  }
  const metrics=n=>{
   const a=weaponAction({weapon:id,weaponTier:n},'attack')
   return a.range.toFixed(1).replace('.',',')+' м · '+Math.round(a.cooldown*1000)+' мс'
  }
  info.style.setProperty('--gear',accent(id))
  info.innerHTML='<div class="f3-intro">'+weaponIcon(id,tier)+'<div><small>МИР '+(w.world+1)+'　/　'+(id%2?'ЗАДАНИЯ':'СЮЖЕТ')+'</small><h3>'+w.name+'</h3><span>'+(owned?'Мастерство '+tier+' из 3':reason)+'</span></div></div>'+
   '<dl><dt>Удар</dt><dd>'+w.attack+'</dd><dt>Заряд</dt><dd>'+w.charge+'</dd><dt>У моста</dt><dd>'+w.explore+'</dd></dl>'+
   '<div class="f3-stages">'+w.mastery.map((x,n)=>'<div class="'+(n<tier?'done':n===tier?'next':'')+'"><i>'+(n<tier?'✓':n+1)+'</i><span>'+x+'</span></div>').join('')+'</div>'+
   '<p>Слева на арене · удар на бирюзовой плите<br>Дальность и пауза · '+metrics(tier)+(tier<3&&owned?'<br>После ковки · '+metrics(tier+1):'')+'</p>'
  equip.textContent=equipped?'В руках':owned?'Взять':'Закрыто'
  equip.disabled=busy||!owned||equipped
  up.disabled=busy||!possible||!spendable()
  up.innerHTML=busy?'Сохраняем…':!owned?'Нужно открыть':cost?'Улучшить '+metalIcon+cost:'Максимум'
  up.dataset.tier=String(tier)
  setStatus(message||(busy?'Ждём сохранения':!owned?reason:!spendable()?'Нет связи · ковка приостановлена':!cost?'Все три приёма открыты':!possible?'Не хватает металла · ещё '+(cost-p.metal):'Следующая ступень · '+w.mastery[tier]))
 }
 function rollback(pre,price,upgrading){
   if(upgrading){
    if(p.weaponMastery[pre.id]!==pre.tier+1)return
    p.metal+=price;p.weaponMastery[pre.id]=pre.tier
    if(p.weapon===pre.id)p.weaponTier=pre.tier
   }else if(p.weapon===pre.id)equipWeapon(p,pre.old)
 }
 async function commit(upgrading){
  if(done||pending.has(p))return
  const data=forgeEntry(p,id)
  if(!data.owned||upgrading&&(!spendable()||!data.possible))return refresh()
  if(!upgrading&&data.equipped)return
  const before={id,old:p.weapon,tier:data.tier}
  const changed=upgrading?improveWeapon(p,id,Number(up.dataset.tier)):equipWeapon(p,id)
  if(!changed)return refresh()
  pending.add(p);refresh()
  let ok=false
  try{
    const reply=o.save?.()
    ok=(reply&&typeof reply.then==='function'?await reply:reply)!==false
  }catch{ok=false}
  if(!ok)rollback(before,data.cost,upgrading)
  pending.delete(p)
  const text=!ok?'Не удалось сохранить · изменения отменены':upgrading?data.w.name+' · мастерство '+(data.tier+1)+'/3':data.w.name+' в руках'
  if(!done){refresh(text);if(!cells[id].disabled)cells[id].focus({preventScroll:true})}
  else open.get(p)?.refresh()
  o.note?.(text)
 }
 function choose(k){
  if(done||pending.has(p)||!Number.isInteger(k)||!WEAPONS[k])return
  id=k;refresh()
 }
 function handler(e){
  e.stopPropagation()
  const b=e.target.closest('button')
  if(!b||b.disabled)return
  if(b===exit)close()
  else if(b===equip||b===up)commit(b===up)
  else if(b.dataset.item!==undefined)choose(+b.dataset.item)
 }
 function keys(e){
  if(done)return
  e.stopPropagation()
  if(e.code==='Escape'){e.preventDefault();close();return}
  if(e.key==='Tab'){
   const elements=[exit,...cells,equip,up].filter(b=>!b.disabled)
   const pos=elements.indexOf(document.activeElement)
   e.preventDefault();elements[(pos+elements.length+(e.shiftKey?-1:1))%elements.length].focus()
  }
  if(e.target?.dataset?.item===undefined||pending.has(p))return
  const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4}[e.code]
  if(step){e.preventDefault();choose((Number(e.target.dataset.item)+step+16)%16);cells[id].focus()}
 }
 function stop(e){e.stopPropagation()}
 function close(){
  if(done)return
  done=true
  root.removeEventListener('click',handler);window.removeEventListener('keydown',keys,true)
  for(const k of ['pointerdown','pointerup','touchstart','touchend','keyup'])root.removeEventListener(k,stop)
  root.remove();open.delete(p)
  if(last?.isConnected)last.focus?.({preventScroll:true})
  o.close?.()
 }
 close.close=close;close.refresh=()=>{if(!done)refresh()}
 open.set(p,close)
 document.body.appendChild(root)
 for(const k of ['pointerdown','pointerup','touchstart','touchend','keyup'])root.addEventListener(k,stop)
 root.addEventListener('click',handler);window.addEventListener('keydown',keys,true)
 refresh();cells[id].focus({preventScroll:true})
 return close
}
