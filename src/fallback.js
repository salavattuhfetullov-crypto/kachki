// Rendered from the same scene and rig as the realtime build, for devices without WebGL2.
import * as T from '../vendor/three.module.min.js';
import {wideCam,sequence,grid,tile,offsets} from './table.js';
import {altColor,clamp,grow} from './rules.js';
const image=name=>new Promise((resolve,reject)=>{
  const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src='./art/'+name+'.webp';
});
export async function arena2D(canvas){
  const [hall,blue,red]=await Promise.all(['hall','blue','red'].map(image));
  const gl=canvas.getContext('2d',{alpha:false});
  const sheets=[blue,red];
  const cam=wideCam(),v=new T.Vector3(),caster=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0);
  let w=0,h=0,ox=0,oy=0,scale=1,init=true,dpr=1;
  const pos=(x,y,z)=>{v.set(x,y,z).project(cam);return [(v.x+1)*1152,(1-v.y)*720]};
  const project=(x,y,z)=>{const a=pos(x,y,z);return {x:a[0]*scale+ox,y:a[1]*scale+oy,show:true}};
  const locate=(x,y)=>{
    caster.setFromCamera({x:(x-ox)/scale/1152-1,y:1-(y-oy)/scale/720},cam);
    if(!caster.ray.intersectPlane(plane,v)||Math.abs(v.z)>7.55||Math.abs(v.x)>10.25)return null;
    return {x:clamp(v.x,-7.55,7.55),z:clamp(v.z,-5.4,5.4)};
  };
  function sprite(id,i,x,y,size,rotate=0,flip=false){
    gl.save();gl.translate(x,y);if(rotate)gl.rotate(rotate);if(flip)gl.scale(-1,1);
    gl.drawImage(sheets[id],i%grid*tile,Math.floor(i/grid)*tile,tile,tile,-size/2,-size/2,size,size);gl.restore();
  }
  function draw(p,t,duel){
    const base=project(p.x,0,p.z),chest=project(p.x,1.38,p.z);
    const unit=Math.abs(base.y-chest.y)/1.30;
    p.growth=grow(p);
    const big=p.growth>.53;
    const a=offsets[Number(big)],kind=p.action==='walk'?'run':p.action;
    const [start,n]=a[kind]||a.idle;
    const j=kind==='run'?Math.floor(t*13)%n:Math.min(n-1,Math.floor(n*p.phase));
    const s=unit*3.94*(1+.18*(p.growth-(big?.9:0)));
    gl.fillStyle='#06112799';gl.strokeStyle=altColor[p.id];gl.lineWidth=2;
    gl.beginPath();gl.ellipse(base.x,base.y,.78*unit,.27*unit,0,0,6.3);gl.fill();gl.stroke();
    if(kind==='punch'){
      const d=p.yaw<0?-1:1;
      const hit=Math.sin(Math.PI*clamp((p.phase-.443)/.557,0,1));
      const bx=chest.x+d*(1.30+p.growth*.29+hit*.17)*unit;
      gl.strokeStyle='#c2daf3';gl.beginPath();gl.moveTo(bx,0);gl.lineTo(bx,chest.y-unit);gl.stroke();
      sprite(0,sequence.length-1,bx,chest.y,unit*3.94,.09*hit*d,d===-1);
    }
    const rev=kind==='punch'||kind==='run'?p.yaw<0:false;
    sprite(p.id,start+j,chest.x,chest.y+(big?.025:-.03)*unit,s,0,rev);
  }
  const render=(g,t,dt)=>{
    const nx=canvas.clientWidth||innerWidth,ny=canvas.clientHeight||innerHeight;
    if(nx!==w||ny!==h){
      w=nx;h=ny;dpr=Math.max(.65,Math.min(devicePixelRatio,1.6,Math.sqrt(1000000/(w*h))));
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);gl.setTransform(dpr,0,0,dpr,0,0);init=true;
    }
    const me=g.players[g.me],o=g.players[1-g.me],both=g.both||g.fight;
    const a=pos(me.x,1,me.z),b=pos(o.x,1,o.z);
    const center=both?.5:g.seen?.5*(1-clamp((Math.hypot(me.x-o.x,me.z-o.z)-2.4)/3,0,1)):0;
    const tx=a[0]+(b[0]-a[0])*center,ty=a[1]+(b[1]-a[1])*center;
    let zoom=Math.max(h/1440,w/2304,Math.min(h/917,w/(both?Math.abs(b[0]-a[0])+365:center>.3?560:396)));
    if(both&&Math.abs(a[0]-b[0])>w/zoom-220)zoom=Math.min(zoom,w/(Math.abs(b[0]-a[0])+245));
    const k=init?1:1-Math.exp(-dt*9);scale+=k*(zoom-scale);
    const centerX=2304*scale>w?clamp(w/2-tx*scale,w-2304*scale,0):(w-2304*scale)*.5;
    const centerY=1440*scale>h?clamp(h*.5-ty*scale,h-1440*scale,0):(h-1440*scale)*.5;
    ox+=(centerX-ox)*k;oy+=(centerY-oy)*k;init=false;
    gl.fillStyle='#071636';gl.fillRect(0,0,w,h);
    gl.drawImage(hall,ox,oy,2304*scale,1440*scale);
    if(me.target&&!both){
      const d=project(me.target.x,0,me.target.z);
      gl.strokeStyle='#ffe575';gl.lineWidth=3;gl.beginPath();gl.ellipse(d.x,d.y,15,7,0,0,Math.PI*2);gl.stroke();
    }
    for(const p of (me.z>o.z?[o,me]:[me,o]))if(p===me||g.seen||both)draw(p,t,!!g.fight);
  };
  return {project,locate,render,mode:'Лёгкий режим',reset(){init=true},dispose(){canvas.width=1;canvas.height=1}};
}
