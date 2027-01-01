import {read,write} from './rules.js';
import {reserve} from './audio-reserve.js';

export const pref=Object.assign({
  sound:true,music:true,aura:true,fxVol:.82,musicVol:.78,scoreVol:.84,
  quality:'auto',reduced:matchMedia('(prefers-reduced-motion: reduce)').matches
},read('options')||{});

// Durations exclude the post-scene ambiences. Track 8 also contains a loop and coda.
const lengths=[0,5,6,6,7,6,8,9,18.75];
const clips={press:[0,.19,.28],up:[.35,.61,.22],punch:[1,.50,.30],coin:[1.55,.85,.29],rise:[2.5,2,.46]};
const hits=[[0,.38,.31],[2,.45,.52],[4,.54,.42],[6,.52,.52],[4.92,1.05,.56],[10.06,1.85,.56],[12,1.88,.75]];
const bank=i=>'v3-theme-'+i, rewards=i=>'v3-level-'+i, low=i=>'local-'+i;
// Keep the high glass bells uncompressed in time. All other slots are packed 2:1.
const slotScale=i=>i===6?1:.5;
const limit=(v,min=0,max=1)=>Math.max(min,Math.min(max,Number(v)||0));
const volume=k=>limit(pref[k]);
let ctx,musicGain,fxBus,scoreBus,filter,master;
let active=false,streak=0,world=0,started=false,manualPause=false,away=false,frozen=false;
let retried=null;
let background,bed,solo,current=null,sceneTimer,resumeTimer,button,request=0,fxEpoch=0;
const samples=new Map(),loading=new Map(),errors=new Map(),effects=new Set();
let frozenAt=0,delay=0;
const now=()=>((frozen?frozenAt:performance.now())-delay)/1000;
const silent=()=>!pref.sound&&!pref.music;
const interactive=()=>!frozen&&!document.hidden&&!away&&!manualPause;
const running=()=>ctx?.state==='running'&&interactive();

export function dockSound(){
  if(!button||button.hidden)return;
  const host=document.getElementById?.('v3Tools');
  if(host&&button.parentNode!==host)host.appendChild(button);
}
function restorePrompt(visible){
  if(visible&&started&&interactive()&&!silent()){
    if(!button){
      button=document.createElement('button');button.type='button';
      button.id='soundRecovery';button.textContent='Вернуть звук';
      button.title='Вернуть звук';button.setAttribute?.('aria-label','Вернуть звук');
      button.innerHTML='<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h3l5-4v14l-5-4H4z" fill="#ffc346"/><path d="M16 9l5 6m0-6-5 6"/></svg><b>Звук</b>';
      button.addEventListener('click',()=>{
        // A failed output device may leave a suspended AudioContext whose resume never settles.
        // First retry keeps the original playback graph. A second manual retry may replace it.
        if(ctx&&!running()&&interactive()&&!silent()){
          if(retried===ctx){
            const old=ctx;dropGraph();
            try{old.close?.()?.catch?.(()=>{})}catch{}
          }else retried=ctx;
        }
        unlockSound();
      });document.body.appendChild(button);
    }
    button.hidden=false;
    dockSound();
  }else if(button)button.hidden=true;
}
function gain(node,value,tau=.026,instant=false){
  const p=node.gain,t=ctx.currentTime;
  p.cancelScheduledValues(t);
  if(instant)p.setValueAtTime(value,t);
  else p.setTargetAtTime(value,t,tau);
}
function balance(instant=false){
  if(!ctx||ctx.state==='closed')return;
  const on=running()&&current?.key!=='quiet';
  const bg=on&&active&&pref.music&&!current;
  gain(musicGain,bg?(.17+streak*.0024)*volume('musicVol'):0,.048,instant);
  gain(scoreBus,on&&pref.music&&current?.key!=='quiet'?volume('scoreVol'):0,.012,instant);
  gain(fxBus,on&&pref.sound?volume('fxVol'):0,.008,instant);
  filter.frequency.setTargetAtTime(1750+streak*770,ctx.currentTime,.33);
}
function stop(source){
  if(!source)return;
  source.onended=null;
  try{source.stop()}catch{}
  source.disconnect();source._gain?.disconnect();effects.delete(source);
}
function stopFx(){++fxEpoch;for(const voice of effects)stop(voice)}
function dropGraph(){
  stop(background);stop(bed);stop(solo);stopFx();
  background=bed=solo=null;
  if(ctx)ctx.onstatechange=null;
  loading.clear();errors.clear();samples.clear();
  ctx=null;retried=null;
}
function createGraph(){
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return false;
  const c=ctx=new AC();
  fxBus=c.createGain();musicGain=c.createGain();scoreBus=c.createGain();
  master=c.createDynamicsCompressor();
  master.threshold.value=-7;master.knee.value=6;master.ratio.value=5;
  master.attack.value=.003;master.release.value=.17;master.connect(c.destination);
  filter=c.createBiquadFilter();filter.type='lowpass';filter.Q.value=.16;
  filter.connect(musicGain);
  for(const bus of [fxBus,musicGain,scoreBus]){bus.gain.value=0;bus.connect(master)}
  c.addEventListener?.('error',()=>{
    if(c!==ctx)return;
    dropGraph();try{c.close?.()?.catch?.(()=>{})}catch{}
    restorePrompt(true);
  });
  c.onstatechange=()=>{
    if(c!==ctx)return;
    if(c.state==='running'){if(interactive())ready();return}
    if(c.state==='closed'){dropGraph();restorePrompt(true);return}
    if(interactive()&&!silent())recover();
  };
  return true;
}
function embedded(i){
  const s=atob(reserve[i-1]),b=new Uint8Array(s.length);
  for(let n=0;n<s.length;n++)b[n]=s.charCodeAt(n);
  return b.buffer;
}
async function bytes(k){
  if(k.startsWith('local-'))return embedded(+k.slice(6));
  const guard=new AbortController(),timeout=setTimeout(()=>guard.abort(),4500);
  try{
    const r=await fetch('./audio/'+k+'.mp3',{signal:guard.signal});
    if(!r.ok)throw Error('Missing '+k);
    return await r.arrayBuffer();
  }finally{clearTimeout(timeout)}
}
function decode(c,raw){
  // Callback forms of decodeAudioData are still used by older WebKit hosts.
  return new Promise((ok,fail)=>{c.decodeAudioData(raw,ok,fail)?.then(ok,fail)});
}
function prune(){
  const live=new Set([world,Math.min(8,world+1),current?.chapter]);
  for(const k of samples.keys()){
    const n=Number(k.split('-').pop());
    if(n&&!live.has(n)&&k!==low(1))samples.delete(k);
    if(k==='saga'&&!current)samples.delete(k);
  }
}
function load(k){
  if(!ctx||ctx.state==='closed')return Promise.resolve(null);
  if(samples.has(k))return Promise.resolve(samples.get(k));
  if(loading.has(k))return loading.get(k);
  if(errors.has(k)&&performance.now()-errors.get(k)<8000)return Promise.resolve(null);
  const c=ctx;
  const task=bytes(k).then(raw=>decode(c,raw)).then(b=>{
    if(ctx!==c)return null;
    const id=Number(k.split('-').pop());
    const minSeconds=id?(k.includes('level')?13.5:lengths[id]+(k.startsWith('local-')?4.47+13.5*slotScale(id):4.25)):0;
    if(!b||!(b.duration>0)||b.duration+.05<minSeconds)throw Error('Incomplete audio');
    samples.set(k,b);errors.delete(k);
    if(k==='saga'||samples.size>11)prune();
    return b;
  }).catch(()=>{if(ctx===c)errors.set(k,performance.now());return null}).finally(()=>{
    if(loading.get(k)===task)loading.delete(k);
  });
  loading.set(k,task);return task;
}
function prime(){
  if(!ctx||!interactive()||silent())return;
  const next=Math.min(8,world+1);
  if(pref.sound){
    load('fx');load('impact');load(rewards(next));
    if(!samples.has('fx'))load(low(1));
  }
  if(pref.music){
    load(bank(next));
    if(!samples.has(bank(next)))load(low(next));
    if(world)load(bank(world));
  }
}
function play(buffer,bus,offset,duration,gainValue,rate=1,loop=null,finished=null){
  if(!buffer||!running()||offset>=buffer.duration-.002||duration<=0)return null;
  const s=ctx.createBufferSource(),g=ctx.createGain(),t=ctx.currentTime;
  const speed=limit(rate,.42,2.4),amount=limit(gainValue,0,1.42);
  s.buffer=buffer;s.playbackRate.value=speed;
  s._gain=g;s.connect(g);g.connect(bus);
  const len=Math.min(duration,buffer.duration-offset);
  g.gain.setValueAtTime(amount,t);
  if(loop){
    s.loop=true;s.loopStart=loop[0];s.loopEnd=Math.min(loop[1],buffer.duration);
  }else{
    const end=t+len/speed;
    g.gain.setValueAtTime(amount,Math.max(t,end-.026));g.gain.linearRampToValueAtTime(0,end);
  }
  s.onended=()=>{
    s.disconnect();g.disconnect();effects.delete(s);finished?.(s);
  };
  try{if(loop)s.start(t,offset);else s.start(t,offset,len)}catch{stop(s);return null}
  return s;
}
function ambience(){
  if(!running()||!active||!pref.music)return;
  const c=ctx,id=world;
  if(!background)load('battle').then(b=>{
    if(ctx!==c||background||!running()||!active||!pref.music||!b)return;
    background=play(b,filter,0,b.duration,1,1,[0,Math.min(32,b.duration)]);
    if(background&&!world){stop(bed);bed=null}
  });
  if(bed)return;
  const i=id||1;
  const add=b=>{
    if(!b||ctx!==c||world!==id||bed||!running()||!active||!pref.music)return;
    if(!id&&background)return;
    const start=lengths[i]+.25;
    bed=play(b,musicGain,start,4,id?.65:.88,1,[start,start+4]);
  };
  if(id)load(bank(id)).then(b=>b?add(b):load(low(id)).then(add));
  else load('battle').then(b=>{if(!b)load(low(1)).then(add)});
}
function endScene(completed=false){
  const ended=current;
  clearTimeout(sceneTimer);current=null;
  stop(solo);solo=null;
  if(completed&&ended?.chapter&&ended.chapter>world)audioWorld(ended.chapter);
  balance();ambience();prune();
}
function guardScene(){
  clearTimeout(sceneTimer);
  const event=current;
  if(!event||frozen||!event.duration)return;
  const remaining=event.duration-(now()-event.start);
  if(remaining<=0){endScene(event.key!=='quiet');return}
  sceneTimer=setTimeout(()=>{if(current===event)guardScene()},Math.ceil(remaining*1000)+5);
}
function playScene(){
  const event=current,c=ctx;
  if(!event||event.key==='quiet'||!running()||!pref.music||solo)return;
  const i=event.chapter;
  const start=(b,legacy=false)=>{
    if(!b||current!==event||c!==ctx||!running()||!pref.music||solo)return;
    const age=Math.max(0,now()-event.start);
    const vigil=event.key==='build',strike=event.key==='strike';
    let loop=null,offset=strike?9.25:0,length=event.duration;
    if(legacy){
      offset=vigil?28:strike?36:4*(i-1);length=vigil?8:strike?9.5:3.96;
      if(vigil)loop=[33.05,35.88];
    }else if(vigil)loop=[7,9];
    if(loop){
      offset+=age;
      if(offset>=loop[1])offset=loop[0]+(offset-loop[0])%(loop[1]-loop[0]);
      length=loop[1]-offset;
    }else{
      offset+=age;length-=age;
      if(length<=0){endScene(true);return}
    }
    solo=play(b,scoreBus,offset,length,legacy?.56:1,1,loop,s=>{
      if(s!==solo||current!==event)return;
      solo=null;if(!loop&&!legacy)endScene(true);
    });
  };
  const full=bank(i),compact=low(i);
  if(samples.has(full))return start(samples.get(full));
  load(full).then(b=>start(b));
  if(samples.has(compact))return start(samples.get(compact));
  load(compact).then(b=>{
    if(b)start(b);
    else if(event===current&&!solo)load(full).then(a=>{
      if(a)start(a);else if(event===current)load('saga').then(f=>start(f,true));
    });
  });
}
function ready(){
  if(!running())return;
  retried=null;
  clearTimeout(resumeTimer);restorePrompt(false);balance();prime();ambience();playScene();
}
function recover(){
  if(!started||!interactive()||silent()){restorePrompt(false);return}
  if(ctx?.state==='closed')dropGraph();
  try{
    if(!ctx&&!createGraph()){restorePrompt(true);return}
    if(running()){ready();return}
    const c=ctx,id=++request;
    clearTimeout(resumeTimer);
    resumeTimer=setTimeout(()=>{if(ctx===c&&!running())restorePrompt(true)},850);
    const settle=()=>{
      if(ctx!==c||id!==request||!interactive())return;
      if(running())ready();else restorePrompt(true);
    };
    Promise.resolve(c.resume()).then(settle,settle);
  }catch{restorePrompt(true)}
}
function suspension(){
  const need=manualPause||away||document.hidden;
  if(need===frozen)return;
  if(need){
    frozenAt=performance.now();frozen=true;
    clearTimeout(sceneTimer);clearTimeout(resumeTimer);restorePrompt(false);balance(true);
    try{ctx?.suspend().catch(()=>{})}catch{}
  }else{
    delay+=performance.now()-frozenAt;frozen=false;
    guardScene();recover();
  }
}
export function audioPause(v=true){manualPause=!!v;suspension()}
export function audioWorld(n=0){
  const next=Math.floor(limit(n,0,8));
  if(next!==world){world=next;stop(bed);bed=null;prune()}
  if(started){prime();ambience()}
}
export function preference(k,v){
  pref[k]=k.endsWith('Vol')?limit(v):v;write('options',pref);
  if(silent())restorePrompt(false);
  if(!pref.sound)stopFx();
  if(!pref.music){
    stop(solo);stop(background);stop(bed);solo=background=bed=null;
  }
  balance();
  if((k==='sound'||k==='music')&&v)recover();
}
export function playMusic(v){
  active=!!v;
  if(!active){
    endScene();stopFx();stop(background);stop(bed);background=bed=null;
    manualPause=false;suspension();
  }else{balance();prime();ambience()}
}
export function layer(n){const k=limit(n,0,30);if(k!==streak){streak=k;balance()}}
export function unlockSound(){
  started=true;
  if(!running()||button&&!button.hidden)recover();
}
function effect(b,offset,dur,level,speed=1){
  if(!pref.sound||!running()||current?.key==='quiet'||!b)return;
  if(effects.size>=12)stop(effects.values().next().value);
  const s=play(b,fxBus,offset,dur,level,speed);
  if(s)effects.add(s);
}
function effectFrom(k,offset,dur,level,speed,id=1,slot=0){
  if(!ctx||!pref.sound||!interactive()||current?.key==='quiet')return;
  const queued=now(),epoch=fxEpoch,c=ctx;
  let delivered=false;
  const run=(b,local=false)=>{
    if(ctx!==c||epoch!==fxEpoch||delivered||now()-queued>.38||!b)return;
    delivered=true;
    const q=slotScale(id);
    if(local)effect(b,lengths[id]+4.47+1.5*q*slot,Math.min(1.49,dur)*q,level,speed*q);
    else effect(b,offset,dur,level,speed);
  };
  if(samples.has(k))run(samples.get(k));
  else{
    load(k).then(b=>run(b));
    load(low(id)).then(b=>run(b,true));
  }
}
export function sfx(k,pitch=1,vol=1){
  const c=clips[k];if(c)effectFrom('fx',c[0],c[1],c[2]*vol,pitch,1,{press:2,up:0,punch:3,coin:4,rise:8}[k]);
}
export function foley(n,speed=1,vol=1){
  if(!Number.isInteger(n)||n<0)return;
  const [offset,length,level]=hits[n]||hits[n%4];
  const at=n<2?offset+.5*Math.floor(4*Math.random()):offset;
  effectFrom('impact',at,length,level*vol,speed,1,(n+3)%9);
}
export function levelAccent(level){
  if(!Number.isInteger(level)||level<1||level>79||level%10===0)return false;
  const id=Math.ceil(level/10),slot=(level%10)-1;
  effectFrom(rewards(id),slot*1.5,1.49,.89,1,id,slot);
  return true;
}
export function score(key){
  if(key==='stop'){
    endScene(!!current?.duration&&current.key!=='quiet'&&now()-current.start>=current.duration-.12);
    return;
  }
  if(key===8)key='build';
  const i=Number.isInteger(key)&&key>=1&&key<=7?key:['build','strike','quiet'].includes(key)?8:0;
  if(!i)return;
  stop(solo);solo=null;stopFx();
  current={key,chapter:i,start:now(),duration:key==='build'?0:key==='strike'?9.5:key==='quiet'?1.9:lengths[i]};
  guardScene();balance(true);playScene();
  if(ctx&&pref.music&&i<8)load(bank(i+1));
}
document.addEventListener('visibilitychange',suspension);
document.addEventListener('freeze',()=>{away=true;suspension()});
document.addEventListener('resume',()=>{away=false;suspension()});
window.addEventListener('pagehide',()=>{away=true;suspension()});
window.addEventListener('pageshow',()=>{away=false;suspension();recover()});
window.addEventListener('online',()=>{errors.clear();recover()});
window.addEventListener('focus',()=>{if(ctx&&ctx.state!=='running')recover()});
navigator.mediaDevices?.addEventListener?.('devicechange',recover);
for(const name of ['pointerdown','touchend','keydown'])document.addEventListener(name,unlockSound,{capture:true,passive:true});
