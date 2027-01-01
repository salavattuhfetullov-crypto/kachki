const kPage=window.kachkiPage||window;
import {Party as Room,createCode} from './party.js';
import {CloudParty} from './cloud-party.js';
import {cloud} from './cloud.js';
import {Campaign} from './campaign.js';
import {archiveLegacy,clean,primary,write} from './rules.js';
import {pack,unpack,titanEvent,titanValue} from './sync.js';
import {Journey} from './journey.js';
import {arena} from './arena.js';
import {installRelicReplay} from './relic-view.js';
import {player,zones,goal,bestZone,nearZone,num,fmt,angular,clamp,snapshot,receive,interpolate,storePlayer,ascend,rep,validCode,names,altColor,nextTier} from './rules.js';
import {View,by,button} from './ui.js';
import {Hud} from './hud.js';
import {initDuel} from './duel.js';
import {pref,sfx,unlockSound,playMusic} from './sound.js';
import {celebrations} from './celebrate.js';

const raf=()=>new Promise(resolve=>requestAnimationFrame(resolve));
const modes=['solo','host','join','local','world'];
const ids=[0,1];
const vecFor=new Set(['KeyW','KeyS','KeyA','KeyD','ArrowLeft','ArrowUp','ArrowDown','ArrowRight']);
class Game {
  constructor(){
    this.mode='home';this.me=0;this.players=[];this.online=false;this.both=false;this.seen=false;
    this.hold=[null,null,null];this.keys=new Set();this.stickX=this.stickY=0;this.runId=0;this.lastSave=0;
    this.fx=celebrations(by('fx'));
    initDuel(this);
    archiveLegacy();this.story=new Journey(this);this.campaign=new Campaign(this);this.ui=new View(this);
    this.campaign.init();
    this.listen();
    this.hash();
    installRelicReplay(this);
  }
  get mine(){return this.players[this.me]}
  get other(){return this.players[this.partner]}
  get partner(){return this.me?0:this.online&&!this.activeIds?.includes(1)&&this.activeIds?.includes(2)?2:1}
  visible(p){return p.id===this.me||(!this.online?p.id===1:this.seen&&this.activeIds?.includes(p.id))}
  get link(){return (kPage.location.protocol==='file:'?'https://salavattuhfetullov-crypto.github.io/kachki/':kPage.location.origin+kPage.location.pathname.replace(/index\.html$/,''))+'#'+(this.persistent?'world=':'')+this.code}
  get paused(){return this.ui.page&&!this.online&&!this.fight}
  hash(){
    if(this.mode!=='home')return;
    const k=kPage.location.hash.slice(1).toUpperCase();
    if(/^WORLD=[A-Z0-9]{6,12}$/.test(k))this.campaign.social('enter',null,k.slice(6));
    else if(validCode(k))this.ui.open('join',k);
  }
  clearHash(){
    try{if(kPage.location.hash)kPage.history.replaceState(null,'',kPage.location.pathname+kPage.location.search)}catch{}
  }
  save(p){
    if(!p?.key)return;
    if(this.persistent)return this.campaign.queue(p);
    const ok=storePlayer(p);if(!ok&&!this.saveFailed){this.saveFailed=true;this.ui.toast('Не удаётся сохранить прогресс в браузере')}
  }
  saveAll(){if(this.mode!=='home'){this.save(this.mine);if(this.both)this.save(this.other)}}
  async start(mode,code=''){
    if(!modes.includes(mode)||this.ui.page==='loading')return;
    if(this.mode!=='home')this.leave();
    const id=++this.runId;this.clearHash();
    this.persistent=mode==='world';
    if(this.persistent&&(!cloud.authenticated||!cloud.currentWorld||!cloud.profile)){this.ui.toast('Сначала войди в мир');return}
    this.me=this.persistent?(cloud.currentWorld.seat||0):mode==='join'?1:0;this.both=mode==='local';this.online=this.persistent||mode==='host'||mode==='join';
    this.seen=!this.online;this.mode=mode;this.ui.pid=this.me;
    this.activeIds=[this.me];this.players=(this.online?[0,1,2]:ids).map(i=>i===this.me?(this.persistent?player(i,'cloud.'+cloud.user.id+'.'+cloud.slot,structuredCopy(cloud.profile)):player(i)):this.both?player(i,'second'):player(i,null,{}));
    for(const p of this.players){p.x=this.mode==='solo'?(p.id?-3:0):[-1.28,1.28,0][p.id];p.z=p.id===2?6.6:5;p.yaw=Math.PI;p.intent=false;p.intro=true}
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
      this.code=this.persistent?(cloud.currentWorld.code||code):code||createCode();
    }
    this.ui.show('loading','Готовим зал','<div class="load"><i></i></div>','loadingSheet',true);
    unlockSound();
    await raf();await raf();if(id!==this.runId)return;
    try{
      const lite=pref.quality==='lite'||(pref.quality==='auto'&&this.autoLite);
      this.timings={frames:0,spent:0,tick:0};
      this.meter={element:by('perfMeter'),last:0,count:0,ms:0};
      if(this.meter.element)this.meter.element.hidden=true;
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
          const fallback=await import('./flat-arena.js');
          this.world=await fallback.arena2D(fresh);
          if(!lite)this.autoLite=true;
        }
        this.bindWorld();
      }
      if(id!==this.runId)return;
      by('home').hidden=true;by('field').hidden=false;by('gui').hidden=false;by('tags').hidden=false;
      this.story.start();this.campaign.start();this.world.reset();this.hud=new Hud(this);
      try{this.world.render(this,0,.016,.016)}
      catch(firstFrame){
        if(this.world.mode!=='3D')throw firstFrame;
        const fresh=by('world').cloneNode(false);
        try{this.world.dispose()}catch{}
        by('world').replaceWith(fresh);
        this.world=await (await import('./flat-arena.js')).arena2D(fresh);
        if(id!==this.runId)return;
        this.bindWorld();this.autoLite=true;
        this.campaign.rebind();this.world.render(this,0,.016,.016)
      }
      this.hud.labels();
    }catch(error){
      console.error(error);this.leave();this.ui.show('fail','Сбой загрузки','<p>Проверь соединение и обнови игру. Прогресс хранится в браузере.</p>'+button('reload','Обновить','gold','rotate'));return;
    }
    this.ui.close();playMusic(true);
    if(this.online){
      if(!this.persistent)this.ui.open('room');
      const Transport=this.persistent?CloudParty:Room;
      const room=this.net=new Transport({
        onStatus:(s,d)=>{if(this.runId===id)this.netStatus(s,d)},
        onSeat:i=>{
          if(this.runId!==id||this.me===i)return;
          const old=this.me;
          [this.players[i],this.players[old]]=[this.players[old],this.players[i]];
          this.players[old].id=old;this.players[i].id=i;
          this.me=this.ui.pid=i;if(!this.persistent){this.mine.x=0;this.mine.z=6.6}this.activeIds=[i];
          this.hud.remove();this.hud=new Hud(this);this.world.reset();
        },
        onPlayers:ids=>{
          if(this.runId!==id)return;
          const before=this.activeIds;
          this.activeIds=ids;this.requestSync();
          if(this.fight&&!ids.includes(this.me===1?0:1))this.stopDuel(false);
          if(this.pending&&!ids.includes(this.me===1?0:1))this.cancelInvite(false);
          for(const p of this.players)if(!ids.includes(p.id)){p.rx=null;p.streak=0}
          if(ids.length===3&&before.length<3)this.ui.toast('Все трое в зале!');
          this.ui.status();
        },
        onMessage:(m,from)=>{if(this.runId===id)this.message(m,from)}
      });
      room.start(this.persistent?cloud.currentWorld.id:this.code,mode==='host').catch(()=>{if(this.runId===id)this.netStatus('error')});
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
    this.story.stop();cancelAnimationFrame(this.frameRequest);this.saveAll();this.campaign.stop();++this.runId;
    this.cancelInvite();
    if(this.fight)this.stopDuel();
    this.net?.close();this.net=null;this.code='';
    this.clearHash();this.hud?.remove();this.hud=null;
    this.mode='home';this.me=0;this.both=false;this.online=false;this.seen=false;this.persistent=false;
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
        this.ui.toast(this.justConnected?'Связь восстановлена':'Ты в зале · '+names[this.me],2600);
        sfx('coin',1.04);this.justConnected=true;
      }
    }else if(s==='waiting'||s==='full'||s==='error'){
      this.seen=false;
      if(this.other){this.other.rx=null;this.other.streak=0}
      if(this.pending)this.cancelInvite(false);
      if(this.fight&&!this.fight.finished)this.stopDuel(false);
      if(before==='connected'||before==='reconnecting')this.ui.toast('Друг вышел. Код зала по-прежнему у тебя',3000);
      if(!this.persistent&&(s==='full'||s==='error'||this.ui.page==='room'&&before!=='connecting'))this.ui.open('room');
      if(this.persistent&&s==='error')this.ui.toast(this.detail||'Нет подключения к миру');
    }else if(s==='reconnecting'&&before!==s){
      this.ui.toast('Связь прервалась. Подключаемся снова');this.seen=false;
    }
    this.ui.status();
  }
  requestSync(){this.syncSoon=true}
  sync(){
    if(!this.online||this.status!=='connected'||!this.net||this.fight)return;
    const now=performance.now()/1000,dz=now-this.syncAt;
    if(dz<.16)return;
    const a=pack(this.mine,snapshot(this.mine)),k=a.join(',');
    if(this.lastFrame===k&&dz<1.6&&!this.syncSoon)return;
    this.net.send({t:'s',v:a});
    this.syncSoon=false;this.lastFrame=k;this.syncAt=now;
  }
  message(m,from=this.partner){
    if(!this.online||!m||typeof m!=='object')return;
    if(m.t==='boss'){this.campaign.boss?.receive(m);return}
    if(m.t==='titan'){const n=titanValue(m);if(n!==null)this.story.titans?.receive(n);return}
    if(m.t!=='s'){
      if(this.me<2&&!this.story.busy)this.onDuel(m);else if(m.t==='ask'&&typeof m.id==='string'&&m.id.length<20)this.net?.send({t:'cancel',id:m.id});
      return
    }
    if(this.fight)return;
    const p=this.players[from];if(!p||from===this.me)return;
    const oldR=p.rebirth,oldReps=p.reps;
    const base=unpack(m.v,p);if(!base||!receive(p,base))return;
    if(oldReps!==p.reps)p.lastRep=this.time;
    if(p.rebirth>oldR&&this.receivedAt>0)this.ui.toast('Друг переродился!');
    this.receivedAt=this.time;
  }
  go(p,i,auto=false){
    return this.campaign.go(p,i,auto)
  }
  pressed(i){
    const k=this.keys;
    return this.hold[i]!==null||(!this.both?(k.has('Space')||k.has('Enter')):k.has(i?'Enter':'Space'))
  }
  press(i){
    if(this.ui.page||this.story.busy||this.mode==='home')return;
    if(this.fight){this.fight.hit(i);return}
    if(this.pending?.role==='got')return;
    const p=this.players[i];if(!p||p.action==='rebirth')return;
    this.campaign.press(p)
  }
  rebirth(p){this.story.portal(p)}
  sendTitan(n){const ev=titanEvent(n);if(ev)this.net?.send(ev)}
  burst(kind){
    if(pref.reduced)return;
    this.fx.burst(kind,innerWidth/2,innerHeight*.46,kind==='buy'?'#ffcd32':'#ad74ff')
  }
  earn(p){
    const z=zones[p.zone],isBot=this.mode==='solo'&&p.id===1;
    const before=p.coins,gear=nextTier(p),oldPower=p.power;
    const r=rep(p,p.zone,this.time,this.together);
    if(!r)return;
    if(isBot){if(gear&&p.coins>=gear.price){p.coins-=gear.price;p.tier++}return}
    this.campaign.reward(p,r);
    const special=p.streak%5===0;
    if(!pref.reduced){
      const v=this.world.project(p.x+(z.id===1?Math.sin(p.yaw)*1.12:0),z.id===1?1.27:1.02,p.z+(z.id===1?Math.cos(p.yaw)*1.12:0));
      this.fx.burst(special?'combo':'rep',v.x,v.y,special?'#ffc82f':z.color);
    }
    this.hud.float(p,r.added);if(special&&!pref.reduced)this.hud.float(p,r.coins,true);
    this.story.reward(p,oldPower,r);
    const prefix=this.both?names[p.id]+' · ':'';
    if(r.ascend&&p.rebirth<8){this.ui.toast(prefix+(p.bosses[p.rebirth]===3?'Можно переродиться!':'Сила набрана! Победи босса на трассе'));sfx('rise',1.25,.78)}
    else if(r.unlock){
      this.ui.toast(prefix+'Новый тренажёр — '+zones[bestZone(p)].name,2300);sfx('coin',1.06);
    }else if(gear&&before<gear.price&&p.coins>=gear.price){
      this.ui.toast(prefix+'Хватит на улучшение! Нажми на монеты');sfx('coin');
    }else if(special)sfx('coin',1.13,.53);
    this.save(p);
  }
  axis(p){
    if(this.mode==='solo'&&p.id===1)return [0,0];
    const k=this.keys;let x=0,z=0;
    if(!this.both||p.id===0){x+=Number(k.has('KeyD'))-Number(k.has('KeyA'));z+=Number(k.has('KeyS'))-Number(k.has('KeyW'))}
    if(!this.both||p.id===1){x+=Number(k.has('ArrowRight'))-Number(k.has('ArrowLeft'));z+=Number(k.has('ArrowDown'))-Number(k.has('ArrowUp'))}
    if(!this.both){x+=this.stickX;z+=this.stickY}
    const len=Math.max(1,Math.hypot(x,z)),a=this.both||this.world?.mode!=='3D'?0:this.story.angle,c=Math.cos(a),s=Math.sin(a);
    return [(x*c+z*s)/len,(z*c-x*s)/len];
  }
  bot(p){
    if(this.time>p.botDue&&this.time>=p.botUntil){
      const best=bestZone(p);
      let i=best;
      if(p.botStage%3===2&&best>0)i=best-1;
      p.botStage++;p.botDue=this.time+10+Math.random()*5;
      this.go(p,i,true);p.botUntil=p.botDue-1.6;
    }
  }
  playerStep(p,dt){this.campaign.step(p,dt)}
  async reduceLoad(emergency=false){
    if(this.switching||this.world?.mode!=='3D')return;
    this.switching=true;const id=this.runId;
    try{
      const fresh=by('world').cloneNode(false);
      const lite=await (await import('./flat-arena.js')).arena2D(fresh);
      if(this.runId!==id||emergency===true&&!this.world.needsFallback?.()||!emergency&&pref.quality!=='auto'){lite.dispose();return}
      try{this.world.dispose()}catch{}by('world').replaceWith(fresh);this.world=lite;this.bindWorld();this.autoLite=true;this.campaign.rebind();
      this.ui.toast('Включён лёгкий режим. Вернуть 3D можно в настройках.',3650);
    }catch{this.noLite=true}
    finally{this.switching=false}
  }
  update(stamp,dt,realDt){
    if(this.pending&&Date.now()>this.pending.expires){
      const mine=this.pending.role==='sent';this.cancelInvite(true);
      if(mine)this.ui.toast('Друг не успел ответить. Можно вызвать снова');
    }
    // Slow draws should not turn a held repetition into a multi-second action.
    // Keep motion and collisions in short steps. Never accrue time while hidden.
    // Duel clocks use their own timing, and only the last pose is sent/rendered.
    if(!this.paused){
      const seconds=this.fight?dt:Math.min(.4,Math.max(dt,realDt||dt));
      const n=!this.fight&&seconds>.05?Math.ceil(seconds*30-1e-6):1;
      const slice=seconds/n,sceneDt=Math.min(.5,realDt||dt)/n;
      for(let i=0;i<n&&!this.paused;i++){
        this.time+=slice;this.story.tick(slice,sceneDt);this.campaign.tick(slice);
        if(this.fight){
          this.fight.tick(slice);this.fight?.pose(slice);
        }else{
          this.together=this.seen&&this.mode!=='solo'&&this.players.filter(p=>this.visible(p)&&(['barbell','curl','squat','punch'].includes(p.action)||this.time-p.lastRep<1.12)).length>=2;
          for(const p of this.players){
            if(this.online&&p.id!==this.me){interpolate(p,slice);continue}
            this.playerStep(p,slice);
          }
          this.working=!!this.mine.duration&&this.mine.action!=='rebirth';
        }
      }
      if(!this.fight)this.sync();
    }
    if(!this.fight&&(stamp-this.lastHUD>55||this.lastHUD===0)){
      this.hud.refresh();this.lastHUD=stamp;
    }
    if((!this.story.modal||stamp-this.lastPaint>600)&&(!this.ui.page||(!this.paused&&stamp-this.lastPaint>335)||stamp-this.lastPaint>1800)){
      try{this.world.render(this,this.time,dt,realDt)}catch(e){
        if(this.world.mode!=='3D')throw e;
        console.error('Ошибка рендера',e);this.reduceLoad('renderError');return
      }
      if(this.world.needsFallback?.()&&!this.noLite)this.reduceLoad(true);
      if(this.world.mode==='3D'&&pref.quality==='auto'&&!this.ui.page&&!this.switching&&!this.noLite){
        const x=this.timings;
        if(!x.tick||stamp-x.tick>2000){x.frames=0;x.spent=0}
        else {x.frames++;x.spent+=stamp-x.tick}
        x.tick=stamp;
        if((x.frames>=8&&x.spent/x.frames>76)||(x.frames>=36&&x.spent/x.frames>35.5))this.world.lower?.();
        if(x.frames>=78){x.frames=0;x.spent=0}
      }
      const m=this.meter;
      if(m?.element){
        if(!pref.measureFps||this.ui.page||this.paused||this.story.busy||this.fight||document.hidden){
          if(!m.element.hidden)m.element.hidden=true;
          m.last=0;
        }else{
          const span=stamp-m.last;
          if(!m.last||span<=0||span>3000){
            m.count=m.ms=0;m.element.textContent='… FPS';m.element.hidden=false;
          }else{
            m.ms+=span;m.count++;
            if(m.ms>=1750){
              const value=Math.round(1000*m.count/m.ms);
              const label=value+' FPS';
              if(m.element.textContent!==label)m.element.textContent=label;
              m.count=m.ms=0;
            }
          }
          m.last=stamp;
        }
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
    const el=by('world');let start=null,pinch=0,zoom=1;const digits=new Map();
    const span=()=>{const [a,b]=digits.values();return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0};
    el.addEventListener('wheel',e=>{if(!this.story.busy&&!this.fight){this.campaign.zoom=clamp(this.campaign.zoom*Math.exp(e.deltaY*.001),.5,1.6);e.preventDefault()}},{passive:false});
    el.addEventListener('pointerdown',e=>{
      if(e.button!==0||this.ui.page||this.story.busy||this.fight||this.mode==='home')return;
      digits.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(digits.size>1){pinch=span();zoom=this.campaign.zoom;start=null;return}
      start={id:e.pointerId,x:e.clientX,y:e.clientY,angle:this.story.angle,elevation:this.story.elevation};
      try{el.setPointerCapture(e.pointerId)}catch{}
    });
    el.addEventListener('pointercancel',e=>{digits.delete(e.pointerId);start=null});
    el.addEventListener('pointermove',e=>{
      if(digits.has(e.pointerId))digits.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(digits.size===2&&pinch>0){this.campaign.zoom=clamp(zoom*pinch/Math.max(1,span()),.5,1.6);return}
      if(!start||e.pointerId!==start.id||this.fight||this.story.busy||this.both)return;
      if(Math.hypot(e.clientX-start.x,e.clientY-start.y)>10){
        start.moved=true;this.story.angle=start.angle-(e.clientX-start.x)*.009;
        this.story.elevation=clamp(start.elevation+(e.clientY-start.y)*.012,-1.7,4.2);
      }
    });
    el.addEventListener('pointerup',e=>{
      digits.delete(e.pointerId);
      if(!start||e.pointerId!==start.id||this.ui.page||this.fight||this.mode==='home'||this.story.busy)return;
      const s=start;start=null;if(s.moved||Math.hypot(e.clientX-s.x,e.clientY-s.y)>10||this.mine.action==='rebirth')return;
      this.campaign.tap(this.world.locate(e.clientX,e.clientY));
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
    kPage.addEventListener('hashchange',()=>this.hash());
    addEventListener('contextmenu',e=>{if(e.target.tagName!=='INPUT')e.preventDefault()});
    const v=kPage.visualViewport;
    function fitForm(){
      const el=by('overlay');
      if(!v||document.activeElement?.id!=='code'){
        for(const name of ['--vh','--vvtop','--vvwidth','--vvleft'])el.style.removeProperty(name);
        el.classList.remove('typing','shortKeys');
        return;
      }
      // The soft keyboard reduces the top-level visual viewport only.
      // Map its visible rect into the rotated game's local coordinates.
      const r=window.kachkiPage?window.frameElement.getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight};
      if(!r.width||!r.height)return;
      const x=clamp((v.offsetLeft-r.left)/r.width,0,1),y=clamp((v.offsetTop-r.top)/r.height,0,1);
      const x2=clamp((v.offsetLeft+v.width-r.left)/r.width,0,1),y2=clamp((v.offsetTop+v.height-r.top)/r.height,0,1);
      const [left,top,width,height]=window.kachkiPage&&r.height>r.width?[y,1-x2,y2-y,x2-x]:[x,y,x2-x,y2-y];
      el.style.setProperty('--vvleft',left*innerWidth+'px');
      el.style.setProperty('--vvtop',top*innerHeight+'px');
      el.style.setProperty('--vvwidth',width*innerWidth+'px');
      el.style.setProperty('--vh',height*innerHeight+'px');
      el.classList.toggle('typing',height<.92||width<.92);
      el.classList.toggle('shortKeys',height*innerHeight<245&&width*innerWidth>440);
    }
    v?.addEventListener('resize',fitForm);v?.addEventListener('scroll',fitForm);
    addEventListener('resize',fitForm);
    window.addEventListener('focusin',fitForm);window.addEventListener('focusout',()=>requestAnimationFrame(fitForm));
    addEventListener('keydown',e=>{
      if(this.story.busy||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='INPUT'||this.mode==='home'||this.ui.page)return;
      const k=e.code==='NumpadEnter'?'Enter':e.code;
      if(k==='Escape'&&!e.repeat){
        e.preventDefault();
        if(this.fight)this.stopDuel();else this.ui.open('menu');
        return;
      }
      if(!this.fight&&!e.repeat){
        if(k==='KeyJ'||k==='ShiftLeft'||k==='ShiftRight'){this.story.jump(this.both&&k==='ShiftRight'?this.other:this.mine);return}
        if(k==='KeyE'){this.story.skill(this.mine);return}
        if(k==='KeyR'){this.story.angle=this.story.elevation=0;this.campaign.zoom=1;return}
        if(k==='KeyQ'){this.campaign.dash(this.mine);return}
        if(k==='KeyM'){this.campaign.atlas();return}
        if(k==='KeyF'){this.campaign.attack(this.mine,true);return}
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
    document.addEventListener('click',e=>{if(e.target.closest('[data-do="reload"]'))kPage.location.reload()});
  }
}
function structuredCopy(x){return JSON.parse(JSON.stringify(x))}
new Game();
