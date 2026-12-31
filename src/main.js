import {Room,createCode} from './net.js';
import {arena} from './arena.js';
import {player,zones,goal,bestZone,nearZone,num,fmt,angular,clamp,snapshot,receive,interpolate,storePlayer,ascend,rep,validCode,names,altColor,nextTier} from './rules.js';
import {View,by,button} from './ui.js';
import {Hud} from './hud.js';
import {initDuel} from './duel.js';
import {pref,sfx,unlockSound,playMusic} from './sound.js';
import {celebrations} from './celebrate.js';

const raf=()=>new Promise(resolve=>requestAnimationFrame(resolve));
const modes=['solo','host','join','local'];
const ids=[0,1];
const vecFor=new Set(['KeyW','KeyS','KeyA','KeyD','ArrowLeft','ArrowUp','ArrowDown','ArrowRight']);
class Game {
  constructor(){
    this.mode='home';this.me=0;this.players=[];this.online=false;this.both=false;this.seen=false;
    this.hold=[null,null];this.keys=new Set();this.stickX=this.stickY=0;this.runId=0;this.lastSave=0;
    this.fx=celebrations(by('fx'));
    initDuel(this);
    this.ui=new View(this);
    this.listen();
    this.hash();
  }
  get mine(){return this.players[this.me]}
  get other(){return this.players[1-this.me]}
  get link(){return location.origin+location.pathname.replace(/index\.html$/,'')+'#'+this.code}
  get paused(){return this.ui.page&&!this.online&&!this.fight}
  hash(){
    if(this.mode!=='home')return;
    const k=location.hash.slice(1).toUpperCase();
    if(validCode(k))this.ui.open('join',k);
  }
  clearHash(){
    try{if(location.hash)history.replaceState(null,'',location.pathname+location.search)}catch{}
  }
  save(p){
    if(!p?.key)return;
    const ok=storePlayer(p);if(!ok&&!this.saveFailed){this.saveFailed=true;this.ui.toast('Не удаётся сохранить прогресс в браузере')}
  }
  saveAll(){if(this.mode!=='home'){this.save(this.mine);if(this.both)this.save(this.other)}}
  async start(mode,code=''){
    if(!modes.includes(mode)||this.ui.page==='loading')return;
    if(this.mode!=='home')this.leave();
    const id=++this.runId;this.clearHash();
    this.me=mode==='join'?1:0;this.both=mode==='local';this.online=mode==='host'||mode==='join';
    this.seen=!this.online;this.mode=mode;this.ui.pid=this.me;
    this.players=ids.map(i=>i===this.me?player(i):this.both?player(i,'second'):player(i,null,{}));
    for(const p of this.players){p.x=p.id?1.09:-1.09;p.intent=false}
    if(mode==='solo'){
      const bot=this.other;
      bot.power=Math.round(this.mine.power*.8);bot.tier=this.mine.tier;
      bot.botDue=3.35;bot.botUntil=0;bot.botStage=0;
    }
    this.clearInput();
    this.time=0;this.lastTick=0;this.lastPaint=0;this.lastHUD=0;this.working=false;this.together=false;
    this.pending=null;this.lastFrame='';this.syncAt=-1;this.receivedAt=-1;this.syncSoon=true;
    this.status=this.online?'connecting':'solo';this.detail='';this.justConnected=false;
    this.ui.parentView='';
    if(this.online){
      if(!window.isSecureContext||!globalThis.crypto?.subtle||!window.WebSocket){
        this.leave();this.ui.toast('Открой ссылку на игру по HTTPS в Safari или Chrome',5000);return;
      }
      this.code=code||createCode();
    }
    this.ui.show('loading','Готовим зал','<div class="load"><i></i></div>','loadingSheet',true);
    unlockSound();
    await raf();await raf();if(id!==this.runId)return;
    try{
      const lite=pref.quality==='lite'||(pref.quality==='auto'&&this.autoLite);
      this.timings={frames:0,spent:0,tick:0};
      if(this.world&&!!lite!==(this.world.mode!=='3D')){
        this.world.dispose();this.world=null;
        const old=by('world');old.replaceWith(old.cloneNode(false));
      }
      if(!this.world){
        const el=by('world');
        if(!lite){try{this.world=arena(el,pref,msg=>this.ui.toast(msg))}
        catch(error){console.warn('3D is unavailable',error.message)}}
        if(!this.world){
          const fresh=el.cloneNode(false);el.replaceWith(fresh);
          const fallback=await import('./fallback.js');
          this.world=await fallback.arena2D(fresh);
          if(!lite)this.autoLite=true;
        }
        this.bindWorld();
      }
      if(id!==this.runId)return;
      by('home').hidden=true;by('field').hidden=false;by('gui').hidden=false;by('tags').hidden=false;
      this.world.reset();this.hud=new Hud(this);
      this.world.render(this,0,.016,.016);this.hud.labels();
    }catch(error){
      console.error(error);this.leave();this.ui.show('fail','Сбой загрузки','<p>Проверь соединение и обнови игру. Прогресс хранится в браузере.</p>'+button('reload','Обновить','gold','rotate'));return;
    }
    this.ui.close();playMusic(true);
    if(this.online){
      this.ui.open('room');
      const room=this.net=new Room({
        onStatus:(s,d)=>{if(this.runId===id)this.netStatus(s,d)},
        onMessage:m=>{if(this.runId===id)this.message(m)}
      });
      room.start(this.code,mode==='host').catch(()=>{if(this.runId===id)this.netStatus('error')});
    }else{
      sfx('coin',1.12,.8);
      if(this.both)this.ui.toast('Синий — WASD и пробел. Рыжий — стрелки и Enter',4250)
    }
    this.lastTick=performance.now();
    const frame=stamp=>{
      if(id!==this.runId)return;
      this.frameRequest=requestAnimationFrame(frame);
      if(document.hidden)return;
      const elapsed=(stamp-this.lastTick)/1000;
      if(elapsed<1/76)return;
      this.lastTick=stamp;
      this.update(stamp,Math.min(.118,elapsed),elapsed);
    };
    this.frameRequest=requestAnimationFrame(frame);
  }
  leave(){
    ++this.runId;cancelAnimationFrame(this.frameRequest);this.saveAll();
    this.cancelInvite();
    if(this.fight)this.stopDuel();
    this.net?.close();this.net=null;this.code='';
    this.clearHash();this.hud?.remove();this.hud=null;
    this.mode='home';this.me=0;this.both=false;this.online=false;this.seen=false;
    this.players=[];this.fx.reset();this.ui.hideToast();this.ui.home();playMusic(false);
  }
  netStatus(s,detail){
    if(!this.online)return;
    const before=this.status;
    this.status=s;this.detail=detail||'';
    const connected=s==='connected';
    if(connected){
      this.seen=true;this.requestSync();this.fight?.resend();
      if(before!=='connected'){
        if(this.ui.page==='room')this.ui.close();
        this.ui.toast(this.justConnected?'Связь восстановлена':this.me?'Вы в зале! Ты играешь за рыжего':'Друг в зале! Ты играешь за синего',2600);
        sfx('coin',1.04);this.justConnected=true;
      }
    }else if(s==='waiting'||s==='full'||s==='error'){
      this.seen=false;
      if(this.other){this.other.rx=null;this.other.streak=0}
      if(this.pending)this.cancelInvite(false);
      if(this.fight&&!this.fight.finished)this.stopDuel(false);
      if(before==='connected'||before==='reconnecting')this.ui.toast('Друг вышел. Код зала по-прежнему у тебя',3000);
      if(s==='full'||s==='error'||this.ui.page==='room'&&before!=='connecting')this.ui.open('room');
    }else if(s==='reconnecting'&&before!==s){
      this.ui.toast('Связь прервалась. Подключаемся снова');this.seen=false;
    }
    this.ui.status();
  }
  requestSync(){this.syncSoon=true}
  sync(){
    if(!this.online||this.status!=='connected'||!this.net||this.fight)return;
    const dz=this.time-this.syncAt;
    if(dz<.16)return;
    const a=snapshot(this.mine),k=a.join(',');
    if(this.lastFrame===k&&dz<4&&!this.syncSoon)return;
    this.net.send({t:'s',v:a});
    this.syncSoon=false;this.lastFrame=k;this.syncAt=this.time;
  }
  message(m){
    if(!this.online||!m||typeof m!=='object')return;
    if(m.t!=='s'){this.onDuel(m);return}
    if(this.fight)return;
    const p=this.other;
    const oldR=p.rebirth,oldReps=p.reps;
    if(!receive(p,m.v))return;
    if(oldReps!==p.reps)p.lastRep=this.time;
    if(p.rebirth>oldR&&this.receivedAt>0)this.ui.toast('Друг переродился!');
    this.receivedAt=this.time;
  }
  go(p,i,auto=false){
    const z=zones[i];if(!z||this.fight||p.action==='rebirth')return;
    if(z.id!==4&&p.power<z.cost){this.ui.toast('Нужно ещё '+(z.cost-p.power)+' силы. Выбери доступный тренажёр');return}
    if(i===4&&p.power<goal(p)){this.ui.pid=p.id;this.ui.open('portal');return}
    if(p.action!=='walk'&&p.action!=='idle'&&p.zone!==i){p.action='idle';p.duration=0}
    p.target={x:z.x,z:z.z,id:i,train:i!==4&&auto,portal:i===4};p.auto=auto?1:0;
  }
  pressed(i){
    const k=this.keys;
    return this.hold[i]!==null||(!this.both?(k.has('Space')||k.has('Enter')):k.has(i?'Enter':'Space'))
  }
  press(i){
    if(this.ui.page||this.mode==='home')return;
    if(this.fight){this.fight.hit(i);return}
    if(this.pending?.role==='got')return;
    const p=this.players[i];if(!p||p.action==='rebirth')return;
    const zone=nearZone(p);
    if(zone===4&&!p.target){
      this.ui.pid=i;this.ui.open('portal');return;
    }
    if(p.target?.id!=null&&p.target.id!==4){p.target.train=true;p.auto=1;return}
    if(zone>=0&&zone!==4&&p.power>=zones[zone].cost){
      if(!p.duration||p.action==='walk')p.auto=1;
      else if(p.phase>.65)p.auto=1;
    }else{
      this.go(p,bestZone(p),true);
    }
  }
  rebirth(p){
    if(!ascend(p))return;
    this.clearInput();
    Object.assign(p,{action:'rebirth',phase:0,elapsed:0,duration:1.88,speed:0,zone:4,x:(this.seen&&nearZone(this.players[1-p.id])===4?(p.id?.8:-.8):0),z:-3.24,yaw:0,target:null,auto:0});
    this.burst('rebirth');sfx('rise');this.save(p);this.requestSync();
    this.ui.toast('Перерождение '+fmt(p.rebirth)+'! Сила растёт быстрее',3100);
    this.world.reset();
  }
  burst(kind){
    if(pref.reduced)return;
    this.fx.burst(kind,innerWidth/2,innerHeight*.46,kind==='buy'?'#ffcd32':'#ad74ff')
  }
  earn(p){
    const z=zones[p.zone],isBot=this.mode==='solo'&&p.id===1;
    const before=p.coins,gear=nextTier(p);
    const r=rep(p,p.zone,this.time,this.together);
    if(!r)return;
    if(isBot){if(gear&&p.coins>=gear.price){p.coins-=gear.price;p.tier++}return}
    this.save(p);
    const special=p.streak%5===0;
    if(!pref.reduced){
      const v=this.world.project(p.x+(z.id===1?Math.sin(p.yaw)*1.12:0),z.id===1?1.27:1.02,p.z+(z.id===1?Math.cos(p.yaw)*1.12:0));
      this.fx.burst(special?'combo':'rep',v.x,v.y,special?'#ffc82f':z.color);
    }
    this.hud.float(p,r.added);if(special&&!pref.reduced)this.hud.float(p,r.coins,true);
    sfx(z.id===1?'punch':'up',.86+p.streak*.011+Math.random()*.06);
    const prefix=this.both?names[p.id]+' · ':'';
    if(r.ascend){this.ui.toast(prefix+'Портал открыт! Можно переродиться');sfx('rise',1.25,.78)}
    else if(r.unlock){
      this.ui.toast(prefix+'Новый тренажёр — '+zones[bestZone(p)].name,2300);sfx('coin',1.06);
    }else if(gear&&before<gear.price&&p.coins>=gear.price){
      this.ui.toast(prefix+'Хватит на улучшение! Нажми на монеты');sfx('coin');
    }else if(special)sfx('coin',1.13,.53);
  }
  axis(p){
    if(this.mode==='solo'&&p.id===1)return [0,0];
    const k=this.keys;let x=0,z=0;
    if(!this.both||p.id===0){x+=Number(k.has('KeyD'))-Number(k.has('KeyA'));z+=Number(k.has('KeyS'))-Number(k.has('KeyW'))}
    if(!this.both||p.id===1){x+=Number(k.has('ArrowRight'))-Number(k.has('ArrowLeft'));z+=Number(k.has('ArrowDown'))-Number(k.has('ArrowUp'))}
    if(!this.both){x+=this.stickX;z+=this.stickY}
    const len=Math.max(1,Math.hypot(x,z));return [x/len,z/len];
  }
  bot(p){
    if(this.time>p.botDue&&this.time>=p.botUntil){
      const best=bestZone(p);
      let i=best;
      if(p.botStage%3===2&&best>0)i=best-1;
      p.botStage++;p.botDue=this.time+10+Math.random()*5;
      this.go(p,i,true);p.botUntil=p.botDue-1.6;
    }
    if(p.power>=goal(p)&&p.action==='idle'&&this.time>p.botUntil-.5){
      ascend(p);p.botDue=this.time+2.6;p.botUntil=0;
      Object.assign(p,{action:'rebirth',phase:0,elapsed:0,duration:1.88,speed:0,x:0,z:-3.25,yaw:0,auto:0,target:null});
    }
  }
  // Walk to an exercise before playing a rep. Credit is given once on physical contact.
  playerStep(p,dt){
    const isBot=this.mode==='solo'&&p.id===1;
    if(isBot)this.bot(p);
    const other=this.players[1-p.id];
    const [ix,iz]=this.axis(p),manual=Math.hypot(ix,iz)>.11;
    const held=isBot?this.time<p.botUntil:this.pressed(p.id);
    if(manual&&p.action!=='rebirth'){
      p.target=null;p.auto=0;p.duration=0;
    }
    if(p.streak&&this.time-p.lastRep>1.6)p.streak=0;
    if(p.duration){
      p.elapsed+=dt;
      const last=p.phase,reb=p.action==='rebirth';
      p.phase=Math.min(p.elapsed/p.duration,1);
      if(!reb&&last<.46&&p.phase>=.46)this.earn(p);
      if(p.phase<1)return;
      p.duration=0;p.elapsed=0;p.phase=0;p.action='idle';
      if(reb){p.z=-1.05;return}
    }
    let dx=ix,dz=iz,go=manual;
    if(!manual&&!p.target&&(held||p.auto)){
      const here=nearZone(p);
      let i=here>=0&&here<4&&p.power>=zones[here].cost?here:bestZone(p);
      this.go(p,i,true);
    }
    if(!manual&&p.target){
      const tg=p.target;
      let tx=tg.x,tz=tg.z;
      const sharing=this.seen&&tg.id!=null&&(nearZone(other)===tg.id||other.target?.id===tg.id&&Number.isInteger(tg.id));
      if(sharing)tx+=p.id?1.01:-1.01;
      const ax=tx-p.x,az=tz-p.z,dist=Math.hypot(ax,az);
      if(dist<Math.max(.09,dt*4.85)){
        p.x=tx;p.z=tz;p.target=null;p.speed=0;
        if(tg.portal){
          p.auto=0;p.action='idle';p.yaw=0;
          if(!isBot){this.ui.pid=p.id;this.ui.open('portal')}return
        }
        if(tg.id!=null&&(tg.train||held)&&p.power>=zones[tg.id].cost){
          const q=zones[tg.id];
          p.zone=q.id;p.action=q.action;p.phase=0;p.duration=q.duration;p.auto=0;p.elapsed=0;
          p.yaw=q.id===1?(sharing?(p.id?1.07:-1.07):1.09):p.id?-.09:.09;
          return;
        }
      }else{
        dx=ax/dist;dz=az/dist;go=true;
      }
    }
    if(go){
      const stride=4.98*(manual?.98:1.06);
      p.x=clamp(p.x+dx*stride*dt,-7.55,7.55);
      p.z=clamp(p.z+dz*stride*dt,-5.4,5.4);
      p.speed=Math.min(1,Math.hypot(dx,dz));p.action=p.speed>.78?'run':'walk';
      p.yaw+=angular(p.yaw,Math.atan2(dx,dz))*(1-Math.exp(-dt*17));
      if(Math.abs(p.yaw)>Math.PI)p.yaw=angular(0,p.yaw);
    }else{
      p.action='idle';p.speed=0;p.yaw+=angular(p.yaw,p.id?-.10:.1)*(1-Math.exp(-dt*8));
      if(Math.abs(p.yaw)>Math.PI)p.yaw=angular(0,p.yaw);
    }
  }
  async reduceLoad(emergency=false){
    if(this.switching||this.world?.mode!=='3D')return;
    this.switching=true;const id=this.runId;
    try{
      const fresh=by('world').cloneNode(false);
      const lite=await (await import('./fallback.js')).arena2D(fresh);
      if(this.runId!==id||emergency&&!this.world.needsFallback?.()||!emergency&&pref.quality!=='auto'){lite.dispose();return}
      this.world.dispose();by('world').replaceWith(fresh);this.world=lite;this.bindWorld();this.autoLite=true;
      this.ui.toast('Включён лёгкий режим. Вернуть 3D можно в настройках.',3650);
    }catch{this.noLite=true}
    finally{this.switching=false}
  }
  update(stamp,dt,realDt){
    if(this.pending&&Date.now()>this.pending.expires){
      const mine=this.pending.role==='sent';this.cancelInvite(true);
      if(mine)this.ui.toast('Друг не успел ответить. Можно вызвать снова');
    }
    if(!this.paused){
      this.time+=dt;
      if(this.fight){
        this.fight.tick(dt);this.fight?.pose(dt);
      }else{
        const together=this.seen&&this.mode!=='solo'&&this.players.every(p=>['barbell','curl','squat','punch'].includes(p.action)||this.time-p.lastRep<1.12);
        this.together=together;
        for(const p of this.players){
          if(this.online&&p.id!==this.me){interpolate(p,dt);continue}
          this.playerStep(p,dt);
        }
        this.working=!!this.mine.duration&&this.mine.action!=='rebirth';
        this.sync();
      }
    }
    if(!this.fight&&(stamp-this.lastHUD>55||this.lastHUD===0)){
      this.hud.refresh();this.lastHUD=stamp;
    }
    if(!this.ui.page||(!this.paused&&stamp-this.lastPaint>335)||stamp-this.lastPaint>1800){
      this.world.render(this,this.time,dt,realDt);
      if(this.world.needsFallback?.()&&!this.noLite)this.reduceLoad(true);
      if(this.world.mode==='3D'&&pref.quality==='auto'&&!this.ui.page&&!this.switching&&!this.noLite){
        const x=this.timings;
        if(!x.tick||stamp-x.tick>2000){x.frames=0;x.spent=0}
        else {x.frames++;x.spent+=stamp-x.tick}
        x.tick=stamp;
        if((x.frames>=10&&x.spent/x.frames>225)||(x.frames>=48&&x.spent/x.frames>96))this.reduceLoad();
        if(x.frames>=78){x.frames=0;x.spent=0}
      }
      this.lastPaint=stamp;
      if(!this.fight)this.hud.labels();
    }
    this.fx.update(dt);
  }
  clearInput(){
    this.keys.clear();this.hold.fill(null);this.stickX=0;this.stickY=0;this.hud?.release?.();
    for(const p of this.players){p.auto=0;p.target=null}
  }
  bindWorld(){
    const el=by('world');let start=null;
    el.addEventListener('pointerdown',e=>{
      if(e.button!==0||this.ui.page||this.fight||this.mode==='home')return;
      start={id:e.pointerId,x:e.clientX,y:e.clientY};
    });
    el.addEventListener('pointerup',e=>{
      if(!start||e.pointerId!==start.id||this.ui.page||this.fight||this.mode==='home')return;
      const s=start;start=null;if(Math.hypot(e.clientX-s.x,e.clientY-s.y)>18||this.mine.action==='rebirth')return;
      const pt=this.world.locate(e.clientX,e.clientY);
      if(!pt)return;
      const i=nearZone(pt);
      if(i>=0){this.go(this.mine,i,i!==4);return}
      this.mine.target=pt;this.mine.auto=0;
    });
  }
  listen(){
    const reset=()=>{this.clearInput();this.saveAll();this.requestSync()};
    window.addEventListener('blur',reset);
    window.addEventListener('pagehide',reset);
    document.addEventListener('visibilitychange',()=>{
      reset();this.lastTick=performance.now();
      if(!document.hidden){this.lastHUD=0;this.syncSoon=true}
    });
    addEventListener('hashchange',()=>this.hash());
    addEventListener('contextmenu',e=>{if(e.target.tagName!=='INPUT')e.preventDefault()});
    const v=window.visualViewport;
    function fitForm(){
      if(v&&document.activeElement?.id==='code'){
        document.documentElement.style.setProperty('--vh',v.height+'px');
        document.documentElement.style.setProperty('--vvtop',v.offsetTop+'px');
      }else{
        document.documentElement.style.removeProperty('--vh');document.documentElement.style.removeProperty('--vvtop');
      }
    }
    v?.addEventListener('resize',fitForm);v?.addEventListener('scroll',fitForm);
    window.addEventListener('focusin',fitForm);window.addEventListener('focusout',()=>requestAnimationFrame(fitForm));
    addEventListener('keydown',e=>{
      if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='INPUT'||this.mode==='home'||this.ui.page)return;
      const k=e.code==='NumpadEnter'?'Enter':e.code;
      if(k==='Escape'&&!e.repeat){
        e.preventDefault();
        if(this.fight)this.stopDuel();else this.ui.open('menu');
        return;
      }
      if(k!=='Enter'&&k!=='Space'&&!vecFor.has(k))return;
      if(e.target.matches('button:focus-visible')&&(k==='Enter'||k==='Space')&&!this.fight&&!e.repeat&&this.lastWasTab)return;
      e.preventDefault();
      if(e.repeat||this.keys.has(k))return;
      this.keys.add(k);
      if(k==='Enter'||k==='Space')this.press(this.both?Number(k==='Enter'):this.me);
    });
    document.addEventListener('keydown',e=>{if(e.code==='Tab')this.lastWasTab=true});
    document.addEventListener('pointerdown',()=>this.lastWasTab=false,true);
    addEventListener('keyup',e=>this.keys.delete(e.code==='NumpadEnter'?'Enter':e.code));
    document.addEventListener('click',e=>{if(e.target.closest('[data-do="reload"]'))location.reload()});
  }
}
new Game();
