import {read,write} from './rules.js';
const clips={press:[0,.19,.28],up:[.35,.61,.22],punch:[1,.50,.30],coin:[1.55,.85,.29],rise:[2.5,2,.46]};
export const pref=Object.assign({sound:true,music:true,quality:'auto',reduced:matchMedia('(prefers-reduced-motion: reduce)').matches},read('options')||{});
let ctx,track,fx,loading=false,musicGain,active=false;
function refresh(){
  if(!ctx||ctx.state==='closed')return;
  const audible=active&&pref.music&&!document.hidden;
  if(!track&&audible)loadTrack();
  if(musicGain)musicGain.gain.setTargetAtTime(audible?.145:0,ctx.currentTime,.075);
}
export function preference(k,v){pref[k]=v;write('options',pref);refresh()}
export function playMusic(v){active=v;refresh()}
async function decode(url){
  const res=await fetch(url);if(!res.ok)throw Error('audio');
  const bytes=await res.arrayBuffer();return ctx.decodeAudioData(bytes);
}
let waiting=false;
async function loadTrack(){
  if(waiting)return;waiting=true;
  try{
    const b=await decode('./audio/battle.mp3');track=ctx.createBufferSource();
    musicGain=ctx.createGain();musicGain.gain.value=0;
    track.buffer=b;track.loop=true;track.loopStart=0;track.loopEnd=Math.min(32,b.duration);
    track.connect(musicGain);musicGain.connect(ctx.destination);track.start();refresh();
  }catch{track=null}finally{waiting=false}
}
export function unlockSound(){
  if(!pref.sound&&!pref.music)return;
  try{
    if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();ctx.onstatechange=refresh}
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
    if(!fx&&!loading&&pref.sound){
      loading=true;decode('./audio/fx.mp3').then(b=>fx=b).catch(()=>{}).finally(()=>loading=false);
    }
    refresh()
  }catch{}
}
export function sfx(k,pitch=1,vol=1){
  if(!ctx||!fx||!pref.sound||document.hidden||!clips[k])return;
  try{
    const [offset,len,gain]=clips[k],s=ctx.createBufferSource(),g=ctx.createGain();
    s.buffer=fx;s.playbackRate.value=pitch;g.gain.value=gain*vol;
    s.connect(g);g.connect(ctx.destination);s.onended=()=>{g.disconnect();s.disconnect()};
    s.start(0,offset,len);
  }catch{}
}
document.addEventListener('visibilitychange',()=>{
  if(!ctx)return;
  if(document.hidden){ctx.suspend().catch(()=>{})}else{ctx.resume().catch(()=>{})}
  refresh();
});
document.addEventListener('pointerdown',unlockSound,{capture:true,passive:true});
document.addEventListener('keydown',unlockSound,{capture:true,passive:true});
