import {cloud} from './cloud.js';
import {ic} from './icons.js';
import {SocialSession} from './social-session.js';
import {nav,render,title,status} from './social-panels.js';
import {viewport,ready,remaining} from './social-core.js';
const needsOnline=new Set(['work','accept','decline','cancel','import','backup','slot','play','playHere','privacy','kick','revoke','pickPet','pickFriend','copy','share']);

let activeClose;

// Mount outside #stage so this works from a menu, from the gym, or from a pet card.
// No implicit login, endpoint discovery, sharing or game launch.
export function openSocial(mode,options={}){
  activeClose?.();
  const prior=document.activeElement,stage=document.getElementById('stage');
  const inert=!!stage?.inert;
  const host=window.kachkiPage||window;
  const root=document.createElement('div');
  root.className='soc-root';
  root.innerHTML=`<section class="soc-window" role="dialog" aria-modal="true" aria-labelledby="social-title" tabindex="-1">
    <header class="soc-header">
      <button type="button" class="soc-icon" data-sc="back" aria-label="Назад">${ic('right',22)}</button>
      <h2 id="social-title"></h2>
      <button type="button" class="soc-status" data-sc="nav" data-v="profile"><i></i><span></span></button>
      <button type="button" class="soc-icon" data-sc="reload" aria-label="Обновить данные">${ic('rotate',20)}</button>
      <button type="button" class="soc-icon" data-sc="close" aria-label="Закрыть">${ic('close',22)}</button>
    </header>
    <div class="soc-layout"><nav aria-label="Команда"></nav><div class="soc-body" tabindex="-1"></div></div>
    <div class="soc-toast" role="status" aria-live="polite" hidden></div>
  </section>`;
  const find=q=>root.querySelector(q);
  const panel=find('.soc-window'),body=find('.soc-body'),rail=find('nav'),message=find('.soc-toast');
  if(stage)stage.inert=true;
  document.body.appendChild(root);
  let stop=()=>{},timer,expiry;
  const ui={
    location:host.location,paint,notice,status:sync,lock,end:close,
    select(){find('.soc-select')?.select()},
    top(){body.scrollTop=0;body.focus({preventScroll:true})},
    async share(text,wantsShare,name){
      if(wantsShare&&navigator.share){
        try{await navigator.share({title:'Качки · '+name,text:'Вступай в мой постоянный мир «'+name+'»',url:text});return 'shared'}
        catch(err){if(err?.name==='AbortError')return 'cancel'}
      }
      try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);return 'copy'}}catch{}
      return '';
    }
  };
  const s=new SocialSession(cloud,mode,options,ui);
  function sync(){
    if(s.closed)return;
    const [kind,label]=status(cloud),badge=find('.soc-status');
    badge.dataset.state=kind;
    badge.setAttribute('aria-label','Профиль. '+label);
    badge.title=label+(cloud.base?' · '+cloud.base:'');
    badge.querySelector('span').textContent=label;
    root.classList.toggle('soc-offline',kind==='bad'||kind==='local'||cloud.stale);
    const online=ready(cloud);
    for(const ctrl of root.querySelectorAll('button:not([data-sc="close"])')){
      const action=ctrl.dataset.sc;
      const mutates=needsOnline.has(action)||ctrl.type==='submit'&&['new','send'].includes(s.page)||
        action==='confirm'&&!['server','profile'].includes(s.confirm?.page);
      const wait=s.busy||mutates&&!online;
      if(wait&&!ctrl.disabled){ctrl.disabled=true;ctrl.dataset.wait='1'}
      else if(!wait&&ctrl.dataset.wait){ctrl.disabled=false;delete ctrl.dataset.wait}
    }
  }
  function notice(msg,bad=false){
    clearTimeout(timer);
    message.textContent=msg;message.hidden=!msg;
    message.classList.toggle('error',bad);
    if(msg)timer=setTimeout(()=>{message.hidden=true},bad?8500:4000);
  }
  function lock(value){
    root.classList.toggle('soc-busy',value);
    body.setAttribute('aria-busy',String(value));
    sync();
  }
  // Update only the visible clock text. No polling, network calls or focus changes.
  function clocks(){
    clearTimeout(expiry);
    if(s.closed)return;
    let delay=Infinity;
    for(const node of body.querySelectorAll('[data-until]')){
      const at=Number(node.dataset.until),ms=at-Date.now();
      node.textContent=ms>0?'До возврата · '+remaining(at):'Срок истёк. Обнови данные.';
      if(ms>0)delay=Math.min(delay,((ms-1)%60000)+1);
      else{
        const card=node.closest('.soc-panel');
        const badge=(s.page==='receipt'?body:card)?.querySelector('[data-pending]');
        if(badge)badge.textContent='Срок истёк';
        for(const btn of card?.querySelectorAll('[data-sc="accept"],[data-sc="decline"],[data-sc="cancel"]')||[]){
          btn.disabled=true;delete btn.dataset.wait;
        }
      }
    }
    if(Number.isFinite(delay))expiry=setTimeout(clocks,delay+50);
  }
  function paint(){
    if(s.closed)return;
    const previous=body.dataset.page,scroll=previous===s.page?body.scrollTop:0;
    body.dataset.page=s.page;
    find('h2').textContent=title(s.page);
    rail.innerHTML=nav(s);
    body.innerHTML=render(s);
    clocks();
    body.scrollTop=scroll;
    find('[data-sc="back"]').hidden=!['send','review','pickPet','register','recover','server','invite','choose','journal','backup','receipt'].includes(s.page);
    if(s.busy)lock(true);else sync();
    if(!s.loading&&(previous!==s.page||!root.contains(document.activeElement)))panel.focus({preventScroll:true});
    fit();
  }
  function fit(){
    if(s.closed)return;
    const typing=root.contains(document.activeElement)&&document.activeElement?.tagName==='INPUT'&&
      document.activeElement.type!=='checkbox'&&!document.activeElement.readOnly;
    const view=host.visualViewport;
    const rect=window.kachkiPage?window.frameElement?.getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight};
    const area=typing&&view&&rect?viewport(rect,view,innerWidth,innerHeight,rect.height>rect.width&&!!window.kachkiPage):null;
    const compact=!!area&&(area[2]<innerWidth*.92||area[3]<innerHeight*.92);
    root.classList.toggle('soc-typing',compact);
    for(const [i,n] of ['left','top','width','height'].entries()){
      if(compact)root.style.setProperty(n,area[i]+'px');
      else root.style.removeProperty(n);
    }
    if(compact)document.activeElement?.scrollIntoView?.({block:'nearest',inline:'nearest'});
  }
  function focusAfter(){requestAnimationFrame(fit)}
  function inputs(){
    const form=find('form');
    return form?Object.fromEntries(new FormData(form).entries()):{};
  }
  function keys(evt){
    if(s.closed)return;
    evt.stopPropagation();
    if(evt.key==='Escape'){
      evt.preventDefault();
      if(s.busy)close();else s.run(()=>s.back());
    }else if(evt.key==='Tab'){
      const controls=[...root.querySelectorAll('button:not(:disabled),input:not(:disabled),select:not(:disabled)')].filter(el=>el.offsetWidth>0);
      const n=controls.indexOf(document.activeElement);
      if(controls.length&&(n<0||evt.shiftKey&&n===0||!evt.shiftKey&&n===controls.length-1)){
        evt.preventDefault();controls[evt.shiftKey?controls.length-1:0].focus();
      }
    }
  }
  function connectivity(){s.changed()}
  function close(){
    if(s.closed)return;
    s.closed=true;
    if(activeClose===close)activeClose=null;
    clearTimeout(timer);clearTimeout(expiry);stop();
    window.removeEventListener('keydown',keys,true);
    window.removeEventListener('resize',fit);
    window.removeEventListener('pagehide',close);
    window.removeEventListener('offline',connectivity);
    window.removeEventListener('online',connectivity);
    host.visualViewport?.removeEventListener('resize',fit);
    host.visualViewport?.removeEventListener('scroll',fit);
    root.remove();
    if(stage)stage.inert=inert;
    if(prior?.isConnected)prior.focus?.({preventScroll:true});
    options.close?.();
  }
  root.addEventListener('click',evt=>{
    evt.stopPropagation();
    const el=evt.target.closest('[data-sc]');
    if(!el||el.disabled||!root.contains(el))return;
    const key=el.dataset.sc;
    if(key==='close'){close();return}
    const data=['nav','auth','quick','server'].includes(key)?inputs():{};
    delete data.pass;delete data.repeat;
    s.run(()=>s.action(key,el.dataset.v||'',data));
  });
  root.addEventListener('submit',evt=>{
    evt.stopPropagation();evt.preventDefault();
    const f=evt.target;
    if(!s.busy&&root.contains(f))s.run(()=>s.submit(f.dataset.form,inputs()));
  });
  for(const name of ['pointerdown','pointermove','pointerup','pointercancel','keyup','input'])
    root.addEventListener(name,evt=>evt.stopPropagation());
  root.addEventListener('focusin',focusAfter);
  root.addEventListener('focusout',focusAfter);
  window.addEventListener('keydown',keys,true);
  window.addEventListener('resize',fit);
  window.addEventListener('pagehide',close);
  window.addEventListener('offline',connectivity);
  window.addEventListener('online',connectivity);
  host.visualViewport?.addEventListener('resize',fit);
  host.visualViewport?.addEventListener('scroll',fit);
  activeClose=close;
  stop=cloud.subscribe(()=>s.changed());
  panel.focus({preventScroll:true});
  s.run(()=>s.go(s.mode));
  return close;
}
