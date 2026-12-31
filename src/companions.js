import * as T from '../vendor/three.module.min.js';
import {validCode, traits, makePet, freePet} from './companion-kit.js';
import {sparks} from './companion-sparks.js';
import {hatch} from './companion-hatch.js';

const {sin,cos,min,max,abs,PI}=Math, TAU=2*PI;
const unit=n=>min(1,max(0,n));
const safe=n=>Number.isFinite(n)?n:0;

export function createHatch(scene){return hatch(scene)}

export function createCompanions() {
  const root=new T.Group();
  root.name='Companions';
  const slots=[null,null,null], lights=sparks(root,42);
  const anchors=[{},{},{}], visible=[];
  let closed=false, running=0, lane=0, empty=true;
  function drop(i){
    freePet(slots[i]);
    slots[i]=null;
  }
  // An arc of light travels from a pet to the owner's chest. Seven rising
  // facets accompany the spiral in the second half of a transformation.
  function energy(i,participants,m,t,hit,ascend,combo,light) {
    const {x,y,z}=m.position;
    if(m.userData.code>64){
      const theta=t*2.35+i*2.1,r=.284;
      for(let j=0;j<2;j++){
        const f=theta+j*PI;
        lights.star(x+r*cos(f),y+.062+.137*sin(2*f+j),z+r*sin(f),
          .037+.023*sin(t*5+j*3),f*.35,j?light:0xffe379);
      }
    }
    if(ascend>0 && ascend<1){
      for(let j=i;j<7;j+=participants){
        const h=unit((ascend-.06-.019*j)/.83),f=j*TAU/7+TAU*h;
        const rad=sin(PI*h),u=(1-h)*(1-h);
        const size=.094*rad;
        lights.put(x*u+cos(f)*rad*.74,y*u+(1-u)*1.48+rad*.97,z*u+sin(f)*rad*.74,
          size*.49,size,size*.49,-f, j%2?light:0xffdb45);
      }
    }
    if((!hit || combo<2) && !ascend)return;
    const time=ascend?ascend*3:1-hit;
    for(let j=0;j<4;j++){
      const u=unit((ascend?time%1:time)*1.24-j*.069);
      const envelope=sin(PI*u);
      const size=(.052-.008*j)*envelope*(ascend?1.38:.79);
      lights.put(x*(1-u),y*(1-u)+u*1.08+envelope*(ascend?.48:.23),z*(1-u),
        size,size*1.29,size,-.32+u*2,j%2?0xffefa8:light);
    }
  }
  function update(s={},t=0,dt=0){
    if(closed)return;
    t=safe(t);
    const pets=s.pets||[], yaw=safe(s.yaw), hit=unit(safe(s.hit)), combo=max(0,safe(s.combo));
    const a=unit(safe(s.ascend)), boost=unit(combo/18), rise=sin(a*PI);
    const quiet=!!s.hiddenFX;
    const participants=Number(validCode(pets[0]))+Number(validCode(pets[1]))+Number(validCode(pets[2]));
    // Leave the jump corridor immediately, then ease back when the run ends.
    const blend=empty||dt<=0?1:1-Math.exp(-11*min(.25,safe(dt)));
    // Multiplayer interpolation makes the speed approach zero without
    // ever reaching it exactly. Do not strand stationary pets mid-turn.
    const moving=typeof s.run==='number'?s.run>.055:!!s.run;
    running+=((moving||s.track?1:0)-running)*blend;
    lane=s.track?1:lane*(1-blend);
    visible.length=0;
    lights.begin();
    for(let i=0;i<3;i++){
      const code=pets[i];
      let m=slots[i];
      if(m&&code!==m.userData.code){drop(i);m=null}
      if(!validCode(code))continue;
      if(!m){
        m=slots[i]=makePet(code);
        root.add(m);
      }
      const id=code&63, data=traits(code),beat=t*(3.28+id*.058)+i*2.35+id*.53;
      const gait=t*data[2]+i*1.88, side=i===1?1:-1, rear=i===2;
      const bob=(id===8||id===30)?abs(sin(beat))*1.5-.55:sin(beat);
      const bank=id===9||id===29||id===48?.26*sin(gait):id===7?.31*cos(beat*.68):
        id===6||id===45?.19*sin(beat*2):id===22?.21*sin(gait):0;
      const nod=id===1?.12*abs(cos(beat)):id===11||id===18?-.18*hit:id===10||id===36?.09*sin(gait):0;
      const sway=quiet?.012:.057;
      const bounce=hit*((id===3||id===36?.09:.146)+.076*boost)+.089*boost*sin(hit*PI);
      // On a portrait screen a wide third flank is outside the camera.
      // Stagger the rear pet in depth and lift both leaders above its tag.
      // Keep the side offset steady even when a rep lands during a jump.
      const free=1-lane;
      const flank=(rear?.42:1.052+.155*running)*free+(rear?1.254:1.388)*lane;
      const behind=((rear?1.757+.212*running:.56+.494*running)+hit*.12)*free+(rear?2.45:.86)*lane;
      const x=side*flank+sway*sin(beat*.65),z=-behind+sway*cos(beat);
      const theta=yaw+(quiet?0:TAU*a*free),d=1+(.168*rise+.074*hit)*free;
      const hover=(rear?.54:.861)+.085*running+(rear?-.107:.474)*lane;
      const altitude=hover+data[3]*bob*(quiet?.25:1)+bounce+rise*(1.46+i*.24);
      m.position.set(d*(cos(theta)*x+sin(theta)*z),altitude,d*(cos(theta)*z-sin(theta)*x));
      // Idle pets look back towards the trailing camera. Running pets bank
      // towards their player, then face down the track.
      const face=side*(PI*(1-running)+.25+.085*sin(beat*.64));
      m.rotation.set(.05*cos(beat)-.21*hit+nod-.135*running,theta+face+bank,
        .065*sin(beat)+side*(.21*hit+.25*rise+.16*boost*sin(hit*TAU)),'YXZ');
      const scale=(code>64?.654:.611)*((1+.09*hit+.075*rise)*free+(.845+.015*hit)*lane);
      m.scale.setScalar(scale);
      m.morphTargetInfluences[0]=.5+(quiet?.127:.5)*sin(gait+hit*1.3);
      const blink=(t+id*.63+i*.94)%3.78;
      m.morphTargetInfluences[1]=max(0,1-abs(blink-.079)/.078);
      if(!quiet)energy(visible.length,participants,m,t,hit,a,combo,data[4]);
      const mark=anchors[i];
      mark.code=code;mark.x=m.position.x;mark.z=m.position.z;
      // Upper support plane for the YXZ pose, including raised wings.
      const box=m.geometry.boundingBox, rx=m.rotation.x,rz=m.rotation.z;
      const edgeX=rz>0?box.max.x:box.min.x,edgeZ=rx>0?box.min.z:box.max.z;
      const top=cos(rx)*(box.max.y*cos(rz)+edgeX*sin(rz))-edgeZ*sin(rx);
      mark.y=altitude+scale*top+.156-(rear?.069*lane:0);
      visible.push(mark);
    }
    empty=visible.length===0;
    lights.end();
  }
  function dispose(){
    if(closed)return;
    closed=true;
    for(let i=0;i<3;i++)drop(i);
    lights.dispose();visible.length=0;
  }
  // Ephemeral local coordinates in input order. Reuse across frames so the
  // label projection code never has to allocate vectors or inspect meshes.
  return {root,update,dispose,labels:()=>visible};
}
