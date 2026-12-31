import assert from 'node:assert/strict';
import {PET_EGGS,petCode,petInfo,eggOdds} from '../src/pet-data.js';
import {initPets,activePets,petBuff,freeEgg,getEgg,hatchPet,hatchPets,equipPet,unequipPet,teamBuff,petPreview,
  bestPets,equipBest,lockPet,mergePreview,mergePets,giftPet,petGain} from '../src/pets.js';
import {teamWith} from '../src/pet-state.js';
import {portrait} from '../src/pet-art.js';
const copy=obj=>JSON.parse(JSON.stringify(obj));
const user=(extra={})=>({reps:10,coins:100000,trophies:10000,rebirth:0,stage:0,...extra});
const allWorlds=()=>user({stage:7,bosses:Array(8).fill(3),quests:Array(8).fill(3)});
const specimen=(species,id=String(species),shiny=false,level=1)=>({id,species,level,shiny,reserved:false,locked:false});
const withPets=(list,active=[])=>user({pets:{v:3,list,active,first:true}});
const simple=x=>({power:x,money:1,precision:1,save:false});
const rejected=(p,i,n=1,options={})=>{
  const before=JSON.stringify(p);
  assert.deepEqual(hatchPets(p,i,n,options),[]);
  assert.equal(JSON.stringify(p),before);
};

assert.deepEqual(petBuff({}),simple(1));
assert.equal(PET_EGGS.length,24);
const art=new Set();
for(let k=1;k<=48;k++) {
  for(const code of [k,k+64]) {
    const d=petInfo(code);
    assert.equal(d.species,k);
    assert.equal(d.shiny,code>64);
    assert.equal(d.code,petCode(d));
    assert.equal(d.points,[20,35,55,80,120,160][d.rank]*(d.shiny?2:1));
    assert.ok(!portrait(code).includes('undefined'));
  }
  art.add(portrait(k).match(/<path d="([^"]+)"/)[1]);
}
assert.equal(art.size,48);
for (const v of [0,49,63,64,113,NaN,null,{},2.1]) assert.equal(petInfo(v),null);

const first=user({reps:9});
initPets(first);
rejected(first,-1);
first.reps++;
assert.ok(freeEgg(first));
rejected(first,-1,3);
const dog=hatchPet(first,-1);
assert.equal(dog.species,1);
assert.match(dog.id,/^[a-f0-9-]{36}$/);
assert.equal(first.coins,100000);
assert.deepEqual(activePets(first),[]);
assert.equal(petBuff(first).power,1);
assert.ok(equipPet(first,dog.id));
assert.deepEqual(activePets(first),[1]);
assert.deepEqual(petGain(first,1,10),{gain:12,carry:0});
let carry=0,score=0;
for(let i=0;i<10;i++) {const result=petGain(first,1,1,carry);score+=result.gain;carry=result.carry}
assert.equal(score,12);assert.equal(carry,0);
rejected(first,-1);
first.pets.list=[];first.pets.active=[];
assert.equal(freeEgg(copy(first)),false);
assert.equal(hatchPet(copy(first),-1),null);

const legacy=user({rebirth:8,pets:{box:[],active:[17,3,12],locked:[2,17],first:true}});
for(let k=1;k<=13;k++){legacy.pets.box[k]=2;legacy.pets.box[k+16]=1}
const old=initPets(legacy);
assert.equal(old.list.length,39);
assert.equal(new Set(old.list.map(o=>o.id)).size,39);
assert.equal(old.list.filter(o=>o.locked).length,3);
assert.deepEqual(activePets(legacy),[65,3,12]);
assert.equal(old.list.find(o=>o.species===13&&o.shiny).species,13);
assert.equal(new Set(old.seen).size,26);
for(let n=0;n<3;n++) assert.deepEqual(initPets(copy(legacy)),old);

const dogGolemPhoenix=withPets([specimen(1),specimen(3),specimen(12),specimen(17)],['1','3']);
const ids=teamWith(dogGolemPhoenix,'12');
assert.equal(petBuff(dogGolemPhoenix).power,1.75);
const preview=petPreview(dogGolemPhoenix,ids,100);
assert.deepEqual([preview.base,preview.from,preview.to],[100,175,255]);
assert.ok(equipPet(dogGolemPhoenix,'12'));
assert.equal(petBuff(copy(dogGolemPhoenix)).power,2.55);
assert.equal(equipPet(dogGolemPhoenix,'17'),false);
assert.ok(unequipPet(dogGolemPhoenix,'12'));
assert.equal(petGain(dogGolemPhoenix,100).gain,175);
assert.ok(equipPet(dogGolemPhoenix,'17'));
assert.deepEqual(activePets(dogGolemPhoenix),[1,3,17]);
assert.equal(teamBuff([1,1,65]).power,1.2);
assert.equal(teamBuff([13,32,48]).power,4);
assert.equal(teamBuff([77,96,112]).power,4);
assert.equal(petBuff(withPets([specimen(4)],['4'])).save,true);
assert.equal(petBuff(withPets([specimen(2)],['2'])).money,1.1);
assert.equal(petBuff(withPets([specimen(3)],['3'])).precision,1.15);

const kinds=new Set();
let rolls=0;
for(const e of PET_EGGS) {
  const idx=e.index;
  for(const misses of [0,19]) {
    const odds=eggOdds(idx,misses);
    assert.equal(odds.reduce((n,[,pct])=>n+pct,0),100);
    assert.equal(new Set(odds.map(row=>row[0])).size,odds.length);
    assert.ok(odds.every(([id,n])=>n>0&&Number.isInteger(n)&&(!misses||petInfo(id).rank>=3)));
    const freq={};
    const p=allWorlds();initPets(p);
    for(let n=0;n<100;n++) {
      p.coins=100000;p.trophies=10000;
      p.pets.pity[idx]=misses;
      p.pets.opens[idx]=0;
      const result=hatchPet(p,idx,{rng:()=>(n+.5)/100});
      assert.ok(result);
      const id=result.species;
      assert.equal(p.pets.pity[idx],petInfo(id).rank>=3?0:misses+1);
      assert.equal(p.pets.history[0].guaranteed,misses===19);
      kinds.add(id);freq[id]=(freq[id]||0)+1;rolls++;
    }
    assert.deepEqual(freq,Object.fromEntries(odds));
  }
  const p=allWorlds(),s=initPets(p);
  const c0=p.coins,t0=p.trophies;
  const batch=hatchPets(p,idx,3);
  assert.equal(new Set(batch.map(o=>o.id)).size,3);
  assert.equal(s.opens[idx],3);
  assert.equal(s.history[0].id,batch[2].id);
  assert.equal(p.coins,c0-(e.currency==='coins'?3*e.price:0));
  assert.equal(p.trophies,t0-(e.currency==='trophies'?3*e.price:0));
  assert.deepEqual(initPets(copy(p)),s);
}
assert.equal(kinds.size,47);
assert.equal(kinds.has(13),false);
const shortage=user({coins:179,trophies:6,quests:Array(8).fill(0)});initPets(shortage);
assert.equal(getEgg(shortage,1).price,7);
for (const [idx,n] of [[0,3],[0,2],[0,4],[1,1],[2,1],[3,1],[24,1],[-2,1],[1.5,1]]) rejected(shortage,idx,n);
rejected(shortage,0,1,{offline:true});rejected(shortage,-1,1,{offline:()=>true});
shortage.trophies++;assert.ok(hatchPet(shortage,1));assert.equal(shortage.trophies,0);
shortage.bosses=[1];assert.ok(hatchPet(shortage,2));rejected(shortage,2);
shortage.quests=[3];assert.ok(hatchPet(shortage,2));rejected(shortage,2);
shortage.route=[{mini:true}];assert.ok(hatchPet(shortage,2));rejected(shortage,2);

const pity=user();initPets(pity);
const miss={rng:()=>0};
for(let n=0;n<18;n++) assert.ok(hatchPet(pity,0,miss));
const reloaded=copy(pity);
const burst=hatchPets(reloaded,0,3,miss);
assert.deepEqual(burst.map(o=>petInfo(o).rank>=3),[false,true,false]);
assert.deepEqual(reloaded.pets.history.slice(0,3).map(e=>e.guaranteed),[false,true,false]);
assert.equal(reloaded.pets.pity[0],1);assert.equal(reloaded.pets.pity[1],0);
const previous=copy(reloaded);
let roll=0;
assert.throws(()=>hatchPets(reloaded,0,3,{rng:()=> ++roll===3?NaN:0}));
assert.deepEqual(reloaded,previous);

const fusion=withPets([specimen(1,'alpha',false,8),specimen(1,'beta',false,2),specimen(1,'gamma',false,4),specimen(1,'delta')],['alpha']);
assert.ok(lockPet(fusion,'beta',true));
assert.equal(mergePreview(fusion,'alpha',{reserved:['gamma']}),null);
const plan=mergePreview(fusion,'alpha');
assert.equal(plan.level,8);
assert.ok(plan.replace);
assert.equal(mergePets(fusion,['alpha','alpha','delta']),null);
assert.equal(mergePets(fusion,plan.ids,{offline:true}),null);
assert.equal(mergePets(fusion,plan.ids,{isReserved:id=>id==='gamma'}),null);
assert.equal(mergePets(fusion,['alpha','gamma','beta']),null);
assert.equal(giftPet(fusion,'beta'),null);
assert.equal(giftPet(fusion,'alpha'),null);
assert.equal(giftPet(fusion,'gamma',{reserved:['gamma']}),null);
const merged=mergePets(fusion,plan.ids);
assert.equal(merged.shiny,true);assert.equal(merged.level,8);
assert.deepEqual(activePets(fusion),[65]);
assert.equal(mergePets(fusion,plan.ids),null);
assert.ok(unequipPet(fusion,merged.id));
assert.equal(giftPet(fusion,merged.id).level,8);
assert.ok(equipBest(fusion));assert.equal(equipBest(fusion),false);
assert.deepEqual(activePets(copy(fusion)),[65]);

const final=user({rebirth:7});initPets(final);final.rebirth++;
assert.deepEqual(activePets(final),[13]);
const id=final.pets.list[0].id;
assert.deepEqual(initPets(copy(final)).active,[id]);
final.pets.list=[];final.pets.active=[];
assert.equal(initPets(copy(final)).list.length,0);
const reserved=withPets([{...specimen(48),reserved:true},specimen(2)],['48','2']);
assert.deepEqual(activePets(reserved),[2]);
assert.deepEqual(bestPets(reserved),['2']);
assert.equal(lockPet(reserved,'48',true),false);
assert.equal(equipPet(reserved,'48'),false);

console.log(`Pets v3 · ${rolls} buckets, ${kinds.size+1} silhouettes, 24 × 2 distributions, pity ×3, migration, trade, merge, multiplier and final OK`);
