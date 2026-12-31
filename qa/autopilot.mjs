// QA ONLY. Import this in the camera/test build, never in the game bundle.
// Before movement: const {x,z,jump}=nextInput(p,world,simulationSeconds).
// Use the normal jump handler and movement code. Negative Z is forward.
// Does not mutate p, time, route, collision, shield, power or inventory.
import {layout,START,SKILLS,AERIAL,motion,clamp,localAt} from '../src/course-data.js';

const idle=()=>({x:0,z:0,jump:false});
function direction(p,world,time,skipFirstGap,claimThird){
  const r=layout(world),d=-START-p.z;
  if(!Number.isFinite(d)||d>=r.length-1)return idle();
  const part=r.segments[localAt(r,d)],a=part.parts.find(o=>o.to+.86>d);
  const k=a?.type,q=p.route?.[r.w];
  if(claimThird&&d>=r.flags[3]-.01){
    // Move sideways only once the third stripe has actually been crossed.
    if(!q||q.flag<3)return {x:0,z:-1,jump:false};
    if(Math.abs(p.x-5)<.2)return idle();
    return {x:Math.sign(5-p.x),z:0,jump:false};
  }
  let target=0,jump=false;
  if(a){
    if(SKILLS.has(k)||AERIAL.has(k)||k==='hop')target=a.x;
    if(['press','hammer','box','jet','bolt','fence','shield'].includes(k))
      target=a.sign?-a.sign*2.9:3.72;
    if(k==='belt')target=5.59;
    if(k==='wall')target=3.82;
    if(k==='guard'&&!q?.mini){
      if(!q?.guard)target=-2.75;
      else if(a.d-d>3.1)target=2.75;
      else{
        // Wait on plate 1 for the end of the swing. Crossing takes about 1 s.
        if(p.x< -1.95&&(motion(a,time)!==0||motion(a,time+1.23)!==0))return idle();
        return {x:p.x<2.75?1:-1,z:0,jump:false};
      }
    }
    const jumpable=k==='beam'||k==='sweep'||k==='gate'||k==='gap'||k==='blink';
    const fault=skipFirstGap&&r.w===0&&a.n===2&&a.i===0;
    jump=jumpable&&!fault&&!(p.jump>0)&&d<a.d&&a.d-d<=4.65*.355;
  }
  const err=target-p.x;
  const x=Math.abs(err)<.103?0:clamp(err/.59,-.8,.8);
  return {x,z:-Math.sqrt(Math.max(0,1-x*x)),jump};
}
// All worlds, until the boss handoff. 4.65 m/s, 700 ms jump, 1/30 s steps.
export function nextInput(p,world,time){return direction(p,world,time,false,false)}

// Optional uncut first-world test: miss one train jump, recover at flag 2,
// earn 7 at flag 3, stand still on the orange pad, then remain in the gym.
// Call once per recording. Run it on a fresh save and reuse the closure.
export function createTrophyInput(){
  let fell=false,claimed=false,arrived=false;
  return function trophyInput(p,world,time){
    if(world!==0||claimed)return idle();
    if(p.y<-.05&&p.route?.[0]?.flag===2)fell=true;
    if(p.route?.[0]?.flag===3)arrived=true;
    if(arrived&&p.z> -10){claimed=true;return idle()}
    return direction(p,world,time,!fell,true);
  };
}
