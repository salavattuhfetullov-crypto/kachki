import * as T from '../vendor/three.module.min.js';

// The arena is modelled in metres. The city, decals and contact lighting are
// painted once at load time. No shadow map, render target or downloaded assets.
const PI = Math.PI, TAU = 2 * PI, sin = Math.sin, cos = Math.cos;
const add = (a,b) => [a[0]+b[0], a[1]+b[1], a[2]+b[2]];
const sub = (a,b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
const mul = (a,n) => [a[0]*n,a[1]*n,a[2]*n];
const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit = a => mul(a,1/(Math.sqrt(dot(a,a))||1));
const clamp = t => Math.max(0, Math.min(1,t));
const X = [1,0,0], Y = [0,1,0], Z = [0,0,1];
const ink = 0x0b1632, rubber = 0x15213e, navy = 0x1e3461;
const steel = 0x3e5982, iron = 0x273b62, light = 0x829dc0, chrome = 0xc1def3;
const blue = 0x157fff, cyan = 0x50eaff, orange = 0xff5d20, gold = 0xffcc37;
const mint = 0x1ae594, purple = 0xa455ff, lilac = 0xf3afff;

function random(seed) {
  return () => {
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function paint(w,h,draw) {
  const c = document.createElement('canvas');
  c.width=w; c.height=h;
  const g=c.getContext('2d');
  draw(g,w,h);
  const t = new T.CanvasTexture(c);
  t.colorSpace=T.SRGBColorSpace;
  return t;
}

function gradient(g,x0,y0,x1,y1,...colors) {
  const k = g.createLinearGradient(x0,y0,x1,y1);
  colors.forEach((v,i)=>k.addColorStop(i/(colors.length-1),v));
  return k;
}

function glow(g,x,y,w,h,color,amount=1) {
  g.save();
  g.translate(x,y);
  g.scale(w,h);
  g.globalAlpha*=amount;
  const k=g.createRadialGradient(0,0,0,0,0,1);
  k.addColorStop(0,color);
  k.addColorStop(.4,color+'89');
  k.addColorStop(1,color+'00');
  g.fillStyle=k;
  g.fillRect(-1,-1,2,2);
  g.restore();
}

function path(g,p) {
  g.beginPath();
  g.moveTo(p[0],p[1]);
  for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
  g.closePath();
}
function poly(g,p,fill) {
  path(g,p);
  g.fillStyle=fill;
  g.fill();
}

function disk(g,x,y,r,color) {
  g.fillStyle=color;
  g.beginPath(); g.arc(x,y,r,0,TAU); g.fill();
}
function arc(g,r,a,b,width,color) {
  g.beginPath(); g.arc(0,0,r,a,b);
  g.strokeStyle=color; g.lineWidth=width; g.stroke();
}
function bar(g,x1,y1,x2,y2,width,color) {
  g.beginPath(); g.moveTo(x1,y1); g.lineTo(x2,y2);
  g.strokeStyle=color; g.lineWidth=width; g.stroke();
}
function bolt(g,x,y,h,c1,c2) {
  g.save(); g.translate(x,y); g.scale(h,h);
  poly(g,[-.09,-.5,.36,-.5,.045,-.104,.335,-.104,-.26,.5,-.076,.046,-.36,.046],c1);
  if(c2)poly(g,[-.09,-.5,.36,-.5,.045,-.104,-.36,.046],c2);
  g.restore();
}

// Vertex-colour batches. We only upload positions and the attributes used by
// the unlit materials. The bevels catch a blue key and an amber window rim.
const linear = Array.from({length:256},(_,i)=>{
  const s=i/255;
  return s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4);
});
function lit(color,n,p) {
  let r=(color>>16)&255, g=(color>>8)&255, b=color&255;
  if(n){
    const [x,y,z]=n;
    const left=clamp(.45 - p[0]*.059), right=clamp(.45+p[0]*.059);
    const top=clamp(y), front=clamp(z);
    const cool=clamp(-x*.84+y*.22+z*.29)*left;
    const warm=clamp(x*.86+y*.24+z*.25)*right;
    const rim=clamp(-z*.65+Math.abs(x)*.68);
    const shine=Math.pow(clamp(-x*.31+y*.63+z*.71),12);
    const key=(.72+.27*front+.37*top-.16*clamp(-y))*(.91+.09*clamp(p[1]*1.4));
    r=r*(key+warm*.39+cool*.04)+warm*48+shine*29+rim*right*19;
    g=g*(key+warm*.14+cool*.26)+warm*23+cool*17+shine*38+rim*12;
    b=b*(key+cool*.38)+cool*43+shine*47+rim*left*34;
  }
  return [linear[Math.min(255,r|0)],linear[Math.min(255,g|0)],linear[Math.min(255,b|0)]];
}

class Batch {
  constructor() {
    this.p=[]; this.rgb=[]; this.uv=[]; this.idx=[];
  }
  face(points,color,out,uv,emissive=false) {
    const n=cross(sub(points[1],points[0]),sub(points[2],points[0]));
    const index=this.p.length/3, flip=out && dot(n,out)<0;
    const c=color==null?null:lit(color,emissive?null:unit(flip?mul(n,-1):n),points[0]);
    for(const p of points) {
      this.p.push(p[0],p[1],p[2]);
      if(c)this.rgb.push(Math.round(255*c[0]),Math.round(255*c[1]),Math.round(255*c[2]));
    }
    if(uv)this.uv.push(...uv);
    for(let j=1;j<points.length-1;j++){
      if(flip)this.idx.push(index,index+j+1,index+j);
      else this.idx.push(index,index+j,index+j+1);
    }
  }
  object(name,material) {
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));
    if(this.rgb.length)g.setAttribute('color',new T.Uint8BufferAttribute(this.rgb,3,true));
    if(this.uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    const m=new T.Mesh(g,material);
    m.name=name;
    this.p=this.rgb=this.uv=this.idx=null;
    return m;
  }
}

const coloured=()=>new T.MeshBasicMaterial({vertexColors:true,toneMapped:false,fog:true});
function modeller(batch,shadows=[]) {
  let offset=[0,0,0], yaw=0, C=1, S=0;

  function turn(p) {
    return [p[0]*C+p[2]*S,p[1],p[2]*C-p[0]*S];
  }
  const P=p=>add(offset,turn(p));
  function place(x,y,z,a,fn) {
    const old=offset, start=yaw;
    offset=P([x,y,z]);yaw+=a;C=cos(yaw);S=sin(yaw);
    fn();
    offset=old;yaw=start;C=cos(yaw);S=sin(yaw);
  }
  function shadow(x,z,rx,rz,opacity=.84,a=0) {
    const p=P([x,0,z]);
    shadows.push([p[0],p[2],rx,rz,a-yaw,opacity]);
  }

  // Local cuboids, cut corners and beams. A negative numeric colour marks an
  // emissive surface, keeping unlit neon strips in the same static draw call.
  function face(p,c,n) {
    batch.face(p,Math.abs(c),n,null,c<0);
  }
  function block(o,u,v,w,color,bevel) {
    const basis=[u,v,w], b=bevel||0;
    const inner=b?basis.map(x=>mul(x,1-b/Math.sqrt(dot(x,x)))):basis;
    for(let i=0;i<3;i++){
      const j=(i+1)%3,k=(i+2)%3,d=inner[j],e=inner[k];
      for(const s of [-1,1]){
        const n=mul(basis[i],s),p=add(o,n);
        face([sub(sub(p,d),e),sub(add(p,d),e),add(add(p,d),e),add(sub(p,d),e)],color,n);
        if(!b)continue;
        for(const t of [-1,1]) {
          const m=mul(basis[j],t),a=add(p,mul(d,t)),q=add(add(o,m),mul(inner[i],s));
          face([sub(a,e),add(a,e),add(q,e),sub(q,e)],color,add(n,m));
          if(i===0)for(const h of [-1,1]){
            const f=mul(basis[k],h),a1=add(a,mul(e,h)),q1=add(q,mul(e,h));
            face([a1,q1,add(add(add(o,f),mul(inner[i],s)),mul(d,t))],color,add(add(n,m),f));
          }
        }
      }
    }
  }
  function box(x,y,z,w,h,d,c,b=0) {
    block(P([x,y,z]),turn([w*.5,0,0]),[0,h*.5,0],turn([0,0,d*.5]),c,Math.min(b,.47*w,.47*h,.47*d));
  }
  function beam(a,b,w,d,color,bevel=0) {
    // Resolve the section in local space. Rotated porticoes and murals
    // must keep the same thickness as their front-facing counterparts.
    const v=mul(sub(b,a),.5),ax=unit(v);
    const u=unit(cross(ax,Math.abs(ax[2])<.94?Z:Y)), k=cross(u,ax);
    block(P(add(a,v)),turn(mul(u,w*.5)),turn(v),turn(mul(k,d*.5)),color,Math.min(bevel,.47*w,.47*d));
  }
  // Polygonal cylinders and integrated stepped profiles. A single profile can
  // include the bevels, steel collar, rubber plate and painted competition rim.
  function revolve(o,axis,segments,profile,open=false) {
    const center=P(o),n=turn(axis);
    const u=unit(cross(n,Math.abs(n[2])<.8?Z:Y)),v=cross(n,u);
    const dirs=[];
    for(let j=0;j<segments;j++){
      let a=(j+.5)*TAU/segments;
      dirs.push(add(mul(u,cos(a)),mul(v,sin(a))));
    }
    let prev;
    for(let i=0;i<profile.length;i++){
      const [t,r,c]=profile[i],base=add(center,mul(n,t));
      const row=dirs.map(k=>add(base,mul(k,r)));
      if(i===0) {
        if(!open)face(row,c,mul(n,-1));
      } else {
        for(let j=0;j<segments;j++){
          const k=(j+1)%segments;
          const travel=t-profile[i-1][0];
          const normal=travel===0?mul(n,Math.sign(profile[i-1][1]-r)):
            travel>0?dirs[j]:mul(dirs[j],-1);
          face([prev[j],prev[k],row[k],row[j]],c,normal);
        }
      }
      prev=row;
    }
    if(!open)face(prev,profile[profile.length-1][2],n);
  }
  function pipe(a,b,r,c,segments=8,open=false) {
    const v=sub(b,a);
    revolve(a,unit(v),segments,[[0,r,c],[Math.sqrt(dot(v,v)),r,c]],open);
  }
  return {place,turn,P,shadow,face,box,beam,revolve,pipe,select(next){batch=next;}};
}


// Every constructor here emits into a shared, indexed, vertex-colour batch.
// Static surfaces and bevels do not depend on expensive real-time shadows.
function kit(shadows) {
  const batch=new Batch(),build=modeller(batch,shadows);
  const {P,turn,revolve,face}=build;
  function cyl(x,y,z,r,h,c,n=8){
    revolve([x,y,z],Y,n,[[-h/2,r,c],[h/2,r,c]]);
  }
  function gem(x,y,z,r,h,c,cap=0xfffcca,n=6){
    revolve([x,y,z],Y,n,[[0,r*.039,c],[h*.36,r,c],[h*.7,r*.9,c],[h,r*.018,-cap]]);
  }
  function stone(x,y,z,r,h,c,sides=7){
    revolve([x,y,z],Y,sides,[[0,r*.73,c],[h*.35,r,c],[h*.77,r*.82,c],[h,r*.4,c]]);
  }
  function rect(x,y,z,w,h,c){
    face([[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]].map(P),c,turn(Z));
  }
  function ground(x,z,w,d,c,y=.011){
    face([[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2]].map(P),c,Y);
  }
  function disk(x,y,z,r,c,n=16){
    const p=[];
    for(let i=0;i<n;i++)p.push(P([x+cos(i*TAU/n)*r,y,z+sin(i*TAU/n)*r]));
    face(p,c,Y);
  }
  function finish(name,material=coloured()){
    return batch.object(name,material);
  }
  return {...build,cyl,stone,gem,rect,ground,disk,finish};
}

function plane(name,map,w,h,x,y,z,yaw=0,floor=false) {
  const geo=new T.PlaneGeometry(w,h);
  const mat=new T.MeshBasicMaterial({map,alphaTest:.16,toneMapped:false});
  const m=new T.Mesh(geo,mat);
  m.name=name;
  m.rotation.set(floor?-PI/2:0,yaw,0,'YXZ');
  m.position.set(x,y,z);
  return m;
}
function release(tree) {
  const mats=new Set(),geos=new Set(),maps=new Set();
  tree.traverse(o=>{
    if(!o.isMesh)return;
    geos.add(o.geometry);
    mats.add(o.material);
    if(o.material.map)maps.add(o.material.map);
  });
  for(const g of geos)g.dispose();
  for(const m of mats)m.dispose();
  for(const t of maps)t.dispose();
  tree.removeFromParent();tree.clear();
}

// Rock, roof, accent, light, soil, grass, hazy horizon, high sky, sun
const themes=[
  [0x476ca7,0x275cca,0x10c2f5,0xabfeff,0x3f9256,0x82e746,0xb3e7ff,0x207df0,0xffdb55],
  [0x495f85,0x165ca1,0xff842e,0xffed86,0x3d6682,0x42c8d7,0xbce7ed,0x1e8ec9,0xffdc92],
  [0x364365,0x47227e,0x9d58ff,0x93f6ff,0x176851,0x63d64e,0x98ede3,0x1183b7,0xffec80],
  [0x324781,0x173dad,0x27ffff,0xc0fbff,0x2d5890,0x4779bd,0x8dbefa,0x2b36a4,0x7affff],
  [0x5c423f,0x883b32,0xfa6915,0xffdd52,0x9d472d,0xc77c40,0xffb779,0x852f49,0xaff23a],
  [0x604e9b,0x413591,0xfb51ca,0xffdeb4,0x905391,0xbd79e7,0xfabef9,0x5c2cca,0xffcd6a],
  [0x236593,0x156887,0xffab0b,0xffef89,0x21935f,0x78df69,0xb8efff,0x1558cf,0xffe6a3],
  [0x532e53,0x213168,0xffcc37,0xffffba,0x2f9573,0x43f0a3,0xae9ffc,0x17134f,0x7affdd]
];
const hex=n=>'#'+n.toString(16).padStart(6,'0');
export {T,PI,TAU,sin,cos,X,Y,Z,ink,rubber,navy,steel,iron,light,chrome,blue,cyan,orange,gold,mint,purple,lilac,
  random,paint,gradient,glow,poly,disk,arc,bar,bolt,kit,plane,release,themes,hex,clamp};
