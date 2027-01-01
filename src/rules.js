import {trainGain,threshold,levelFor,workoutNames,tempo} from './balance.js';
import {initGear} from './forge.js';
// The same progression and scoring rules run for local, online and training rounds.
export const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
export const num=(n,max=1e12)=>Number.isFinite(n)?clamp(Math.floor(n),0,max):0;
export const altColor=['#28c5ff','#ff6938','#93ff61'];
export const names=['Синий','Рыжий','Лайм'];
export const namesOf=['Синего','Рыжего','Лайма'];
export const zones=[
  {id:0,x:-5.35,z:2.4,color:'#ffca24',name:'Гантели',verb:'Подъём',short:'Гантели',action:'curl',base:1,cost:0,coins:1,icon:'dumbbell',duration:.67},
  {id:1,x:5.35,z:2.4,color:'#ff6639',name:'Боксёрская груша',verb:'Удар',short:'Груша',action:'punch',base:2,cost:25,coins:2,icon:'boxing',duration:.54},
  {id:2,x:-5.35,z:-3.25,color:'#3bcbff',name:'Жим штанги',verb:'Жим',short:'Штанга',action:'barbell',base:4,cost:90,coins:3,icon:'bolt',duration:.72},
  {id:3,x:5.35,z:-3.25,color:'#49efa1',name:'Приседания',verb:'Присед',short:'Присед',action:'squat',base:7,cost:200,coins:5,icon:'flame',duration:.77},
  {id:4,x:0,z:-3.25,color:'#be77ff',name:'Перерождение',verb:'Возродиться',short:'Портал',action:'rebirth',base:0,icon:'portal'}
];
export const tiers=[
  {name:'База',price:0,rate:1},
  {name:'Сталь',price:30,rate:1.5},
  {name:'Кобальт',price:100,rate:2},
  {name:'Огонь',price:250,rate:2.5},
  {name:'Титан',price:500,rate:3}
];
export const nextTier=p=>tiers[p.tier+1];

export const lengths=[320,380,420,460,505,555,620,700];
export const worlds=['Мегаполис','Военный порт','Ваканда','Город технологий','Гамма-пустошь','Зеркальный город','Асгард','Иггдрасиль','Иггдрасиль'];
export const chapter=p=>clamp(num(p?.stage),0,7);
export const progression=p=>clamp(num(p?.rebirth),0,7);
export const goal=p=>threshold(progression(p),10);
const originals=zones.map(o=>({...o}));
const xp=[-11,-6,6,11,0],zp=[10,10,10,10,14];
export const unlock=(w,i)=>threshold(Math.min(7,w),[0,2,5,8,10][i]);
export function alignZones(w,retro=false){
  w=clamp(w,0,7);
  for(const z of zones){
    const j=z.id,o=originals[j];Object.assign(z,o);
    z.cost=unlock(w,j);
    if(!retro){
      z.x=xp[j];z.z=zp[j];
      if(j<4){z.short=z.name=workoutNames[w][j];z.duration=tempo(w,j);z.verb=w?['Усилие','Тяга','Нажим','Удержи'][j]:o.verb}
    }
  }
}

export const boost=p=>1+p.rebirth*.5;
export const mult=n=>String(Math.round(n*100)/100).replace('.',',')+'×';
export const ranks=['Новичок','Атлет','Силач','Качок','Чемпион','Гигант','Легенда','Титан'];
export function rank(p){
  const n=Math.max(p.power,p.best||0);
  return ranks[Math.max(p.rebirth>=7?7:p.rebirth>=4?6:p.rebirth>=2?5:p.rebirth>0?4:0,n>=3000?7:n>=1600?6:n>=900?5:n>=450?4:n>=200?3:n>=90?2:n>=25?1:0)];
}
export function grow(p){return clamp(.04*p.rebirth+Math.sqrt(p.power/goal(p))*.88,0,1)}
export const bestZone=p=>p.power>=zones[3].cost?3:p.power>=zones[2].cost?2:p.power>=zones[1].cost?1:0;
export function nearZone(p){
  let zone=zones.find(q=>Math.hypot(q.x-p.x,q.z-p.z)<1.86);
  return zone?.id??-1;
}
export function clean(obj){
  const p={};const x=obj&&typeof obj==='object'?obj:{};
  for(let k of ['power','best','rebirth','reps','earned','coins','wins','duels','tier','combo'])p[k]=num(x[k]);
  p.tier=Math.min(p.tier,4);p.rebirth=Math.min(p.rebirth,100000);p.combo=Math.min(p.combo,20);p.best=Math.max(p.best,p.power);
  p.counts=[0,1,2,3].map(i=>num(x.counts?.[i]));
  p.claimed=Array.isArray(x.claimed)?[...new Set(x.claimed.filter(k=>typeof k==='string'&&k.length<=40||Number.isInteger(k)))].slice(0,200):[];
  const top=Math.min(8,p.rebirth);
  p.skin=num(x.skin??top,top);p.stage=num(x.stage??top,top);
  p.intro=!!(x.intro||p.reps||p.power||p.rebirth);
  p.legacy=false;p.journey=3;
  const list=(k,n,limit)=>Array.from({length:n},(_,i)=>num(x[k]?.[i],limit));
  p.trophies=num(x.trophies);p.metal=num(x.metal);p.palette=num(x.palette,5);
  p.bosses=list('bosses',8,3);p.quests=list('quests',8,3);p.found=list('found',8,1);
  p.weapon=num(x.weapon,15);p.weaponMastery=list('weaponMastery',16,3);p.weaponTier=p.weaponMastery[p.weapon];
  p.route=x.route&&typeof x.route==='object'?x.route:{};
  p.safe=Array.from({length:8},(_,i)=>{const v=x.safe?.[i];return v&&Number.isFinite(v.x)&&Number.isFinite(v.z)?{x:clamp(v.x,-23,23),z:clamp(v.z,-lengths[i]-42,22)}:null});
  p.trails=Array.from({length:8},(_,i)=>Array.isArray(x.trails?.[i])?x.trails[i].slice(0,110):[]);
  for(const k of ['visits','claims','missions'])p[k]=Array.isArray(x[k])?[...new Set(x[k].filter(q=>typeof q==='string'&&q.length<=70))].slice(0,420):[];
  p.earnedTime=num(x.earnedTime);p.perks=num(x.perks,255);
  if(x.journey!==3){
    for(let i=0;i<top;i++)p.bosses[i]=3;
    if(top<8&&x.cleared===top+1){
      p.bosses[top]=3;p.power=Math.max(p.power,goal(p));p.best=Math.max(p.best,p.power)
    }
  }
  initGear(p);
  p.cleared=x.cleared===p.rebirth+1&&top<8&&p.power>=goal(p)?x.cleared:0;
  p.finalStep=top===7?num(x.finalStep,4):0;
  p.seal=!!x.seal||top>=8;
  p.showcase=num(x.showcase,top);
  // A reload between seeing the last seal and actually casting it must not skip the finale.
  p.pendingFate=top===8&&x.pendingFate===true&&p.bosses[7]===3;
  p.pets=x.pets&&typeof x.pets==='object'&&!Array.isArray(x.pets)?x.pets:{};
  p.titans=x.titans&&typeof x.titans==='object'&&!Array.isArray(x.titans)?x.titans:{};
  p.sparePower=clamp(Number(x.sparePower)||0,0,.9999999);
  p.spareGold=clamp(Number(x.spareGold)||0,0,.9999999);
  return p;
}
export const primary=()=>{try{return localStorage.getItem('kch.v3.slot')==='1'?'restart':'main'}catch{return 'main'}};
export function setSlot(n){try{localStorage.setItem('kch.v3.slot',n===1?'1':'0')}catch{}}
export function archiveLegacy(){for(const k of ['main','second']){const data=read(k);if(data&&data.journey!==3&&!read('backup-v2.'+k))write('backup-v2.'+k,data)}}
export function read(k){try{return JSON.parse(localStorage.getItem('kch.v1.'+k))}catch{return null}}
export function write(k,x){try{localStorage.setItem('kch.v1.'+k,JSON.stringify(x));return true}catch{return false}}
export function player(id,key=primary(),data=read(key)){
  return {...clean(data),key,id,x:id?1.26:-1.26,z:2.4,vx:0,vz:0,yaw:id?-.1:.1,
    action:'idle',phase:0,elapsed:0,duration:0,speed:0,zone:-1,
    streak:0,lastRep:-1e4,target:null,auto:0,lock:0,lastTurn:0};
}
export function storePlayer(p){return p.key?write(p.key,clean(p)):true}
export function upgrade(p){
  const t=nextTier(p);
  if(!t||p.coins<t.price)return false;
  p.tier++;p.coins-=t.price;return true;
}
export function ascend(p){
  if(p.rebirth>=8||p.power<goal(p))return false;
  if(p.bosses?.[p.rebirth]!==3)return false;
  if(p.rebirth<7)p.power=0;p.rebirth++;p.skin=p.stage=p.rebirth;p.finalStep=p.cleared=0;p.showcase=p.rebirth;p.sparePower=0;p.streak=0;p.lastRep=-1e4;
  return true;
}
export function pay(p,n){p.coins=Math.min(1e12,p.coins+n)}
export function gain(p,zone,streak=0,together=false,mode='station'){
  if(!zone?.base||p.power<zone.cost&&mode==='station')return 0;
  let m=trainGain({...p,streak},zone.id,mode);
  return m*(together?1.06:1)
}
export function rep(p,i,t,together){
  const zone=zones[i],mode=p.source||'station';if(!zone?.base||p.power<zone.cost&&mode==='station')return false;
  const before=bestZone(p),can=p.power>=goal(p);
  p.streak=t-p.lastRep<1.6?Math.min(20,p.streak+1):1;
  p.lastRep=t;p.combo=Math.max(p.combo,p.streak);
  const exact=!!p.precise&&mode==='station';p.precise=false;
  const base=gain(p,zone,p.streak,together,mode);
  const a=base*(exact?1.25:1)*(p.buff?.power||1)+(p.sparePower||0);
  const c=(zone.coins+(p.streak%5===0?1:0))*(p.buff?.money||1)+(p.spareGold||0);
  const added=Math.floor(a+1e-8),coins=Math.floor(c+1e-8);
  p.sparePower=Math.max(0,a-added);p.spareGold=Math.max(0,c-coins);
  p.power+=added;p.best=Math.max(p.best,p.power);p.earned+=coins;pay(p,coins);
  p.reps++;p.counts[i]++;
  return {added,coins,exact,unlock:bestZone(p)>before,ascend:!can&&p.power>=goal(p)};
}
export const fmt=n=>n>=1e9?(Math.floor(n/1e8)/10).toString().replace('.',',')+' млрд':n>=1e6?(Math.floor(n/1e5)/10).toString().replace('.',',')+' млн':n>=100000?(Math.floor(n/100)/10).toString().replace('.',',')+' тыс.':(''+Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u2009');
export function cleanCode(str){return String(str||'').trim().toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8)}
export const validCode=v=>/^[A-HJ-NP-Z2-9]{8}$/.test(v);
export const roomText=s=>s.slice(0,4)+' '+s.slice(4);
export const act=['idle','walk','curl','punch','barbell','squat','win','rebirth','duel','lose','run'];
const round=n=>Math.round(n*100);
export function snapshot(p){
  return [round(p.x),round(p.z),round(p.yaw),act.indexOf(p.action),round(p.phase),round(p.speed),p.power,p.rebirth,p.tier,p.wins,p.streak,p.reps];
}
// Only validated numbers received from the other browser enter the simulation.
export function receive(p,v){
  if(!Array.isArray(v)||v.length!==12||!v.every(Number.isSafeInteger))return false;
  if(Math.abs(v[0])>2500||v[1]<-76000||v[1]>2450||!act[v[3]]||v[4]<0||v[4]>100)return false;
  const nx=v[0]/100,nz=v[1]/100;
  if(!p.rx||Math.hypot(p.x-nx,p.z-nz)>4.4){p.x=nx;p.z=nz}
  p.rx={x:nx,z:nz,yaw:clamp(v[2],-650,650)/100,action:act[v[3]],phase:v[4]/100,speed:num(v[5],100)/100};
  p.power=num(v[6]);p.rebirth=num(v[7],100000);p.tier=num(v[8],4);p.wins=num(v[9]);p.streak=num(v[10],20);p.reps=num(v[11]);
  return true;
}
export const angular=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
export function interpolate(p,dt){
  const r=p.rx;if(!r)return;
  const a=1-Math.exp(-dt*13);
  p.x+=(r.x-p.x)*a;p.z+=(r.z-p.z)*a;p.yaw+=angular(p.yaw,r.yaw)*a;
  p.speed+=(r.speed-p.speed)*a;
  if(r.action!==p.action){p.action=r.action;p.phase=r.phase}
  let d=r.phase-p.phase;
  if(d<-.45)d+=1;
  p.phase=(p.phase+d*a+1)%1;
}
export const stepTime=1.65;
export const steps=8;
export function timing(clock){
  const turn=Math.floor(clock/stepTime);
  const x=clamp(clock/stepTime-turn,0,1);
  // Two sweeps per round. Both devices see the same course, scored locally at touch time.
  const cursor=turn%2===0?1-Math.abs(2*x-1):Math.abs(2*x-1);
  const aim=[.50,.65,.38,.55,.72,.28,.59,.42][clamp(turn,0,steps-1)];
  return {turn,aim,cursor,delta:Math.abs(cursor-aim)};
}
export function points(diff,p){
  let n=diff<=.082?10:diff<=.175?6:diff<=.28?3:1;
  return n;
}
