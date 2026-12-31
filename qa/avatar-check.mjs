import * as T from '../vendor/three.module.min.js';
import {createAthlete} from '../src/athlete.js';
import {createAvatarViewer,avatarPalettes} from '../src/avatar-view.js';
import {exercise,activity} from '../src/avatar-training.js';
import assert from 'node:assert/strict';
const {min,max,abs,PI}=Math;
const checks={frames:0,peakDraws:0,peakTriangles:0,punchTargets:0,lockedHands:0,studiedStations:0,stableFeet:0,poses:0};
const checked=new WeakSet(),unreleased=new Set();
let oldDispose=T.BufferGeometry.prototype.dispose;
T.BufferGeometry.prototype.dispose=function(){unreleased.delete(this.id);return oldDispose.call(this)};
const vectors=[new T.Vector3(),new T.Vector3()];
const finite=x=>Number.isFinite(x);
function ground(item){
  const pos=item.geometry.attributes.position.array,m=item.matrixWorld.elements;
  let y=Infinity;
  for(let i=0;i<pos.length;i+=3)y=min(y,pos[i]*m[1]+pos[i+1]*m[5]+pos[i+2]*m[9]+m[13]);
  return y;
}
const names=['curl','punch','barbell','squat'];
function geometry(g) {
  if(!g.attributes.position||checked.has(g))return;
  checked.add(g);unreleased.add(g.id);
  for(const name of ['position','normal','color']){
    const a=g.attributes[name];
    assert.equal(a.count,g.attributes.position.count);
    assert.ok(a.array.every(finite));
  }
  assert.equal(g.index.count%3,0);
  assert.ok(g.index.array.every(i=>i<g.attributes.position.count));
}
function inspect(model,p,t=1,dt=0){
  model.update(p,t,dt);
  model.root.updateMatrixWorld(true);
  const all=[],map={};
  let tri=0,draw=0;
  model.root.traverse(m=>{
    assert.equal(typeof m.visible,'boolean',m.name+' needs a boolean visibility flag');
    if(m.isMesh)geometry(m.geometry);
  });
  model.root.traverseVisible(m=>{
    if(!m.isMesh)return;
    const g=m.geometry;
    assert.ok(g?.attributes.position?.count,'Unexpected empty '+m.name);
    assert.ok(m.matrixWorld.elements.every(finite),m.name);
    const count=min(g.index.count,g.drawRange.count);
    if(!count)return;
    all.push(m);(map[m.name] ||= []).push(m);
    draw++;tri+=count/3;
  });
  assert.equal(map.Sneaker?.length,2);
  assert.equal(map.Deltoid?.length,2);
  assert.equal(map.Thigh?.length,2);
  assert.equal((map.Grip?.length||0)+(map.Glove?.length||0),2);
  checks.peakDraws=max(checks.peakDraws,draw);checks.peakTriangles=max(checks.peakTriangles,tri);
  checks.frames++;
  assert.ok(draw<=44,'Draw cap '+draw);
  return map;
}
function pose(map) {
  return ['Grip','Glove','Sneaker','Wrist','Singlet'].flatMap(n=>(map[n]||[]).flatMap(o=>o.matrixWorld.elements.slice(12,15).map(x=>x.toFixed(3)))).join('|');
}
for(let id=0;id<3;id++){
  const m=createAthlete(id),v=new T.Vector3();
  const beginner=inspect(m,{skin:0,step:0,growth:0,weapon:0});
  assert.equal(beginner.Level,undefined,'Unwanted reward aura on the first frame');
  assert.equal(beginner['Sparring gloves'],undefined);
  assert.equal(beginner.Crest,undefined);
  assert.equal(beginner['Sparring gloves'],undefined);
  assert.equal(beginner.Sparks,undefined);
  assert.equal(beginner.Cape,undefined);
  const tap=inspect(m,{skin:0,step:0,weapon:0,attack:.47,source:'tap',action:'punch'});
  assert.equal(tap['Sparring gloves']?.length,2);
  const swatches=new Set();
  for(let palette=0;palette<6;palette++){
    const a=inspect(m,{skin:0,step:0,palette,growth:0,weapon:-1});
    swatches.add(a.Singlet[0].geometry.attributes.color.array.slice(0,3).join(','));
  }
  assert.equal(swatches.size,6);
  m.root.position.set(.03,0,-.17);m.root.rotation.y=.91;
  for(let k=0;k<=8;k++){
    const p={skin:k,weapon:-1,step:0,growth:0,action:'idle'};
    const base=inspect(m,p);
    const idle=pose(base);
    if(k>=6)assert.equal(base.Cape?.length,1);
    else assert.equal(base.Cape,undefined);
    assert.equal(base.Sparks,undefined);
    if(k!==8)for(const foot of base.Sneaker){assert.ok(abs(ground(foot))<.0001);checks.stableFeet++}
    const moving=inspect(m,{...p,action:'run',speed:1});
    assert.notEqual(pose(moving),idle);
    const held=inspect(m,{...p,pull:1});
    // Both hands grasp during the failed pull. Thor lifts with his lead only.
    for(const hand of (k>=7?held.Grip.slice(1):held.Grip)){
      const world=hand.getWorldPosition(v);
      m.root.worldToLocal(world);
      assert.ok(abs(world.z-.6)<1e-5&&abs(abs(world.x)-.048)<1e-5&&abs(abs(world.y-1.15)-.061)<1e-5);
      checks.lockedHands++;
    }
    for(const level of [0,1,2,3,4,5,6,7,8,9,10]){
      const map=inspect(m,{...p,step:level,action:'walk'},.32,.016);
      if(level>=2)assert.equal(map.Gauntlet?.length,2);
      if(level>=3)assert.equal(map.Streak?.length,2);
      if(level>=4)assert.equal(map.Shoulder?.length,2);
      if(level>=5)assert.equal(map.Crest?.length,1);
      if(level>=7)assert.ok(map['Companion crest']);
      if(level>=9)assert.ok(map.Spiral);
      if(level>=10)assert.ok(map['Rune disc']);
    }
    for(const g of [0,1]){
      const state={...p,growth:g,step:10};
      const off=inspect(m,{...state,action:'run',aura:false});
      for(const effect of ['Sparks','Spiral','Rune disc','Impulse','Streak','Echo'])assert.equal(off[effect],undefined);
      for(const action of ['walk','run','win','lose','curl','barbell','squat','duel','punch','rebirth']){
        for(const phase of [0,.16,.46,.74,.98]){
          const a=inspect(m,{...state,action,phase,tier:4},.72,.016);
          if(action==='curl'||action==='duel'){
            for(const weight of a.Dumbbell){
              assert.ok(a.Grip.some(hand=>weight.position.distanceTo(hand.position)<1e-6));
              checks.lockedHands++;
            }
          }
          if(action==='barbell'||action==='squat'){
            const bar=a.Bar[0];
            for(const hand of a.Grip) {
              assert.ok(abs(hand.position.y-bar.position.y)<.00001);
              assert.ok(abs(hand.position.z-bar.position.z)<.00001);checks.lockedHands++;
            }
          }
          if(action==='punch'&&phase===.46){
            const one=m.punchPoint(vectors[0],true),two=m.punchPoint(vectors[1],false);
            assert.ok(one.distanceTo(two)<.0001,'peak hit diverged '+one.distanceTo(two));
            checks.punchTargets++;
          }
        }
      }
      for(const v of [.001,.24,.509,.822,.99]){
        inspect(m,{...state,form:k,ascend:v,strike:k===8?v:0},v,.016);
        inspect(m,{...state,cast:v},v,.016);
        inspect(m,{...state,jump:v},v,.016);
      }
    }
  }
  if(id===0){
    for(let i=0;i<32;i++){
      const poses=new Set();
      for(const phase of [.05,.234,.489,.721,.995]){
        const p={action:names[i%4],stage:i>>2,training:i%4,skin:i>>2,weapon:-1,phase,growth:1,step:8};
        assert.equal(exercise(p),i);
        assert.equal(activity({...p,tread:true},i),'run');
        const map=inspect(m,p,phase,0);
        poses.add(pose(map));
      }
      assert.ok(poses.size>=3,'static station '+i);
      checks.studiedStations++;
    }
    for(let w=0;w<16;w++){
      for(let grade=0;grade<4;grade++){
        const poses=new Set();
        for(const v of [0,.19,.477,.68,.827,.99]){
          const map=inspect(m,{skin:1+(w>>1),weapon:w,weaponTier:grade,attack:v,step:10,charged:true,growth:1},v,.016);
          poses.add(pose(map));
        }
        assert.ok(poses.size>=5,'static attack '+w);checks.poses++;
      }
    }
  }
  m.dispose();assert.equal(m.root.children.length,0);
}
assert.equal(avatarPalettes.length,6);
const events=new Map(),attr=new Map();
const canvas={clientWidth:360,clientHeight:255,style:{touchAction:''},ownerDocument:null,
  getAttribute:k=>attr.get(k),setAttribute:(k,v)=>attr.set(k,v),removeAttribute:k=>attr.delete(k),
  addEventListener:(k,fn)=>events.set(k,fn),removeEventListener:k=>events.delete(k)};
let count=-1,frames=0;
const renderer={setPixelRatio(){},setSize(){},setClearColor(){},render(scene,camera){
  assert.ok(camera.right>0&&camera.left<0);
  count=scene.children.filter(m=>m.isGroup).length;frames++;
}};
const viewer=createAvatarViewer(canvas,{renderer,reduced:true});
viewer.set({skin:2});assert.equal(count,1);
viewer.set({skin:8},{skin:7});assert.equal(count,2);
const start=viewer.angle();
events.get('pointerdown')({isPrimary:true,button:0,pointerId:1,clientX:104,clientY:122});
events.get('pointermove')({pointerId:1,clientX:187,clientY:124});
assert.notEqual(viewer.angle(),start);
events.get('pointerup')({pointerId:1});
events.get('keydown')({key:'Home',preventDefault(){},stopPropagation(){}});
assert.equal(viewer.angle(),0);
viewer.set(0);assert.equal(count,1);
viewer.dispose();assert.equal(events.size,0);
T.BufferGeometry.prototype.dispose=oldDispose;
assert.equal(unreleased.size,0,'visible or switched geometries left undisposed');
checks.wardrobeFrames=frames;
console.log(JSON.stringify(checks));
