import assert from 'node:assert/strict';
import {BALANCE,chapterTimes,threshold,trainGain,tempo,levelFor} from '../src/balance.js';
import {zones,alignZones,bestZone,goal,player,clean,rep,upgrade,ascend,tiers,worlds} from '../src/rules.js';
import {returnToPlaza} from '../src/course-step.js';
import {initPets,activePets,petBuff,petInfo,getEgg,hatchPets,equipPet,equipBest,mergePreview,mergePets} from '../src/pets.js';
const presets=['solo','regular','strong'];
const requested=Number(process.argv.find(x=>x.startsWith('--n='))?.slice(4)??100);
assert.ok(Number.isInteger(requested)&&requested>=1&&requested<=200);
const count=requested, seed0=20261231, step=7919;
const pair=process.argv.includes('--together');
const ids=['station','tread','tap'];
const ssum=a=>a.reduce((s,n)=>s+n,0);
const quota=x=>ssum(chapterTimes.map(o=>o.training/x+o.route));
assert.deepEqual([quota(1),quota(2),quota(3)],[630,378,294]);
assert.equal(BALANCE.length,8);
const round=(x,places=2)=>Number(x.toFixed(places));
function rng(seed) {
  let x=seed>>>0;
  return ()=>((x=(Math.imul(x,1664525)+1013904223)>>>0)/4294967296);
}
function quantile(a,q=.5) {
  const arr=[...a].sort((a,b)=>a-b),k=q*(arr.length-1),lo=Math.floor(k);
  return round(arr[lo]+(k-lo)*(arr[Math.ceil(k)]-arr[lo]));
}
const range=a=>[.1,.5,.9].map(q=>quantile(a,q));
const choose=(rnd,lo,hi)=>lo+Math.floor((hi-lo+1)*rnd());
const frame=(sec,fps)=>Math.ceil(sec*fps-1e-8)/fps;
const tierCost=ssum(tiers.map(o=>o.price));
const laneSpeed=[1,.93,.87];
const trialProfile=()=>player(0,'fixture',{journey:3});
const uniform=(rand,a,b)=>a+(b-a)*rand();
const zero=()=>[0,0,0];
const median=(runs,f)=>quantile(runs.map(f));
const ratio=(a,b)=>round(a/b,4);

// Tiny deterministic probes exercise all three live modes and the shared power remainder.
// The same operation must be worth one pet multiplier, independent of the action source.
function checkRules(){
  alignZones(0);
  for(const source of ids) {
    for(const power of [1,1.2,2.55,4]) {
      const p=trialProfile();p.source=source;
      p.buff={power,money:1,precision:1,save:false};
      let now=0,expected=0;
      for(let n=0;n<60;n++) {
        const streak=Math.min(n+1,20);
        expected+=trainGain({...p,streak},0,source)*power;
        now+=zones[0].duration;assert.ok(rep(p,0,now,false));
      }
      assert.equal(p.power,Math.floor(expected+1e-8));
      assert.ok(Math.abs((p.power+p.sparePower)-expected)<1e-6);
    }
  }
  for(const [w,row] of BALANCE.entries()) {
    alignZones(w);assert.equal(row.length,11);
    for(let i=0;i<4;i++) {
      assert.equal(zones[i].duration,tempo(w,i));
      assert.equal(zones[i].cost,threshold(w,[0,2,5,8][i]));
    }
    for(let j=1;j<=10;j++) assert.ok(row[j]>row[j-1]);
  }
}
function simulate(seed,style) {
  const person=rng(seed^0x726f75),draw=rng(seed^0x73706e),routeNoise=rng(seed^0x747261);
  const stationShare=uniform(person,.62,.80),tapShare=uniform(person,.07,.13);
  const focus=uniform(person,.12,.20),fps=person()<.38?30:60;
  const strength=style==='strong',hasTeam=style!=='solo';
  const p=trialProfile();initPets(p);p.buff=petBuff(p);
  const chapter=[],modeHits=zero(),modeSeconds=zero(),zoneHits=[0,0,0,0];
  const paid={coins:0,trophies:0,trial:0},at=[];
  let now=0,menus=0,active=0,walking=0,stops=0,savedAt=0,merges=0;
  let exact=0,streakSum=0,capped=0,shopCoins=0,previousZone=-1,previousStamp=-100;
  let earliest=0,firstTime=0;
  function menu(t){now+=t;menus+=t}
  function tryEgg(index) {
    if(!hasTeam)return false;
    const egg=getEgg(p,index);
    if(!egg?.ready)return false;
    const before=p[egg.currency],limit=goal(p);
    const [item]=hatchPets(p,index,1,{rng:draw});
    assert.ok(item);
    if(egg.currency==='coins'||egg.currency==='trophies')assert.equal(p[egg.currency],before-egg.price);
    if(index>=0)paid[egg.currency]+=egg.price;
    if(strength) {
      const plan=mergePreview(p,item.id);
      if(plan){assert.ok(mergePets(p,plan.ids));merges++;menu(2.5)}
      equipBest(p);
    } else {
      const team=activePets(p);
      if(team.length<3&&!team.includes(item.species))equipPet(p,item.id);
      else if(team.length===3&&!team.includes(item.species)&&petInfo(item).points>petInfo(team[2]).points)
        equipPet(p,item.id,2);
    }
    p.buff=petBuff(p);
    assert.ok(p.buff.power>=1&&p.buff.power<=4&&p.coins>=0&&p.trophies>=0);
    assert.equal(goal(p),limit);
    menu(4.5);
    return true;
  }
  function gear(){
    const before=p.coins;
    if(upgrade(p)) {
      shopCoins+=before-p.coins;
      at.push(round(now/60));
      menu(2.5);
    }
  }
  for(let w=0;w<8;w++){
    alignZones(w);assert.equal(p.stage,w);assert.equal(p.power,0);
    assert.equal(goal(p),BALANCE[w][10]);
    const sets=rng(seed^Math.imul(0x567b,w+1)),aim=rng(seed^Math.imul(0xabc1,w+3));
    const nominal=chapterTimes[w].route*60;
    const course=nominal*uniform(routeNoise,.92,1.08);
    const start=now,repsAt=p.reps,menuAt=menus,moveAt=walking;
    const timing=zones.slice(0,4).map(z=>laneSpeed.map(f=>{
      const duration=Math.max(.26,z.duration*f);
      return {duration:frame(duration,fps),impact:frame(.46*duration,fps)};
    }));
    let lane=0,done=false,bought=false,mode=-1,remaining=0,station=-1;
    let baseStart=now,segment=1;
    const splits=[];
    // The simulation crosses five flags. Only movement duration is estimated:
    // actual bank logic credits the first three, then skips them on the return trip.
    function payout(last){
      const q=p.route[w]??(p.route[w]={});
      Object.assign(q,{run:last?2:1,active:true,best:last?5:3,flag:last?5:3,skipped:last?7:0,mini:last});
      const earned=returnToPlaza(p,true);
      assert.equal(earned,(last?23:7)*(w+1));
      now+=course*(last?.40:.60);
      remaining=0;station=-1;
      if(!last) {
        lane=1;done=true;
        if(strength||w===0)tryEgg(3*w+1);
      }
    }
    while(p.power<goal(p)){
      if(p.reps-repsAt>50000)throw Error('No progress in '+worlds[w]);
      const best=bestZone(p);
      if(!remaining||best!==station) {
        const oldMode=mode,oldStation=station;
        station=best;
        if(p.reps===0) {mode=1;remaining=10}
        else {
          const value=sets();
          mode=value<stationShare?0:value>1-tapShare?2:1;
          remaining=choose(sets,18,38);
          const change=oldMode!==mode||oldStation!==station;
          const dt=uniform(sets,1.2,2.8)+(change?1.8:0);
          now+=dt;walking+=dt;stops++;
        }
        p.source=ids[mode];
      }
      const {duration,impact}=timing[station][mode===1?lane:0];
      const hit=now+impact;
      if(p.streak&&hit-p.lastRep>1.6&&p.buff.save&&p.lastRep+1.6>=savedAt) {
        p.lastRep+=1.6;savedAt=p.lastRep+30;
      }
      p.precise=mode===0&&aim()<focus*p.buff.precision;
      const event=rep(p,station,hit,pair);
      if(!event)throw Error('Locked station '+station+' in '+worlds[w]);
      if(event.exact)exact++;
      if(mode===0) {
        if(previousZone>=0&&previousZone!==station&&p.step>=5&&hit-previousStamp<23)p.coins+=2;
        previousZone=station;previousStamp=hit;
      }
      modeHits[mode]++;modeSeconds[mode]+=duration;zoneHits[station]++;
      streakSum+=p.streak;if(p.streak===20)capped++;
      now+=duration;active+=duration;remaining--;
      if(p.reps===10){
        firstTime=round(now);earliest=p.power;
        if(hasTeam){assert.ok(tryEgg(-1));assert.equal(p.buff.power,1.2)}
      }
      if(p.tier+1<tiers.length&&p.coins>=tiers[p.tier+1].price)gear();
      while(segment<=10&&p.power>=threshold(w,segment)) {
        splits.push(round((now-baseStart)/60,4));baseStart=now;
        if(segment===6&&!done)payout(false);
        if(segment===8){p.route[w].mini=true;lane=2}
        segment++;
        // Route time belongs to the course, not to the subsequent power bracket.
        baseStart=now;
      }
      if(hasTeam&&!bought&&segment>2)bought=tryEgg(3*w);
    }
    assert.equal(levelFor(w,p.power),10);
    assert.equal(splits.length,10);
    assert.ok(done);payout(true);
    p.bosses[w]=3;p.trophies++;
    if(strength)assert.ok(tryEgg(3*w+2));
    const power=p.buff.power,finalPower=p.power;
    assert.ok(ascend(p));
    assert.equal(p.power,w===7?finalPower:0);
    const state=JSON.parse(JSON.stringify(clean(p)));
    const same=petBuff(state);
    if(w<7)assert.equal(same.power,power);
    assert.deepEqual(activePets(state),activePets(p));
    p.pets=state.pets;initPets(p);p.buff=petBuff(p);
    chapter.push({world:w,minutes:(now-start)/60,work:(now-start-course)/60,route:course/60,
      reps:p.reps-repsAt,menus:(menus-menuAt)/60,walking:(walking-moveAt)/60,power,splits});
  }
  assert.equal(p.rebirth,8);
  assert.equal(p.tier,4);assert.equal(shopCoins,tierCost);
  assert.ok(p.power>=BALANCE[7][10]);
  assert.equal(p.reps,ssum(modeHits));
  assert.equal(p.pets.list.filter(x=>x.species===13).length,1);
  assert.equal(p.pets.history.length,hasTeam?(strength?25:10):0);
  const route=ssum(chapter.map(c=>c.route));
  assert.ok(Math.abs(now-active-walking-menus-route*60)<.001);
  return {chapter,total:now/60,work:now/60-route,route,reps:p.reps,exact,modeHits,zoneHits,modeSeconds,
    walking:walking/60,active:active/60,menus:menus/60,stops,capped,streakSum,firstTime,earliest,at,
    paid,merges,eggs:p.pets.history.length};
}
function describe(runs) {
  const sums=f=>ssum(runs.map(f)),med=f=>median(runs,f),spread=f=>range(runs.map(f));
  const n=sums(r=>r.reps),seconds=sums(r=>ssum(r.modeSeconds));
  return {
    total:spread(r=>r.total),work:spread(r=>r.work),route:spread(r=>r.route),reps:spread(r=>r.reps),
    completed:runs.length,hits:n,
    active:med(r=>r.active),transitions:med(r=>r.walking),menus:med(r=>r.menus),blocks:med(r=>r.stops),
    shares:ids.map((_,i)=>round(sums(r=>r.modeSeconds[i])*100/seconds,1)),
    byStation:[0,1,2,3].map(i=>round(sums(r=>r.zoneHits[i])*100/n,1)),
    precision:round(100*sums(r=>r.exact)/sums(r=>r.modeHits[0]),2),streak:round(sums(r=>r.streakSum)/n,1),
    cap:round(100*sums(r=>r.capped)/n,1),
    eggs:spread(r=>r.eggs),merges:sums(r=>r.merges),ten:spread(r=>r.firstTime),
    firstPower:med(r=>r.earliest),
    payment:Object.fromEntries(['coins','trophies','trial'].map(k=>[k,med(r=>r.paid[k])])),
    tierMinutes:tiers.slice(1).map((_,i)=>med(r=>r.at[i])),
    chapters:chapterTimes.map((c,w)=>({
      world:worlds[w],target:c.training+c.route,goal:BALANCE[w][10],
      duration:spread(r=>r.chapter[w].minutes),work:med(r=>r.chapter[w].work),
      route:med(r=>r.chapter[w].route),reps:med(r=>r.chapter[w].reps),
      power:med(r=>r.chapter[w].power),rate:round(BALANCE[w][10]/med(r=>r.chapter[w].work)),
      splits:BALANCE[w].slice(1).map((_,i)=>med(r=>r.chapter[w].splits[i]))
    }))
  };
}
// Invert the public price calculation in the last chapter, which has no gear ramp.
// This estimates the current multiplier directly from the live table, rounded to 0.001.
function coefficient(w=7){
  let seconds=0;
  for(let n=0;n<10;n++){
    const i=n<2?0:n<5?1:n<8?2:3;
    const rate=trainGain({rebirth:w,tier:4,streak:14,reps:600},i,'station')/tempo(w,i);
    seconds+=(threshold(w,n+1)-threshold(w,n))/rate;
  }
  return round(seconds/(chapterTimes[w].training*60),3);
}
checkRules();
const results={};
for(const name of presets){
  const runs=Array.from({length:count},(_,i)=>simulate(seed0+i*step,name));
  results[name]=describe(runs);
}
const current=coefficient(),target=quota(1);
const nominalWork=ssum(chapterTimes.map(o=>o.training));
const fixed=results.solo.menus;
const approximate=round(current*(nominalWork-fixed)/(results.solo.work[1]-fixed),4);
const delta=round(results.solo.total[1]/target*100-100);
const report={seed0,step,count,pair,current,approximate,delta,target,results};
assert.ok(results.solo.total[1]>results.regular.total[1]&&results.regular.total[1]>results.strong.total[1]);
console.log(JSON.stringify(report));
