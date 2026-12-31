import {ic} from './icons.js';
import {loot} from './loot.js';
import {heroIcon} from './hero-icons.js';
import {petInfo,PET_WORLDS} from './pet-data.js';
import {portrait} from './pet-art.js';
import {canImport} from './social-actions.js';
import {esc as e, list, same, count, number, pretty, when, owner, connected, signed, canRespond, remaining, inspectPet, chunk} from './social-core.js';
import {gym,qr,ghostPath} from './social-art.js';

const labels={
  pickPet:'Выбрать питомца',login:'Войти в профиль',register:'Новый профиль',profile:'Мой профиль',server:'Свой сервер',recover:'Восстановить профиль',
  worlds:'Мои миры',new:'Создать мир',enter:'Войти по коду',invite:'Пригласить друзей',
  friends:'Друзья',gift:'Передать питомца',send:'Проверить подарок',inbox:'Входящие',receipt:'Квитанция',
  hall:'Общий зал',journal:'Журнал зала',review:'Подтверждение',backup:'Резервная копия',choose:'Выбрать мир'
};
export const title = page => labels[page]||'Мои миры';
export const builds = {
  forge:{name:'Кузница',cost:3,art:'flame'},station:{name:'Станция',cost:5,art:'dumbbell'},road:{name:'Дорога',cost:8,art:'bolt'}
};
export const phases = {armor:'Сбить броню',shield:'Удержать щит',strike:'Нанести удар'};
const giftState = {pending:'Ждёт ответа',accepted:'Принят',declined:'Отклонён',expired:'Срок истёк',cancelled:'Отменён'};
const tabs=[['worlds','home','Миры'],['enter','key','Код'],['friends','users','Друзья'],['inbox','spark','Подарки'],['hall','train','Зал'],['profile','person','Профиль']];
export const button=(act,txt,cls='',icon='',v='',disabled=false)=>
 `<button type="button" class="soc-btn ${cls}" data-sc="${act}" data-v="${e(v)}"${act==='tab'||act==='auth'?' aria-pressed="'+(cls==='active')+'"':''}${disabled?' disabled':''}>${icon?ic(icon,18):''}${e(txt)}</button>`;
const b=button;
const pager=({page,pages})=>pages<2?'':`<div class="soc-pager">${b('paginate','Назад','quiet','',page-1,!page)}
  <span aria-live="polite">${page+1} из ${pages}</span>
  ${b('paginate','Дальше','quiet','right',page+1,page+1>=pages)}</div>`;
const submit=txt=>`<button type="submit" class="soc-btn sun">${e(txt)} ${ic('right',17)}</button>`;
const idLabel=id=>`<small class="soc-id">ID ${e(id)}</small>`;
const small=v=>`<p class="soc-copy">${e(v)}</p>`;
const hint=v=>`<p class="soc-hint">${e(v)}</p>`;
const caption=v=>`<div class="soc-eyebrow">${e(v)}</div>`;
const badge=(v,cls='')=>`<span class="soc-tag ${cls}">${e(v)}</span>`;
const row=(...v)=>`<div class="soc-line">${v.join('')}</div>`;
const split=(a,b)=>`<div class="soc-split"><section class="soc-panel soc-summary">${a}</section><section class="soc-panel">${b}</section></div>`;
const stat=(key,n,value)=>`<span class="soc-stat">${loot(key,29)}<span><small>${e(n)}</small><b>${e(value)}</b></span></span>`;
const hero=p=>heroIcon(Math.min(8,count(p?.skin??p?.rebirth??p?.stage)),62);
const stage=v=>PET_WORLDS[Math.min(7,count(v))] || 'Мир '+(count(v)+1);
const cap=v=>`<h3>${e(v)}</h3>`;
const card=(txt,body)=>`<article class="soc-panel">${cap(txt)}${body}</article>`;
const flag=txt=>`<p class="soc-callout">${e(txt)}</p>`;
const btnWorld=()=>b('choose','Сменить мир','quiet','rotate');
const worldHead=(w,extra='')=>`<div class="soc-line soc-between"><div class="soc-titleText">${cap(w.name)}${hint(stage(w.stage)+' · В сети '+count(w.online)+' из '+list(w.members).length)}</div>${extra}</div>`;
export function status(c){
  if(!c.enabled)return ['local','Локальный режим'];
  if(c.status==='syncing')return ['wait','Синхронизация'];
  if(c.stale)return ['wait','Обнови профиль'];
  if(!connected(c))return ['bad','Нет связи'];
  return ['ok',signed(c)?'Сохранено':'Сервер доступен'];
}
export function nav(s){
  const current=({login:'profile',register:'profile',recover:'profile',backup:'profile',server:'profile',new:'worlds',invite:'friends',gift:'friends',send:'friends',receipt:'inbox',journal:'hall'})[s.page]||s.page;
  return tabs.map(([name,icon,label])=>`<button type="button" data-sc="nav" data-v="${name}" ${current===name?'aria-current="page"':''}>${ic(icon,22)}<span>${label}</span></button>`).join('');
}
function guest(s){
  const c=s.c;
  if(signed(c))return split(
    gym()+cap('Без связи с залом')+small('Пока нет связи, подарки и траты приостановлены. Друг сможет зайти в ваш зал со своего устройства, если сервер доступен.')+
    b('close','Назад к игре','sun','play'),
    caption('Постоянные миры')+cap('Нет связи')+hint(c.base)+row(b('retry','Проверить связь','bright','rotate'),b('server','Сменить сервер','quiet','gear')));
  return split(
    gym()+cap('Можно играть сразу')+small('Прогресс гостя хранится в этом браузере. Для быстрой встречи с друзьями аккаунт не нужен.')+
    row(b('close','Продолжить гостем','sun','play'),s.o.quickJoin?b('nav','Быстрый код','','key','enter'):''),
    caption('Постоянные миры')+cap(!c.enabled?'Сервер не подключён':'Нет связи')+
    small('Общий зал, подарки и вход с другого устройства работают через сервер. Временный зал остаётся доступен.')+
    (c.enabled?hint(c.base)+b('retry','Проверить связь','bright','rotate'):'')+
    row(b('server',c.enabled?'Сменить сервер':'Подключить сервер','bright','gear')));
}
function account(s){
  const c=s.c;
  if(s.page==='server'){
    return split(gym()+cap('Адрес сервера')+small('Используй только сервер, которому доверяешь. На нём хранятся твои данные и сохранения.')+
      hint('Адрес не меняется по приглашению. Друзьям нужен тот же сервер.'),
      `<form data-form="server">${caption('Подключение')}<label>Сервер HTTPS<input type="url" required name="server" maxlength="300" autocomplete="off" inputmode="url" spellcheck="false" autocapitalize="off" placeholder="https://gym.example" value="${e(c.base)}"></label>
      ${hint('Без /api и других путей. На этом компьютере можно использовать http://127.0.0.1:8787.')}
      ${submit('Проверить и подключить')}${c.enabled?b('disconnect','Сбросить адрес','quiet'):''}</form>`);
  }
  if(s.page==='backup')return profileSummary(s.backup?.profile||s.backup,'Исходный профиль')+
    small('Это снимок на момент переноса. Текущее сохранение не изменено.')+b('nav','К профилю','bright','person','profile');
  if(s.page==='profile'&&signed(c)){
    const slot=count(c.slot);
    return split(
      profileSummary(c.profile,c.user.name)+idLabel(c.user.id)+hint(c.base)+
      (c.stale?flag('На другом устройстве есть изменения. Загрузи последнюю версию.'):!connected(c)?flag('Нет связи. До подключения подарки и траты приостановлены.'):'')+
      row(b('refreshProfile','Загрузить с сервера','bright','rotate'),b('logout','Выйти','quiet','enter')),
      caption('Два независимых прохождения')+cap(slot?'Дополнительный слот':'Основной слот')+
      small('Герои и питомцы каждого слота хранятся отдельно. Смена слота завершает текущий сеанс мира.')+
      b('slot',slot?'К основному слоту':'Во второй слот','bright','rotate',1-slot)+
      (c.imported?b('backup','Показать копию','quiet','bars',''):slot===0&&s.local?
        canImport(c)?b('import','Перенести профиль гостя','quiet','add',''):hint('Профиль гостя можно перенести один раз в пустой основной слот.'):'')+
      hint('Для входа с другого устройства укажи этот же адрес, имя и пароль.')+
      b('server','Настроить сервер','quiet','gear'));
  }
  if(!connected(c))return guest(s);
  const reg=s.page==='register',recover=s.page==='recover';
  return split(
    gym()+cap(reg?'Собери команду':recover?'На другом устройстве':'Вернись в свой зал')+
    small(reg?'Играй с друзьями в общее время или по очереди. Подарки ждут ответа 48 часов.':
      recover?'Введи прежние имя и пароль. Загрузятся оба слота этого аккаунта. Для сброса забытого пароля обратись к владельцу сервера.':
      'Продолжай с последнего сохранения, даже если создатель мира сейчас не в игре.')+
    b('close','Играть гостем','quiet','gamepad'),
    `<form data-form="auth" method="post">
      <div class="soc-tabs">${b('auth','Вход',reg?'quiet':'active','','login')+b('auth','Регистрация',reg?'active':'quiet','','register')}</div>
      ${hint(c.base)}
      <label>Имя игрока<input type="text" name="name" autocomplete="username" minlength="3" maxlength="24" autocapitalize="off" spellcheck="false" value="${e(s.name)}" required placeholder="3–24 символа"></label>
      <label>Пароль<input type="password" name="pass" autocomplete="${reg?'new-password':'current-password'}" minlength="8" maxlength="128" required placeholder="Минимум 8 символов"></label>
      ${reg?'<label>Повтори пароль<input type="password" required name="repeat" autocomplete="new-password" minlength="8" maxlength="128"></label>':''}
      ${submit(reg?'Создать аккаунт':recover?'Загрузить профиль':'Войти')}
      ${row(!reg&&!recover?b('auth','Восстановить профиль','quiet','','recover'):'',b('server','Сервер','quiet','gear'))}</form>`);
}
function profileSummary(p,name){
  return `<div class="soc-line">${hero(p)}<div>${cap(name)}${small('Открыто форм · '+Math.min(8,count(p?.rebirth))+' из 8')}</div></div>
    ${row(stat('bolt','Сила',number(p?.power)),stat('coin','Монеты',number(p?.coins)),stat('trophy','Рекорд',number(p?.best)))}
    ${hint(stage(p?.stage)+' · Питомцы '+number(p?.pets?.list?.length)+' · Металл '+number(p?.metal)+' · Трофеи '+number(p?.trophies))}`;
}
function enter(s){
  const c=s.c;
  const title=!c.enabled?'Подключить сервер':!connected(c)?'Восстановить связь':!signed(c)?'Войти в профиль':'Войти в мир';
  return split(
    gym()+cap('Один код на команду')+small('Для постоянного мира выбери тот же сервер, что и у друга. Быстрый зал доступен без аккаунта.')+
    hint(c.base||'Сейчас доступна только быстрая игра.')+b('server','Настроить сервер','quiet','gear'),
    `<form data-form="enter">
      <label>Код из приглашения<input name="code" required maxlength="12" value="${e(s.code)}" class="soc-code" spellcheck="false" autocapitalize="characters" autocomplete="off" autocorrect="off" placeholder="ABCD 2345"></label>
      ${submit(title)}
      ${s.o.quickJoin?b('quick','В быстрый зал','bright','gamepad'):''}
      ${hint('Восемь латинских букв или цифр. Выбери тип зала из приглашения.')}</form>`);
}
function create(s){
  return split(gym()+cap('Зал для троих')+small('После первого входа каждый друг сможет вернуться без хозяина. Участники сохраняют личный прогресс.'),
   `<form data-form="new">
     <label>Название мира<input name="worldName" required minlength="1" maxlength="36" value="Наш зал" autocomplete="off"></label>
     <label>Кто может вступить<select name="privacy"><option value="invite">По приглашению</option><option value="private">Пока никто</option></select></label>
     ${submit(s.playing?'Создать и войти':'Создать мир')}${hint(s.playing?'Сначала сохраним текущее прохождение. Приглашения будут в разделе «Друзья».':'Владелец может закрыть вход или заменить код в любое время.')}</form>`);
}
function worlds(s){
  const choose=s.page==='choose';
  const actions=row(b('nav','Создать мир','sun','plus','new'),b('nav','Войти по коду','bright','key','enter'));
  if(!s.worlds.length)return split(gym()+cap('Твой первый зал')+small('Создай мир или войди по коду друга. Следующий вход будет без кода.'),cap('Начать вместе')+actions);
  const results=chunk(s.worlds,s.offset);
  const cards=results.rows.map((w,index)=>{const i=index+results.offset;return `<article class="soc-panel soc-world">
    ${worldHead(w,badge(w.privacy==='private'?'Закрыт':owner(w,s.c.user?.id)?'Мой мир':'Участник'))}
    <div class="soc-minirow">${list(w.members).map(m=>`<span class="soc-member">${heroIcon(Math.min(8,count(m.stage)),32)}<i class="${m.online?'live':''}"></i>${e(m.name)}</span>`).join('')}</div>
    ${hint('Последний вход · '+when(w.lastVisit))}
    ${choose?b('pickWorld','Выбрать','sun','check',i):row(b('play','Войти','sun','play',i),b('members','Друзья','','users',i),b('building','Зал','','train',i))}
   </article>`});
  return (choose?caption('Участники и подарки относятся к выбранному миру'):actions)+pager(results)+`<div class="soc-grid">${cards.join('')}</div>`+pager(results);
}
function inviteScreen(s){
  const w=s.world,admin=owner(w,s.c.user?.id),open=w.privacy==='invite'&&pretty(w.code);
  const qrCode=open?qr(s.link):'';
  return split((qrCode||gym())+cap(w.name)+hint(!open?'Новые участники пока не могут вступить.':
    qrCode?'Друг может отсканировать код на твоём экране.':'Передай другу код из восьми символов.'),
    (open?caption('Код постоянного мира')+`<div class="soc-codeText">${pretty(w.code)}</div>`+
      row(b('copy','Код','','copy','code'),s.link?b('copy','Ссылка','','copy','link'):'',s.link?b('share','Позвать','bright','share'):'')+
      hint('Выберите одинаковый сервер · '+s.c.base)+
      (list(w.members).length>=3?flag('Все три места заняты. Новый участник сможет зайти, когда освободится место.'):hint('Свободно мест · '+(3-list(w.members).length)+' из 3'))+
      (s.copyValue?`<input aria-label="Скопируй вручную" class="soc-select" readonly value="${e(s.copyValue)}">`:''):'')+
    (admin?row(open?b('revoke','Отозвать код','quiet','rotate'):'',b('privacy',open?'Закрыть вход':'Открыть вход','quiet','lock')):'')+
    row(b('playHere','Войти в мир','sun','play'),b('nav','Участники','','users','friends')));
}
function people(s){
  const w=s.world,uid=s.c.user.id,admin=owner(w,uid),gifting=s.page==='gift';
  const self=list(w.members).find(m=>same(m.id,uid));
  const others=list(w.members).filter(m=>m.id&&!same(m.id,uid));
  const info=gifting?petSummary(s.pet):row(hero(self),cap(self?.name||s.c.user.name),badge(admin?'Владелец':'Участник','accent'));
  const tiles=others.map((m,i)=>`<article class="soc-panel">
    <div class="soc-line">${hero(m)}<div class="soc-titleText">${cap(m.name)}
    ${badge(m.online?'В сети':'Не в сети',m.online?'live':'')} ${badge(same(m.id,w.ownerId)?'Владелец':'Участник')}</div></div>
    ${idLabel(m.id)}${hint(stage(m.stage)+' · Рекорд '+number(m.best))}
    ${!m.online?hint('Был в игре · '+when(m.lastVisit)):''}
    ${gifting?b('pickFriend','Выбрать','sun','right',i):row(b('pickFriend','Подарить','','spark',i),admin?b('kick','Исключить','danger','',i):'')}
   </article>`);
  return worldHead(w,btnWorld())+
   `<div class="soc-panel">${info}
     ${row(w.code&&w.privacy==='invite'||admin?b('invite','Приглашения','bright','add'):'',b('nav','Общий зал','quiet','train','hall'))}</div>`+
   (tiles.length?caption(gifting?'Кому передать':'Твоя команда')+`<div class="soc-grid">${tiles.join('')}</div>`:
     flag('Здесь пока только ты. Позови друга, чтобы передавать питомцев и улучшать зал вместе.'));
}
function petSummary(pet){
  const a=petInfo(pet) || pet || {};
  const mult=Number(a.bonus);
  return `<div class="soc-pet">${portrait(pet)||loot(a.shiny?'crown':'bolt',38)}<div class="soc-titleText">
    ${cap((a.shiny?'Сияющий · ':'')+(a.name||'Питомец'))}
    ${small([a.type,a.rarity,'Ур. '+Math.max(1,count(pet?.level)),mult>0?'×'+mult.toFixed(2).replace('.',','):''].filter(Boolean).join(' · '))}
    ${idLabel(pet?.id)}</div></div>`;
}
function choosePet(s){
  const c=s.c,items=s.picks,results=chunk(items,s.offset);
  if(!items.length)return card('Нет питомцев',small('Открой яйцо или перенеси профиль гостя. Питомцы появятся в этом списке.')+b('nav','Мой профиль','','person','profile'));
  return caption('Подарок для '+s.friend.name)+pager(results)+`<div class="soc-grid">${results.rows.map((item,index)=>{
    const i=index+results.offset,state=inspectPet(c,s.liveProfile,item);
    return `<article class="soc-panel">${petSummary(item)}
    ${state.error?hint(state.error):row(state.active?badge('В отряде'):'',state.locked?badge('Защищён'):'',b('pickPet','Выбрать','bright','right',i))}</article>`;
  }).join('')}</div>`+pager(results);
}
function send(s){
  const check=s.check;
  if(!check||check.error)return card('Передача недоступна',flag(check?.error||'Обнови профиль.')+b('nav','К друзьям','bright','users','friends'));
  const {item,locked,active}=check;
  return split(caption('Получатель')+cap(s.friend.name)+idLabel(s.friend.id)+small(s.world.name)+
   petSummary(item)+caption(s.change?.startsWith('×')?'Множитель силы':'Твоя сила за повтор')+`<div class="soc-amount">${e(s.change)}</div>`,
   `<form data-form="gift" method="post">
   ${cap('Подтвердить передачу?')}
   ${small('Питомец будет в резерве до ответа. Если за 48 часов друг не примет подарок, резерв снимется. До принятия можно отменить передачу.')}
   ${locked?'<label class="soc-check"><input type="checkbox" name="unlock" required>Снять защиту с этой копии</label>':''}
   ${active?'<label class="soc-check"><input type="checkbox" name="unequip" required>Убрать из отряда</label>':''}
   ${active||locked?hint('Сначала сохраним изменения у питомца, затем отправим предложение.'):''}
   ${submit('Передать другу')}${b('back','Назад','quiet')}</form>`);
}
function displayState(g){
  return g.status==='pending'&&g.expiresAt&&Number(g.expiresAt)<=Date.now()?'Срок истёк · обнови':Object.prototype.hasOwnProperty.call(giftState,g.status)?giftState[g.status]:'Обнови статус';
}
const receiptBadge=g=>g.status==='pending'?
  `<span class="soc-tag accent" data-pending>${e(displayState(g))}</span>`:
  badge(displayState(g),g.status==='accepted'?'live':'accent');
const countdown=g=>`<p class="soc-hint" data-until="${count(g.expiresAt)}">До возврата · ${e(remaining(g.expiresAt))}</p>`;
function receiptActions(g,user,i){
  return row(canRespond(g,user,'accept')?b('accept','Принять','sun','check',i):'',
    canRespond(g,user,'decline')?b('decline','Отклонить','danger','',i):'',
    canRespond(g,user,'cancel')?b('cancel','Отменить передачу','danger','',i):'');
}
function inbox(s){
  const uid=s.c.user.id;
  const tabs=[['in','Получено'],['out','Отправлено'],['history','История']];
  const totals={in:0,out:0};
  for(const g of s.gifts)if(g.status==='pending')totals[same(g.from?.id,uid)?'out':'in']++;
  const bar=`<div class="soc-tabs">${tabs.map(([k,t])=>b('tab',t+(totals[k]?' · '+totals[k]:''),k===s.tab?'active':'quiet','',k)).join('')}</div>`;
  const matches=s.gifts.map((g,i)=>({g,i,from:same(g.from?.id,uid)})).filter(({g,from})=>
    (from||same(g.to?.id,uid))&&(g.status!=='pending'?'history':from?'out':'in')===s.tab);
  const results=chunk(matches,s.offset);
  const views=results.rows.map(({g,i,from})=>{
    const person=from?g.to:g.from;
    return `<article class="soc-panel">
     ${row(receiptBadge(g),hint(when(g.createdAt)))}
     ${cap((from?'Кому · ':'От кого · ')+(person?.name||'Игрок'))}
     ${idLabel(person?.id)}${petSummary(g.pet)}
     ${g.status==='pending'?countdown(g):''}
     ${receiptActions(g,uid,i)}${b('receipt','Квитанция','quiet','bars',i)}</article>`;
  });
  return bar+(views.length?pager(results)+`<div class="soc-grid">${views.join('')}</div>`+pager(results):card('Подарков пока нет',
    small(s.tab==='history'?'Здесь останутся квитанции завершённых передач.':'Передавай питомцев через карточку или выбери друга в своём мире.')+b('nav','Друзья','bright','users','friends')));
}
function receipt(s){
  const g=s.receipt;
  return split(
    receiptBadge(g)+petSummary(g.pet)+
    caption('Отправитель')+cap(g.from?.name)+idLabel(g.from?.id)+caption('Получатель')+cap(g.to?.name)+idLabel(g.to?.id),
    caption('Номер квитанции')+`<div class="soc-id soc-receipt">${e(g.receipt||g.id)}</div>`+
    small('Отправлено · '+when(g.createdAt))+
    (g.status==='pending'?small('Действует до · '+when(g.expiresAt))+countdown(g):
      small('Закрыто · '+when(g.closedAt)))+
    (g.status==='pending'?receiptActions(g,s.c.user.id,-1):'')+
    b('nav','К подаркам','bright','spark','inbox'));
}
function hall(s){
  const w=s.world,h=w.hall||{},boss=w.boss||{},relay=w.relay||{};
  const phase=Object.prototype.hasOwnProperty.call(phases,boss.phase)?boss.phase:null;
  const participants=list(boss.contributors).map(k=>list(w.members).find(m=>same(m.id,k?.id??k))?.name||k?.name).filter(Boolean);
  return worldHead(w,row(btnWorld(),b('journal','Журнал','','bars')))+
   `<div class="soc-hall">
    <div class="soc-panel soc-summary">${gym(h)}${row(stat('dumbbell','Металл зала',number(h.metal)),stat('trophy','Трофеи зала',number(h.trophies)))}
     ${hint('Твой металл · '+number(s.c.profile?.metal))}${b('work','Внести до 5 металла','bright','plus','metal',!count(s.c.profile?.metal))}</div>
    <div class="soc-buildings">${Object.entries(builds).map(([k,a])=>{
      const level=count(h[k]),full=level>=3;
      return `<article class="soc-build">${loot(a.art,33)}<div>${cap(a.name)}${hint('Ур. '+level+' / 3')}<div class="soc-level">${[1,2,3].map(n=>`<i class="${n<=level?'on':''}"></i>`).join('')}</div></div>
       ${b('work',full?'Максимум':(level?'Улучшить':'Построить')+' · '+a.cost,'','',''+k,full||count(h.metal)<a.cost)}</article>`;
    }).join('')}</div>
   </div>
   <div class="soc-grid">
    <article class="soc-panel">${caption('Босс · Раунд '+Math.max(count(boss.round),1))}
     ${cap(number(boss.hp)+' / '+number(boss.maxHp)+' здоровья')}
     <progress aria-label="Здоровье босса" max="${Math.max(1,count(boss.maxHp))}" value="${count(boss.hp)}"></progress>
     ${small('После победы каждый участник боя получит 15 металла и 1 трофей. В одиночку проходи фазы по очереди.')}
     ${participants.length?hint('Участвовали · '+participants.join(', ')):''}
     ${phase&&boss.hp>0?b('work',phases[phase],'sun','spark',phase):hint('После победы подожди 30 секунд и обнови зал.')}</article>
    <article class="soc-panel">${caption('Эстафета · Забег '+Math.max(1,count(relay.round)))}
     ${cap('Пройдено этапов · '+count(relay.step)+' / 3')}${small('На финише зал получит один трофей.')}
     ${b('work','Пройти этап','bright','play','relay')}
    </article>
    ${w.ghost?card('Лучший забег',ghostPath(w.ghost)+small(w.ghost.name+' · '+Number(w.ghost.seconds||0).toLocaleString('ru-RU')+' с · '+stage(w.ghost.stage))):''}
   </div>`;
}
function journal(s){
  return worldHead(s.world,b('nav','Зал','bright','train','hall'))+
   (list(s.world.log).map(m=>`<article class="soc-entry"><span>${e(when(m.at))}</span><div><b>${e(m.name)}</b> ${e(m.text)}</div></article>`).join('')||flag('Пока нет событий. Здесь появятся рекорды, вклады и постройки команды.'));
}
export function render(s){
  const page=s.page;
  if(s.loading)return `<div class="soc-wait">${loot('portal',66)}${cap('Загружаем данные…')}</div>`;
  if(s.failed)return card('Данные недоступны',row(b('reload','Обновить','bright','rotate'),b('close','Закрыть','quiet')));
  if(page==='review'){
    const a=s.confirm;
    return card(a.title,small(a.description)+(a.more||'')+row(b('confirm',a.label,a.danger?'danger':'sun','check'),b('back','Назад','quiet')));
  }
  if(page==='enter')return enter(s);
  if(['login','register','recover','profile','server','backup'].includes(page))return account(s);
  if(!signed(s.c)||!connected(s.c))return guest(s);
  switch(page){
    case 'worlds':case 'choose':return worlds(s);
    case 'new':return create(s);
    case 'invite':return inviteScreen(s);
    case 'gift':case 'friends':return people(s);
    case 'pickPet':return choosePet(s);
    case 'send':return send(s);
    case 'inbox':return inbox(s);
    case 'receipt':return receipt(s);
    case 'hall':return hall(s);
    case 'journal':return journal(s);
    default:return guest(s);
  }
}
