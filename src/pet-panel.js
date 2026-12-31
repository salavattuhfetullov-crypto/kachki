import {petCode,petInfo,isPetCode} from './pet-data.js';
import {initPets,activePets,freeEgg,petPreview,getEgg,hatchPets,equipPet,unequipPet,equipBest,lockPet,
  mergePreview,mergePets,giftPet,inUse,isOffline} from './pet-state.js';
import {body,header} from './pet-view.js';

let opened=null;
const controls='button:not([disabled]), select:not([disabled])';
const firstType=p=>3*Math.max(0,Math.min(7,Math.floor(Number(p.stage)||0)));
const validEgg=i=>Number.isInteger(i)&&i>=-1&&i<=23;
const safeQty=n=>n===1||n===3;
const pending=x=>x&&typeof x.then==='function';
const sameIds=(first,other)=>first.length===other.length&&first.every((id,i)=>other[i]===id);
const errors={
  CONFLICT:'Профиль обновился на другом устройстве. Проверь коллекцию.',
  OFFLINE:'Нет связи. Дождись синхронизации.',
  RESERVED:'Этот питомец уже ждёт ответа на подарок.',
  EGG:'Яйцо недоступно. Проверь баланс и условия открытия.',
  MERGE:'Для объединения нужны три свободные копии одного вида.',
  INVENTORY:'Коллекция изменилась. Проверь питомцев перед повтором.',
  NO_SPACE:'В коллекции нет места. Объедини одинаковых питомцев.',
  TOO_LARGE:'Не удалось сохранить коллекцию. Проверь размер сохранения.',
  UNAVAILABLE:'Эта копия уже недоступна.',
  CHECK:'Проверь историю и баланс перед следующим открытием.'
};
export function openPets(p,onClose,mode='list',options={}) {
  if(opened) {
    if(opened.busy) return opened.close;
    opened.close();
  }
  options=options||{};
  const prior=document.activeElement;
  const root=document.createElement('div');
  root.className='pk-root';
  root.innerHTML=`<section class="pk-panel" role="dialog" aria-modal="true" aria-labelledby="pk-heading">
    <header class="pk-top"></header><div class="pk-alert" role="status" aria-live="polite" hidden></div>
    <div class="pk-scroll"></div><div class="pk-live" aria-live="polite"></div></section>`;
  const panel=root.querySelector('.pk-scroll'),top=root.querySelector('.pk-top');
  const alert=root.querySelector('.pk-alert'),live=root.querySelector('.pk-live');
  const state=initPets(p);
  const c={p,s:state,options,offline:false,busy:false,view:mode==='free'?'egg':['egg','history'].includes(mode)?mode:'list',
    index:mode==='free'?-1:validEgg(options.egg)?options.egg:freeEgg(p)?-1:firstType(p),
    step:0,qty:1,filter:0,limit:15,swap:0,id:'',from:'list',peek:0,mergeIds:[],
    batch:[],unseen:[],fused:false,animate:true,unit:1,close};
  let ended=false,waitingToClose=false,notice='',returnScroll=0,previous='';
  function close() {
    if(ended) return;
    if(c.busy) {waitingToClose=true;return}
    ended=true;
    if(opened===c) opened=null;
    window.removeEventListener('pagehide',hide);
    window.removeEventListener('online',connection);
    window.removeEventListener('offline',connection);
    root.remove();
    if(prior?.isConnected) prior.focus?.({preventScroll:true});
    onClose?.();
  }
  // The host may persist the player on close. Wait for any in-flight change first.
  function hide() {close()}
  function connection() {if(!ended&&!c.busy) {notice='';draw('',panel.scrollTop)}}
  function refresh() {
    activePets(p,options);
    c.s=p.pets;
    const unit=typeof options.base==='function'?options.base(p):options.base;
    c.unit=Number.isFinite(unit)&&unit>0?unit:1;
    c.offline=isOffline(p,options);
  }
  function draw(target='',scroll=0) {
    if(ended) return;
    refresh();
    top.innerHTML=header(c);
    panel.innerHTML=body(c);
    panel.scrollTop=scroll;
    root.dataset.view=c.view;
    root.dataset.free=String(c.index===-1&&['egg','reveal'].includes(c.view));
    const message=notice||(c.offline?'Нет связи. Покупки и передача временно недоступны.':'');
    alert.hidden=!message;
    alert.textContent=message;
    if(c.view!==previous) live.textContent='';
    previous=c.view;
    const aim=target&&/^[a-zA-Z0-9_-]+$/.test(target)?root.querySelector('[data-pk="'+target+'"]:not([disabled])'):null;
    (aim||root.querySelector('.pk-cross'))?.focus?.({preventScroll:true});
  }
  function leave() {
    if(c.view==='merge'||c.view==='gift') return go('detail');
    if(c.view==='detail'||c.view==='discover') return go(c.from||'list',returnScroll);
    if(c.view==='plan') return go('list',returnScroll);
    if(c.view==='egg'&&c.step) {c.step=0;return draw('hit',panel.scrollTop)}
    close();
  }
  function go(view,scroll=0) {
    c.view=view;
    if(view!=='discover') c.step=0;
    c.swap=0;
    draw('',scroll);
  }
  function choose(index) {
    if(!validEgg(index)) return;
    c.index=index;c.qty=1;go('egg');
  }
  function choosePet(item,from=c.view) {
    if(!item) return;
    if(['list','history','egg'].includes(from)) {
      c.from=from;
      returnScroll=panel.scrollTop;
    }
    c.id=item.id;
    go('detail');
  }
  function peek(code) {
    if(!isPetCode(code)) return;
    c.peek=code;c.from=c.view;
    returnScroll=panel.scrollTop;
    go('discover');
  }
  function hit(step) {
    try{options.hit?.(step)}catch{/* Sound is optional; a completed purchase must still be shown. */}
  }
  function markBusy(busy) {
    c.busy=busy;
    root.setAttribute('aria-busy',String(busy));
    root.classList.toggle('pk-wait',busy);
    if(busy) {
      alert.textContent='Синхронизация…';
      alert.hidden=false;
    }
  }
  function refused(error) {
    notice=errors[error?.code]||'Действие не подтверждено. Проверь связь и коллекцию.';
    c.step=0;
    draw('',panel.scrollTop);
  }
  // Delegate purchases entirely when a server callback exists. Never reroll locally on failure.
  // Local mutations can be rolled back if the optional persistence callback rejects them.
  async function commit(change,after,remote=false) {
    if(c.busy||ended) return;
    if(isOffline(p,options)) return refused({code:'OFFLINE'});
    const original=p.pets;
    const saved=!remote&&options.save?{pets:JSON.parse(JSON.stringify(original)),coins:p.coins,trophies:p.trophies}:null;
    markBusy(true);
    let result;
    try {
      result=change();
      if(pending(result)) result=await result;
      if(!result || (Array.isArray(result)&&!result.length)) throw {code:'UNAVAILABLE'};
      if(!remote) {
        const savedResult=options.save?.();
        if((pending(savedResult)?await savedResult:savedResult)===false) throw {code:'CONFLICT'};
      }
    } catch(err) {
      if(saved&&p.pets===original) {
        p.pets=saved.pets;
        if(saved.coins!==undefined) p.coins=saved.coins;
        if(saved.trophies!==undefined) p.trophies=saved.trophies;
        initPets(p);
      }
      markBusy(false);
      if(waitingToClose) close();
      else if(!ended) refused(err);
      return;
    }
    markBusy(false);
    if(waitingToClose) return close();
    if(ended) return;
    refresh();
    try {after(result)} catch(err) {refused(err)}
  }
  function reveal(items,fused,animate,seen) {
    c.batch=items.map(o=>o.id);
    c.id=c.batch[0];
    c.fused=fused;
    c.animate=animate;
    c.unseen=[];
    for(const o of items) {
      const code=petCode(o);
      if(!seen.has(code)) c.unseen.push(o.id);
      seen.add(code);
    }
    go('reveal');
    const d=petInfo(items[0]);
    live.textContent=`${d.name} · ${d.rarity} · ×${d.bonus.toFixed(2).replace('.',',')}`;
  }
  function strike() {
    const {index,qty}=c;
    const egg=getEgg(p,index,options);
    if(c.view!=='egg'||!egg?.ready||egg.available<qty||!safeQty(qty)) {
      c.step=0;return draw('',panel.scrollTop);
    }
    const fast=index>=0&&egg.opens>0&&c.s.skip;
    if(!fast && ++c.step<3) {
      hit(c.step);
      draw('hit',panel.scrollTop);
      live.textContent='Удар '+c.step+' из 3';
      return;
    }
    c.step=0;
    const remote=typeof options.hatch==='function';
    const seen=new Set(c.s.seen),priorIds=new Set(c.s.list.map(o=>o.id));
    return commit(()=>remote?options.hatch(index,qty):hatchPets(p,index,qty,options),batch=>{
      if(!Array.isArray(batch)||batch.length!==qty||new Set(batch.map(o=>o?.id)).size!==qty) throw {code:'CHECK'};
      const items=batch.map(o=>c.s.list.find(x=>x.id===o?.id));
      if(items.some(o=>!o||priorIds.has(o.id))) throw {code:'CHECK'};
      hit(3);
      reveal(items,false,!fast,seen);
    },remote);
  }
  function confirmMerge() {
    const plan=mergePreview(p,c.id,options);
    if(!plan||!sameIds(plan.ids,c.mergeIds)) return refused({code:'RESERVED'});
    const seen=new Set(c.s.seen),remote=typeof options.merge==='function';
    return commit(()=>remote?options.merge([...plan.ids]):mergePets(p,plan.ids,options),result=>{
      const item=c.s.list.find(o=>o.id===result?.id);
      if(!item?.shiny||item.species!==plan.species||c.s.list.some(o=>plan.ids.includes(o.id))) throw {code:'CHECK'};
      hit(3);
      reveal([item],true,true,seen);
    },remote);
  }
  function handOff(before) {
    const parcel=giftPet(p,c.id,options);
    if(!parcel) return refused({code:'RESERVED'});
    if(before) Object.assign(parcel,{before:before.from,after:before.to,beforeMult:before.before,afterMult:before.after});
    close();
    // The host chooses the friend and confirms the offer. Only its server may reserve a pet.
    try {
      const result=options.gift(parcel);
      if(pending(result)) result.catch(error=>options.onError?.(error));
    } catch(error) {options.onError?.(error)}
  }
  function gift(item,unlock) {
    if(typeof options.gift!=='function'||!item||c.offline||inUse(item,options)) return;
    if(!item.locked&&!c.s.active.includes(item.id)) return handOff();
    if(!unlock) return go('gift');
    const before=petPreview(p,c.s.active.filter(id=>id!==item.id),c.unit,options);
    return commit(()=>{
      if(item.locked&&!lockPet(p,item.id,false,options)) return false;
      if(c.s.active.includes(item.id)&&!unequipPet(p,item.id,options)) return false;
      return true;
    },()=>handOff(before));
  }
  function selected(keep) {
    const free=c.view==='reveal'&&!c.fused&&c.index===-1;
    if(free || options.quick===true) return close();
    c.filter=keep?1:0;c.limit=15;
    go('list');
  }
  function click(e) {
    e.stopPropagation();
    if(ended||c.busy) return;
    if(e.target===root) return close();
    const el=e.target.closest?.('[data-pk]');
    if(!el||el.disabled||!root.contains(el)) return;
    const key=el.dataset.pk,sep=key.indexOf('-');
    const cmd=sep<0?key:key.slice(0,sep),arg=sep<0?'':key.slice(sep+1),n=Number(arg);
    const scroll=panel.scrollTop;
    notice='';
    refresh();
    const item=c.s.list.find(o=>o.id===c.id);
    switch(cmd) {
      case 'close': return close();
      case 'list': return go('list',c.view==='detail'||c.view==='discover'?returnScroll:0);
      case 'history': return go('history',c.view==='detail'||c.view==='discover'?returnScroll:0);
      case 'egg':
        if(c.view==='discover'&&c.from==='egg') return go('egg',returnScroll);
        return choose(freeEgg(p)?-1:c.index>=0?c.index:firstType(p));
      case 'again': return choose(c.index);
      case 'free': return choose(-1);
      case 'world': return choose(n*3+Math.max(0,c.index%3));
      case 'choose': return choose(n);
      case 'qty':
        if(!c.step&&c.view==='egg'&&c.index>=0&&safeQty(n)) {c.qty=n;draw(key,scroll)}
        return;
      case 'hit': return strike();
      case 'reset': c.step=0;return draw('hit',scroll);
      case 'skip':
        if(c.view==='egg'&&c.index>=0&&c.s.opens[c.index]&&!c.step)
          return commit(()=>{c.s.skip=!c.s.skip;return true},()=>draw('skip',scroll));
        return;
      case 'result':
        if(c.view==='reveal'&&c.batch.includes(arg)){c.id=arg;c.swap=0;c.animate=false;draw(key,scroll)}
        return;
      case 'keep': return selected(true);
      case 'filter':
        if(Number.isInteger(n)&&n>=0&&n<=3) {c.filter=n;c.limit=15;draw(key,scroll)}
        return;
      case 'more': c.limit+=15;return draw(key,scroll);
      case 'peek': return peek(n);
      case 'show': {
        const a=c.s.list.filter(o=>petCode(o)===n);
        if(!a.length) return peek(n);
        const pick=c.filter===3?a.find(o=>!o.locked&&!inUse(o,options)):
          c.filter===2?a.find(o=>o.locked):a.find(o=>c.s.active.includes(o.id));
        return choosePet(pick||a.find(o=>!inUse(o,options))||a[0]);
      }
      case 'copy': return choosePet(c.s.list.find(o=>o.id===arg),c.view==='plan'?'list':c.view);
      case 'detail': return go('detail');
      case 'plan': returnScroll=scroll;return go('plan');
      case 'best': return commit(()=>equipBest(p,options),()=>go('list'));
      case 'lock':
        if(item) return commit(()=>lockPet(p,item.id,!item.locked,options),()=>draw(key,scroll));
        return;
      case 'gift': return gift(item,false);
      case 'release': if(c.view==='gift') return gift(item,true);return;
      case 'swap': if(n>=0&&n<3) {c.swap=n;c.animate=false;draw(key,scroll)}return;
      case 'equip':
        if(!item) return refused({code:'UNAVAILABLE'});
        return commit(()=>c.s.active.includes(item.id)?unequipPet(p,item.id,options):equipPet(p,item.id,c.swap,options),()=>selected(false));
      case 'fuse': {
        const plan=mergePreview(p,c.id,options);
        if(!plan) return refused({code:'RESERVED'});
        c.mergeIds=plan.ids;
        return go('merge');
      }
      case 'confirm': if(c.view==='merge') return confirmMerge();return;
    }
  }
  function change(e) {
    e.stopPropagation();
    if(ended||c.busy||!root.contains(e.target)) return;
    refresh();
    const el=e.target;
    if(el.hasAttribute('data-pk-world')) choose(3*Number(el.value)+Math.max(0,c.index%3));
    else if(el.hasAttribute('data-pk-copy')) choosePet(c.s.list.find(o=>o.id===el.value));
  }
  function keys(e) {
    e.stopPropagation();
    if(c.busy||(e.repeat&&(e.key==='Enter'||e.key===' '))) {e.preventDefault();return}
    if(e.key==='Escape') {e.preventDefault();return leave()}
    if(e.key==='Tab') {
      const all=root.querySelectorAll(controls);
      const to=e.shiftKey?all.length-1:0;
      if(document.activeElement===all[e.shiftKey?0:all.length-1]) {e.preventDefault();all[to]?.focus()}
    }
  }
  opened=c;
  document.body.appendChild(root);
  root.addEventListener('keydown',keys);
  root.addEventListener('click',click);
  root.addEventListener('change',change);
  for(const name of ['keyup','pointerdown','pointerup','pointermove','touchstart','touchend','wheel'])
    root.addEventListener(name,e=>e.stopPropagation(),{passive:true});
  window.addEventListener('pagehide',hide);
  window.addEventListener('offline',connection);
  window.addEventListener('online',connection);
  draw();
  return close;
}
