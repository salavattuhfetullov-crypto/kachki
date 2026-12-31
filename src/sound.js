import {read,write} from './rules.js';
const clips={press:[0,.19,.28],up:[.35,.61,.22],punch:[1,.50,.30],coin:[1.55,.85,.29],rise:[2.5,2,.46]};
export const pref=Object.assign({sound:true,music:true,aura:true,fxVol:.82,musicVol:.78,quality:'auto',reduced:matchMedia('(prefers-reduced-motion: reduce)').matches},read('options')||{});
let ctx,track,filter,musicGain,active=false,current='',solo,sequence=0,streak=0,fxBus,scoreBus;
const clipsReady={},pending={},voices=new Set();
const volume=k=>Math.min(1,Math.max(0,+pref[k]||0));
function refresh(){
  if(!ctx||ctx.state==='closed')return;
  const audible=active&&pref.music&&!document.hidden;
  if(!track&&audible)loadTrack();
  if(musicGain)musicGain.gain.setTargetAtTime(audible&&!current?(.16+.0024*streak)*volume('musicVol'):0,ctx.currentTime,.052);
  if(scoreBus)scoreBus.gain.setTargetAtTime(pref.music&&current!=='quiet'?volume('musicVol'):0,ctx.currentTime,.018);
  if(fxBus)fxBus.gain.setTargetAtTime(pref.sound&&current!=='quiet'?volume('fxVol'):0,ctx.currentTime,.008);
  if(filter)filter.frequency.setTargetAtTime(1650+streak*810,ctx.currentTime,.33);
}
export function preference(k,v){pref[k]=v;write('options',pref);refresh()}
export function playMusic(v){active=v;refresh()}
export function layer(n){if(n!==streak){streak=n;refresh()}}
function samples(k){
 if(!ctx)return;
 if(clipsReady[k])return Promise.resolve(clipsReady[k]);
 if(!pending[k])pending[k]=fetch('./audio/'+k+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>ctx.decodeAudioData(b)).then(a=>clipsReady[k]=a).catch(()=>null).finally(()=>delete pending[k]);
 return pending[k]
}
async function loadTrack(){
  if(pending.battle)return;
  const b=await samples('battle');
  if(!b||track)return;
  track=ctx.createBufferSource();musicGain=ctx.createGain();musicGain.gain.value=0;
  filter=ctx.createBiquadFilter();filter.type='lowpass';filter.Q.value=.18;
  track.buffer=b;track.loop=true;track.loopStart=0;track.loopEnd=Math.min(32,b.duration);
  track.connect(filter);filter.connect(musicGain);musicGain.connect(ctx.destination);track.start();refresh();
}
export function unlockSound(){
  if(!pref.sound&&!pref.music)return;
  try{
    if(!ctx){
      ctx=new(window.AudioContext||window.webkitAudioContext)();
      fxBus=ctx.createGain();scoreBus=ctx.createGain();fxBus.connect(ctx.destination);scoreBus.connect(ctx.destination);
      ctx.onstatechange=refresh
    }
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
    if(pref.sound){samples('fx');samples('impact')}
    if(pref.music)samples('saga');
    refresh()
  }catch{}
}
function play(name,at,dur,gain,speed=1,bus=fxBus,loop=false,when=0){
  if(!ctx||!clipsReady[name]||document.hidden||current==='quiet'||(bus===fxBus?!pref.sound:!pref.music))return;
  try{
    const s=ctx.createBufferSource(),g=ctx.createGain();
    s.buffer=clipsReady[name];s.playbackRate.value=speed;
    const time=when||ctx.currentTime;
    g.gain.setValueAtTime(gain,time);
    if(loop){s.loop=true;s.loopStart=33.05;s.loopEnd=35.88}
    else{g.gain.setValueAtTime(gain,time+dur/speed-.04);g.gain.linearRampToValueAtTime(0,time+dur/speed)}
    s.connect(g);g.connect(bus);voices.add(s);
    s.onended=()=>{voices.delete(s);g.disconnect();s.disconnect();if(s===solo){solo=null;current='';refresh()}};
    if(loop)s.start(time,at);else s.start(time,at,dur);
    return s
  }catch{}
}
export function sfx(k,pitch=1,vol=1){
  const c=clips[k];if(c)play('fx',c[0],c[1],c[2]*vol,pitch)
}
const hits=[[.0,.38,.31],[2,.45,.52],[4,.54,.42],[6,.52,.52],[4.92,1.05,.56],[10.06,1.85,.56],[12,1.88,.75]];
export function foley(n,speed=1,vol=1){
  if(!ctx||!pref.sound)return;
  if(!clipsReady.impact){sfx(n===1?'punch':'up',speed,vol);return}
  let [at,dur,gain]=hits[n];if(n<2)at+=.5*Math.floor(4*Math.random());
  if(n===3&&Math.random()<.54)play('impact',7.4,.51,.28,1.04);
  play('impact',at,dur,gain*vol,speed)
}
export function score(key){
  const gen=++sequence,old=solo;solo=null;
  try{old?.stop()}catch{}
  current=key==='stop'?'':key;
  if(!ctx)return;
  if(key==='quiet'||key==='build'){
    for(const s of voices)try{s.stop()}catch{}
    musicGain?.gain.cancelScheduledValues(ctx.currentTime);
    musicGain?.gain.setValueAtTime(0,ctx.currentTime);
  }
  refresh();
  if(!current||key==='quiet')return;
  const when=ctx.currentTime;
  const start=()=>{
    if(gen!==sequence)return;
    const [offset,length,level]=key==='strike'?[36,10,.75]:key==='build'?[28,8,.68]:[4*(key-1),3.97,.55];
    if(key==='strike'){
      fxBus.gain.setValueAtTime(pref.sound?volume('fxVol'):0,ctx.currentTime);
      scoreBus.gain.setValueAtTime(pref.music?volume('musicVol'):0,ctx.currentTime);
      play('impact',12,1.91,.54,1,fxBus,false,when);
    }
    solo=play('saga',offset,length,level,1,scoreBus,key==='build',when);
    if(!solo&&key!=='build'){current='';refresh()}
  };
  if(!pref.music||clipsReady.saga||key==='strike')start();else samples('saga').then(start)
}
document.addEventListener('visibilitychange',()=>{
  if(!ctx)return;
  if(document.hidden){ctx.suspend().catch(()=>{})}else{ctx.resume().catch(()=>{})}
  refresh();
});
document.addEventListener('pointerdown',unlockSound,{capture:true,passive:true});
document.addEventListener('keydown',unlockSound,{capture:true,passive:true});
