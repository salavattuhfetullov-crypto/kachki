import {goal,grow,boost,mult,rank,nearZone,fmt,bestZone,clamp,ascend,zones,gain,names} from './rules.js';
import {openPets,freeEgg,activePets,petBuff,initPets} from './pets.js';
import {openTitans} from './titans.js';
import {openTrial} from './trials.js';
import {heroIcon,runeIcon} from './hero-icons.js';
import {sfx,pref,score,foley,layer} from './sound.js';
import {by,button,text} from './ui.js';
import {ic} from './icons.js';
export const marks=[5,10,25,45,70,90,140,200,320,450];
export const heroes=['Новичок','Струна','Бастион','Пульсар','Вектор','Кремень','Мираж','Громовержец','Владыка рун'];
export const worlds=['Крыша заката','Небесный мост','Ночной бастион','Мастерская','Огненный карьер','Храм над облаками','Обсерватория','Грозовая крыша','Мировое древо'];
export const colors=['#68ceff','#4afcea','#64a4ff','#c690ff','#ffa845','#86ef77','#fd87d1','#8fe8ff','#ffe18e'];
const skills=['Рывок','Энерготрос','Рикошет','Волна','Полёт','Обвал','Разлом','Бросок','Буря'];
const perks=['Ровная стойка','Искра ауры','Мощный удар','След за кистями','Броня','Тяжёлый жим','Связь с питомцем','Ударная волна','Аура героя','Испытание'];
const storyText=['Семь печатей держат молот','Притягивайся к снарядам','Возвращай щит рикошетом','Заряди круговую волну','Пролетай сквозь кольца','Разрушай каменные печати','Проведи луч через порталы','В осколке скрыта восьмая руна','Власть над бурей'];
const trials=['Золотая зона','Трос над городом','Стена щита','Одна волна','Воздушная трасса','Каменные печати','Путь луча','Последний разряд'];
export function thresholds(p){return marks.map(v=>Math.round(goal(p)*v/450))}
export function step(p,power=p.power){
  if(p.rebirth>=8)return 10;
  const target=goal(p);let i=0;
  while(i<10&&power>=Math.round(marks[i]*target/450))i++;
  return i
}
const act=(action,n,title,attr='')=>`<button data-do="${action}" data-n="${n}" ${attr}>${title}</button>`;
function altBtn(k,title){return `<button type="button" class="textbtn" data-do="${k}">${title}</button>`}
function safe(n){return Math.max(0,Math.min(1,n))}
const ring=(num,active)=>`<i class="sigil ${active?'shine':''}">${runeIcon(num,22)}</i>`;
function progress(p){return Array.from({length:8},(_,i)=>ring(i+1,p.rebirth>i)).join('')}
function code(n){return String(n).padStart(2,'0')}
function tone(k){if(k==='hit')sfx('coin',1.18);else if(k==='win')sfx('rise',1.1);else sfx('punch',.71)}
const petArt='<svg viewBox="0 0 42 42" width="38" height="38" fill="#ffdd6c" stroke="#432113" stroke-width="1.5"><ellipse cx="7" cy="18" rx="4.3" ry="6" transform="rotate(-22 7 18)"/><ellipse cx="16" cy="10" rx="4.6" ry="6.4"/><ellipse cx="27" cy="10" rx="4.6" ry="6.4"/><ellipse cx="35" cy="18" rx="4.3" ry="6" transform="rotate(22 35 18)"/><path d="M7 32Q8 26 16 20Q21 15 26 20Q37 28 35 33C34 41 25 35 21 35C15 35 7 41 7 32Z"/><path d="M15 27L21 23L27 27L21 32Z" fill="#f59032" stroke="none"/></svg>';
const hammer='<svg viewBox="0 0 46 46" width="42" height="42" stroke="#18234d" stroke-width="2.4" stroke-linejoin="round"><g transform="rotate(38 23 23)"><path d="M20 16H26V40L23 43L20 40Z" fill="#af6027"/><path d="M7 8L12 5H34L39 8V20L34 22H12L7 20Z" fill="#a2edff"/><path d="M13 6V21H33V6Z" fill="#2360ab"/><path d="M23 7L17 14H23L21 20L30 12H24L27 7" fill="#fff163" stroke="none"/></g></svg>';
export class Journey{
 constructor(g){
   this.g=g;this.angle=this.elevation=0;
   addEventListener('keydown',e=>{
    if(!this.movie||e.repeat)return;
    if(e.code==='Escape'){e.preventDefault();this.finish();return}
    if((e.code==='Enter'||e.code==='Space')&&this.movie.wait){e.preventDefault();this.awaken()}
   })
 }
 start(){
   this.stop();
   this.angle=this.elevation=0;this.nextEgg=null;
   this.levelTime=this.trail=0;this.peek=0;
   for(const p of this.g.players){
     if(p.key){initPets(p);this.petSync(p)}
     p.step=step(p);p.jump=p.ascend=p.cast=p.pull=0;p.aura=pref.aura;
   }
   const p=this.g.mine;
   if(!p.intro&&!this.g.both&&!this.g.online){p.x=-.67;p.z=.72;p.yaw=2.3}
   this.g.saveAll();
 }
 get busy(){return !!(this.modal||this.movie)}
 stop(){
   const fn=this.cleanup;this.cleanup=null;fn?.();
   if(this.movie)this.finish(true);
   this.modal=false;this.titans=null;this.nextEgg=null;this.peek=0;
   this.g.story&&(layer(0),score('stop'));
   by('field').inert=false;by('cinema')?.remove();by('field').classList.remove('cut','primed')
 }
 frozen(p){return this.modal||!!this.movie&&this.movie.p===p||p.pull>0||p.dash>0}
 petSync(p){p.orbit=activePets(p);p.buff=petBuff(p);this.g.requestSync()}
 mount(){
   const g=this.g,p=g.mine;
   document.querySelector('#gui .rail').insertAdjacentHTML('afterbegin',`<button data-do="pets" class="orb petOrb">${petArt}<span>Питомцы</span><i class="bubble" id="eggBubble" hidden>1</i></button><button data-do="heroes" class="orb heroOrb"><i id="face">${heroIcon(p.skin,43)}</i><span>Герои</span></button>`);
   by('gui').insertAdjacentHTML('beforeend',`<button id="pathInfo" data-do="path"><b></b><small></small><i>${'<u></u>'.repeat(10)}</i></button>
    <div id="actionsRune"><button id="cast" data-do="cast" aria-label="Применить способность">${runeIcon(1,24)}<span></span></button><button data-do="jump" id="hop" aria-label="Прыжок"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13L12 5L20 13M12 5V20M4 4H20"/></svg></button></div>
    <div id="effort" hidden><i></i><b></b></div><div id="runeReward" hidden></div>
    <button id="stonePrompt" data-do="pull" hidden>${hammer}<span><b>Поднять молот</b><small>Пробуди 7 рун</small></span></button>`);
   by('tags').insertAdjacentHTML('beforeend','<button id="nest" data-do="egg" hidden>Яйца · 60</button>');
   this.last='';this.lastCostume=-1;this.swing=0;this.lastLevel=-1;
   this.refresh()
 }
 labels(){
   const g=this.g,p=g.mine;
   const a=g.world.project(-2.85,1.56,0),b=by('nest');
   b.hidden=!p.intro||!a.show||a.y<107||a.y>innerHeight-172||a.x<99||a.x>innerWidth-62||g.working||g.both;
   if(!b.hidden){
     b.style.transform=`translate3d(${Math.round(a.x)}px,${Math.round(a.y-29)}px,0) translate(-50%,-50%)`;
     text('nest',freeEgg(p)?'Первое яйцо':p.pets?.first?'Яйца · от 60':'Яйца · 10 повторов')
   }
 }
 refresh(){
   const g=this.g,p=g.mine;if(!p||!by('pathInfo'))return;
   const init=!p.intro&&!g.both&&!g.online&&!p.target&&!p.duration;
   by('field').classList.toggle('primed',init);
   by('stonePrompt').hidden=!init;
   by('eggBubble').hidden=!freeEgg(p);
   if(!p.intro){
     text('verb'+g.me,'Поднять');text('key'+g.me,'Молот');
   }
   if(this.lastCostume!==p.skin){
     this.lastCostume=p.skin;
     by('face').innerHTML=heroIcon(p.skin,43);
     by('cast').innerHTML=(p.skin>6?hammer:runeIcon(p.skin||1,26))+'<span>'+skills[p.skin]+'</span>';
     by('cast').style.setProperty('--ac',colors[p.skin])
   }
   by('cast').disabled=p.cast>0||p.jump>0;
   const effort=by('effort');
   effort.hidden=!g.working||g.both;
   if(!effort.hidden){
    effort.querySelector('b').style.left=Math.min(100,p.phase*100)+'%';
    effort.classList.toggle('exact',p.phase>.24&&p.phase<=.46)
   }
   const st=step(p),n=Math.min(80,p.rebirth*10+st),dest=zones[bestZone(p)+1];
   const k=[p.power,n,p.rebirth,p.stage,p.intro,p.legacy,freeEgg(p),p.cleared,p.skin,p.showcase].join('/');
   if(k!==this.last){
     const bar=by('pathInfo'),max=dest.id===4?goal(p):dest.cost,done=p.rebirth>=8;
     this.last=k;bar.style.setProperty('--ac',colors[Math.min(8,p.rebirth+1)]);
     bar.querySelector('b').textContent='Ур. '+Math.max(1,n)+'  ·  '+(done?'8 рун':p.power>=max?'Открыто':fmt(p.power)+' / '+fmt(max));
     bar.querySelector('small').textContent=done?'Титаны':p.power>=max?'Испытание':dest.short;
     bar.querySelectorAll('u').forEach((el,i)=>el.classList.toggle('on',i<st))
   }
   let offer='',key='';
   if(p.showcase){offer='Продолжить превращение';key='resumeScene'}
   else if(p.legacy){offer='Открыты герои · Смотреть';key='heroes'}
   else if(p.rebirth>=8&&p.streak<2){offer='Бросить молот';key='titans'}
   else if(freeEgg(p)){offer='Забрать первое яйцо';key='egg'}
   else if(p.rebirth===7&&!p.seal){offer='Прочесть восьмую руну';key='seal'}
   if(offer&&!g.both){
     const b=by('coach');
     if(b.dataset.do!==key){b.desc=null;b.dataset.do=key;b.innerHTML='<b>'+offer+'</b>'+ic('arrow',17);b.classList.add('activeNow')}
     g.hud&&(g.hud.lastCoach='')
   }
   if(g.online){
    const showPeers=g.activeIds.filter(i=>i!==g.me);
    text('peerPower',showPeers.length?'· '+showPeers.map(i=>fmt(g.players[i].power)).join(' / '):'');
    by('duelPad').disabled=g.me===2;
    if(g.me===2){by('duelPad').disabled=false;by('duelPad').dataset.do='heroes';by('duelPad').querySelector('b').textContent='Арены'}
   }
 }
 begin(p,skip=false){
   if(p.intro||this.busy)return;
   const g=this.g;p.intro=true;g.save(p);
   if(skip)return;
   this.trail=g.time+18;
   if(!g.online&&!g.both){p.x=-.62;p.z=.57;p.yaw=2.4}
   p.pull=.001;p.pullStart=g.time;p.stretch=0;p.target=null;p.duration=0;p.auto=0;p.action='idle';p.speed=0;
   g.world.reset();foley(4);
   g.ui.toast('Пробуди 7 рун · Начни с гантелей',2450)
 }
 pick(pt){
   if(this.busy)return true;
   const p=this.g.mine;
   if(Math.hypot(pt.x+2.85,pt.z)<.92){this.pets(p,'egg');return true}
   if(Math.hypot(pt.x,pt.z)<.85){if(!p.intro)this.begin(p);else this.g.ui.open('path');return true}
   return false
 }
 reward(p,old,r){
   const g=this.g,was=step(p,old),now=p.step=step(p);
   foley(p.zone,.94+Math.random()*.12+p.streak*.004,.6);
   if(r.exact){sfx('coin',1.28,.6);this.banner('В точку!','+25% силы  ·  серия +1',p)}
   if(now>was){
     p.pulse=g.time;this.levelTime=g.time;
     this.banner('Уровень '+(10*p.rebirth+now),perks[now-1],p);
     sfx('rise',1.65+now*.026,.37);
     if(now===5&&p===g.mine)this.peek=g.time+1.05;
   }
   if(p.reps===10&&freeEgg(p))this.nextEgg=p;
 }
 banner(title,subtitle,p){
   const el=by('runeReward');if(!el)return;
   el.hidden=false;el.style.setProperty('--ac',colors[p.skin]);el.innerHTML=`${runeIcon(clamp(p.rebirth+1,1,8),29)}<div><b>${title}</b><small>${subtitle}</small></div>`;
   el.classList.remove('show');void el.offsetWidth;el.classList.add('show');
   clearTimeout(this.btimer);this.btimer=setTimeout(()=>el.hidden=true,1700)
 }
 tick(dt){
   const g=this.g;
   for(const p of g.players){
    p.aura=pref.aura!==false;
    if(!p.key){p.step=step(p);continue}
    if(p.jump){p.jump+=dt/.7;if(p.jump>=1){p.jump=0;foley(3,.96,.26);p.pulse=g.time}}
    if(p.cast){p.cast+=dt/1.1;if(p.cast>=1)p.cast=0}
    if(p.dash){
      p.dash=Math.max(0,p.dash-dt);
      const a=1-(p.dash/.55)**2;
      p.x=p.flight.x+(p.flight.to.x-p.flight.x)*a;p.z=p.flight.z+(p.flight.to.z-p.flight.z)*a;
      if(p.dash===0){p.pulse=g.time;g.go(p,p.flight.to.id,true)}
    }
    if(p.pull){
     p.pull=clamp((g.time-p.pullStart)/1.13,.0001,1);
     if(p.pull>=1){p.pull=0;g.go(p,0,true)}
    }
   }
   if(this.movie)this.frame(dt);
   else if(this.nextEgg&&!g.ui.page&&!this.modal&&!g.fight&&!g.pending){
     const p=this.nextEgg;this.nextEgg=null;
     if(freeEgg(p))this.pets(p,'free')
   }
   const dist=Math.hypot(g.mine.x+2.85,g.mine.z);
   if(dist>1.8)this.near=false;
   if(dist<1.12&&!this.near&&!this.busy&&!g.ui.page&&!g.fight&&!g.mine.target&&g.mine.intro){
     this.near=true;this.banner('Питомцы',freeEgg(g.mine)?'Первое яйцо бесплатно':'Яйца за 60 и 240 монет',g.mine)
   }
   layer(this.busy||g.fight?0:g.mine.streak)
 }
 jump(p){
   if(!p||this.busy||p.jump||p.pull||this.g.fight||p.duration)return;
   p.jump=.001;sfx('press',1.55)
 }
 skill(p){
   if(!p||this.busy||p.cast||p.pull||this.g.fight)return;
   if(p.skin===8){this.arena(p);return}
   const g=this.g;
   p.cast=.0001;p.pulse=g.time;const z=zones[bestZone(p)];
   if([0,1,4,6].includes(p.skin)&&Math.hypot(p.x-z.x,p.z-z.z)>.7){
     p.target=null;p.auto=p.duration=0;p.speed=1;p.action='run';p.yaw=Math.atan2(z.x-p.x,z.z-p.z);
     p.flight={x:p.x,z:p.z,to:z};p.dash=.55;
     if(p.skin===4)p.jump=.01;
   }else{
     if(!p.duration)g.go(p,z.id,true);
     p.precise=true
   }
   this.banner(skills[p.skin],p.dash?'К лучшему снаряду':'Следующий повтор точный',p);sfx('rise',1+p.skin*.07,.45)
 }
 lock(){
   const g=this.g;g.ui.close();g.cancelInvite();g.clearInput();g.ui.hideToast();this.modal=true;by('field').inert=true;
 }
 unlock(p){
   const g=this.g;
   this.cleanup=null;this.modal=false;by('field').inert=false;
   if(p){this.petSync(p);g.save(p)}
   g.clearInput();g.lastHUD=0;this.last='';
 }
 pets(p,mode){
   if(this.busy||!p?.key)return;
   this.lock();if(freeEgg(p)&&mode!=='list')mode='free';
   if(mode==='free')sfx('coin',1.14);
   this.cleanup=openPets(p,()=>this.unlock(p),mode||'list',{hit:step=>{foley(step===3?4:0,.99+step*.09,.5);if(step===3)sfx('coin')},save:()=>{this.petSync(p);this.g.save(p)}})
 }
 arena(p){
   if(this.busy||p.rebirth<8)return;
   const g=this.g;
   this.lock();p.showcase=0;g.save(p);
   this.titans=openTitans(p,{paired:g.online&&g.seen,send:n=>g.sendTitan(n),save:()=>g.save(p),onClose:()=>{this.titans=null;this.unlock(p)},sound:tone,calm:pref.reduced});
   this.cleanup=()=>this.titans?.close()
 }
 trial(p,i,practice=false){
   if(this.busy)return;
   const g=this.g;
   if(!practice&&(p.power<goal(p)||i!==p.rebirth+1))return;
   this.lock();
   const close=openTrial(i,{calm:pref.reduced,progress:practice?0:p.finalStep,precision:p.buff?.precision||1,sound:tone,
    onClose:()=>this.unlock(p),
    onProgress:n=>{if(!practice&&p.rebirth===7){p.finalStep=Math.max(p.finalStep,n);p.seal=true;g.save(p)}},
    onWin:()=>{
     if(!this.modal)return;
     this.unlock(p);
     if(practice){g.ui.toast('Испытание пройдено!');return}
     if(i!==p.rebirth+1)return;
     p.cleared=i;g.save(p);g.ui.pid=p.id;g.ui.open('portal')
    }});
   if(this.modal)this.cleanup=close;
 }
 portal(p){
   if(!p?.key||this.busy)return;
   if(p.rebirth>=8){this.arena(p);return}
   if(p.power<goal(p))return;
   if(p.cleared!==p.rebirth+1){this.trial(p,p.rebirth+1);return}
   const g=this.g;
   if(!ascend(p))return;
   p.step=step(p);p.legacy=false;
   this.petSync(p);g.save(p);g.requestSync();
   this.scene(p,p.rebirth,false)
 }
 page(page,p,b){
   const g=this.g,ui=g.ui;
   if(g.mode==='home'||!p)return false;
   if(page==='portal'){
    const need=goal(p),i=p.rebirth+1,can=p.power>=need,done=p.rebirth>=8,pass=p.cleared===i;
    const c=colors[done?8:i];
    ui.show(page,done?'Арена титанов':pass?'Печать снята':'Портал · '+code(i),`${b}
     <div class="nextRune" style="--ac:${c}">${heroIcon(done?8:i,105)}
     <div><small>${done?'ФИНАЛ':worlds[i-1]}</small><h3>${done?'Владыка рун':heroes[i]}</h3><span>${done?'Власть над бурей':trials[i-1]}</span></div></div>
     <div class="sigils">${progress(p)}</div>
     ${done?'<p>Бросай молот, поражай титанов и улучшай цепную молнию. Рекорд — '+fmt(p.titans?.best||0)+'.</p>':`
     <div class="powerStep">${fmt(p.power)} / ${fmt(need)} силы</div>
     <div class="track"><i style="width:${Math.min(100,p.power/need*100)}%"></i></div>
     <p>${can?'Сила '+fmt(p.power)+' → 0 · Рост '+mult(boost(p))+' → '+mult(boost(p)+.5):'Нужно ещё '+fmt(need-p.power)+' силы. Каждый новый герой ускоряет рост силы на 50% от базы.'}</p>
     <p class="tiny">${pass?'Испытание пройдено. ':''}Монеты, питомцы, улучшения и рекорды останутся.</p>`}
     <div class="actions">${done?button('titans','Бросить молот','gold'):can?button('ascend',pass?'Переродиться':'Пройти испытание','gold','portal'):button('toBest','К лучшему снаряду','gold','train')}</div>
     ${can&&!done?altBtn('close','Ещё потренироваться'):''}`,'portalSheet');return true
   }
   if(page==='heroes'){
    const top=Math.min(8,p.rebirth);
    if(p.legacy){p.legacy=false;g.save(p)}
    ui.show(page,'Герои и арены',`${b}<div class="sigils">${progress(p)}</div><p class="tiny">Твой облик и арена меняются отдельно. Все бонусы останутся.</p>
     <div class="heroList">${heroes.map((name,i)=>`<div style="--ac:${colors[i]}" class="heroRow ${i>top?'sealed':''}">
       ${heroIcon(i,62)}<div><h3>${name}</h3><small>${i>top?'Откроется на уровне '+i*10:worlds[i]+' · '+skills[i]}</small>
       ${i<=top?`<div>${act('wear',i,i===p.skin?'Надето':'Надеть',i===p.skin?'disabled':'')}${act('travel',i,p.stage===i?'Здесь':'Перейти',p.stage===i?'disabled':'')}${i?act('replay',i,'Сцена'):''}${i?act('practice',i,'Проба'):''}</div>`:''}</div>${i>top?ic('lock'):''}</div>`).join('')}</div>
     ${top===8?button('titans','Арена титанов','gold'):button('portal','Следующее испытание','purple')}`,'heroesSheet');return true
   }
   if(page==='path'){
    const n=step(p),top=Math.min(p.rebirth,7),list=thresholds({rebirth:top});
    ui.show(page,'Путь восьми рун',`${b}<div class="sigils">${progress(p)}</div>
      <p>${worlds[p.stage]} · ${p.rebirth>=8?'Все руны пробуждены':heroes[p.skin]+' → '+heroes[top+1]}</p>
      <div class="stepList">${list.map((k,i)=>`<div class="${i<n?'passed':i===n?'current':''}"><b>${code(i+top*10+1)}</b><span>${perks[i]}</span><b>${i<n?'✓':fmt(k)}</b></div>`).join('')}</div>
      ${button('portal',p.rebirth>=8?'К титанам':'К порталу','gold')}${altBtn('heroes','Коллекция героев')}`,'pathSheet');return true
   }
   return false
 }
 act(k,p,n){
   const g=this.g,u=g.ui;if(g.mode==='home'||!p)return false;
   switch(k){
    case 'challenge': if(g.online&&(g.me===2||!g.activeIds.includes(1))){u.open('room');return true}return false;
    case 'jump':this.jump(p);break;
    case 'cast':this.skill(p);break;
    case 'pull':this.begin(p);break;
    case 'pets':case 'egg':this.pets(p,k==='pets'?'list':'egg');break;
    case 'titans':this.arena(p);break;
    case 'resumeScene':if(p.showcase)this.scene(p,p.showcase,false);break;
    case 'replay':if(n>0&&n<=Math.min(p.rebirth,8))this.scene(p,n,true);break;
    case 'practice':if(n>0&&n<=Math.min(p.rebirth,8))this.trial(p,n,true);break;
    case 'seal':p.seal=true;g.save(p);this.banner('Скрытая руна','Пройди Мировое древо на 80-м уровне',p);u.open('path');break;
    case 'travel':case 'wear':
     if(!Number.isInteger(n)||n<0||n>Math.min(8,p.rebirth))return true;
     if(k==='travel'){p.stage=n;p.x=g.both?(p.id?1.2:-1.2):0;p.z=2.5;p.yaw=3.14;this.angle=this.elevation=0;g.world.reset()}
     else p.skin=n;
     this.lastCostume=-1;u.close();g.save(p);g.requestSync();g.burst('buy');sfx('coin');u.toast(k==='travel'?worlds[n]:heroes[n]);break;
    default:return false
   }
   return true
 }
 scene(p,i,replay){
   if(this.busy||!i||i>8)return;
   const g=this.g;g.ui.close();g.clearInput();g.cancelInvite();g.ui.hideToast();
   const m=this.movie={p,i,replay,t:0,oldPos:{x:p.x,z:p.z,yaw:p.yaw},wait:false};
   p.duration=p.auto=0;p.action='idle';p.cast=p.jump=p.dash=0;p.ascend=.001;
   Object.assign(p,{x:-.62,z:.57,yaw:2.4});
   this.angle=this.elevation=0;
   const c=document.createElement('div');c.id='cinema';c.style.setProperty('--ac',colors[i]);
   c.innerHTML=`<div class="filmVeil"></div><button id="skipRune">Пропустить ${ic('right',17)}</button><div class="sceneTop">${runeIcon(i,32)}<b>ПЕЧАТЬ ${code(i)} / 08</b></div><div id="filmRunes">${Array.from({length:i},(_,j)=>ring(j+1,false)).join('')}</div><div class="sceneCaption"><h2></h2><p></p><button id="awaken" class="btn gold" hidden>${runeIcon(8,28)} Пробудить руну</button></div>`;
   by('field').classList.add('cut');by('field').append(c);m.c=c;
   by('skipRune').onclick=()=>this.finish();
   by('awaken').onclick=()=>this.awaken();g.world.reset();g.requestSync();
   this.caption(i>6?'Семь печатей':worlds[i-1],i>6?'Снова у молота':'Руна пробуждается');
   if(i===8)score('build');else{score(i);sfx('rise',.76+i*.05,.4)}
 }
 caption(title,sub){
   const c=this.movie?.c;if(!c||c.titleNow===title)return;c.titleNow=title;
   c.querySelector('h2').textContent=title;c.querySelector('p').textContent=sub;
 }
 awaken(){
   const m=this.movie;if(!m?.wait||m.fire)return;
   m.wait=false;m.fire=true;m.t=8;
   by('awaken').hidden=true;this.caption('','');score('quiet')
 }
 frame(dt){
   const g=this.g,m=this.movie,{p,i}=m;
   if(!m.wait)m.t+=dt;
   const final=i===8,t=m.t;
   if(final&&!m.fire&&t>=8){
     m.wait=true;m.t=8;by('awaken').hidden=false;
     this.caption('Восьмой знак','Выбери момент удара');
   }
   const u=final?safe((t-1.6)/5.7):safe(t/2.95);
   m.lift=i>=7?safe((t-.48)/(final?2.45:1.55)):0;
   m.rise=final?safe((t-2)/4.3):.45*u;
   m.impact=0;
   p.ascend=.001+.998*u;
   p.yaw=2.4*(1-safe((t-.7)/1.4));
   if(!pref.reduced&&i===1)p.yaw+=Math.PI*2*safe((t-.3)/1.4);
   p.action=t<.75?'idle':'rebirth';p.phase=p.ascend;
   if(t>.75&&!m.transformed){m.transformed=true;p.x=0;p.z=.78}
   const count=final?(m.fire&&t>=8.5?8:Math.floor(safe((t-1.66)/3.3)*7)):Math.ceil(u*i);
   if(count!==m.count){
     m.count=count;m.c.querySelectorAll('.sigil').forEach((x,j)=>x.classList.toggle('shine',j<count));
     if(count>0&&!m.fire)foley(0,.84+.075*count,.24);
   }
   if(final){
     if(!m.wait&&!m.fire&&t>=2)this.caption(t<5?'Семь рун':'Мировое древо',t<5?'Город замирает':'Осталась одна печать');
     if(m.fire&&t>=8.5){
       if(!m.contact){
         m.contact=true;m.t=8.5;
         this.caption('ВЛАДЫКА РУН','Власть над бурей');
         score('strike');g.burst('rebirth');if(!pref.reduced)m.c.classList.add('crack')
       }
       m.impact=1-safe((m.t-8.5)/1.28);
       if(m.t>10.33)this.finish()
     }
   }else{
     if(t>=1.26&&!m.hit){
       m.hit=true;this.caption(heroes[i].toUpperCase(),storyText[i]);g.burst('rebirth');foley(i===7?6:2,.93,.6)
     }
     m.impact=1-safe((t-1.26)/1.15);if(t<1.26)m.impact=0;
     if(t>3.75)this.finish()
   }
 }
 finish(silent=false){
   const m=this.movie;if(!m)return;
   this.movie=null;
   const g=this.g,{p,i}=m;
   m.c.remove();by('field').classList.remove('cut');
   Object.assign(p,m.replay?m.oldPos:{x:g.both?(p.id?1.2:-1.2):0,z:2.52,yaw:.03});
   p.ascend=0;p.action='idle';p.phase=0;p.step=step(p);p.pull=0;
   if(!m.replay){p.showcase=0;g.save(p)}
   if(!m.contact||silent)score('stop');
   g.clearInput();g.requestSync();g.world?.reset();this.last='';
   if(!silent){
    if(i===8)this.banner('Власть над бурей','Испытай молот на арене',p);
    else g.ui.toast(m.replay?'Просмотр завершён':heroes[i]+' · Рост силы '+mult(boost(p)),2150)
   }
 }
}
