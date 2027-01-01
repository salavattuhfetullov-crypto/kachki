const kShell=(window.kachkiPage||window).document;
import {ic} from './icons.js';
import {loot} from './loot.js';
import {medals} from './medals.js';
import {pref,sfx,unlockSound,preference} from './sound.js';
import {rank,clean,read,tiers,nextTier,zones,goal,boost,fmt,roomText,validCode,cleanCode,bestZone,mult,names,altColor,nearZone,storePlayer,pay,upgrade,clamp} from './rules.js';
import QR from '../vendor/qrcode.mjs';

export const $=s=>document.querySelector(s);
export const by=s=>document.getElementById(s);
export const text=(id,val)=>{const a=by(id);if(a&&a.textContent!==String(val))a.textContent=val};
export const content=(id,val)=>{const a=by(id);if(a&&a.dataset.version!==val){a.innerHTML=val;a.dataset.version=val}};
export const button=(act,caption,theme='azure',icon='',x='')=>`<button type="button" class="btn ${theme}" data-do="${act}" ${x}>${icon?ic(icon):''}${caption}</button>`;
export const square=(act,icon,label,extra='')=>`<button type="button" class="square ${extra}" data-do="${act}" title="${label}" aria-label="${label}">${ic(icon,22)}</button>`;
const list=(key,str,tail='')=>`<li>${typeof key==='string'?(key[0]===':'?ic(key.slice(1),25):loot(key,36)):''}<div><b>${str}</b><p>${tail}</p></div></li>`;
import {primary,chapter,worlds,gain} from './rules.js'
import {audioPause} from './sound.js'
import {cloud} from './cloud.js'
const readMain=()=>({...clean(read(primary())),key:primary()});
const it=(act,i)=>`data-do="${act}" data-n="${i}"`;
export const cVal=s=>String(s??'').replace(/[<>"'&]/g,k=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[k]));
const noteSave='Прогресс сохраняется в этом браузере.';
const qrMemo=new Map();
export function qrCode(link){
  if(qrMemo.has(link))return qrMemo.get(link);
  const qr=QR(0,'M');qr.addData(link,'Byte');qr.make();let path='';
  const n=qr.getModuleCount();
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))path+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';
  const svg=`<svg role="img" aria-label="QR-код для входа друга" viewBox="0 0 ${n+8} ${n+8}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n+8}v${n+8}H0z"/><path fill="#040e22" d="${path}"/></svg>`;
  if(qrMemo.size>4)qrMemo.clear();qrMemo.set(link,svg);return svg;
}
function stat(label,value,key){return `<div class="stat">${loot(key,27)}<b>${value}</b><small>${label}</small></div>`}
function prog(a,b){return `<div class="track"><i style="width:${Math.min(100,a/b*100)}%"></i></div>`}
function option(k,name,icon){
  return `<button class="option" role="switch" aria-checked="${!!pref[k]}" data-setting="${k}" data-do="pref">${ic(icon)}<span>${name}</span><i></i></button>`;
}
const netText={connecting:'Подключение…',waiting:'Ждём друга',connected:'Друг в зале',reconnecting:'Возвращаем связь…',full:'Зал уже занят',error:'Нет соединения'};
export class View{
  constructor(g){
    this.g=g;this.page='';this.previous=null;this.pid=0;this.quiet=false;
    this.applyOptions();
    document.addEventListener('click',e=>{
      const b=e.target.closest('button[data-do]');if(!b||b.disabled)return;
      if(b.dataset.do!=='mute')sfx('press',.88+Math.random()*.15,.66);
      this.act(b.dataset.do,b,e);
    });
    by('overlay').addEventListener('click',e=>{if(e.target===by('overlay'))this.back()});
    by('overlay').addEventListener('submit',e=>{e.preventDefault();this.join()});
    document.addEventListener('keydown',e=>{
      if(!this.page)return;
      if(e.key==='Escape'){e.preventDefault();this.back();return}
      if(e.key!=='Tab')return;
      const els=[...by('sheet').querySelectorAll('button:not(:disabled),input,a')].filter(el=>el.offsetWidth>0);
      if(!els.length){e.preventDefault();return}
      let ix=els.indexOf(document.activeElement);
      if(ix<0||(!e.shiftKey&&ix===els.length-1)||(e.shiftKey&&ix===0)){e.preventDefault();els[e.shiftKey?els.length-1:0].focus()}
    });
    document.addEventListener('input',e=>{if(e.target.dataset.vol)preference(e.target.dataset.vol,+e.target.value/100)});this.home();
  }
  applyOptions(){
    document.documentElement.classList.toggle('calm',!!pref.reduced);
    const mute=document.querySelector('[data-do="mute"]');
    if(mute){
      const quiet=!pref.music&&!pref.sound;
      mute.innerHTML=ic(quiet?'off':'sound');
      mute.setAttribute('aria-label',quiet?'Включить звук':'Выключить звук');
      mute.title=mute.getAttribute('aria-label');
    }
  }
  home(){
    this.close();by('home').hidden=false;by('field').hidden=true;
    const p=readMain();
    by('homeUI').innerHTML=`
     <div class="topbar">
       <button class="badgebox" aria-label="Мой прогресс" data-do="profile">${loot('trophy',35)}<span><b>${rank(p)}</b><small>${p.rebirth?'Перерождений '+fmt(p.rebirth):'Сила '+fmt(p.power)}</small></span></button>
       <div class="spacer"></div>
       <button class="mailV3" data-do="inbox">${ic('users',19)} Входящие</button>
       <button id="relicPreview" type="button" class="square" title="Подъём молота" aria-label="Смотреть подъём молота"><svg width="25" height="25" viewBox="0 0 24 24" fill="#ffda54" stroke="#fff4b6" stroke-linejoin="round"><path d="M12 2l10 10-4 4L8 6zM12 11 3 20l1 2 2-1 8-8z"/><path d="M4 3v5M1.5 5.5h5M19 18v4M17 20h4" fill="none" stroke="#8ffbff" stroke-width="1.7"/></svg></button>
       ${square('mute',pref.sound||pref.music?'sound':'off','Выключить звук')}
       ${square('settings','gear','Настройки')}
     </div>
     <div class="title-screen">
       <h1 class="word" data-word="КАЧКИ"><span>КАЧКИ</span></h1>
       <div class="strap"><b>ПУТЬ ВОСЬМИ РУН</b></div>
       <i class="spark one">${ic('spark')}</i><i class="spark two">${ic('spark')}</i>
     </div>
     <div class="menuStack homeV3">
      ${button('solo',p.reps||p.power||p.rebirth?'Продолжить':'Играть','gold','play')}
      <div class="fastPair">${button('create','Создать зал','azure','add')}${button('join','Войти по коду','azure','enter')}</div>
      <div class="worldPair"><button data-do="worlds">${ic('users',21)}Мои миры</button><button data-do="new">${ic('add',18)}Создать мир</button><button data-do="enter">Войти в мир</button></div>
     </div>
     <div class="home-extra">
       <button class="textbtn" data-do="help">${ic('info',19)} Как играть</button>
       <button class="textbtn" data-do="slot">${ic('rotate',17)} Слот ${primary()==='main'?1:2} / 2</button>
       <button class="textbtn desktopOnly" data-do="local">${ic('key',22)} Вдвоём на ПК</button>
     </div>`;
    this.applyOptions();
    this.pid=0;this.parentView='';
  }
  toast(msg,ms=2450){
    const t=by('toast');clearTimeout(this.toaster);
    t.textContent=msg;t.hidden=false;t.classList.remove('pop');void t.offsetWidth;t.classList.add('pop');
    this.toaster=setTimeout(()=>{t.hidden=true},ms)
  }
  hideToast(){by('toast').hidden=true;clearTimeout(this.toaster)}
  close(){
    if(!this.page)return;
    const had=this.page;
    this.page='';by('overlay').hidden=true;by('sheet').innerHTML='';audioPause(false);
    by('overlay').classList.remove('typing','shortKeys');
    for(const k of ['--vh','--vvtop','--vvleft','--vvwidth'])by('overlay').style.removeProperty(k);
    by('field').inert=false;by('home').inert=false;
    if(document.activeElement instanceof HTMLInputElement)document.activeElement.blur();
    this.g.clearInput?.();
    if(this.previous?.isConnected&&this.previous.offsetWidth&&this.previous.focus)this.previous.focus({preventScroll:true});
    this.previous=null;
    document.documentElement.style.removeProperty('--vh');
    document.documentElement.style.removeProperty('--vvtop');
    if(had==='join'&&this.g.mode==='home')this.g.clearHash();
  }
  back(){
    if(this.page==='loading')return;
    if(this.page==='duelResult')this.g.dismissResult();
    if(this.page==='pending')this.g.cancelInvite();
    const p=this.parentView;
    if(p){this.parentView='';this.open(p);return}
    this.close();
  }
  show(page,name,inner,klass='',noClose=false,same=false){
    const ov=by('overlay'),body=by('sheet');
    const old=same?body.scrollTop:0;
    this.hideToast();
    if(!this.page){
      this.previous=document.activeElement;
      this.g.clearInput?.();
      by('home').inert=true;by('field').inert=true;
    }
    this.page=page;ov.hidden=false;body.className=klass;
    body.innerHTML=`<header class="modalTitle"><h2 id="modalName">${name}</h2>${noClose?'':square('close','close','Закрыть','exit')}</header>${inner}`;
    body.scrollTop=old;
    if(page!=='join'&&!same)body.focus({preventScroll:true});
  }
  player(){return this.g.mode==='home'?readMain():this.g.players[this.pid]}
  pickPlayer(){
    if(!this.g.both)return '';
    return `<div class="choice sides">${[0,1].map(i=>`<button type="button" ${it('switchP',i)} aria-pressed="${this.pid===i}">${names[i]}</button>`).join('')}</div>`
  }
  join(){
    if(this.page!=='join')return;
    const k=cleanCode(by('code').value);
    if(!validCode(k)){
      text('codeErr','В коде 8 символов. Проверь латинские буквы и цифры от 2 до 9.');
      by('code').focus();return;
    }
    this.g.start('join',k);
  }
  open(page,arg){
    const g=this.g;
    const same=page===this.page,p=this.player(),b=this.pickPlayer();
    const save=g.persistent?g.campaign.status():g.saveFailed?'Сохранение недоступно. Разреши хранение данных в браузере.':noteSave;
    if(page==='menu'&&!g.online)audioPause(true)
    if(page==='partners'){
      this.show('partners','Играть вместе',`<p>Быстрый зал рассчитан на троих. Создатель должен быть в игре. В постоянный мир можно вернуться без хозяина.</p>
      <div class="actions">${button('create','Создать зал','gold','users')}${button('join','Ввести код','azure','enter')}</div>
      ${button('worlds','Мои миры','purple','users')}`);return
    }
    if(g.story.page(page,p,b))return;
    switch(page){
      case 'join':{
        const code=validCode(arg)?arg:'';
        this.show('join',code?'Друг зовёт в зал':'Войти по коду',`
        <p>${code?'Код уже подставлен. Присоединяйся к тренировке!':'Попроси друга создать зал и введи сюда код из восьми символов.'}</p>
        <form id="codeForm" novalidate>
          <label for="code">Код зала</label>
          <input id="code" name="room" aria-describedby="codeErr" lang="en" inputmode="text" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="24" enterkeyhint="go" placeholder="ABCD 2345" value="${roomText(code).trim()}">
          <div id="codeErr" class="err" role="alert"></div>
          <button type="submit" class="btn gold">${ic('enter')} Войти в зал</button>
        </form>
        <p class="tiny">Заходи по приглашению знакомого. ${save}</p>`,'joinSheet');
        const el=by('code');
        el.addEventListener('input',()=>{
          const at=el.selectionStart,len=el.value.length;
          const norm=el.value.toUpperCase().replace(/[-\s]/g,'').slice(0,8);
          el.value=norm.length>4?roomText(norm):norm;
          if(at!=null&&at<len)el.setSelectionRange(at,at);
          text('codeErr','')
        });
        el.addEventListener('paste',e=>{
          const val=e.clipboardData?.getData('text')?.trim()||'';
          const k=cleanCode(val.split('#').pop());
          if(validCode(k)){e.preventDefault();el.value=roomText(k);text('codeErr','')}
        });
        if(!code)el.focus({preventScroll:true});
        break;
      }
      case 'room':{
        if(!g.online)return;
        const blocked=['error','full'].includes(g.status);
        const link=g.link;
        const busy=`<div class="statePill" id="statePill"><i></i><span id="roomState"></span></div>`;
        const master=g.mode==='host'||g.seen;
          this.show('room',blocked?(g.status==='full'?'Зал уже занят':'Нет связи'):g.seen?'Ваш зал':master?'Позови друзей':'Ищем зал',`
          ${busy}
          ${blocked?`<p>${g.status==='full'?'В зале уже три игрока. Спроси у друга новый код.':'Не удалось соединиться. Проверь интернет, затем попробуй ещё раз.'}</p>`:''}
          <button id="codeDisplay" data-do="copyCode" aria-label="Скопировать код ${roomText(g.code)}">${roomText(g.code)} ${ic('copy',21)}</button>
          ${blocked||!master?'':`<div class="qr">${qrCode(link)}</div>`}
            ${!blocked&&master?'<p class="explain" id="inviteNote"></p>':''}
          ${!master&&!blocked?'<p class="explain">Оставь окно открытым. Проверь, что друг уже в зале и у вас одинаковый код.</p>':''}
          <div class="actions">
            ${blocked?button('retry','Повторить попытку','gold','rotate'):master&&!g.seen?button('share','Позвать друзей','gold','share'):button('close','В зал','gold','play')}
          ${!blocked&&master?button('copyLink','Скопировать ссылку','azure','copy'):''}
          </div>
          <div class="under">${blocked||!master?'<button class="textbtn" data-do="leave">В главное меню</button>':!g.seen?'<button class="textbtn" data-do="close">Тренироваться, пока жду '+ic('arrow',18)+'</button>':''}</div>
          ${!g.seen&&master&&!blocked?'<p class="tiny">Зал открыт, пока ты в игре. Делись кодом только с другом.</p>':''}`,'roomSheet');
        this.status();break
      }
      case 'loading':
        this.show('loading','Готовим зал','<div class="load"><i></i></div>','loadingSheet',true);break;
      case 'settings':
      case 'menu':{
        const running=g.mode!=='home';
        this.show(page,running?'Меню зала':'Настройки',`
          <div class="options">
          ${option('sound','Звуки игры','sound')}${option('music','Музыка','music')}${option('reduced','Без тряски и вспышек','spark')}${option('measureFps','Счётчик FPS','bolt')}
          <button class="fxToggle" data-do="hideAura">${g.campaign.hideAura?'Показать':'Скрыть'} ауру</button>
          <button class="fxToggle" data-do="hideOthers">${g.campaign.hideOthers?'Показать':'Скрыть'} чужие эффекты</button>
          </div>
          <div class="volumes">${[['musicVol','Музыка'],['fxVol','Эффекты'],['scoreVol','Сцены']].map(([k,l])=>`<label>${l}<input type="range" min="0" max="100" step="1" value="${Math.round(pref[k]*100)}" data-vol="${k}"></label>`).join('')}</div>
          <div class="minor">Качество графики</div>
          <div class="choice">${['lite','low','auto','high'].map((k,i)=>`<button data-do="quality" data-q="${k}" aria-pressed="${pref.quality===k}">${['2D','Ниже','Авто','Выше'][i]}</button>`).join('')}</div>
          <p class="tiny qualityTip">2D экономит заряд. Переключение между 2D и 3D действует при следующем входе в зал.</p>
          <div class="menuLinks">
          ${running?[['atlas','Карта мира','pin'],['stations','Тренажёры','train'],['forge','Кузница','train'],['heroes','Герои и сцены','person'],['pets','Питомцы','spark'],['portal','Перерождение','spark'],['path','Все миры и уровни','bars'],['medals','Задания','check'],['challenge','Дуэль','gamepad'],['profile','Мои рекорды','person'],['lobby','На площадь','home'],...(g.persistent?[['friends','Приглашение','users'],['hall','Общий зал','users'],['inbox','Входящие','users']]:g.online?[['room','Код и связь','users']]:[['team','Пригласить друзей','users']]),...(p.found?.some(Boolean)?[['retro',g.campaign.retro?'Выйти с крыши':'Ретрозал','rotate']]:[])].map(([key,title,icon])=>`<button data-do="${key}">${ic(icon,20)} ${title} ${ic('right',16)}</button>`).join(''):`<button data-do="login">${ic('person',20)} Профиль мира ${ic('right',16)}</button>`}
          <button data-do="help">${ic('info',20)} Как играть ${ic('right',16)}</button>
          ${kShell.fullscreenEnabled&&kShell.documentElement.requestFullscreen?`<button data-do="fullScreen">${ic('fullscreen',20)} ${kShell.fullscreenElement?'Выйти из полного экрана':'На весь экран'} ${ic('right',16)}</button>`:''}
          <button data-do="about">${ic('bars',20)} Об игре и связи ${ic('right',16)}</button>
          </div>
          <div class="actions">${running?button('leave','В главное меню','slate','home'):button('close','Готово','gold','check')}</div>
          ${running?`<p class="tiny">${save}${g.online?' При выходе связь прервётся.':''}</p>`:''}
        `,'optionsSheet',false,same);
        break
      }
      case 'about':
        this.show('about','Качки · V3',`<div class="about">
          <h3>Путь восьми рун</h3><p>8 миров, 40 этапов, 80 уровней. После последней руны открывается Арена титанов.</p>
          <p>Одиночное прохождение и быстрый зал сохраняются в браузере. Вход в постоянный мир использует отдельный профиль. Перенос старого героя доступен один раз в настройках профиля мира.</p>
          <p>Для быстрого зала используются серверы связи браузеров. Код и ссылка дают доступ к игре. Передавай их только друзьям.</p>
          <p>Облачные миры работают на Cloudflare. Если нет сети, покупки и подарки в них недоступны.</p>
        </div>${button('close','Понятно','gold')}`);break
      case 'help':
        this.show('help','Как играть',`<ul class="guideV3">
          ${list('bolt','Набери силу','Коснись пустого места или удерживай «Качать». Встань на синюю дорожку. Прыжок останавливает тренировку.')}
          ${list('coin','Выведи питомца','За 10 повторов получишь яйцо. Открой его и возьми щенка в отряд. Множители работают в каждом упражнении.')}
          ${list('trophy','Беги под арку','Прыгай через балки и выбирай награду у флага. Оранжевая площадка выдаст кубки, фиолетовая вернёт в зал. Для ворот босса нужны пять флагов.')}
          ${list('swords','Сражайся','Встань на метку. Нажми для удара или удерживай для заряда. Защищайся прыжком. Десять уровней и победа над боссом открывают новую форму.')}
          ${list(':users','Вместе по сети','Выберите «Создать зал» для быстрой игры. Для сохранения группы выберите «Создать мир» и пригласите друзей. У каждого отдельный профиль.')}
          ${list(':key','Управление','Свайп поворачивает камеру. Щипок меняет масштаб. На ПК — WASD, пробел, J для прыжка, E для навыка, Q для рывка, M для карты, R для камеры.')}
         </ul>${button('close','Всё понятно','gold','check')}`,'helpSheet');break;
      case 'profile':{
        this.show('profile','Мой прогресс',`${b}
        <div class="rank">${loot('crown',55)}<b>${rank(p)}</b></div>
        <div class="statGrid">${stat('Сила',fmt(p.power),'bolt')}${stat('Монеты',fmt(p.coins),'coin')}${stat('Повторы',fmt(p.reps),'dumbbell')}${stat('Победы',fmt(p.wins),'trophy')}${stat('Лучшая серия',fmt(p.combo),'flame')}${stat('Перерождения',fmt(p.rebirth),'portal')}</div>
        <p>Рекорд силы <b>${fmt(p.best)}</b> · Металл <b>${fmt(p.metal)}</b> · Кубки <b>${fmt(p.trophies)}</b></p>
        ${g.mode!=='home'?`<div class="statGrid">${g.players.filter(x=>g.visible(x)).map(a=>stat(a===g.mine?'Ты':g.mode==='solo'?'Тренер':names[a.id],fmt(Math.max(a.best||0,a.power)),'trophy')).join('')}</div>`:''}
        <div class="actions">${button('medals','Задания','gold','check')}</div><p class="tiny">${save}</p>`,'profileSheet');break}
      case 'medals':{
        const all=medals(p).map(m=>({...m,done:p.claimed.includes(m.id)}));
        const active=all.filter(m=>m.current>=m.goal&&!m.done);
        if(!same)all.sort((a,b)=>(a.done?2:a.current===a.goal?0:1)-(b.done?2:b.current===b.goal?0:1));
        if(!same)this.order=all.map(m=>m.id);else all.sort((a,b)=>this.order.indexOf(a.id)-this.order.indexOf(b.id));
        this.show('medals','Задания',`${b}
          <div class="subline">Получено ${all.filter(m=>m.done).length} из ${all.length}<b>${loot('coin',23)} ${fmt(p.coins)}</b></div>
          ${active.length>1?button('allRewards','Забрать все награды','gold','check'):''}
          <div class="quests">
          ${all.map(m=>`<div class="quest ${m.done?'done':m.current===m.goal?'ready':''}">
          ${loot(m.icon,37)}<div><b>${m.title}</b><small>${m.desc}</small>${m.done?'':prog(m.current,m.goal)}</div>
          ${m.done?ic('check',22):m.current===m.goal?`<button class="take" data-do="reward" data-k="${m.id}" aria-label="Забрать ${m.reward} монет">+${m.reward} ${loot('coin',21)}</button>`:`<span><b>+${m.reward} ${loot('coin',17)}</b><small>${m.current} / ${m.goal}</small></span>`}
          </div>`).join('')}</div>`,'tasksSheet',false,same);break
      }
      case 'shop':{
        const n=nextTier(p);
        this.show('shop','Снаряжение',`${b}
          <div class="subline">Навсегда, даже после портала<b>${loot('coin',23)} ${fmt(p.coins)}</b></div>
          <div class="tiers">${tiers.map((t,i)=>`<div class="tier level${i} ${p.tier===i?'worn':i===p.tier+1?'next':''}">
            ${loot(['dumbbell','bolt','boxing','flame','crown'][i],37)}
            <div><b>${t.name}</b><small>Сила за повтор ${mult(t.rate)}</small></div>
            ${i<p.tier?ic('check'):i===p.tier?'<b>На тебе</b>':`<b>${t.price} ${loot('coin',19)}</b>`}
          </div>`).join('')}</div>
          <div class="actions">${n?button('buy',p.coins>=n.price?'Купить · '+n.price+' '+loot('coin',25):'Не хватает '+(n.price-p.coins)+' '+loot('coin',23),'gold','',p.coins>=n.price?'':'disabled'):button('close','Максимальный уровень','lime','check')}</div>
          <button class="textbtn" data-do="medals">Награды за задания ${ic('arrow',17)}</button>`,'shopSheet');break
      }
      case 'stations':{
        this.show('stations','Куда пойдём?',`${b}
        <div class="routes">${zones.map(z=>{
          const cost=z.id===4?goal(p):z.cost;
          return `<button class="route" ${it('go',z.id)} style="--z:${z.color}">${loot(z.icon,36)}<div><b>${z.name}</b><small>${z.id===4?'Путь к новой форме':p.power>=cost?'Сила +'+Math.round(gain(p,z,p.streak,g.together)*(p.buff?.power||1)*100)/100+' за повтор':'Откроется при силе '+cost}</small></div>${p.power<cost?ic('lock'):ic('right')}</button>`
        }).join('')}</div>`,'routeSheet');break
      }
      case 'challenge':{
        const kind=g.both?'Играете на одной клавиатуре. Синий жмёт пробел, рыжий — Enter.':g.online?'Ваш друг получит вызов.':'Соперник — компьютер. Попробуй его обойти!';
        this.show('challenge','Силовая дуэль',`
          <div class="duelIntro">${loot('swords',74)}<b>8 раундов</b></div>
          <div class="demoBar"><i></i><b></b></div>
          <p>Нажми, когда метка в золотой зоне. Одна попытка в раунде. Сила, костюм и питомцы не меняют счёт.</p>
          <p>${kind}</p>
          <div class="prize">${loot('trophy',28)} Награда за победу <b>+40 ${loot('coin',23)}</b></div>
          <div class="actions">${button('invite',g.online?'Вызвать друга':'Начать дуэль','hot','play')}</div>`,'challengeSheet');
        break
      }
      case 'pending':
        this.show('pending','Вызов отправлен',`<div class="duelIntro">${loot('swords',78)}</div><p>Ждём ответ друга…</p>${button('cancelDuel','Отменить вызов','slate')}`,'waitSheet',true);break;
    }
  }


  status(){
    const g=this.g;
    if(by('inviteNote'))text('inviteNote',g.activeIds?.length===3?'Все трое в зале. Код пригодится, если кто-то захочет вернуться.':g.seen?'Есть ещё одно место. Пригласи друга по тому же коду.':'До трёх игроков. Отправь обоим одну ссылку или покажи QR-код.');
    const label=g.status==='connected'?'В зале '+g.activeIds.length+' / 3':netText[g.status]||'Подключение…';
    text('roomState',g.mode==='join'&&g.status==='waiting'?(g.detail||'Ищем зал'):label);text('netText',g.status==='connected'?label:g.status==='waiting'?roomText(g.code):label);
    for(const id of ['statePill','friend']){const el=by(id);if(el)el.dataset.net=g.status}
  }
  medalGive(id){
    const p=this.player();let n=0;
    for(const m of medals(p)){
      if((!id||id===m.id)&&m.current===m.goal&&!p.claimed.includes(m.id)){
        p.claimed.push(m.id);n+=m.reward;
      }
    }
    if(!n)return;
    pay(p,n);this.g.save(p);sfx('coin');if(this.g.mode!=='home')this.g.burst('buy');
    this.open('medals');this.toast('Награда  +'+n+' монет',1600);
  }
  async share(action){
    const g=this.g;if(!g.online)return;
    const str=action==='copyCode'?g.code:g.link;
    if(action==='share'&&navigator.share){
      try{await navigator.share({title:'Качки — Путь восьми рун',text:'Заходи ко мне в зал! Код '+roomText(g.code),url:str});return}
      catch(e){if(e.name==='AbortError')return}
    }
    try{await navigator.clipboard.writeText(str);this.toast(action==='copyCode'?'Код скопирован':'Ссылка скопирована')}
    catch{
      const a=document.createElement('input');a.value=str;a.readOnly=true;
      a.setAttribute('aria-label','Ссылка на зал');a.className='copybox';by('sheet').appendChild(a);a.focus();a.select();
      let done=false;try{done=document.execCommand('copy')}catch{}
      if(done){a.remove();this.toast('Скопировано')}else this.toast('Скопируй выделенный текст')
    }
  }
  onlinePrompt(on){
    by('asks').innerHTML=on?`<div class="invitation"><span>${loot('swords',30)} Вызов на дуэль!</span><div>${button('decline','Позже','slate')}${button('accept','Принять','gold')}</div></div>`:'';
  }
  act(k,el,e){
    const g=this.g;
    const val=Number(el?.dataset.n||0);
    if(k==='close'){this.back();return}
    if(this.page==='loading')return;
    if(!this.page||this.page==='duelResult')this.parentView='';
    if(!this.page)this.pid=g.mode==='home'?0:g.me;
    if(el?.dataset.player!=null&&g.both)this.pid=Number(el.dataset.player);
    if(g.story.act(k,this.player(),val))return;
    switch(k){
      case 'create':g.start('host');break;
      case 'retry':g.start(g.mode,g.code);break;
      case 'solo':g.start('solo');break;
      case 'local':g.start('local');break;
      case 'leave':g.leave();break;
      case 'mute':{
        const mute=pref.sound||pref.music;
        if(mute){this.audioBefore=[pref.sound,pref.music];preference('sound',false);preference('music',false)}
        else{const [s,m]=this.audioBefore||[true,true];preference('sound',s);preference('music',m);unlockSound();sfx('press')}
        this.applyOptions();break
      }
      case 'pref':{
        const key=el.dataset.setting;preference(key,!pref[key]);el.setAttribute('aria-checked',String(pref[key]));
        if(key==='reduced'&&pref.reduced)g.fx.reset();unlockSound();this.applyOptions();break
      }
      case 'quality':{
        preference('quality',el.dataset.q);g.autoLite=false;
        document.querySelectorAll('[data-q]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.q===pref.quality)));
        break;
      }
      case 'fullScreen':
        Promise.resolve(kShell.fullscreenElement?kShell.exitFullscreen():kShell.documentElement.requestFullscreen())
          .then(()=>{if(this.page)this.open(this.page)}).catch(()=>this.toast('Полный экран недоступен'));break;
      case 'share':case 'copyCode':case 'copyLink':this.share(k);break;
      case 'switchP':this.pid=val;this.open(this.page);break;
      case 'reward':case 'allRewards':this.medalGive(el.dataset.k);break;
      case 'buy':{
        const p=this.player();
        if(upgrade(p)){
          g.save(p);sfx('coin');g.burst('buy');this.open('shop');
          this.toast('Новый уровень — '+tiers[p.tier].name);g.requestSync();
        }
        break;
      }
      case 'go':case 'toBest':{
        const p=this.player();this.close();
        const i=k==='go'?val:bestZone(p);if(p.z<-11)g.campaign.back(true);g.go(p,i,true);break;
      }
      case 'ascend':{
        const p=this.player();this.close();g.rebirth(p);break;
      }
      case 'challenge':{
        if(g.online&&!g.seen)this.open('room');else this.open(k);
        break;
      }
      case 'invite':this.close();g.invite();break;
      case 'accept':this.close();g.answer(true);break;
      case 'decline':g.answer(false);break;
      case 'cancelDuel':this.close();g.cancelInvite();break;
      case 'quitDuel':g.stopDuel(true);break;
      case 'again':this.close();g.dismissResult();g.invite();break;
      case 'returnDuel':this.close();g.dismissResult();break;
      default:
        if(['settings','menu','profile','shop'].includes(this.page))this.parentView=this.page;
        this.open(k);
    }
  }
}
