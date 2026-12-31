// Deliberately independent of THREE and input devices. Only the local pawn is stepped.
import {layout,worldId,clamp,START,SIDE,SKILLS,STRIKE,AERIAL,CRUSH,guideNames,price,
        aperture,surface,rampHeight,padAt,localAt,motion} from './course-data.js';
const live=new WeakMap();
const attemptKeys=['run','active','flag','skipped','guard','mini','secret','bonus'];
const finite=(v,f=0)=>Number.isFinite(v)?v:f;
const integer=(v,limit=1e12)=>clamp(Math.trunc(finite(v)),0,limit);
function earned(w,q){
  let value=0;
  for(let n=0;n<q.flag;n++)if(!(q.skipped&(1<<n)))value+=price(w,n);
  return value;
}
const record=(p,w)=>p?.route?.[w];
const call=(cb,k,...a)=>{if(typeof cb?.[k]==='function')return cb[k](...a)};
const absolute=(r,n)=>r.w*5+n+1;
const yaw=-Math.PI;
const format=v=>String(Math.floor(v)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
export function routeBest(p,world){
  const v=record(p,worldId(world));
  return Math.max(integer(v?.best,5),integer(v?.flag,5));
}
function normalize(p,w){
  if(!p.route||typeof p.route!=='object')p.route={};
  if(!record(p,w)||typeof record(p,w)!=='object'||Array.isArray(record(p,w)))p.route[w]={};
  const q=record(p,w);
  p.trophies=integer(p.trophies);
  q.flag=integer(q.flag,5);q.best=routeBest(p,w);
  q.run=integer(q.run);q.mini=!!q.mini;
  q.guard=q.mini?2:integer(q.guard,1);
  q.secret=!!q.secret;
  q.active=!!q.active||q.flag>0;
  q.bonus=q.active&&q.secret&&q.flag>=2?integer(q.bonus,w):0;
  // Old saves had no fast-travel mask. By definition all of those flags
  // were crossed on foot. Only five bits are ever stored.
  q.skipped=integer(q.skipped,31)&((1<<q.flag)-1);
  q.bank=earned(w,q)+q.bonus;
  q.shield=integer(q.shield,320);
  return q;
}
function session(p,r,cb){
  let s=live.get(p);
  const incoming=record(p,r.w);
  // An inventory confirmation may replace an otherwise identical profile
  // with a fresh JSON object. Preserve movement, timing and solved plates
  // for that same attempt. An actual change of progress starts a new session.
  if(s?.plan===r&&s.q!==incoming&&incoming&&!s.ask&&attemptKeys.every(k=>s.q[k]===incoming[k]))
    s.q=normalize(p,r.w);
  if(!s||s.plan!==r||s.q!==record(p,r.w)){
    const q=normalize(p,r.w);
    s={q,plan:r,cb,inRun:false,last:0,lastX:0,lastJump:0,open:false,ask:null,
      pad:'',hold:0,padD:0,padX:0,wait:0,blockAt:0,fall:0,fallX:0,fallD:0,fallY:0,
      safe:0,damageId:-1,ride:-1,
      solved:new Set(),flat:new Set(),fx:null,need:[],hpMax:0,notice:'',until:0,
      tick:0,boss:false,alert:0,broken:false};
    live.set(p,s);
  }
  s.cb=cb;
  if(!s.need.length||s.rec!==!!cb?.recommend){
    s.rec=!!cb?.recommend;
    for(let i=0;i<5;i++){
      const n=call(cb,'recommend',i+1);
      s.need[i]=Math.max(1,Math.round(finite(n,(i+1)*90*(r.w+1))));
    }
  }
  return s;
}
export function localState(p,r){
  const s=live.get(p);
  return s?.plan===r?s:null;
}
export function safety(s,n,p){
  const power=Math.max(0,finite(p.power));
  const relative=Math.min(3,power/(s.need[n]||1));
  return 42+Math.round(34*Math.sqrt(relative));
}
function setHealth(s,p,n,restore=false){
  const full=safety(s,n,p);
  if(restore||!s.q.shield)s.q.shield=full;
  else if(s.hpMax!==0)s.q.shield=clamp(s.q.shield+Math.max(0,full-s.hpMax),1,full);
  else s.q.shield=Math.min(s.q.shield,full);
  s.hpMax=full;
}
function note(s,msg,persist=1.35){
  if(s.notice!==msg||s.tick>=s.until)call(s.cb,'note',msg);
  s.notice=msg;s.until=s.tick+persist;
}
function cue(s,k){call(s.cb,'sound',k)}
function fx(s,a,kind,x=a.x){
  s.fx={time:s.tick,id:a.id,x,z:a.z,kind,y:rampHeight(s.plan.segments[a.n],a.d)};
}
function resetPad(s){s.pad='';s.hold=0}
function stopMovement(p){
  p.jump=0;
  // Only reset motion the host actually uses. A dash / pending tap should
  // not carry a player off the respawn flag or move them out of the gym.
  if('jumpTime' in p)p.jumpTime=0;
  if('dashClock' in p)p.dashClock=0;
  if('air' in p)p.air=0;
  if('target' in p)p.target=null;
  if('speed' in p)p.speed=0;
}
function point(p,s,d,x=0){
  p.z=-START-d;p.x=x;p.y=0;stopMovement(p);
  s.last=d;s.lastX=x;s.lastJump=0;
}
function flagPoint(s){return padAt(s.plan,s.q.flag)}
function resetRun(p,s){
  point(p,s,flagPoint(s));
  s.safe=s.tick+1.25;s.damageId=-1;s.fall=0;s.wait=0;s.boss=false;
  s.fx=null;s.ride=-1;resetPad(s);
}
function report(p,s,n,hint=''){
  const r=s.plan,q=s.q;
  const next=q.flag<5?price(r.w,q.flag):0;
  return {stage:absolute(r,n),local:n+1,shield:s.fall&&s.broken?0:Math.min(q.shield||s.hpMax,s.hpMax),maxShield:s.hpMax,
    bank:q.bank,next,hint,inRun:s.inRun,flag:q.flag,best:q.best,mini:q.mini,
    recommendation:s.need[n],pad:s.pad,hold:clamp(s.hold/.6,0,1),bonus:q.bonus};
}
function payout(p,q){
  if(!q||!q.active)return 0;
  const amount=integer(q.bank);
  // Consume the claim synchronously before invoking any callback or saving.
  q.active=false;q.bank=0;q.bonus=0;q.flag=0;q.skipped=0;q.shield=0;q.secret=false;
  p.trophies=integer(integer(p.trophies)+amount);
  return amount;
}
export function returnToPlaza(p,bank=false){
  if(!p||typeof p!=='object')return 0;
  const s=live.get(p),w=s?.plan.w??worldId(p.stage??p.world??p.rebirth);
  const q=normalize(p,w);
  const amount=bank?payout(p,q):0;
  if(s){s.ask=null;s.inRun=false;resetPad(s)}
  live.delete(p);
  p.x=0;p.y=0;p.z=2.5;p.yaw=yaw;stopMovement(p);
  return amount;
}
// The atlas must opt into a jump. Normal movement never interprets a large
// coordinate delta as permission to visit a flag or grant a reward.
export function travelToFlag(world,length,p,local,callbacks={}){
  if(!p||typeof p!=='object'||!Number.isInteger(local)||local<1||local>5)return false;
  const r=layout(world,length);
  if(local>routeBest(p,r.w)||(local===5&&!record(p,r.w)?.mini))return false;
  const prev=live.get(p);
  if(prev&&(prev.ask||prev.fall||prev.boss))return false;
  const s=session(p,r,callbacks),q=s.q,first=!q.active;
  if(first){q.active=true;q.run++}
  if(local>q.flag){
    // Preserve all earnings already held in this run. Only the crossed
    // interval is marked skipped, even after several consecutive jumps.
    q.skipped|=((1<<local)-1)^((1<<q.flag)-1);
    q.flag=local;
    q.bank=earned(r.w,q)+q.bonus;
  }
  s.inRun=true;
  setHealth(s,p,Math.min(q.flag,4),first);
  resetRun(p,s);
  point(p,s,r.flags[local]);
  p.yaw=yaw;
  note(s,'Флаг '+(r.w*5+local)+' • переход без награды');
  call(callbacks,'save');
  return true;
}
function leave(p,s,bank){
  if(live.get(p)!==s)return;
  const amount=returnToPlaza(p,bank);
  if(amount){cue(s,'coin');note(s,'Кубки в копилке  +'+format(amount))}
  else note(s,'Снова в зале');
  call(s.cb,'save');
}
function ask(p,s){
  if(s.ask)return;
  if(!s.q.bank){leave(p,s,true);return}
  if(typeof s.cb?.askBank!=='function'){leave(p,s,true);return}
  const latch={};
  const run=s.q.run, q=s.q;
  s.ask=latch;
  function response(yes){
    if(s.ask!==latch||live.get(p)!==s||record(p,s.plan.w)!==q||q.run!==run)return;
    s.ask=null;
    if(yes)leave(p,s,true);
    else{resetPad(s);point(p,s,flagPoint(s));note(s,'Продолжаем забег')}
  }
  call(s.cb,'askBank',()=>response(true),()=>response(false));
}
function fall(p,s,broken=false){
  if(s.fall)return;
  const q=s.q;
  s.fall=.38;s.broken=broken;s.fallD=-p.z-START;s.fallX=p.x;s.fallY=finite(p.y);
  q.bank=earned(s.plan.w,q);q.bonus=0;
  setHealth(s,p,Math.min(q.flag,4),true);
  resetPad(s);
  stopMovement(p);
  note(s,(broken?'Защита исчерпана':'Падение')+' • '+(q.flag?'флаг '+(s.plan.w*5+q.flag):'к старту')+' • кубки сохранены');
  cue(s,'punch');call(s.cb,'save');
}
function hurt(p,s,a,value){
  if(s.fall||s.safe>s.tick||s.damageId===a.id)return;
  s.q.shield=Math.max(0,s.q.shield-value);
  s.damageId=a.id;s.safe=s.tick+1.06;
  fx(s,a,'hurt',p.x);
  if(!s.q.shield){fall(p,s,true);return}
  note(s,'Защита  −'+value+'   •   '+guideNames[a.type],1.1);cue(s,'punch');
  call(s.cb,'save');
}
function barrier(s,p,a,reach=1.15){
  const edge=a.d-reach;
  if(-START-p.z>edge){p.z=-START-edge;s.last=edge}
}
function insidePad(r,i,x,d){
  return Math.abs(Math.abs(x)-SIDE)<=1.36&&Math.abs(d-padAt(r,i))<=1.42;
}
function chargePad(s,p,d,jump,dt){
  const r=s.plan;
  if(jump>.012||s.fall){resetPad(s);return false}
  const idx=clamp(Math.round(d/r.span),0,5);
  if(idx>s.q.flag||!insidePad(r,idx,p.x,d)){resetPad(s);return false}
  const side=p.x<0?'hall':'claim';
  // Crossing a 2.84 m pad can take longer than 0.6 s. Require a deliberate
  // stop, but tolerate a little thumb drift and network rounding.
  if(s.pad!==side||(d-s.padD)**2+(p.x-s.padX)**2>.42**2){
    s.pad=side;s.hold=0;s.padD=d;s.padX=p.x;
  }
  s.hold+=dt;
  if(s.hold>=.6-1e-8){
    resetPad(s);
    if(side==='hall')ask(p,s);
    else leave(p,s,true);
    return true;
  }
  return false;
}
function payFlag(s,n){
  const q=s.q,r=s.plan;
  if(n!==q.flag+1||n>5)return;
  q.flag=n;q.best=Math.max(q.best,n);
  q.bank=earned(r.w,q)+q.bonus;
  q.shield=Math.min(s.hpMax,q.shield+9);
  s.fx={time:s.tick,id:-1,x:0,z:-START-r.flags[n],y:0,kind:'paid'};
  cue(s,'coin');
  note(s,'Флаг '+(5*r.w+n)+'  •  +'+price(r.w,n-1)+'  •  '+(n===5?'К боссу!':'Забрать '+q.bank+'  /  Дальше +'+price(r.w,n)),2);
  call(s.cb,'save');
}
function marker(a){return a.x<0?'слева':a.x>0?'справа':'по центру'}
function mini(p,s,a,d,jump){
  const q=s.q;
  if(q.mini||d<a.d-3.1)return;
  if(Math.abs(p.x-(q.guard?2.75:-2.75))<=1.46&&jump<.3){
    q.guard++;q.mini=q.guard>=2;
    fx(s,a,'guard',p.x);
    cue(s,q.mini?'rise':'punch');
    note(s,q.mini?'Страж повержен • третья дорожка доступна!':'Левый замок снят • теперь справа');
    call(s.cb,'save');
  }
  if(q.mini)return;
  if(motion(a,s.tick)===2&&Math.abs(p.x)<1.9&&jump<.33)hurt(p,s,a,13);
  barrier(s,p,a,.75);
}
function challenge(s,p,a,d,jump,previous){
  const q=s.q,r=s.plan,k=a.type,dx=Math.abs(p.x-a.x);
  const beaten=q.flag>a.n||s.solved.has(a.id);
  if(AERIAL.has(k)){
    if(d<=a.from||previous>=a.to)return;
    // The first ring catches a jump. Miss the approach or steer outside
    // the corridor and there is no hidden floor underneath the crossing.
    if(dx>2.5){
      if(s.ride===a.id||d>a.from+.7||jump<.105)fall(p,s);
      return;
    }
    if(s.ride!==a.id){
      s.ride=a.id;cue(s,'up');
      note(s,k==='cable'?'Трос пойман • держи курс в кольцах':'В полёте • держи курс в кольцах',.85);
    }
    if(d>=a.to){
      s.ride=-1;s.solved.add(a.id);cue(s,'rise');
      if(k==='cable'){
        s.fx={time:s.tick,id:a.id,x:a.x,z:-START-a.to,y:0,kind:'detach'};
        note(s,'Крепление сбито',.68);
      }
    }
    return;
  }
  if(k==='gap'||k==='blink'||k==='hop'||k==='ramp')return;
  if(k==='guard'){mini(p,s,a,d,jump);return}
  if(SKILLS.has(k)){
    if(beaten||d<a.d-2.25)return;
    if(dx<1.6){
      s.solved.add(a.id);fx(s,a,k,p.x);cue(s,'rise');
      note(s,({portal:'Луч направлен',seal:'Печать снята',rune:'Молот прошёл сквозь печать',pulse:'Генератор запущен',mirror:'Щит попал в зеркало'})[k],.8);
    }else barrier(s,p,a,1.08);
    return;
  }
  const moving=motion(a,s.tick);
  const half=STRIKE.has(k)?1.82:CRUSH.has(k)?1.44:k==='wall'?.93:k==='box'?1.25:
    k==='shield'||k==='belt'||k==='fence'?.66:.51;
  if(d<a.d-half-.0001||previous>a.d+half)return;
  if(k==='beam'||k==='sweep'||k==='gate'){
    const inPath=k==='beam'||(k==='sweep'?Math.abs(p.x-moving)<2.06:Math.abs(p.x)<3.85);
    if(!inPath||s.flat.has(a.id))return;
    if(jump>=(k==='beam'?.22:.32)){
      if(previous<a.d&&d>=a.d&&!s.solved.has(a.id)){s.solved.add(a.id);fx(s,a,'clear',p.x);cue(s,'up')}
      return;
    }
    // A clipped low bar folds down. A perfect jump costs no shield.
    if(d<a.d-.2||previous>a.d+.23)return;
    hurt(p,s,a,k==='beam'?12:16);
    s.flat.add(a.id);s.wait=s.tick+.18;s.blockAt=d;
    return;
  }
  if(CRUSH.has(k)){
    if(dx<2.58&&moving>.46){
      hurt(p,s,a,k==='hammer'?22:18);
      barrier(s,p,a,1.44);
    }
    return;
  }
  if(STRIKE.has(k)){
    if(dx<2.75&&moving===2&&jump<.48)hurt(p,s,a,k==='bolt'?22:16);
    return;
  }
  if(k==='wall'){
    if(beaten||dx>2.65)return;
    if(finite(p.power)>=s.need[a.n]){
      s.solved.add(a.id);fx(s,a,'break');cue(s,'punch');note(s,'Стена разбита!',.8);
    }else{hurt(p,s,a,10);barrier(s,p,a,.93)}
    return;
  }
  const x=k==='shield'||k==='belt'?moving:a.x;
  const overlap=Math.abs(p.x-x)<(k==='shield'?2.45:k==='belt'?1.87:2.17);
  if(overlap){
    hurt(p,s,a,k==='shield'?18:12);barrier(s,p,a,half);
  }
}
function guide(s,n,p,d){
  const r=s.plan,q=s.q;
  if(s.ask)return 'Забрать '+q.bank+' и вернуться в зал?';
  if(s.pad)return (s.pad==='hall'?'В зал':'Забрать '+q.bank)+' • держи '+Math.min(100,Math.floor(100*s.hold/.6))+'%';
  if(s.tick<s.until)return s.notice;
  if(q.flag===5&&d>=r.length-9)return 'Прямо — босс   •   Забрать '+q.bank;
  if(Math.abs(d-r.flags[n])<4&&n>0){
    if(q.flag>n)return 'Флаг уже пройден   •   Забрать '+q.bank;
    return 'Забрать '+q.bank+'   •   Дальше +'+price(r.w,n);
  }
  const segment=r.segments[n];
  if(segment.branch&&!q.secret&&!(q.skipped&2)&&q.flag===2&&d<segment.branch.entry)
    return 'Слева на мостике • кристалл защиты';
  for(const a of segment.parts){
    if(d>a.to+1.2||a.d-d>13||s.solved.has(a.id)||s.flat.has(a.id))continue;
    const k=a.type;
    if(q.flag>n&&(SKILLS.has(k)||k==='wall'))continue;
    if(k==='guard')return q.mini?'Страж повержен':q.guard?'Страж • мишень справа':'Страж • мишень слева';
    if(k==='wall')return p.power>=s.need[n]?'Разбей стену с разбега':'Обойди стену сбоку';
    if(k==='blink')return ['Беги по голубой плите','Плита исчезает • прыгай!','Пропасть • жди или прыгай!'][motion(a,s.tick)];
    if(STRIKE.has(k)&&motion(a,s.tick)===0)return 'Безопасно • беги!';
    if(SKILLS.has(k)||AERIAL.has(k)||k==='hop')return guideNames[k]+' • '+marker(a);
    return guideNames[k];
  }
  return segment.label+'  •  '+Math.max(0,Math.ceil(segment.b-d))+' м до флага';
}
export function courseStep(world,length,p,t,dt,callbacks={}){
  const r=layout(world,length),s=session(p,r,callbacks),q=s.q;
  dt=clamp(finite(dt),0,.1);s.tick=finite(t,s.tick+dt);
  p.x=finite(p.x);p.z=finite(p.z,2.5);
  let d=-p.z-START,n=localAt(r,d);
  if(!s.inRun){
    s.hpMax=safety(s,Math.min(q.flag,4),p);
    if(d<-1.02||Math.abs(p.x)>7.35){
      if(d<0)p.y=0;
      const upcoming=Math.min(q.flag,4);
      return report(p,s,upcoming,q.active&&q.flag?'Продолжить от флага '+(5*r.w+q.flag):'Этап '+absolute(r,0)+' • рекомендуемая сила '+format(s.need[0]));
    }
    s.inRun=true;
    const resume=q.active;
    if(!resume){q.active=true;q.run++;q.flag=0;q.skipped=0;q.bank=0;q.bonus=0;q.secret=false}
    setHealth(s,p,Math.min(q.flag,4),!resume);
    if(q.flag||d>4.5){
      resetRun(p,s);d=-p.z-START;n=localAt(r,d);
      if(q.flag)note(s,'Продолжаем от флага '+(r.w*5+q.flag));
    }else{s.last=d;s.lastX=p.x}
    if(!resume)call(callbacks,'save');
  }
  if(s.ask){
    point(p,s,flagPoint(s));return report(p,s,Math.min(4,q.flag),guide(s,n,p,d));
  }
  if(s.fall>0){
    s.fall=Math.max(0,s.fall-dt);
    p.x=s.fallX;p.z=-s.fallD-START;stopMovement(p);
    p.y=s.fallY-(s.broken?0:5.35*(1-s.fall/.38)**2);
    if(!s.fall)resetRun(p,s);
    return report(p,s,Math.min(4,q.flag),s.notice);
  }
  if(d>r.length&&s.boss&&q.flag===5)return report(p,s,4,'Арена босса');
  if(Math.abs(d-s.last)>Math.max(4.5,dt*54)){
    resetRun(p,s);d=-p.z-START;n=localAt(r,d);
  }
  if(d< -2.35){
    if(q.bank){point(p,s,flagPoint(s));ask(p,s)}
    else leave(p,s,true);
    return report(p,s,Math.min(q.flag,4),'В зал');
  }
  if(d>r.length){d=r.length;p.z=-START-d}
  if(s.tick<s.wait&&d>s.blockAt){d=s.blockAt;p.z=-START-d}
  const jump=clamp(finite(p.jump),0,1);
  if(Math.abs(p.x)>WALL){
    const near=clamp(Math.round(d/r.span),0,5);
    if(d<6||Math.abs(d-padAt(r,near))<3||d>r.length-8)p.x=clamp(p.x,-6.5,6.5);
    else{fall(p,s);return report(p,s,n,s.notice)}
  }
  for(const g of r.gates)if(Math.abs(d-g.d)<.89){
    const limit=aperture(g,d)-.34;p.x=clamp(p.x,-limit,limit);break;
  }
  const prev=s.last;
  const segment=r.segments[n];
  if(s.damageId>=0&&Math.abs(r.all[s.damageId].d-d)>4.8)s.damageId=-1;
  for(const a of segment.parts){
    if(d<a.from-3.3||prev>a.to+2.25||d<a.from-5)continue;
    if(prev<a.from&&d>a.to&&a.delta>0&&a.type!=='ramp'&&a.type!=='fly'&&a.type!=='cable'){
      if(surface(r,p.x,a.d,s.tick)==null&&Math.max(s.lastJump,jump)<.14){fall(p,s);break}
    }
    if(d>=prev-.01&&prev<=a.to+1.42)challenge(s,p,a,d,jump,prev);
    d=-p.z-START;
    if(s.fall)break;
  }
  if(s.fall)return report(p,s,n,s.notice);
  if(s.ride>=0&&d<=r.all[s.ride].from)s.ride=-1;
  const ground=surface(r,p.x,d,s.tick);
  p.y=ground??rampHeight(segment,d);
  if(ground===null&&jump<.105){
    fall(p,s);return report(p,s,n,s.notice);
  }
  // An optional detour restores shield. In later worlds it adds one fragile
  // streak token; the deposited total and checkpoint payouts never decrease.
  const side=segment.branch;
  if(side&&q.flag===2&&!(q.skipped&2)&&!q.secret&&Math.abs(d-side.token)<1.02&&Math.abs(p.x-side.x)<1.02){
    q.secret=true;q.bonus=r.w;q.bank+=q.bonus;q.shield=s.hpMax;
    cue(s,'coin');note(s,q.bonus?'Кристалл • бонус серии +'+q.bonus:'Кристалл • защита восстановлена');call(s.cb,'save');
  }
  if(q.flag<5&&(d+.0001>=r.flags[q.flag+1]||(jump<.012&&insidePad(r,q.flag+1,p.x,d)))){
    if(q.flag===4&&!q.mini){resetRun(p,s);return report(p,s,4,'Одолей стража')}
    payFlag(s,q.flag+1);
  }
  setHealth(s,p,Math.min(q.flag,4));
  s.last=d;s.lastX=p.x;s.lastJump=jump;
  if(chargePad(s,p,d,jump,dt))return report(p,s,n,s.ask?'Забрать кубки?':'В зал');
  if(d<r.length-3)s.boss=false;
  if(!s.boss&&q.flag===5&&d>=r.length-1&&Math.abs(p.x)<4){
    s.boss=true;
    p.z=-START-r.length;p.y=0;s.last=r.length;
    call(s.cb,'boss');
  }
  return report(p,s,n,guide(s,n,p,d));
}
const WALL=6.98;

