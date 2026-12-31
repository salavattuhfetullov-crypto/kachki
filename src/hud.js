import {ic} from './icons.js';
import {loot} from './loot.js';
import {by,text,square,button} from './ui.js';
import {medals} from './medals.js';
import {pref} from './sound.js';
import {names,altColor,fmt,rank,goal,gain,roomText,tiers,nextTier,zones,nearZone,clamp,bestZone,steps,timing} from './rules.js';
const svg=name=>ic(name,17);
const touch=()=>matchMedia('(pointer:coarse)').matches;
function orb(action,icon,title,style,sub=''){
  return `<button type="button" class="orb ${style}" data-do="${action}" aria-label="${title}" id="orb-${action}">${loot(icon,37)}<span>${title}</span>${sub}</button>`;
}
function head(i){
  return `<button class="plate powerPlate team${i}" data-do="profile" data-player="${i}">
    ${loot('bolt',33)}<div><b id="power${i}">0</b><small id="rank${i}">Новичок</small>
    </div><span class="meter"><i id="progress${i}"></i></span>
  </button>
  <button class="plate coinsPlate" data-do="shop" data-player="${i}" aria-label="Монеты и снаряжение">
    ${loot('coin',27)}<b id="coins${i}">0</b><span>${ic('plus',15)}</span>
  </button>`;
}
function train(i,both){
  return `<button class="trainpad team${i}" id="lift${i}" data-lift="${i}" aria-label="Начать тренировку. Держи для серии">
    <i class="padPulse"></i><div class="inside">
      <span class="liftIcon">${ic('train',52)}</span>
      <b id="verb${i}">Качать</b>
      <small id="key${i}">${touch()?'Зажми':i&&both?'Enter':'Пробел'}</small>
    </div>
  </button>`
}
function pos(el,x,y,hidden=false){
  if(el.hidden!==hidden)el.hidden=hidden;
  if(hidden)return;
  x=Math.round(x);y=Math.round(y);if(el.px!==x||el.py!==y){el.style.setProperty('transform',`translate3d(${x}px,${y}px,0) translate(-50%,-50%)`);el.px=x;el.py=y}
}
export class Hud{
  constructor(g){
    this.g=g;this.lastProgress=-1;this.lastStats='';this.lastCoach='';
    this.tips=[];this.root=by('gui');
    const {me,both}=g;
    this.root.className=both?'twin':'single';
    this.root.innerHTML=`
    <div class="metrics">
      <div class="teamStats">${head(me)}</div>
      ${both?`<div class="teamStats second">${head(1)}</div>`:''}
      ${square('menu','menu','Меню зала','pause')}
    </div>
    ${both?'':`<button class="plate friend" data-do="${g.online?'room':'challenge'}" id="friend">
      ${g.online?'<i class="netdot"></i>':ic('gamepad',21)}<span id="netText">${g.online?'Подключение…':'Бот'}</span><b id="peerPower"></b>${g.online?ic('share',15):''}
    </button>`}
    <div class="rail">
       ${orb('medals','trophy','Задания','questOrb','<i class="bubble" id="badges" hidden></i>')}
       ${orb('portal','portal','Портал','portalOrb','<i class="bubble" id="portalReady" hidden>!</i>')}
    </div>
    ${both?'':`<div class="stick" id="stick" role="group" aria-label="Джойстик перемещения">
      <div class="stickBase">${[0,90,180,270].map(x=>`<i style="transform:rotate(${x}deg)">${ic('expand',21)}</i>`).join('')}<b id="knob"></b></div></div>`}
    ${train(me,both)}${both?train(1,true):''}
    <div class="midFoot">
      <button class="duelPad" id="duelPad" data-do="challenge">${loot('swords',35)} <b>Дуэль</b></button>
      <button class="mapBtn" data-do="stations">${svg('pin')} Тренажёры</button>
    </div>
    <div class="coachWrap"><button id="coach" data-do="go" data-n="0"></button></div>
    <div id="streak" hidden>${loot('flame',32)}<b id="combo">×1</b><i><span id="timebar"></span></i></div>
    <div id="together" hidden>${ic('users',17)} Бонус команды</div>
    ${both?'<div id="twoKeys"><b>WASD · Пробел</b><b>Стрелки · Enter</b></div>':''}`;
    by('tags').innerHTML=zones.map(z=>`<button data-do="go" data-n="${z.id}" aria-label="${z.name}" class="zone" style="--zc:${z.color}" id="zone${z.id}" hidden><span>${z.short}</span><i></i></button>`).join('')+
      [0,1,2].map(i=>`<div class="nameTag team${i}" id="label${i}" hidden></div>`).join('')+
      '<button class="rivalDir" id="direction" data-do="challenge" hidden></button>';
    this.zoneEls=zones.map(z=>by('zone'+z.id));this.pTags=[by('label0'),by('label1'),by('label2')];
    this.pointer=by('direction');
    this.pad=by('stick');this.knob=by('knob');
    this.events();g.story.mount();this.refresh(true);g.ui.status();
  }
  events(){
    const g=this.g;
    const take=(el,e)=>{e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch{}};
    if(this.pad){
      let pointer=null;
      const move=e=>{
        if(pointer!==e.pointerId)return;
        const r=this.pad.getBoundingClientRect();
        const scale=r.width*.312;
        const x=(e.clientX-r.left-r.width/2)/scale,y=(e.clientY-r.top-r.height/2)/scale,mag=Math.max(1,Math.hypot(x,y));
        this.knob.style.transform=`translate3d(${x/mag*scale}px,${y/mag*scale}px,0)`;
        g.stickX=x/mag;g.stickY=y/mag;
      };
      this.pad.onpointerdown=e=>{
        if(pointer!==null||g.ui.page||g.fight)return;
        take(this.pad,e);pointer=e.pointerId;this.pad.classList.add('gripped');move(e);
      };
      this.pad.onpointermove=move;
      const clear=this.release=()=>{g.stickX=g.stickY=0;pointer=null;this.knob.style.transform='';this.pad.classList.remove('gripped')};
      this.pad.onpointerup=this.pad.onpointercancel=this.pad.onlostpointercapture=e=>{if(e.pointerId===pointer)clear()};
    }
    for(const i of g.both?[0,1]:[g.me]){
      const b=by('lift'+i);
      b.onpointerdown=e=>{
        if(e.button!==0||g.ui.page||g.fight||g.story.busy)return;
        take(b,e);g.hold[i]=e.pointerId;g.press(i);
      };
      b.onpointercancel=b.onlostpointercapture=b.onpointerup=e=>{if(g.hold[i]===e.pointerId)g.hold[i]=null};
      b.onclick=e=>{if(e.detail===0)g.press(i)};
    }
  }
  refresh(force=false){
    const g=this.g,p=g.players[g.me],o=g.other,m=g.me;
    for(const q of g.both?[p,o]:[p]){
      text('power'+q.id,fmt(q.power));text('coins'+q.id,fmt(q.coins));text('rank'+q.id,g.both?names[q.id]:rank(q));
      const progress=Math.min(100,q.power/goal(q)*100).toFixed(1)+'%';
      const meter=by('progress'+q.id);
      if(meter.style.width!==progress)meter.style.width=progress;
      const zone=zones[nearZone(q)],ok=zone&&(zone.id===4||q.power>=zone.cost);
      const label=ok?zone.verb:'Качать';
      text('verb'+q.id,label==='Возродиться'?'Портал':label);
      const lift=by('lift'+q.id);
      lift.classList.toggle('held',g.pressed(q.id)||q.auto>0&&q.target!==null);
      lift.classList.toggle('gate',zone?.id===4);
      const tgt=ok&&zone.id!==4?zone:zones[bestZone(q)];
      const plus='+'+fmt(gain(q,tgt,q.streak,g.together))+' силы';
      text('key'+q.id,zone?.id===4?'Открыть':g.pressed(q.id)||q.streak>0?plus:touch()?'Зажми':q.id&&g.both?'Enter':'Пробел');
    }
    if(!g.both){
      if(!g.online)text('peerPower',g.seen?' · '+fmt(o.power):'');
      if(!g.online)text('netText','Бот');
      if(g.online&&by('friend').title!=='Пригласить друга и посмотреть код зала')by('friend').title='Пригласить друга и посмотреть код зала';
    }
    const stats=[p.power,p.coins,p.reps,p.tier,p.wins,p.duels,p.rebirth,p.claimed.length,g.both?o.reps+'-'+o.claimed.length:0].join(':');
    if(force||stats!==this.lastStats){
      this.lastStats=stats;
      const available=q=>medals(q).filter(x=>x.current>=x.goal&&!q.claimed.includes(x.id)).length;
      const n=available(p)+(g.both?available(o):0);
      text('badges',n);by('badges').hidden=!n;
      by('portalReady').hidden=p.power<goal(p)&&(!g.both||o.power<goal(o));
      by('orb-portal').classList.toggle('ready',!by('portalReady').hidden);
      for(const z of zones){
        const el=this.zoneEls[z.id],need=z.id===4?goal(p):z.cost;
        const lock=p.power<need;
        const key=z.id+'-'+lock+'-'+need+'-'+p.tier;
        if(el.dataset.lock!==key){
          el.dataset.lock=key;
          el.querySelector('span').innerHTML=(lock?ic('lock',13):'')+z.short+(lock?' · '+fmt(need):z.id===4?'':' +'+gain(p,z));
          el.classList.toggle('closed',lock);
        }
      }
      document.querySelectorAll('.teamStats .coinsPlate').forEach(el=>{
        const q=g.players[Number(el.dataset.player)];
        el.classList.toggle('canbuy',q.coins>=(nextTier(q)?.price??Infinity));
      });
    }
    const zone=nearZone(p),best=bestZone(p),moving=p.target;
    const key=[p.rebirth,p.power,p.tier,p.reps>0,zone,moving?.id,g.both,!!g.working,p.coins>=(nextTier(p)?.price??Infinity),g.seen].join('-');
    if(force||key!==this.lastCoach){
      this.lastCoach=key;const el=by('coach');
      let msg='',icon='',suffix='',type='go',ix=0;
      if(g.both){
        msg='Выбрать тренажёр';type='stations';icon=svg('pin');
      }else if(p.power>=goal(p)){
        msg='Перерождение готово';icon=loot('portal',27);type='portal';
      }else if(moving?.id!=null){
        msg='К тренажёру · '+zones[moving.id].short;ix=moving.id;icon=ic('pin',17);
      }else if(zone===4){
        msg='До портала ещё '+fmt(goal(p)-p.power);icon=loot('portal',25);type='portal';
      }else if(zone>best){
        msg=zones[zone].short+' с '+zones[zone].cost+' силы';ix=best;icon=svg('lock');
      }else if(p.reps===0&&p.power===0){
        msg=touch()?'Зажми кнопку тренировки':'Зажми пробел для тренировки';icon=ic('train',23);suffix=svg('arrow');
      }else if(zone!==best){
        msg=(zone<0?'К тренажёру · ':'Сильнее · ')+zones[best].short;icon=loot(zones[best].icon,24);ix=best;suffix=svg('right');
      }else if(p.coins>=(nextTier(p)?.price??Infinity)){
        msg='Улучшить снаряжение';icon=loot('coin',23);type='shop';suffix=svg('right');
      }else{
        const next=zones[best+1];
        const max=next.id===4?goal(p):next.cost;
        msg=next.short+' · '+fmt(p.power)+' / '+fmt(max);type=next.id===4?'portal':'stations';icon=loot(next.icon,24);
      }
      el.dataset.do=type;el.dataset.n=ix;
      const desc=icon+`<b>${msg}</b>`+suffix;
      if(el.desc!==desc){el.innerHTML=desc;el.desc=desc}
      el.classList.toggle('activeNow',type==='shop'||type==='portal'&&p.power>=goal(p));
    }
    by('streak').hidden=p.streak<2;
    if(p.streak>=2){
      text('combo','×'+p.streak);by('timebar').style.transform='scaleX('+clamp(1-(g.time-p.lastRep)/1.6,0,1)+')';
    }
    by('together').hidden=!g.together;g.story.refresh();
  }
  labels(){
    const g=this.g,w=innerWidth,h=innerHeight,proj=g.world.project;
    if(!proj||g.fight)return;g.story.labels();
    const me=g.players[g.me],small=w<760,wide=w/h>1.15;
    const hot=nearZone(me),pal=g.other,off=proj(pal.x,1.35,pal.z);
    const capY=h-(wide?110:180);
    let far=false;
    for(const p of g.players){
      const el=this.pTags[p.id];
      const v=proj(p.x,2.38+(p.growth||0)*.55,p.z);
      const outside=!v.show||v.x<20||v.x>w-20;
      const hide=outside||!g.visible(p)||g.working&&p.id===g.me&&!g.both||p.action==='rebirth'||v.y<86;
      if(p.id===pal.id&&outside&&g.seen)far=true;
      const name=g.both?names[p.id]:p.id===g.me?'Ты':g.online?names[p.id]:'Бот';
      if(el.textContent!==name)el.textContent=name;
      pos(el,clamp(v.x,33,w-33),v.y,hide);
    }
    if(far&&!g.both){
      const left=off.x<w*.5;
      const key=(left?'<':'>')+(g.online?'friend':'bot');
      if(key!==this.pointer.key){
        this.pointer.innerHTML=(left?'<b>‹</b> ':'')+(g.online?'Друг':'Бот')+(left?'':' <b>›</b>');
        this.pointer.style.setProperty('--ac',altColor[g.partner]);this.pointer.key=key;
      }
      pos(this.pointer,left?36:w-36,clamp(off.y,Math.min(172,h*.45),Math.max(capY-68,156)),false);
    }else this.pointer.hidden=true;
    const candidates=[];
    if(!by('nest').hidden){const r=by('nest').getBoundingClientRect();candidates.push({x:r.x+r.width/2,y:r.y+r.height/2})}
    for(const z of zones){
      const el=this.zoneEls[z.id];
      const v=proj(z.x,.24,z.z-.85);
      let hide=!v.show||v.y<88||v.y>capY||v.x<55||v.x>w-55||hot===z.id||
        (g.both&&nearZone(pal)===z.id)||(g.working&&small&&z.id!==bestZone(me))||
        (small&&z.id===4&&me.power<goal(me));
      if(!hide){
        for(const q of g.players){
          if(!g.visible(q))continue;
          const pt=proj(q.x,1.14,q.z),feet=proj(q.x,.02,q.z);
          if(Math.abs(pt.x-v.x)<Math.max(83,Math.abs(feet.y-pt.y)*.86+47)&&Math.abs(v.y-pt.y)<Math.abs(feet.y-pt.y)*1.48+22){hide=true;break}
        }
        if(candidates.some(a=>Math.abs(a.y-v.y)<40&&Math.abs(a.x-v.x)<135))hide=true;
      }
      if(!hide)candidates.push(v);
      pos(el,v.x,v.y,hide);
    }
  }
  float(p,n,coin=false){
    const v=this.g.world.project(p.x,2.31+(p.growth||0)*.48,p.z);
    if(!v.show||v.x<0||v.x>innerWidth)return;
    const el=document.createElement('span');el.className='rewardFloat'+(coin?' plusCoin':'');
    const x=clamp(v.x+(coin?52:-28),45,innerWidth-45),y=clamp(v.y+(coin?10:0),98,innerHeight-100);
    el.style.left=Math.round(x)+'px';el.style.top=Math.round(y)+'px';
    el.innerHTML='+'+fmt(n)+loot(coin?'coin':'bolt',coin?23:31);
    by('float').append(el);
    setTimeout(()=>el.remove(),pref.reduced?470:940);
  }
  remove(){
    this.release?.();
    this.root.innerHTML='';by('float').innerHTML='';by('tags').innerHTML='';by('versus').innerHTML='';by('versus').hidden=true;
  }
}
