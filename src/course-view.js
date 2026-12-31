// Camera-only cutaways. No changes to the layout or gameplay state. Each
// district stores one small bitfield instead of a scene node per obstacle.
import {motion,rampHeight,clamp} from './course-data.js';
export const ARCH=1;
export const obstruction=i=>2<<i;
export function sightLine(){
  let px,py,pz,dx,dy,dz,near,far;
  function set(p,camera){
    px=Number.isFinite(p.x)?p.x:0;
    pz=Number.isFinite(p.z)?p.z:2.5;
    const floor=p.y||0;
    py=floor+1.16+1.47*clamp(p.jump||0,0,1);
    const eye=camera?.position;
    dx=eye?eye.x-px:0;
    dy=eye?eye.y-py:5.95+floor-py;
    dz=eye?eye.z-pz:8.85;
  }
  function clip(v,d,a,b){
    if(Math.abs(d)<.00001)return v>=a&&v<=b;
    const m=(a-v)/d,n=(b-v)/d;
    near=Math.max(near,Math.min(m,n));far=Math.min(far,Math.max(m,n));
    return near<=far;
  }
  function blocks(x,z,w,h0,h1,depth){
    near=.045;far=1.02;
    return clip(pz,dz,z-depth,z+depth)&&clip(px,dx,x-w,x+w)&&clip(py,dy,h0,h1);
  }
  function mask(segment,t){
    let bits=0;
    const g=segment.g,z=g.z;
    if(Math.abs(pz-z)<=Math.abs(dz)+1.62){
      if(blocks(0,z,5.73,segment.n?3.77:5.62,8.85,.94)||
         blocks(-6.14,z,1.08,-.2,8.43,1.34)||blocks(6.14,z,1.08,-.2,8.43,1.34))bits|=ARCH;
    }
    for(const a of segment.parts){
      // Never hide a hazard in the direction of travel just because the
      // runner is touching its front face. Check only the camera side.
      if((a.z-pz)*dz<=0||Math.abs(a.z-pz)>Math.abs(dz)+1.93)continue;
      const k=a.type,h=rampHeight(segment,a.d);
      const touch=k==='press'||k==='hammer'?1.45:k==='box'?1.26:k==='wall'?.94:.67;
      if(Math.abs(a.z-pz)<=touch)continue;
      let cut=false;
      if(k==='press'||k==='hammer')cut=blocks(a.x,a.z,3.54,h,h+6.32,1.52);
      else if(k==='box'||k==='fence')cut=blocks(a.x,a.z,2.1,h,h+2.55,1.01);
      else if(k==='wall')cut=blocks(a.x,a.z,2.72,h,h+2.48,.78);
      else if(k==='belt')cut=blocks(motion(a,t),a.z,1.81,h,h+2.18,.74);
      else if(k==='shield')cut=blocks(motion(a,t),a.z,2.31,h,h+3.46,.63);
      else if(k==='sweep'&&segment.roof)cut=blocks(motion(a,t),a.z,1.86,h+3.38,h+4.57,.84);
      if(cut)bits|=obstruction(a.i);
    }
    return bits;
  }
  return {set,mask};
}
