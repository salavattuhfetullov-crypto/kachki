import assert from 'node:assert/strict';
import {nextInput,createTrophyInput} from './autopilot.mjs';
import {courseStep} from '../src/course.js';
import {LENGTHS} from '../src/course-data.js';
import {createBoss} from '../src/boss.js';
import {player} from '../src/rules.js';
import {threshold} from '../src/balance.js';
function trial(w,kind='normal',fps=30,offset=0){
  const p=player(0,'qa-course',{journey:3,stage:w,rebirth:w,power:0,trophies:0});
  Object.assign(p,{x:0,z:2.5,y:0,jump:0});
  const get=kind==='normal'?nextInput:createTrophyInput();
  const encounter=createBoss(null,w,LENGTHS[w]);
  const arenaCallbacks={goal:()=>threshold(w,10)};
  let approach=false;
  let elapsed=0,phase=0,landing=0,boss=0,ticks=0,falls=0,hits=0,finish=false;
  const logs=[];
  const cb={
    note(s){logs.push(s);if(/Падение|исчерпана/.test(s))falls++;if(s.includes('Защита  −'))hits++},
    boss(){boss++},recommend:k=>threshold(w,2*k)
  };
  const dt=1/fps;
  while(elapsed<260&&!finish){
    const t=offset+elapsed;
    const c=get(p,w,t);
    assert.ok(Math.hypot(c.x,c.z)<=1.00001);
    if(!phase&&c.jump)phase=.001;
    if(phase){
      phase+=dt/.7;
      if(phase>=1)phase=0;
    }
    p.jump=Math.sin(phase*Math.PI);
    p.x+=c.x*4.65*dt;p.z+=c.z*4.65*dt;
    const hud=courseStep(w,LENGTHS[w],p,t+dt,dt,cb);
    if(p.z<=-12-LENGTHS[w]+2.7){
      const arena=encounter.update(t+dt,dt,p,[],arenaCallbacks);
      if(!boss){assert.equal(arena.active,false);approach=true}
      else{
        assert.ok(approach);
        assert.equal(arena.active,true);
        assert.equal(arena.phase,0);
        assert.ok(arena.name&&arena.hint);
        assert.equal(p.trophies,0);
      }
    }
    if(!p.jump)phase=0;
    if(hud.inRun&&p.route[w].flag===2&&Math.abs(p.z+140)<.05&&falls>0)landing++;
    elapsed+=dt;ticks++;
    if(kind==='normal'&&boss)finish=true;
    if(kind!=='normal'&&p.trophies===7&&p.z===2.5)finish=true;
    if(falls>1)break;
  }
  const where='w='+w+' fps='+fps+' pos='+p.x+','+p.z+' '+logs.slice(-3).join(' → ');
  assert.ok(finish,where);assert.equal(hits,0,where);
  if(kind==='normal'){
    assert.equal(boss,1);assert.equal(falls,0);assert.equal(p.route[w].bank,30*(w+1));
  }else{
    assert.equal(boss,0);assert.equal(falls,1);
    assert.equal(p.route[0].best,3);assert.equal(p.route[0].bank,0);assert.ok(landing>0);
    for(let i=0;i<30;i++)assert.deepEqual(get(p,w,elapsed+dt*i),{x:0,z:0,jump:false});
  }
  encounter.dispose();
  return Math.round(elapsed*10)/10;
}
const durations=LENGTHS.map((_,w)=>trial(w));
const footage=trial(0,'fall');
console.log(JSON.stringify({fromPlazaToBoss:durations,fallRejoinAndCashSeven:footage}));
for(const fps of [20,45,60]){
  trial(0,'normal',fps,1.39);trial(6,'normal',fps,2.4);trial(7,'normal',fps,.09);
}
console.log('OK: 8 real boss handoffs, zero power, 30 Hz x8, 20/45/60 Hz x3, single take through orange pad.');
