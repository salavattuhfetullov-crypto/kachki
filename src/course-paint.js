// Static batches are cut by district. Movers share a tiny, reusable set of meshes.
// One matrix and one scratch colour per painter, no meshes created by a render tick.
import * as T from '../vendor/three.module.min.js';
import {padAt,price,clamp} from './course-data.js';
export const PI=Math.PI,INK=0x102550,DARK=0x061631,SKY=0x9feaff,CREAM=0xfffaeb,
  GOLD=0xffbf22,LEMON=0xffeb83,PURPLE=0x8549eb,AMBER=0xff7c18,
  MINT=0x42ffca,HOT=0xff4b43,FOAM=0xd6f4ff;
export function resourceKit(){
  const shapes={
    cube:new T.BoxGeometry(),
    round:new T.CylinderGeometry(.5,.5,1,10,1),
    gem:new T.OctahedronGeometry(.5),
    loop:new T.TorusGeometry(.5,.036,5,24)
  };
  const solid=new T.MeshLambertMaterial({color:0xffffff,flatShading:false});
  const light=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false});
  const colors=new Map();
  return {shapes,solid,light,swatch(c){
    let v=colors.get(c);
    if(!v){v=new T.Color(c);colors.set(c,v)}
    return v;
  },dispose(){Object.values(shapes).forEach(g=>g.dispose());solid.dispose();light.dispose();colors.clear()}};
}
const capacities={cube:384,round:64,gem:72,loop:32};
export function painter(group,kit,dynamic=false){
  const at=new T.Object3D(),bins=new Map(),dir=new T.Vector3(),Y=new T.Vector3(0,1,0);
  let mark=0,hidden=0;
  function alloc(b,count){
    const m=new T.InstancedMesh(kit.shapes[b.tag],b.bright?kit.light:kit.solid,count);
    m.name='route-'+b.tag+(b.bright?'-light':'')+(dynamic?'-live':'');
    m.frustumCulled=!dynamic;
    if(dynamic)m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    m.count=0;group.add(m);return m;
  }
  function put(tag,c,bright){
    const key=bright?tag+'+':tag;
    let b=bins.get(key);
    if(!b){b={tag,bright,count:0,matrices:[],colors:[],ranges:[],flags:0};bins.set(key,b)}
    at.updateMatrix();
    if(!dynamic){
      const last=b.ranges[b.ranges.length-1];
      if(last&&last.bit===mark)last.end++;
      else b.ranges.push({bit:mark,start:b.count,end:b.count+1});
      b.flags|=mark;
      b.matrices.push(at.matrix.clone());b.colors.push(c);b.count++;return;
    }
    if(!b.mesh)b.mesh=alloc(b,capacities[tag]);
    if(b.count>=b.mesh.instanceMatrix.count){
      const old=b.mesh;
      b.mesh=alloc(b,b.count*2);b.mesh.instanceMatrix.array.set(old.instanceMatrix.array);
      b.mesh.setColorAt(0,kit.swatch(c));
      b.mesh.instanceColor.array.set(old.instanceColor.array);
      group.remove(old);old.dispose();
    }
    b.mesh.setMatrixAt(b.count,at.matrix);b.mesh.setColorAt(b.count++,kit.swatch(c));
  }
  function place(tag,c,x,y,z,w,h,d,rx=0,ry=0,rz=0,b=false){
    if(w<.001||h<.001||d<.001)return;
    at.position.set(x,y,z);at.rotation.set(rx,ry,rz);at.scale.set(w,h,d);put(tag,c,b);
  }
  const box=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>place('cube',c,x,y,z,w,h,d,rx,ry,rz);
  const lit=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>place('cube',c,x,y,z,w,h,d,rx,ry,rz,true);
  const prism=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0,light=false)=>place('gem',c,x,y,z,w,h,d,rx,ry,rz,light);
  const disk=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0,light=false)=>place('round',c,x,y,z,w,h,d,rx,ry,rz,light);
  const ring=(c,x,y,z,w,h=w,rx=0,ry=0,rz=0)=>place('loop',c,x,y,z,w,h,Math.min(w,h),rx,ry,rz,true);
  function strut(c,x,y,z,X,Y2,Z,w=.08,d=w,light=false){
    dir.set(X-x,Y2-y,Z-z);const len=dir.length();
    if(len<.001)return;
    at.position.set((x+X)*.5,(y+Y2)*.5,(z+Z)*.5);
    at.quaternion.setFromUnitVectors(Y,dir.multiplyScalar(1/len));
    at.scale.set(w,len,d);put('cube',c,light);
  }
  function begin(){for(const b of bins.values())b.count=0}
  function end(){
    for(const b of bins.values()){
      if(!dynamic){
        b.mesh=alloc(b,b.count);
        for(let i=0;i<b.count;i++){
          b.mesh.setMatrixAt(i,b.matrices[i]);b.mesh.setColorAt(i,kit.swatch(b.colors[i]));
        }
        b.matrices.length=b.colors.length=0;
      }
      const m=b.mesh;
      m.visible=b.count>0;m.count=b.count;
      if(dynamic&&b.count){
        m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;
      }
      if(!dynamic)m.computeBoundingSphere();
    }
  }
  function section(bit){mark=bit}
  // Repack only when something has entered or left the line of sight. Keep
  // the original bounds, draw count and material sharing independent of camera.
  function cutaway(bits){
    if(dynamic||hidden===bits)return;
    const change=hidden^bits;hidden=bits;
    for(const b of bins.values()){
      if(!(b.flags&change))continue;
      const m=b.mesh,ms=m.instanceMatrix.array,cs=m.instanceColor.array;
      if(!b.full){b.full=ms.slice();b.rgb=cs.slice()}
      let n=0;
      for(const range of b.ranges){
        if(range.bit&bits)continue;
        const i=range.start,j=range.end;
        ms.set(b.full.subarray(i*16,j*16),n*16);
        cs.set(b.rgb.subarray(i*3,j*3),n*3);
        n+=j-i;
      }
      m.visible=!!n;m.count=n;m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true;
    }
  }
  function dispose(){for(const b of bins.values())if(b.mesh){group.remove(b.mesh);b.mesh.dispose()}bins.clear()}
  return {box,lit,prism,disk,ring,strut,begin,end,section,cutaway,dispose};
}
const number=v=>String(Math.floor(v||0)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
function caption(g,s,x,y,size,limit,fill='#ffffff',bold=true){
  g.font=(bold?'400 ':'800 ')+size+'px '+(bold?'Russo, "Arial Black"':'Manrope')+', Arial, sans-serif';
  g.textAlign='center';g.textBaseline='middle';
  g.fillStyle='rgba(0,4,22,.55)';g.fillText(s,x,y+3,limit);
  g.fillStyle=fill;g.fillText(s,x,y,limit);
}
function padIcon(g,x,y,claim){
  g.save();g.translate(x,y);g.strokeStyle=g.fillStyle='#fffded';g.lineJoin=g.lineCap='round';g.lineWidth=7;
  if(claim){
    g.beginPath();g.moveTo(-14,-14);g.lineTo(14,-14);g.lineTo(10,4);
    g.lineTo(0,12);g.lineTo(-10,4);g.closePath();g.fill();
    g.beginPath();g.moveTo(-13,-10);g.lineTo(-23,-10);g.quadraticCurveTo(-20,5,-8,4);
    g.moveTo(13,-10);g.lineTo(23,-10);g.quadraticCurveTo(20,5,8,4);
    g.moveTo(0,10);g.lineTo(0,18);g.moveTo(-10,19);g.lineTo(10,19);g.stroke();
  }else{
    g.beginPath();g.moveTo(-21,0);g.lineTo(0,-18);g.lineTo(21,0);g.stroke();
    g.fillRect(-15,-2,30,19);g.fillStyle='#8241dd';g.fillRect(-4,5,8,13);
  }
  g.restore();
}
// The board and both pad labels share a texture, a material and a draw call.
// An entry is invalidated on a displayed integer change only, never on a frame tick.
export function makeSign(group,r,i){
  if(typeof document==='undefined'||!document.createElement)return null;
  const canvas=document.createElement('canvas');
  canvas.width=640;canvas.height=288;
  const g=canvas.getContext?.('2d');
  if(!g)return null;
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  map.generateMipmaps=true;map.anisotropy=2;
  const geo=new T.BufferGeometry(),pos=[],uv=[],tri=[];
  const gate=r.gates[i],z=gate?gate.z:-12-r.flags[5]-1.46;
  const first=i===0;
  function plaque(cx,y,cz,w,h,x0,y0,x1,y1,flip){
    const j=pos.length/3,dx=(flip?-1:1)*w/2;
    pos.push(cx-dx,y-h/2,cz,cx+dx,y-h/2,cz,cx+dx,y+h/2,cz,cx-dx,y+h/2,cz);
    uv.push(x0/640,1-y1/288,x1/640,1-y1/288,x1/640,1-y0/288,x0/640,1-y0/288);
    tri.push(j,j+1,j+2,j,j+2,j+3);
  }
  if(gate)for(const rev of [false,true]){
    if(first)plaque(0,6.51,z+(rev?-.43:.43),10.18,1.42,1,1,639,90,rev);
    else plaque(0,5.86,z+(rev?-.635:.635),10.18,3.10,1,1,639,193,rev);
  }
  const gateIndices=tri.length;
  for(let k=0;k<2;k++){
    const x=k?5:-5,d=padAt(r,i);
    for(const rev of [false,true])plaque(x,1.05,-12-d-1.49+(rev?-.096:.096),3.29,.89,k*320+1,200,k*320+319,286,rev);
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(tri);
  const mat=new T.MeshBasicMaterial({map,toneMapped:false});
  const mesh=new T.Mesh(geo,mat);mesh.name='route-board-'+i;group.add(mesh);
  let prev='',last=-Infinity,known=false;
  function update(p,s,t,occluded=false){
    if(gate){
      // The large upper title belongs to the plaza. Suppress only the first
      // two quads (front and back) at a distance, never either pad label.
      const near=!first||(p.x-gate.x)**2+(p.z-gate.z)**2<=121;
      const start=near&&!occluded?0:gateIndices;
      geo.setDrawRange(start,tri.length-start);
    }
    if((known||!s)&&t>=last&&t-last<.15)return;
    known=!!s;
    last=t;
    const q=s?.q||p?.route?.[r.w]||{};
    const bank=q.bank||0,best=q.best||0,need=s?.need[i]||0,power=Math.floor(p?.power||0);
    const key=bank+'|'+(gate&&!first?best+'|'+need+'|'+power:'')+'|'+(document.fonts?.status||'');
    if(prev===key)return;
    prev=key;
    if(first){
      const count=price(r.w,0),unit=count===1?'кубок':count<=4?'кубка':'кубков';
      g.fillStyle='#061738';g.fillRect(0,0,640,94);
      g.fillStyle='#094585';g.fillRect(5,5,630,81);
      g.fillStyle='#83edff';g.fillRect(5,4,630,4);
      g.fillStyle='#23aeec';g.fillRect(5,82,630,4);
      caption(g,r.segments[0].label+'   •   +'+count+' '+unit,320,46,43,598,'#ffe690');
    }else if(gate){
      const fill=g.createLinearGradient(0,0,0,193);
      fill.addColorStop(0,'#1365bc');fill.addColorStop(.59,'#073c83');fill.addColorStop(1,'#0b2256');
      g.fillStyle=fill;g.fillRect(0,0,640,196);
      g.fillStyle='#1687e2';g.fillRect(0,0,640,4);
      g.fillStyle='#77d8ff';g.fillRect(0,191,640,4);
      g.fillStyle='#022254';g.fillRect(0,108,640,47);
      for(let j=0;j<2;j++){
        g.fillStyle='#ffce39';g.beginPath();const x=j?609:31;
        g.moveTo(x,25);g.lineTo(x+15,54);g.lineTo(x,83);g.lineTo(x-15,54);g.fill();
      }
      caption(g,'ЭТАП '+gate.stage,320,58,83,516,'#ffec93');
      caption(g,need?'Рекомендуемая сила '+number(need)+'   •   У тебя '+number(power):r.segments[i].label,320,132,32,604,'#ffffff',false);
      caption(g,'Рекорд '+clamp(best,0,5)+'/5   •   Дальше +'+price(r.w,i),320,173,26,594,'#a8ffe1',false);
    }
    for(let k=0;k<2;k++){
      const x=k*320;
      g.fillStyle=k?'#c7540b':'#6d2fc4';g.fillRect(x,197,320,91);
      g.fillStyle=k?'#ffcd49':'#d5a5ff';g.fillRect(x,199,320,5);
      g.fillStyle=k?'#ff8717':'#9a4ff4';g.fillRect(x,279,320,8);
      padIcon(g,x+37,240,k);
      caption(g,k?'Забрать '+number(bank):'В зал',184+x,241,k?36:44,235);
    }
    map.needsUpdate=true;
  }
  return {update,dispose(){group.remove(mesh);geo.dispose();map.dispose();mat.dispose();canvas.width=canvas.height=1}};
}

