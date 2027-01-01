import {goal,grow,boost,mult,rank,nearZone,fmt,bestZone,clamp,ascend,zones,gain,names} from './rules.js';
import {openPets,freeEgg,activePets,petBuff,initPets} from './pets.js';
import {openTitans} from './titans.js';
import {openTrial} from './trials.js';
import {heroIcon,runeIcon} from './hero-icons.js';
import {sfx,pref,score,foley,layer} from './sound.js';
import {by,button,text} from './ui.js';
import {ic} from './icons.js';
import {threshold,levelFor} from './balance.js'
import {worlds,progression,chapter,primary,setSlot,read,write} from './rules.js'
import {levelAccent,audioWorld} from './sound.js'
import {initGear} from './forge.js'
import {heroNames as heroes} from './wardrobe.js'
import {returnToPlaza,routeBest} from './course.js'
import {mountCampaign,refreshCampaign,placeCampaign} from './world-hud.js'
export {heroes,worlds}
export const marks=Array.from({length:10},(_,i)=>i+1)
export const colors=['#68ceff','#4afcea','#64a4ff','#c690ff','#ffa845','#86ef77','#fd87d1','#8fe8ff','#ffe18e'];
const skills=['Рывок','Энерготрос','Рикошет','Волна','Полёт','Обвал','Разлом','Бросок','Буря'];
const perks=['Ровная стойка','Крепкая хватка','След героя','Стальные плечи','Связка упражнений','Силовой подход','Командный приём','Ударная волна','Аура героя','Способность']
const storyText=['Семь печатей держат молот','Притягивайся к снарядам','Возвращай щит рикошетом','Заряди круговую волну','Пролетай сквозь кольца','Разрушай каменные печати','Проведи луч через порталы','В осколке скрыта восьмая руна','Власть над бурей'];
const trials=['Золотая зона','Трос над городом','Стена щита','Одна волна','Воздушная трасса','Каменные печати','Путь луча','Последний разряд'];
export function thresholds(p){return marks.map(i=>threshold(progression(p),i))}
export function step(p,power=p.power){return p.rebirth>=8?10:levelFor(progression(p),power)}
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
   p.intro=true;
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
   mountCampaign(this,g,p);this.refresh()
 }
 labels(){placeCampaign(this.g)}
 refresh(){refreshCampaign(this.g)}
 begin(p,skip=false){
   const g=this.g
   if(!p||this.busy||skip)return
   if(p.rebirth>=7){g.ui.open('portal');return}
   if(g.campaign.retro)return g.ui.open('portal')
   if(Math.hypot(p.x,p.z-14)>3){
     p.target={x:-.68,z:14.62,pull:true};this.angle=Math.PI
     g.ui.toast('Подойди к молоту и попробуй сдвинуть его');return
   }
   p.duration=p.speed=0;p.target=null;p.tread=false;p.training=null;p.action='idle';p.pull=.01
   p.x=-.62;p.z=14.57;p.yaw=2.4;g.clearInput()
   this.banner('Пробуди 7 рун','Молот ждёт возвращения Тора',p);sfx('punch',.65)
 }
 pick(){return false}
 reward(p,old,r){
   const g=this.g,was=step(p,old),now=p.step=step(p);
   foley(p.zone,.94+Math.random()*.12+p.streak*.004,.6);
   if(r.exact){sfx('coin',1.28,.6);this.banner('В точку!','+25% силы  ·  серия +1',p)}
   if(now>was){
     p.pulse=g.time;this.levelTime=g.time;
     this.banner('Уровень '+(10*p.rebirth+now),perks[now-1],p);
     levelAccent(10*p.rebirth+now);
     if(now===5&&p===g.mine)this.peek=g.time+1.05;
   }
   if(p.reps===10&&freeEgg(p))this.banner('Первое яйцо','Нажми «Открыть здесь»',p)
 }
 banner(title,subtitle,p){
   const el=by('runeReward');if(!el)return;
   el.hidden=false;el.style.setProperty('--ac',colors[p.skin]);el.innerHTML=`${runeIcon(clamp(p.rebirth+1,1,8),29)}<div><b>${title}</b><small>${subtitle}</small></div>`;
   el.classList.remove('show');void el.offsetWidth;el.classList.add('show');
   clearTimeout(this.btimer);this.btimer=setTimeout(()=>el.hidden=true,1700)
 }
 tick(dt,real=dt){
   const g=this.g
   for(const p of g.players){
     if(p.pull){p.pull+=dt/2.5;if(p.pull>=1){p.pull=0;p.yaw=Math.PI;g.world.reset()}}
   }
   if(this.movie)this.frame(real)
   layer(this.busy||g.fight?0:g.mine.streak)
 }
 jump(p){this.g.campaign.jump(p)}
 skill(p){this.g.campaign.skill(p)}
 lock(){
   const g=this.g;g.ui.close();g.cancelInvite();g.clearInput();g.ui.hideToast();this.modal=true;by('field').inert=true;
 }
 unlock(p){
   const g=this.g;
   this.cleanup=null;this.modal=false;by('field').inert=false;
   if(p){this.petSync(p);g.save(p)}
   g.clearInput();g.lastHUD=0;this.last='';
 }
 pets(p,mode){this.g.campaign.pets(p,mode)}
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
   const g=this.g
   if(p.bosses[p.rebirth]!==3){g.ui.open('portal');return}
   const final=p.rebirth===7
   if(!ascend(p))return
   if(final){p.stage=7;p.pendingFate=true}else returnToPlaza(p,true)
   p.weapon=Math.max(0,2*(p.rebirth-1));initGear(p)
   p.step=step(p);p.legacy=false;p.training=null;p.tread=false
   this.petSync(p);g.campaign.commit(p);g.requestSync()
   this.scene(p,p.rebirth,false)
 }
 page(page,p,b){
   const g=this.g,ui=g.ui;
   if(g.mode==='home'||!p)return false;
    if(page==='bank'){
      ui.show('bank','Вернуться в зал?',`<p>В этом забеге собрано кубков: ${g.campaign.roadState?.bank||0}. Заверши попытку или продолжи от флага.</p>${button('bankYes','Забрать и вернуться','gold')}${button('bankNo','Остаться на трассе','purple')}`,'',true);return true
    }
    if(page==='portal'){
    const need=goal(p),i=p.rebirth+1,can=p.power>=need,done=p.rebirth>=8,pass=p.bosses[i-1]===3;
    const c=colors[done?8:i];
    ui.show(page,done?'Арена титанов':pass?'Печать снята':'Портал · '+code(i),`${b}
     <div class="nextRune" style="--ac:${c}">${heroIcon(done?8:i,105)}
     <div><small>${done?'ФИНАЛ':worlds[i-1]}</small><h3>${heroes[done?8:i]}</h3><span>${done?'Власть над судьбой':'Босс · '+(p.bosses[i-1]||0)+' из 3 фаз'}</span></div></div>
     <div class="sigils">${progress(p)}</div>
     ${done?'<p>Бросай молот, поражай титанов и улучшай цепную молнию. Рекорд — '+fmt(p.titans?.best||0)+'.</p>':`
     <div class="powerStep">${fmt(p.power)} / ${fmt(need)} силы</div>
     <div class="track"><i style="width:${Math.min(100,p.power/need*100)}%"></i></div>
     <p>${can?(pass?(i===8?'Сила останется для рекордов.':'После перехода сила новой главы начнётся с нуля.'):'Пройди пять участков трассы и победи босса.'):('Нужно ещё '+fmt(need-p.power)+' силы. Пробуй этапы уже сейчас.')}</p>
     <p class="tiny">${pass?'Босс повержен. ':''}Монеты, предметы, питомцы и рекорды останутся.</p>`}
     <div class="actions">${done?button('titans','Бросить молот','gold'):can&&pass?button('ascend','Переродиться','gold','portal'):button('routeStart',pass?'На площадь':'На трассу','gold','arrow')+(can?'':button('training','Тренироваться','purple','train'))}</div>
     ${can&&!done?altBtn('close','Ещё потренироваться'):''}`,'portalSheet');return true
   }
   if(page==='heroes'){g.campaign.wardrobe(p);return true}
   if(page==='path'){
    const n=step(p),top=Math.min(p.rebirth,7),list=thresholds({rebirth:top});
    ui.show(page,'Путь восьми рун',`${b}<div class="sigils">${progress(p)}</div>
      <p>${worlds[p.stage]} · ${p.rebirth>=8?'Все руны пробуждены':heroes[p.skin]+' → '+heroes[top+1]}</p>
      <div class="stepList">${list.map((k,i)=>`<div class="${i<n?'passed':i===n?'current':''}"><b>${code(i+top*10+1)}</b><span>${perks[i]}</span><b>${i<n?'✓':fmt(k)}</b></div>`).join('')}</div>
      ${button('portal',p.rebirth>=8?'К титанам':'Перерождение','gold')}<div class="voyage">${worlds.slice(0,8).map((w,i)=>act('travel',i,w,i>top?'disabled':'')).join('')}</div>${altBtn('heroes','Коллекция героев')}`,'pathSheet');return true
   }
   return false
 }
 act(k,p,n){
   const g=this.g,u=g.ui,c=g.campaign;
   if(['login','worlds','new','enter','inbox','friends','hall'].includes(k)){c.social(k);return true}
   if(k==='slot'){setSlot(primary()==='main'?1:0);u.home();return true}
   if(k==='hideAura'||k==='hideOthers'){c[k]=!c[k];write(k==='hideAura'?'muteAura':'muteGuests',c[k]);if(u.page)u.open(u.page);return true}
   if(g.mode==='home'||!p)return false;
   if(['buy','reward','allRewards','ascend'].includes(k)&&c.offline()){u.toast('Для этого действия нужна связь с сервером');return true}
   switch(k){
    case 'bankYes':case 'bankNo':{const bank=c.bank;c.bank=null;u.close();if(bank)(k==='bankYes'?bank.yes:bank.no)();g.world.reset();break}
    case 'hatchHere': c.giftEgg(p);break;
    case 'addFriend':case 'storePet':c.finishEgg(k==='addFriend');break
    case 'team':if(g.persistent)c.social('friends');else if(g.online)u.open('room');else u.open('partners');break
    case 'forge':c.forge(p);break
    case 'atlas':c.atlas();break
    case 'lobby':if((c.roadState?.bank||0)>0){c.bank={yes:()=>c.back(true),no:()=>{}};u.open('bank')}else c.back();break
    case 'retro':c.enterRetro();break
    case 'training':u.close();if(p.z< -11)c.back(true);u.open('stations');break
    case 'routeStart':u.close();if(chapter(p)!==progression(p))c.to(progression(p));if(p.z< -11)c.atlas();else{this.angle=this.elevation=0;p.target={x:-2,z:-13.65};u.toast('Вперёд под синюю арку!')};break
    case 'belt':c.treadTarget(n);break
    case 'market':c.pets(p,'egg',n);break
    case 'dash':c.dash(p);break
    case 'heavy':c.attack(p,true);break
    case 'aim':if(c.duel?.target)p.target={...c.duel.target};break
    case 'assist':c.boss?.hit(p,'assist');break
    case 'retryBoss':c.boss?.practice(p);break
    case 'heroes':c.wardrobe(p);break
    case 'eye':this.angle=this.elevation=0;c.zoom=1;break
    case 'challenge':{
      if(!g.online)return false;
      if(g.me===2){u.toast('Дуэль доступна первым двум игрокам. Можно вместе проходить трассу и боссов.',3600);return true}
      if(!g.activeIds.includes(1-g.me)||!g.seen){
        if(g.persistent){u.close();c.social('friends')}else u.open('room')
        return true
      }
      return false;
    }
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
     if(k==='travel'){c.to(Math.min(n,7));return true}
     else p.skin=n;
     this.lastCostume=-1;u.close();g.save(p);g.requestSync();g.burst('buy');sfx('coin');u.toast(k==='travel'?worlds[n]:heroes[n]);break;
    default:return false
   }
   return true
 }
 scene(p,i,replay){
   if(this.busy||!i||i>8)return;
   const g=this.g;g.ui.close();g.clearInput();g.cancelInvite();g.ui.hideToast();
   const m=this.movie={p,i,replay,t:0,len:[0,5,6,6,7,6,8,9,13.5][i],oldPos:{x:p.x,z:p.z,y:p.y,yaw:p.yaw},wait:false};
   p.duration=p.auto=0;p.action='idle';p.training=null;p.tread=false;p.y=p.cast=p.jump=p.jumpTime=p.dash=0;p.ascend=.001;
   Object.assign(p,{x:-.62,z:.57,yaw:2.4});
   this.angle=this.elevation=0;
   const c=document.createElement('div');c.id='cinema';c.style.setProperty('--ac',colors[i]);
   c.innerHTML=`<div class="filmVeil"></div><button id="skipRune">Пропустить ${ic('right',17)}</button><div class="sceneTop">${runeIcon(i,32)}<b>ПЕЧАТЬ ${code(i)} / 08</b></div><div id="filmRunes">${Array.from({length:i},(_,j)=>ring(j+1,false)).join('')}</div><div class="sceneCaption"><h2></h2><p></p><button id="awaken" class="btn gold" hidden>${runeIcon(8,28)} Пробудить руну</button></div>`;
   by('field').classList.add('cut');by('field').append(c);m.c=c;
   by('skipRune').onclick=()=>this.finish();
   by('awaken').onclick=()=>this.awaken();g.world.reset();g.requestSync();
   this.caption(i>6?'Семь печатей':worlds[i-1],i>6?'Снова у молота':'Руна пробуждается');
   if(i===8){
     score('build')
     const draw=document.createElement('div')
     draw.id='drawRune';draw.hidden=true;draw.setAttribute('aria-hidden','true')
     draw.innerHTML='<svg viewBox="0 0 160 128"><path class="faint" d="M25 92L76 23V107L135 42"/><path class="trail" d="M25 92L76 23V107L135 42" pathLength="4"/></svg>'
     c.append(draw)
     let step=0
     const move=e=>{
       if(!m.wait||!draw.hasPointerCapture(e.pointerId))return
       const r=draw.getBoundingClientRect(),x=(e.clientX-r.left)*160/r.width,y=(e.clientY-r.top)*128/r.height
       const a=[[25,92],[76,23],[76,107],[135,42]][step]
       if(a&&Math.hypot(x-a[0],y-a[1])<33){step++;draw.lastChild.lastChild.style.strokeDashoffset=4-step;if(step===4)this.awaken()}
     }
     draw.onpointerdown=e=>{step=0;draw.setPointerCapture(e.pointerId);move(e)}
     draw.onpointermove=move
   }else score(i)
 }
 caption(title,sub){
   const c=this.movie?.c;if(!c||c.titleNow===title)return;c.titleNow=title;
   c.querySelector('h2').textContent=title;c.querySelector('p').textContent=sub;
 }
 awaken(){
   const m=this.movie;if(!m?.wait||m.fire)return;
   m.wait=false;m.fire=true;m.t=7;m.c.classList.remove('traceRune');
   by('drawRune').hidden=true;by('awaken').hidden=true;this.caption('','');score('quiet')
 }
 frame(dt){
   const g=this.g,m=this.movie,{p,i}=m;
   if(!m.wait)m.t+=dt;
   const final=i===8,t=m.t;
   if(final&&!m.fire&&t>=7){
     m.wait=true;m.t=7;by('awaken').hidden=false;by('drawRune').hidden=false
     m.c.classList.add('traceRune');this.caption('Начертить последнюю руну','Проведи по знаку или нажми кнопку')
   }
   const u=final?safe((t-1.6)/6.7):safe(t/(m.len*.89));
   m.lift=i>=7?safe((t-(final?2.54:4.08))/(final?2.45:1.75)):0;
   m.rise=final?safe((t-2.95)/4):.45*u;
   m.impact=0;
   p.ascend=.001+.998*u;
   p.yaw=2.4*(1-safe((t-.7)/1.4));
   if(!pref.reduced&&i===1)p.yaw+=Math.PI*2*safe((t-.3)/1.4);
   p.action=t<.75?'idle':'rebirth';p.phase=p.ascend;
   if(t>.75&&!m.transformed){m.transformed=true;p.x=0;p.z=.78}
   const count=final?(m.fire&&t>=7.5?8:clamp(1+Math.floor((t-3.08)/.545),0,7)):Math.ceil(u*i);
   if(count!==m.count){
     m.count=count;m.c.querySelectorAll('.sigil').forEach((x,j)=>x.classList.toggle('shine',j<count));

   }
   if(final){
     if(t>=2.2)by("filmRunes").hidden=true;
     if(!m.wait&&!m.fire&&t>=3)this.caption(t<5?'Семь рун':'Иггдрасиль',t<5?'Пройденные миры':'Осталась одна печать')
     if(m.fire&&t>=7.5){
       if(!m.contact){
         m.contact=true;m.t=7.5;
         this.caption('КОРОЛЬ РУН ТОР','Власть над судьбой')
         score('strike');g.burst('rebirth');if(!pref.reduced)m.c.classList.add('crack')
       }
       m.impact=1-safe((m.t-7.5)/1.28)
       if(m.t>=13.5){m.natural=true;this.finish()}
     }
   }else{
     const peak=[0,4.13,4.02,4.51,5.02,3.78,6.16,6.15][i]
     if(t>=peak&&!m.hit){
       m.hit=true;this.caption(heroes[i].toUpperCase(),storyText[i]);
     }
     m.impact=t<peak?0:1-safe((t-peak)/1.15)
     if(t>=m.len){m.natural=true;this.finish()}
   }
 }
 finish(silent=false){
   const m=this.movie;if(!m)return;
   this.movie=null;
   const g=this.g,{p,i}=m;
   m.c.remove();by('field').classList.remove('cut');
   Object.assign(p,m.replay?m.oldPos:{x:g.both?(p.id?1.2:-1.2):0,y:0,z:i===8?-714:5,yaw:Math.PI});
   if(!m.replay){p.stage=Math.min(i,7);g.campaign.bind(p.stage);if(i===8)p.pendingFate=true}
   p.ascend=0;p.action='idle';p.phase=0;p.step=step(p);p.pull=0;
   if(!m.replay){p.showcase=0;g.save(p)}
   if(!m.natural||silent)score('stop');if(!silent)audioWorld(p.rebirth);
   g.clearInput();g.requestSync();g.world?.reset();this.last='';
   if(!silent){
    if(i===8&&!m.replay)this.banner('Власть над судьбой','Примени восьмую руну, чтобы разорвать петлю',p);
    else g.ui.toast(m.replay?'Просмотр завершён':heroes[i]+' · Рост силы '+mult(boost(p)),2150)
   }
 }
}
