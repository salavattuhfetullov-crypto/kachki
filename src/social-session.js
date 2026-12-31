import {clean,read} from './rules.js';
import {ALPHABET} from './net-packets.js';
import {list,clone,same,once,codeOf,target,identity,invite,endpoint,number,owner,signed,connected,ready,seatOf} from './social-core.js';
import {required,guard,canImport,planGift,offer,answer} from './social-actions.js';
import {builds,phases} from './social-panels.js';

const worldPages=['friends','gift','hall','journal','invite'];
const authPages=['login','register','recover','profile'];
const validName=/^[a-zа-яё0-9 _-]{3,24}$/i;
const validWorld=/^[а-яёa-z0-9 _!.,«»()'’:-]{1,36}$/i;
const normalizeName=v=>String(v||'').normalize('NFKC').trim().replace(/ +/g,' ');
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);

export class SocialSession{
  constructor(c,mode,o,hooks){
    this.c=c;this.o=o;this.ui=hooks;
    this.mode=target(mode);this.page=this.mode;this.wanted=this.mode;
    this.code=codeOf(o.code);this.tab='in';this.name='';
    this.scope=identity(c);this.pet=o.pet?{...o.pet}:null;this.startScope=signed(c)?this.scope:'';
    this.worlds=[];this.gifts=[];this.picks=[];this.offset=0;this.closed=false;this.busy=false;
    this.wasConnected=connected(c);
    // Inspecting a different hall must not silently retarget an ongoing game.
    this.playing=signed(c)&&o.p?.key==='cloud.'+c.user.id+'.'+c.slot&&o.play?c.currentWorld:null;
  }
  get local(){
    const raw=own(this.o,'localProfile')?this.o.localProfile:read('main');
    const data=typeof raw==='function'?raw():raw;
    return data&&typeof data==='object'?data:null;
  }
  get online(){return signed(this.c)&&connected(this.c)}
  get link(){return this.world?.privacy==='invite'?invite(this.world.code,this.ui.location):''}
  get liveProfile(){
    const p=this.o.p,c=this.c;
    const belongs=!p?.key||p.key==='cloud.'+c.user?.id+'.'+c.slot;
    return belongs&&this.startScope===identity(c)&&p?.pets?.list?p:c.profile;
  }
  notice(msg,bad=false){if(!this.closed)this.ui.notice(msg,bad)}
  updated(profile=this.c.profile){
    if(profile && this.o.updated)this.o.updated(clone(profile));
  }
  clear(){
    this.world=null;this.friend=null;this.worlds=[];this.gifts=[];this.picks=[];this.offset=0;
    this.receipt=this.confirm=this.plan=this.check=this.backup=null;
    this.copyValue='';this.scope=identity(this.c);
    if(this.startScope && this.scope!==this.startScope){this.pet=null;this.playing=null}
  }
  show(page,loading=false){
    if(this.closed)return;
    const keepPage=page==='review'||this.page==='review'||
      [page,this.page].every(k=>k==='pickPet'||k==='send')||
      [page,this.page].every(k=>k==='inbox'||k==='receipt');
    if(page!==this.page&&!keepPage)this.offset=0;
    this.page=page;this.failed=false;this.loading=loading;this.copyValue='';
    this.wasConnected=connected(this.c);
    this.scope=identity(this.c);this.ui.paint();
  }
  changed(){
    if(this.closed)return;
    this.ui.status();
    if(this.busy)return;
    if(this.scope!==identity(this.c)){
      this.clear();this.show(signed(this.c)?'profile':'login');
      this.notice('Сеанс изменился. Проверь выбранный профиль.');
    }else if(this.wasConnected!==connected(this.c)){
      this.wasConnected=connected(this.c);
      // A stale confirmation is never replayed on reconnect.
      if(!this.wasConnected){
        if(!['enter','server','login','register','recover','profile'].includes(this.page)){
          if(this.page==='review')this.confirm=null;
          this.wanted=target(this.page);
          this.show(this.c.stale?'profile':'login');
        }else if(this.page==='profile')this.ui.paint();
      }else if(this.page==='login'||this.page==='profile'){
        this.show(signed(this.c)?'profile':'login');
      }
    }
  }
  async run(fn){
    if(this.closed||this.busy)return;
    this.busy=true;this.notice('');this.ui.lock(true);
    try{await fn()}
    catch(err){
      if(this.closed)return;
      if(this.scope!==identity(this.c)){this.clear();this.show(signed(this.c)?'profile':'login')}
      else if(this.loading){
        this.loading=false;this.failed=connected(this.c);
        this.ui.paint();
      }
      if(err?.code==='CONFLICT'||this.c.stale){
        this.wanted=target(this.page);
        this.show('profile');
        this.notice('Профиль обновили на другом устройстве. Загрузи сохранение с сервера перед следующей операцией.',true);
      }else if(err?.code==='WRONG_SLOT'){
        this.wanted='inbox';this.show('profile');
        this.notice('Подарок оформлен в другом слоте. Переключи слот и открой «Входящие» заново.',true);
      }else if(err?.code==='UNAUTHORIZED'){
        this.clear();this.show('login');this.notice('Сеанс закончился. Войди снова.',true);
      }else{
        this.notice(String(err?.message||'Действие не выполнено. Обнови данные.').slice(0,240),true);
      }
    }finally{
      this.busy=false;
      if(!this.closed){this.ui.lock(false);this.changed()}
    }
  }
  async go(page,worldId){
    if(this.closed)return;
    const c=this.c;
    if(page==='login'&&signed(c))page='profile';
    if(page==='profile'&&!signed(c))page='login';
    if(page==='enter'||page==='server'||authPages.includes(page))return this.show(page);
    if(!this.online){
      this.wanted=page==='choose'?this.subpage:page;
      return this.show(signed(c)&&c.stale?'profile':'login');
    }
    const scope=identity(c);
    if(page==='new')return this.show(page);
    this.show(page,true);
    if(page==='worlds'||page==='choose'){
      this.worlds=list(await c.worlds()).filter(w=>w?.id);
    }else if(page==='inbox'){
      this.gifts=list(await c.inbox()).filter(g=>g?.id&&(same(g.to?.id,c.user?.id)||same(g.from?.id,c.user?.id)));
      // Reading the inbox may have expired a gift; another device might have
      // accepted it meanwhile. Reconcile only the copies of this specific slot.
      const pending=new Set(this.gifts.filter(g=>g.status==='pending'&&same(g.from?.id,c.user.id)).map(g=>g.petId));
      if(!this.closed&&(list(c.reserved).some(id=>!pending.has(id))||
          list(c.profile?.pets?.list).some(x=>pending.has(x.id)!==!!x.reserved))){
        guard(c,scope);await this.persist();guard(c,scope);
        await c.loadProfile();guard(c,scope);this.updated();
      }
    }else if(page==='backup'){
      this.backup=await c.backup();
      required(this.backup,'Резервная копия не найдена.');
    }else if(worldPages.includes(page)){
      if(page==='gift'&&!this.pet)page='friends';
      let id=worldId??c.currentWorld?.id;
      if(!id){
        this.worlds=list(await c.worlds()).filter(w=>w?.id);
        if(this.closed)return;
        if(this.worlds.length!==1){
          this.subpage=page;
          return this.show(this.worlds.length?'choose':'worlds');
        }
        id=this.worlds[0].id;
      }
      required(identity(c)===scope,'Проверь выбранный профиль.');
      this.world=await c.world(id);
      required(this.world&&same(this.world.id,id),'Мир сейчас недоступен.');
    }else return this.show('profile');
    required(identity(c)===scope,'Выбран другой профиль.');
    this.show(page);
  }
  async reload(){
    const c=this.c;
    const page=this.page;
    if(!c.enabled)return this.show('server');
    if(!connected(c)){
      await c.init();
      if(this.closed)return;
      required(connected(c),'Нет связи. Проверь адрес или продолжай гостем.');
      if(signed(c)){this.updated();return this.go(this.wanted||'profile')}
      return this.show(page==='enter'?'enter':'login');
    }
    if(!signed(c))return this.show(page==='enter'?'enter':'login');
    if(page==='profile'||page==='inbox'||page==='receipt'||page==='hall'){
      await c.loadProfile();this.updated();
    }
    if(page==='receipt'){this.tab=this.receipt?.status==='pending'?this.tab:'history';return this.go('inbox')}
    if(page==='send'||page==='pickPet')return this.go('friends');
    if(page==='review')return this.back();
    await this.go(page);
    this.notice('Данные обновлены.');
  }
  review(title,description,label,doIt,danger=false){
    this.confirm={title,description,label,doIt,danger,page:this.page,scope:identity(this.c)};
    this.show('review');
  }
  back(){
    const page=this.page;
    if(page==='review'){
      const to=this.confirm?.page||'profile';this.confirm=null;return this.show(to);
    }
    if(page==='send')return this.show(this.sentFrom||'friends');
    if(page==='pickPet')return this.show('friends');
    if(page==='journal'||page==='invite')return this.show(page==='journal'?'hall':'friends');
    if(page==='receipt')return this.go('inbox');
    if(['register','recover','server','backup'].includes(page))return this.go('profile');
    if(page==='choose')return this.go('worlds');
    return this.ui.end();
  }
  async persist(){
    if(this.startScope&&this.startScope===identity(this.c)&&this.o.save){
      required(await this.o.save()!==false,'Сохранение не завершилось. Попробуй ещё раз.');
      required(this.startScope===identity(this.c),'Выбран другой профиль.');
    }
    required(!this.closed,'Окно закрыто.');
  }
  async launch(w){
    if(this.closed){
      // A late reply may have changed the public currentWorld after close.
      // Keep the seat used by the active transport until the next explicit join.
      if(this.playing&&this.scope===identity(this.c)&&this.c.currentWorld===w&&
          !same(this.playing.id,w.id))this.c.currentWorld=this.playing;
      return;
    }
    if(!this.o.play){this.world=w;return this.show('friends')}
    this.ui.end();
    try{await this.o.play(w)}catch(err){this.o.note?.(err?.message||'Не удалось открыть мир.')}
  }
  async join(ref){
    const c=this.c,scope=identity(c);
    guard(c,scope);
    required(typeof ref==='string'&&ref,'Выбери мир или укажи код.');
    await this.persist();guard(c,scope);
    const w=await once(c,['enter',ref],op=>c.enter(ref,op));
    guard(c,scope);
    required(w?.id&&same(c.currentWorld?.id,w.id),'Сервер не подтвердил вход в мир.');
    this.world=w;
    return this.launch(w);
  }
  async configure(base){
    const c=this.c;
    if(signed(c)&&c.base!==base){
      return this.review('Сменить сервер?',ready(c)?'Ты выйдешь из аккаунта на этом устройстве. Прогресс останется на прежнем сервере.':
        'Нет связи. Несохранённые изменения могут пропасть. Последняя подтверждённая версия останется на прежнем сервере.','Сменить',async()=>{
        if(ready(c))await this.persist();
        await c.logout().catch(()=>{});
        if(!this.closed){
          const exit=this.playing;
          await this.connect(base);
          if(exit&&!this.closed)this.ui.end();
        }
      },true);
    }
    return this.connect(base);
  }
  async connect(base){
    const c=this.c;
    c.configure(base);this.clear();
    this.show('login',true);
    if(c.enabled)await c.init();
    this.show(signed(c)?'profile':'login');
    this.notice(!c.enabled?'Локальный режим включён.':c.online?'Сервер доступен.':'Нет связи. Проверь адрес сервера.',c.enabled&&!c.online);
  }
  async submit(kind,v){
    const c=this.c,scope=identity(c);
    if(kind==='server'&&this.page==='server')return this.configure(endpoint(v.server));
    if(kind==='auth'&&['login','register','recover'].includes(this.page)){
      const reg=this.page==='register',name=normalizeName(v.name);
      required(c.enabled&&!signed(c),'Сначала проверь адрес сервера и профиль.');
      required(validName.test(name)&&/[а-яёa-z0-9]/i.test(name),'Имя должно содержать 3–24 буквы, цифры, пробелы, дефис или подчёркивание.');
      required(typeof v.pass==='string'&&[...v.pass].length>=8&&v.pass.length<=128,'Пароль должен содержать от 8 до 128 символов.');
      required(!reg||v.pass===v.repeat,'Пароли не совпадают.');
      const wanted=this.wanted;
      await (reg?c.register(name,v.pass):c.login(name,v.pass));
      this.clear();this.updated();this.name='';
      if(this.closed)return;
      this.wanted='profile';
      await this.go(wanted==='login'||!wanted?'profile':wanted);
      this.notice(reg?'Аккаунт создан.':'Профиль загружен.');
      return;
    }
    if(kind==='enter'&&this.page==='enter'){
      this.code=codeOf(v.code);
      required(this.code,'Введите ровно восемь латинских букв или цифр.');
      if(!this.online){
        this.wanted='enter';
        if(c.enabled&&!connected(c))return this.reload();
        return this.show(c.enabled?'login':'server');
      }
      return this.join(this.code);
    }
    if(kind==='new'&&this.page==='new'){
      const name=normalizeName(v.worldName),priv=v.privacy;
      required(validWorld.test(name)&&/[а-яёa-z0-9]/i.test(name),'В названии нужна хотя бы одна буква или цифра. До 36 символов без эмодзи.');
      required(priv==='invite'||priv==='private','Выбери тип доступа.');
      guard(c,scope);await this.persist();guard(c,scope);
      const w=await once(c,['create',name,priv],op=>c.create(name,priv,op));
      guard(c,scope);
      required(w?.id&&same(c.currentWorld?.id,w.id),'Сервер не подтвердил создание.');
      this.world=w;
      if(this.playing)return this.launch(w);
      this.show('invite');this.notice('Мир создан. Вход останется в «Моих мирах».');return;
    }
    if(kind==='gift'&&this.page==='send'){
      const plan=this.plan;
      required(plan&&this.check&&!this.check.error,'Заново открой карточку питомца.');
      const result=await offer(c,plan,{unlock:!!v.unlock,unequip:!!v.unequip},{
        live:()=>!this.closed, save:()=>this.persist(), updated:p=>this.updated(p)
      });
      this.plan=this.check=null;this.pet=null;this.tab='out';
      this.receipt=result;this.show('receipt');
    }
  }
  chooseGift(pet){
    const c=this.c;
    const source=this.liveProfile;
    const plan=planGift(c,this.world,this.friend,pet,source);
    this.sentFrom=this.page;this.plan=plan;this.check=plan.check;this.change=plan.change;
    this.show('send');
  }
  manage(action,i){
    const c=this.c,w=this.world,scope=identity(c),id=w?.id;
    guard(c,scope,id);
    required(owner(w,c.user.id),'Управлять участниками может только владелец.');
    const open=w.privacy==='invite';
    const member=list(w.members).filter(m=>m.id&&!same(m.id,c.user.id))[i];
    if(action==='kick')required(member?.id,'Участник уже вышел.');
    if(action==='revoke')required(open&&w.code,'Приглашение уже закрыто.');
    const [label,copy]=action==='kick'?['Исключить',member.name+' · ID '+member.id+'. Участник потеряет доступ к миру, но сохранит свой профиль.']:
      action==='revoke'?['Отозвать код','Старая ссылка и QR-код перестанут работать. Ты получишь новый код. Участники останутся в мире.']:
      open?['Закрыть вход','Текущие участники сохранят доступ, но новые друзья не смогут вступить.']:
      ['Открыть вход','Новые участники смогут войти по приглашению.'];
    this.review(label+'?',copy,label,async()=>{
      guard(c,scope,id);
      required(owner(c.currentWorld,c.user.id),'Права владельца изменились.');
      if(action!=='kick')required(c.currentWorld?.privacy===w.privacy&&c.currentWorld?.code===w.code,'Приглашение уже изменилось. Обнови данные.');
      if(action==='kick')required(seatOf(c.currentWorld,member.id),'Участник уже вышел.');
      const privacy=open?'private':'invite';
      const next=await once(c,[action,id,member?.id,w.version,w.privacy],op=>
        action==='kick'?c.kick(member.id,op):action==='revoke'?c.revoke(id,op):c.privacy(privacy,op));
      required(next?.id&&same(next.id,id),'Мир изменился. Обнови данные.');
      this.world=next;this.show(action==='kick'?'friends':'invite');this.notice('Права доступа обновлены.');
    },open||action==='kick');
  }
  async work(kind){
    const c=this.c,w=this.world,scope=identity(c),id=w?.id;
    guard(c,scope,id);
    const building=own(builds,kind)?builds[kind]:null;
    const doIt=async()=>{
      guard(c,scope,id);
      await this.persist();guard(c,scope,id);
      const live=c.currentWorld;
      if(building){
        required(live.hall?.[kind]<3,'Здание уже на максимальном уровне.');
        required(live.hall?.metal>=building.cost,'Не хватает общего металла.');
        required(live.hall[kind]===w.hall[kind],'Уровень уже изменился. Обнови зал.');
      }else if(kind==='metal')required(c.profile?.metal>0,'В личном запасе нет металла.');
      else if(kind!=='relay')required(own(phases,kind)&&live.boss?.phase===kind&&live.boss?.hp>0&&live.boss.round===w.boss.round,'Фаза изменилась. Обнови зал.');
      const next=await once(c,['work',id,kind,w.version],op=>c.contribute(kind,op));
      guard(c,scope,id);this.world=next;this.updated();this.show('hall');
      this.notice('Вклад учтён в журнале.');
    };
    if(building)return this.review(building.name+' · Уровень '+(w.hall[kind]+1),
      'Из запаса общего зала уйдёт '+building.cost+' металла. Личный прогресс участников не меняется.',w.hall[kind]?'Улучшить':'Построить',doIt);
    return doIt();
  }
  async respond(i,action){
    const c=this.c,scope=identity(c),g=i===-1?this.receipt:this.gifts[i];
    required(g?.id,'Предложение не найдено.');
    const doIt=async()=>{
      await this.persist();
      this.receipt=await answer(c,g,action,scope);
      guard(c,scope);this.updated();this.tab='history';
      this.show('receipt');
    };
    if(action==='accept')return doIt();
    const label=action==='cancel'?'Отменить передачу':'Отклонить подарок';
    return this.review(label+'?','Резерв будет снят. Питомец останется у отправителя.',label,doIt,true);
  }
  async action(k,v='',inputs={}){
    const c=this.c,scope=this.scope,w=this.world;
    const i=/^-?\d+$/.test(v)?Number(v):NaN;
    if(k==='back')return this.back();
    if(k==='nav'){
      this.confirm=null;
      if(this.page==='enter'&&inputs.code)this.code=codeOf(inputs.code);
      if(v==='profile'){this.wanted='profile';return this.go('profile')}
      const to=target(v);this.wanted=to;
      if(to==='inbox')this.tab='in';
      return this.go(to);
    }
    if(k==='refreshProfile' || k==='reload'||k==='retry')return this.reload();
    if(k==='server'){
      if(this.page==='enter'){this.code=codeOf(inputs.code);this.wanted='enter'}
      return this.show('server');
    }
    if(k==='disconnect'&&this.page==='server')return this.configure('');
    if(k==='auth'&&['login','recover','register'].includes(v)){
      this.name=String(inputs.name??'').slice(0,24);
      return this.show(v);
    }
    if(k==='quick'&&this.page==='enter'){
      const code=codeOf(inputs.code);
      required(code&&[...code].every(ch=>ALPHABET.includes(ch))&&this.o.quickJoin,
        'Проверь код быстрого зала. В нём нет цифр 0 и 1 и букв I и O.');
      await this.persist();
      this.ui.end();
      try{await this.o.quickJoin(code)}catch(err){this.o.note?.(err?.message||'Проверь код быстрого зала.')}
      return;
    }
    if(k==='confirm'&&this.page==='review'){
      const task=this.confirm;
      required(task?.scope===identity(c),'Профиль изменился. Повтори действие.');
      this.confirm=null;this.show(task.page);
      return task.doIt();
    }
    if(k==='logout'&&signed(c)){
      return this.review('Выйти из аккаунта?','Профиль останется на сервере. На устройстве снова будет доступно сохранение гостя.','Выйти',async()=>{
        if(ready(c))await this.persist();
        try{await c.logout()}catch{if(signed(c))throw Error('Не удалось выйти из аккаунта.')}
        const exit=this.playing;
        this.clear();this.wanted='profile';
        if(exit&&!this.closed){this.ui.end();this.o.note?.('Ты вышел из профиля.');return}
        this.show('login');
        if(c.enabled)await c.init();
        this.show('login');this.notice('Ты вышел из профиля.');
      },true);
    }
    guard(c,scope);
    if(k==='slot'&&this.page==='profile'&&(i===0||i===1)&&i!==c.slot){
      return this.review('Выбрать другой слот?','Текущий мир закроется. Сохранение останется в своём слоте.','Переключить',async()=>{
        await this.persist();guard(c,scope);
        await once(c,['slot',i],op=>c.useSlot(i,op));
        const exit=this.playing;
        this.clear();this.updated();
        if(exit&&!this.closed){this.ui.end();this.o.note?.('Слот переключён. Выбери мир.');return}
        this.show('profile');this.notice('Слот переключён.');
      });
    }
    if(k==='backup')return this.go('backup');
    if(k==='import'&&this.page==='profile'){
      required(canImport(c)&&this.local,'Перенос возможен один раз в пустой основной слот.');
      const data=clone(clean(this.local));
      if(data.rebirth>8)data.rebirth=8;
      return this.review('Перенести профиль гостя?',
        'Сила '+number(data.power)+' · открыто форм '+Math.min(8,data.rebirth)+' из 8. Сервер сохранит исходную копию. Перенос доступен один раз.',
        'Перенести',async()=>{
          guard(c,scope);required(canImport(c),'Слот уже занят.');
          await once(c,['import'],op=>c.importProfile(data,op));
          this.updated();this.show('profile');this.notice('Перенос завершён. Резервная копия доступна в профиле.');
        });
    }
    if(k==='play'||k==='members'||k==='building'||k==='pickWorld'){
      const target=this.worlds[i];
      required(target?.id,'Обнови список миров.');
      if(k==='play')return this.join(target.id);
      if(this.playing&&!same(this.playing.id,target.id)){
        return this.review('Перейти в другой мир?','Сначала сохраним текущее прохождение. Зал и друзья мира «'+
          target.name+'» будут доступны после перехода.','Сохранить и войти',()=>this.join(target.id));
      }
      if(c.currentWorld&&!same(c.currentWorld.id,target.id))await this.persist();
      return this.go(k==='members'?'friends':k==='building'?'hall':this.subpage||'friends',target.id);
    }
    if(k==='choose'){
      this.subpage=this.page;return this.go('choose');
    }
    if(k==='playHere')return this.join(w?.id);
    if(k==='invite'||k==='journal')return this.go(k,w?.id);
    if(k==='privacy'||k==='revoke'||k==='kick')return this.manage(k,i);
    if(k==='copy'||k==='share'){
      guard(c,scope,w?.id);
      required(w?.privacy==='invite'&&w?.code===c.currentWorld?.code,'Приглашение уже изменилось.');
      const value=v==='code'?codeOf(w.code):this.link;
      required(value,'Нет кода для копирования.');
      const copied=await this.ui.share(value,k==='share',w.name);
      if(copied==='cancel')return;
      if(!copied){this.copyValue=value;this.ui.paint();this.ui.select();this.notice('Выделено. Скопируй вручную.')}
      else if(copied==='copy')this.notice('Скопировано.');
      return;
    }
    if(k==='pickFriend'){
      const friend=list(w?.members).filter(m=>m.id&&!same(m.id,c.user.id))[i];
      required(friend?.id,'Участник уже вышел.');
      this.friend=friend;
      if(this.page==='gift'&&this.pet)return this.chooseGift(this.pet);
      // Keep the exact copy represented by each card, even during live sync.
      this.picks=list(this.liveProfile?.pets?.list).map(item=>({...item}));
      return this.show('pickPet');
    }
    if(k==='pickPet'&&this.page==='pickPet'){
      required(this.picks[i]?.id,'Выбери питомца из списка.');
      return this.chooseGift(this.picks[i]);
    }
    if(k==='paginate'&&['pickPet','inbox','worlds','choose'].includes(this.page)){
      if(Number.isSafeInteger(i)&&i>=0){this.offset=i;this.ui.paint();this.ui.top?.()}
      return;
    }
    if(k==='work'&&this.page==='hall')return this.work(v);
    if(k==='tab'&&['in','out','history'].includes(v)){this.tab=v;this.offset=0;this.show('inbox');this.ui.top?.();return}
    if(k==='receipt'&&this.gifts[i]){this.receipt=this.gifts[i];return this.show('receipt')}
    if(['accept','cancel','decline'].includes(k))return this.respond(i,k);
  }
}
