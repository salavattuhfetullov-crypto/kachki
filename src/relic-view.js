const kPage=window.kachkiPage||window;
import * as T from '../vendor/three.module.min.js';
import {createRelic} from './relic.js';
import {createAthlete} from './athlete.js';

const clamp=x=>Math.min(1,Math.max(0,x));
const smooth=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)};
const duration=8.6;

// A distant mountain range and the terraces of the arena, drawn once per resize.
function landscape(canvas,w,h){
  const k=Math.min(1.35,1550/w,1100/h);
  canvas.width=Math.round(w*k);canvas.height=Math.round(h*k);
  const c=canvas.getContext('2d');
  c.scale(k,k);
  let seed=2112;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const sky=c.createLinearGradient(0,0,0,h);
  ['#030922','#152867','#495ed6','#ffa669','#150e35'].forEach((col,i)=>sky.addColorStop(i*.21,col));
  c.fillStyle=sky;c.fillRect(0,0,w,h);
  function haze(x,y,r,col){
    const glow=c.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,col);glow.addColorStop(1,'#08085000');
    c.fillStyle=glow;c.fillRect(x-r,y-r,2*r,2*r);
  }
  haze(w*.46,h*.36,h*.64,'#3ec9f4cc');
  haze(w*.85,h*.33,h*.47,'#8641f6b3');
  for(let i=0;i<226;i++){
    const x=rand()*w,y=rand()*h*.56,r=rand()**3*1.6+.3;
    c.fillStyle='rgba(220,247,255,'+(.22+rand()*.65)+')';
    c.fillRect(x,y,r,r);
    if(i%17===0){c.fillRect(x-2,y,5,1);c.fillRect(x,y-2,1,5)}
  }
  for(let layer=0;layer<3;layer++){
    const y=h*(.55+layer*.048);
    c.beginPath();c.moveTo(0,h);
    for(let x=-h*.1;x<w+h*.16;x+=h*(.013+.069*rand())){
      c.lineTo(x,y-h*(.16*rand()+.17*Math.abs(2*x/w-1)));
    }
    c.lineTo(w,h);c.fillStyle=['#354890aa','#232d6ccc','#0f1746'][layer];c.fill();
  }
  const floor=c.createLinearGradient(0,h*.6,0,h);
  floor.addColorStop(0,'#2d408d');floor.addColorStop(.28,'#121f55');floor.addColorStop(1,'#040a20');
  c.fillStyle=floor;c.fillRect(0,h*.6,w,h*.4);
  c.strokeStyle='#69ceff21';c.lineWidth=1;
  for(let i=-16;i<=16;i++){
    c.beginPath();c.moveTo(w*.5+i*h*.064,h*.6);c.lineTo(w*.5+i*h*.37,h);c.stroke();
  }
  for(const y of [.612,.635,.673,.736,.844]){
    c.fillStyle='#689bf626';c.fillRect(0,y*h,w,1);
  }
  for(const side of [-1,1]){
    for(let i=0;i<6;i++){
      const x=w*.5+side*(.42+.135*i)*h, y=h*(.54-.055*i),b=h*(.014+.004*i);
      c.fillStyle='#0c123c';c.fillRect(x-b,y,b*2,h*(.12+i*.056));
      c.fillStyle='#22326f';c.fillRect(x,y,b,h*(.12+i*.056));
      c.fillStyle=i%2?'#ffbf57':'#96eaff';
      c.fillRect(x-b,y,b*2,2);c.fillRect(x-1,y+6,2,h*.046);
      haze(x,y,h*.059,i%2?'#ff8b44bb':'#33b8ffbb');
    }
  }
  const vignette=c.createRadialGradient(w/2,h*.52,h*.17,w/2,h*.5,Math.max(w*.6,h*.68));
  vignette.addColorStop(0,'#08052400');vignette.addColorStop(1,'#02041dde');
  c.fillStyle=vignette;c.fillRect(0,0,w,h);
}

// Draw the actual relic triangles by depth when hardware WebGL is unavailable.
function software(canvas,root,camera){
  const c=canvas.getContext('2d'),proj=new T.Matrix4(),v=new T.Vector3(),color=new T.Color();
  const triangles=[],palette=new WeakMap();
  return ()=>{
    const w=canvas.width/2,h=canvas.height/2;
    c.clearRect(0,0,w*2,h*2);triangles.length=0;
    camera.updateMatrixWorld();root.updateMatrixWorld();
    root.traverseVisible(o=>{
      if(!o.isMesh)return;
      const {position:p,color:rgb}=o.geometry.attributes;
      const colors=palette.get(o)||[];palette.set(o,colors);
      proj.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(o.matrixWorld);
      for(let j=0;j<p.count;j+=3){
        const face=[0,colors[j]||(colors[j]=color.fromBufferAttribute(rgb,j).getStyle()),o.material.opacity];
        for(let l=j;l<j+3;l++){
          v.fromBufferAttribute(p,l).applyMatrix4(proj);
          face[0]+=v.z;face.push((1+v.x)*w,(1-v.y)*h);
        }
        triangles.push(face);
      }
    });
    triangles.sort((a,b)=>b[0]-a[0]);
    c.lineWidth=.55;c.lineJoin='round';
    for(const [,col,a,x,y,u,v,s,t] of triangles){
      c.fillStyle=c.strokeStyle=col;c.globalAlpha=clamp(a);
      c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineTo(s,t);c.closePath();
      c.fill();if(a>=1)c.stroke();
    }
    c.globalAlpha=1;
  };
}

function stage(view){
  const canvas=view.querySelector('.relicCanvas'),back=view.querySelector('.relicSky');
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.05,60);
  const stone=createRelic();scene.add(stone.root);
  const opts={alpha:true,antialias:true,stencil:false,powerPreference:'low-power'};
  const context=canvas.getContext('webgl2',opts)||canvas.getContext('webgl',opts);
  const gl=context?new T.WebGLRenderer({canvas,context,...opts}):null;
  const actor=gl?createAthlete(0):null;
  const draw=gl?null:software(canvas,stone.root,camera);
  const key=new T.DirectionalLight(0xffefd7,2.55),rim=new T.DirectionalLight(0x61e0ff,3);
  const flash=new T.PointLight(0xffbf43,0,5);
  key.position.set(4,7,5);rim.position.set(-5,5,-4);flash.position.set(.2,.8,1);
  scene.add(key,rim,flash,new T.HemisphereLight(0xfffcff,0xa697ef,1.9));
  if(actor)scene.add(actor.root);
  const disc=document.createElement('canvas');disc.width=disc.height=384;
  const d=disc.getContext('2d'),fade=d.createRadialGradient(192,192,0,192,192,192);
  for(const [x,col] of [[0,'#ffc056ce'],[.11,'#ffb436cb'],[.25,'#232545ff'],[.6,'#081331fa'],[1,'#05113900']])fade.addColorStop(x,col);
  d.fillStyle=fade;d.fillRect(0,0,384,384);
  for(const r of [113,119,128,154]){
    d.beginPath();d.strokeStyle=r===119?'#e7b963':'#71bff58a';
    d.lineWidth=r===119?2:1;d.setLineDash(r===128?[4,6]:[]);
    d.arc(192,192,r,0,Math.PI*2);d.stroke();
  }
  const map=new T.CanvasTexture(disc);map.colorSpace=T.SRGBColorSpace;
  const floor=new T.Mesh(new T.PlaneGeometry(5.5,5.5),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
  floor.rotation.x=-Math.PI*.5;floor.position.y=-.018;floor.renderOrder=-2;scene.add(floor);
  function resize(){
    const w=view.clientWidth,h=view.clientHeight;
    const k=Math.min(gl?1.8:1,devicePixelRatio||1,Math.sqrt((gl?1390000:720000)/(w*h)));
    if(gl)gl.setSize(Math.round(w*k),Math.round(h*k),false);
    else {canvas.width=Math.round(w*k);canvas.height=Math.round(h*k)}
    landscape(back,w,h);camera.aspect=w/h;camera.updateProjectionMatrix();
  }
  resize();
  function frame(t,dt){
    const lift=clamp((t-.97)/2.65),rise=clamp((t-2.37)/3.35);
    const strike=clamp((t-6.02)/1.53),impact=t>=6.52?clamp(1-(t-6.52)/1.28):0;
    const arc=smooth(1.04,3.8,t),burst=Math.sin(Math.PI*smooth(1.44,2.63,t));
    stone.update({runes:t>=6.52?8:7,lift,rise,impact},t,dt);
    if(actor)stone.pose(actor,{growth:.56,rebirth:7,skin:t<6.52?7:8,form:8,step:10,strike},lift,t,dt);
    const a=.16-.27*smooth(.1,5.53,t);
    const dist=Math.max((actor?5.35:4.48)+1.07*arc+.54*rise,(actor?5.8:4.53)/camera.aspect);
    const cx=actor?-.32+.05*arc:0,focus=actor?1.06+.35*arc:.93+.49*arc;
    const j=impact*impact*.038+burst*.013;
    camera.position.set(cx+dist*Math.sin(a)+j*Math.sin(52*t),2.02+.55*(1-arc)+j*Math.cos(t*83),dist*Math.cos(a));
    camera.lookAt(cx,focus,0);
    flash.intensity=2.7*burst+6*impact;
    canvas.style.opacity=String(1-smooth(8.17,duration,t)*.96-(1-smooth(0,.27,t))*.96);
    if(gl)gl.render(scene,camera);else draw();
  }
  return {frame,resize,maxFps:gl?40:19,dispose(){
    actor?.dispose();stone.dispose();floor.geometry.dispose();floor.material.dispose();map.dispose();
    gl?.dispose();gl?.forceContextLoss();
  }};
}

const markup=`<style>
#relicView{position:fixed;inset:0;isolation:isolate;z-index:500;background:#060b25;overflow:hidden;--pad:clamp(15px,3vw,54px)}
#relicView canvas,#relicView:after{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}
#relicView:after{content:'';background:linear-gradient(180deg,#040920ab,transparent 21%,transparent 72%,#020719eb)}
#relicView header,#relicView footer{position:absolute;display:flex;align-items:center;gap:14px;left:calc(var(--pad) + var(--left));right:calc(var(--pad) + var(--right))}
#relicView header{top:calc(var(--top) + clamp(14px,4vh,42px));justify-content:space-between}
#relicView h2{font:400 clamp(20px,3.2vw,45px)/1.14 var(--face);text-transform:uppercase;transform:skewX(-6deg);text-shadow:0 3px 1px #0e1348}
#relicView small{display:block;color:#ffdc75;font:400 clamp(10px,1vw,14px)/1.9 var(--face);letter-spacing:.17em}
#relicView button{height:44px;min-width:44px;border-radius:14px;background:#101b42d9;border:1px solid #7189c88c;padding:0 14px;box-shadow:0 3px 0 #02072070;font-size:14px}
#relicView button:hover{border-color:#ffe79b}
#relicView footer{margin:auto;bottom:calc(var(--base) + clamp(14px,4vh,42px));max-width:760px}
#relicView .play{color:#1c1533;background:linear-gradient(160deg,#ffea89,#ffb51d);border-color:#ffec96;padding:0}
#relicView .play svg{width:20px;height:20px}
#relicView input{margin:0;min-width:38px;flex:1;height:38px;accent-color:#ffd151;cursor:pointer;touch-action:none}
#relicView .speed{min-width:62px;padding:0 9px}
#relicView .speed[aria-pressed=true]{color:#ffdc70;border-color:currentColor}
#relicView output{font:400 14px var(--face);min-width:44px;text-align:center}
@media(max-width:620px),(max-height:460px){
 #relicView footer{gap:7px}#relicView button{min-width:39px;height:39px;padding:0 10px;font-size:13px}
 #relicView .repeat span{display:none}#relicView .speed{min-width:48px}
 #relicView output{font-size:11px;min-width:35px}
}
@media(max-height:460px){#relicView small{display:none}#relicView footer{bottom:calc(var(--base) + 7px)}}
</style>
<canvas class="relicSky"></canvas><canvas class="relicCanvas"></canvas>
<header><div><small>КАЧКИ · ПУТЬ ВОСЬМИ РУН</small><h2>Подъём молота</h2></div>
<button class="back">В меню</button></header>
<footer>
<button class="play" aria-label="Пауза"><svg viewBox="0 0 20 20" fill="currentColor"><path d="M4 3h4v14H4zm8 0h4v14h-4z"/></svg></button>
<input type="range" min="0" max="8.6" value="0" step=".01" aria-label="Момент повтора">
<output>0,0 с</output>
<button class="speed" title="Замедлить вдвое" aria-pressed="false">0,5×</button>
<button class="repeat" aria-label="Смотреть сначала"><svg width="19" height="19" viewBox="0 0 20 20" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v5h5M3 8a7 7 0 1 1 1 6"/></svg><span>Сначала</span></button>
</footer>`;

export function installRelicReplay(game){
  let visible=false;
  function open(){
    if(visible||game.mode!=='home'||game.ui.page)return;
    const host=document.getElementById('stage'),title=document.title;
    const view=document.createElement('section');
    view.id='relicView';view.innerHTML=markup;
    view.setAttribute('role','dialog');view.setAttribute('aria-modal','true');
    view.setAttribute('aria-label','Подъём молота');
    document.body.append(view);
    const get=selector=>view.querySelector(selector);
    const play=get('.play'),slider=get('input'),speed=get('.speed'),readout=get('output');
    const scene=stage(view);
    visible=true;host.inert=true;host.hidden=true;document.title='Качки — Подъём молота';
    let frameId=0,last=0,elapsed=0,rate=1,paused=false;
    function paint(dt=0){
      scene.frame(elapsed,dt);
      slider.value=elapsed;
      readout.textContent=elapsed.toFixed(1).replace('.',',')+' с';
    }
    function run(now){
      if(paused||document.hidden)return;
      frameId=requestAnimationFrame(run);
      if(last&&now-last<1000/scene.maxFps-1)return;
      const dt=last?Math.min(.09,(now-last)/1000)*rate:0;
      last=now;elapsed=(elapsed+dt)%duration;paint(dt);
    }
    function schedule(){
      cancelAnimationFrame(frameId);last=0;
      if(!paused&&!document.hidden)frameId=requestAnimationFrame(run);
    }
    function pause(value){
      paused=value;play.setAttribute('aria-label',paused?'Смотреть':'Пауза');
      get('.play path').setAttribute('d',paused?'M5 2l12 8L5 18Z':'M4 3h4v14H4zm8 0h4v14h-4z');
      schedule();
    }
    function resize(){scene.resize();paint()}
    function seek(val){pause(true);elapsed=Math.max(0,Math.min(duration,val));paint()}
    function key(e){
      if(e.key==='Tab')return;
      e.stopPropagation();
      if(e.key==='Escape')close();
      else if(e.code==='Space'){e.preventDefault();if(!e.repeat)pause(!paused)}
      else if(e.code==='ArrowRight'||e.code==='ArrowLeft'){
        e.preventDefault();seek(elapsed+(e.code==='ArrowRight'?.05:-.05));
      }
    }
    function close(){
      if(!visible)return;
      visible=false;cancelAnimationFrame(frameId);
      removeEventListener('keydown',key,true);removeEventListener('resize',resize);
      document.removeEventListener('visibilitychange',schedule);
      scene.dispose();view.remove();host.hidden=false;host.inert=false;
      document.title=title;if(kPage.location.hash==='#relic-lift')game.clearHash();
      document.getElementById('relicPreview')?.focus({preventScroll:true});
    }
    get('.back').onclick=close;
    play.onclick=()=>pause(!paused);
    slider.oninput=()=>seek(+slider.value);
    speed.onclick=()=>{rate=rate===1?.5:1;speed.setAttribute('aria-pressed',String(rate!==1))};
    get('.repeat').onclick=()=>{elapsed=0;pause(false)};
    addEventListener('keydown',key,true);addEventListener('resize',resize);
    document.addEventListener('visibilitychange',schedule);
    schedule();
  }
  document.addEventListener('click',e=>{if(e.target.closest('#relicPreview'))open()});
  kPage.addEventListener('hashchange',()=>{if(kPage.location.hash==='#relic-lift')open()});
  if(kPage.location.hash==='#relic-lift')open();
}

