// Public route API. The scene and the local simulation have independent lifetimes.
import * as T from '../vendor/three.module.min.js';
import {layout,START,surface} from './course-data.js';
import {localState} from './course-step.js';
import {resourceKit,painter,makeSign} from './course-paint.js';
import {buildDistrict} from './course-road.js';
import {livePaint} from './course-live.js';
import {ARCH,sightLine} from './course-view.js';
export {courseStep,routeBest,returnToPlaza,travelToFlag} from './course-step.js';

const lobby={x:0,z:2.5,y:0,jump:0};
export function createCourse(scene,world,length){
  const r=layout(world,length),kit=resourceKit();
  const root=new T.Group(),moving=new T.Group(),visible=new Map();
  root.name='course-'+r.w;moving.name='course-motion';
  root.add(moving);scene.add(root);
  const draw=painter(moving,kit,true);
  const view=sightLine(),hidden=new Uint8Array(5);
  const motion=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  const horizon=Math.min(150,Math.max(112,scene.fog?.far||scene.parent?.fog?.far||150));
  let lastTime=0,dead=false,lastPaint=-Infinity,lastD=Infinity,wasRunning=false;
  function mount(segment){
    const group=new T.Group(),batch=painter(group,kit);
    group.name='course-stage-'+segment.number;
    buildDistrict(batch,r,segment);
    const signs=[makeSign(group,r,segment.n)];
    if(segment.n===4)signs.push(makeSign(group,r,5));
    const part={group,batch,signs:signs.filter(Boolean)};
    root.add(group);visible.set(segment.n,part);
    return part;
  }
  function release(key,part){
    for(const sign of part.signs)sign.dispose();
    part.batch.dispose();root.remove(part.group);visible.delete(key);
  }
  function update(t,dt,p=lobby,camera=null){
    if(dead)return;
    if(!p)p=lobby;
    if(Number.isFinite(t))lastTime=t;
    const d=-START-(Number.isFinite(p.z)?p.z:2.5);
    const eyeD=camera?.position?-START-camera.position.z:d-8.85;
    const s=localState(p,r);
    view.set(p,camera);
    let viewChanged=false;
    // Keep an extra band loaded when crossing a district boundary. Turning
    // around or strafing near an edge doesn't rebuild geometry or textures.
    for(const segment of r.segments){
      const dst=Math.max(segment.a-eyeD,eyeD-segment.b);
      let part=visible.get(segment.n);
      if(dst>horizon+18){if(part)release(segment.n,part);continue}
      if(!part&&dst<horizon)part=mount(segment);
      if(part){
        part.group.visible=dst<horizon;
        if(part.group.visible){
          const bits=view.mask(segment,lastTime);
          if(bits!==hidden[segment.n])viewChanged=true;
          hidden[segment.n]=bits;part.batch.cutaway(bits);
          for(const sign of part.signs)sign.update(p,s,lastTime,!!(bits&ARCH));
        }
      }
    }
    // At the gym only the distant obstacle animation needs advancing. Never
    // throttle inputs, simulation, pad feedback or personal effects in a run.
    const running=!!s?.inRun;
    if(running||wasRunning||viewChanged||lastTime<lastPaint||lastTime-lastPaint>=1/12||Math.abs(lastD-d)>.05){
      livePaint(draw,r,lastTime,p,s,!!(motion?.matches||p.reducedMotion||p.reduced||p.calm),hidden);
      lastD=d;lastPaint=lastTime;wasRunning=running;
    }
  }
  function floor(x,z){return surface(r,x,-z-START,lastTime)}
  function dispose(){
    if(dead)return;
    dead=true;
    for(const [key,part] of visible)release(key,part);
    draw.dispose();root.remove(moving);scene.remove(root);kit.dispose();
  }
  update(0,0,lobby);
  return {update,dispose,floor,gates:r.gates.map(g=>({...g}))};
}
