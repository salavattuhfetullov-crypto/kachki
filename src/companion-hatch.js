import * as T from '../vendor/three.module.min.js';
import {validCode, traits, makePet, freePet} from './companion-kit.js';
import {sparks} from './companion-sparks.js';

const {sin,cos,min,max,PI}=Math, TAU=2*PI;
const unit=v=>max(0,min(1,v));
const smooth=t=>t*t*(3-2*t);
const part=(t,a,b)=>unit((t-a)/(b-a));
const gold=0xffbd20, white=0xfff9cd;

// Both halves share the same sawtooth seam. Colour bands, inset diamonds,
// metallic lips and the enamel shell are all part of two indexed surfaces.
function shell(top,code){
  const n=24, [coat,trim,,,light]=traits(code);
  const c=x=>new T.Color(x);
  const ivory=c(0xfffaf0).lerp(c(coat),.16), tint=c(coat).lerp(c(white),.19);
  const dark=c(trim), goldBand=c(gold), rim=c(0xffee8d), shine=c(light);
  const shine2=code>64?c(0xffb534):c(coat);
  const pos=[],col=[],nor=[],ix=[];
  function at(i,j){
    const theta=i*TAU/n;
    const seam=i%2?.103:-.056-(i%3)*.035;
    const y=top?[seam,seam+.033,seam+.065,.214,.369,.491,.525,.578,.709,.836,.944,1][j]
      :[-1,-.931,-.796,-.722,-.669,-.603,-.548,-.439,-.331,seam-.073,seam-.036,seam][j];
    const radius=.455*Math.sqrt(max(0,1-y*y))*(1-.18*y);
    const rimAdd=(top?(j===1||j===6):(j===4||j===10))?.016:0;
    const r=radius+rimAdd, thetaX=sin(theta),thetaZ=cos(theta);
    pos.push(thetaX*r,.619*y,thetaZ*r);
    const ny=.455/.619*(y+.18-.36*y*y);
    const radial=Math.sqrt(max(0,1-y*y)),inv=1/Math.hypot(ny,radial);
    nor.push(thetaX*radial*inv,ny*inv,thetaZ*radial*inv);
    const pattern=i%4;
    let color;
    if(top){
      color=j===0?dark:j===1?rim:j===2?goldBand:j===3?tint:
        j===4?(pattern===0?shine:ivory):j===5?ivory:j===6?goldBand:
        j===7?rim:j===8?(pattern===2?shine2:ivory):j===9?tint:shine2;
    }else{
      color=j<2?dark:j===2?shine2:j===3?ivory:j===4?rim:j===5?goldBand:
        j===6?dark:j===7?(pattern===0?shine:shine2):j===8?tint:j===9?ivory:j===10?rim:dark;
    }
    col.push(color.r,color.g,color.b);
    if(j){
      const a=n*j+i,b=n*j+(i+1)%n;
      if(j!==1||top)ix.push(a-n,b-n,b);
      if(j!==11||!top)ix.push(a-n,b,a);
    }
  }
  for(let j=0;j<=11;j++)for(let i=0;i<n;i++)at(i,j);
  const g=new T.BufferGeometry();
  g.setIndex(ix);
  for(const [key,arr] of [['position',pos],['normal',nor],['color',col]])
    g.setAttribute(key,new T.Float32BufferAttribute(arr,3));
  g.computeBoundingSphere();
  return g;
}

export function hatch(scene){
  const root=new T.Group();
  root.name='Companion hatch';
  root.visible=false;
  scene.add(root);
  const shellMat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  const ground=new T.Mesh(new T.CircleGeometry(1,28),new T.MeshBasicMaterial({
    color:0x101947,transparent:true,opacity:.32,depthWrite:false
  }));
  const ring=new T.Mesh(new T.RingGeometry(.939,1,44),new T.MeshBasicMaterial({
    color:gold,transparent:true,depthWrite:false,toneMapped:false,side:T.DoubleSide
  }));
  ground.rotation.x=ring.rotation.x=-PI*.5;
  ground.position.y=.018;
  ring.position.y=.027;
  root.add(ground,ring);
  const shine=sparks(root,56);
  const cameraPos=new T.Vector3();
  let top,bottom,pet=null,code=0,light=gold,spin=0,closed=false;
  let lastProgress=-1;
  let capSlide=0,capTurn=0;
  // Face the real camera even when the player opens an egg after turning.
  // The yaw is local to this display; nothing is changed on the game camera.
  function lookAtPlayer(renderer,owner,camera) {
    cameraPos.setFromMatrixPosition(camera.matrixWorld);
    root.worldToLocal(cameraPos);
    this.rotation.y=Math.atan2(cameraPos.x-this.position.x,cameraPos.z-this.position.z)+spin;
    this.updateMatrixWorld(true);
  }
  // Keep the cap to the side in every viewing direction. An orbiting
  // camera must not put a flying piece of shell in front of the reveal.
  function capPose(theta) {
    const c=cos(theta),s=sin(theta);
    top.position.x=capSlide*(c-.22*s);
    top.position.z=capSlide*(-s-.22*c);
    top.rotation.y=capTurn+theta;
  }
  function lookAside(renderer,owner,camera) {
    if(capSlide===0)return;
    cameraPos.setFromMatrixPosition(camera.matrixWorld);
    root.worldToLocal(cameraPos);
    capPose(Math.atan2(cameraPos.x,cameraPos.z));
    top.updateMatrixWorld(true);
  }
  function release(){
    freePet(pet);
    pet=null;
    for(const half of [bottom,top]){
      if(!half)continue;
      half.removeFromParent();
      half.geometry.dispose();
    }
  }
  function choose(next){
    release();code=next;
    light=traits(code)[4];
    top=new T.Mesh(shell(true,code),shellMat);
    bottom=new T.Mesh(shell(false,code),shellMat);
    top.onBeforeRender=lookAside;
    top.name='Top shell'; bottom.name='Bottom shell';
    pet=makePet(code);
    pet.onBeforeRender=lookAtPlayer;
    root.add(top,bottom,pet);
  }
  // The sequence is a pure function of progress, including when seeking,
  // skipping frames, or starting the next egg in a triple opening.
  function update(progress,x,z,next){
    if(closed)return;
    if(!validCode(next)){root.visible=false;return}
    if(next!==code){choose(next);lastProgress=-1}
    root.visible=true;
    root.position.set(Number.isFinite(x)?x:0,0,Number.isFinite(z)?z:0);
    const p=unit(Number.isFinite(progress)?progress:0);
    // The last pose can stay on screen while the user decides to equip.
    // Camera-facing callbacks remain active, without uploading FX again.
    if(p===lastProgress)return;
    lastProgress=p;
    const bounce=part(p,0,.427)*3, step=min(2,Math.floor(bounce)), beat=bounce-step;
    const air=4*beat*(1-beat), height=(.178+step*.126)*air;
    const squash=sin(beat*PI)*(2*air-1);
    const rattle=(step%2?-1:1)*(.107+step*.036)*sin(TAU*beat);
    const open=part(p,.427,.778), fly=4*open*(1-open);
    const side=1-.079*squash, yscale=1+.157*squash;
    const shrink=1-smooth(part(p,.556,.734));
    const cap=1-smooth(part(p,.613,.778));
    bottom.visible=shrink>0; top.visible=cap>0;
    bottom.scale.set(side*shrink,yscale*shrink,side*shrink);
    top.scale.set(side*cap,yscale*cap,side*cap);
    bottom.position.set(-.186*open,.624*yscale*shrink+height+.116*fly,0);
    capSlide=1.07*(1-(1-open)**3);
    capTurn=.46*bounce+.83*open;
    top.position.y=.624*yscale+height+fly*1.325;
    bottom.rotation.set(.072*air,.46*bounce,rattle-.43*open,'YXZ');
    top.rotation.set(.072*air+open*2.9,capTurn,rattle-4.1*open,'YXZ');
    capPose(0);

    const launch=part(p,.453,.764), shown=smooth(part(p,.457,.578));
    pet.visible=shown>0;
    const jump=4*launch*(1-launch);
    const pose=part(p,.764,1);
    const size=.953*shown*(1+.152*sin(launch*PI)+.042*sin(TAU*pose));
    pet.scale.setScalar(size);
    pet.position.set(-.093*jump,.424+.469*shown+.809*jump+.049*sin(TAU*pose),.037+.083*jump);
    spin=-.58*(1-shown)+.209*sin(pose*TAU);
    pet.rotation.set(-.125*jump,spin,-.214*sin(launch*TAU)+.081*sin(pose*TAU));
    pet.morphTargetInfluences[0]=.5+.5*sin(p*traits(code)[2]*2.4);
    pet.morphTargetInfluences[1]=max(0,1-Math.abs(p-.803)/.021);

    ground.scale.setScalar(.469-.29*height+.047*shown);
    ground.material.opacity=.295-.14*jump;
    const wave=part(p,.419,.889);
    ring.visible=p<.889;
    ring.material.color.setHex(p<.419?gold:light);
    ring.material.opacity=(.447+.483*air)*(1-wave*wave);
    ring.scale.setScalar(.484+.158*air+1.316*(1-(1-wave)**3));

    shine.begin();
    if(p<.462){
      for(let j=0;j<6;j++){
        const a=TAU*j/6-.47*bounce;
        shine.star(.539*sin(a),.404+height+.159*cos(a+p*11),.539*cos(a),
          .014+.042*air,p*6+j,j%2?gold:light);
      }
    }
    if(p>.418&&p<.913){
      for(let j=0;j<24;j++){
        const k=part(p,.418+.013*(j%4),.757+.038*(j%5));
        const a=j*2.399963, r=.293+(.568+.203*(j%4))*k*(2-k);
        const y=.547*(1-k)+(1.103+.226*(j%6))*4*k*(1-k);
        const size=(j%3===0?.103:.068)*sin(PI*k);
        if(j%3===0)shine.star(r*sin(a),y,r*cos(a),size,a+k*3,light);
        else shine.put(r*sin(a),y,r*cos(a),size*.55,size*1.51,size*.44,a+6*k,j%2?white:gold);
      }
    }
    if(shown>0){
      for(let j=0;j<6;j++){
        const a=j*TAU/6+p*4,h=(p*2.1+j/6)%1;
        shine.star(.793*cos(a),.358+1.256*h,.74*sin(a),.082*shown*sin(PI*h),p*3+a,j%2?gold:light);
      }
    }
    shine.end();
  }
  function dispose(){
    if(closed)return;
    closed=true;root.removeFromParent();
    release();shine.dispose();
    ground.geometry.dispose();ring.geometry.dispose();
    ground.material.dispose();ring.material.dispose();shellMat.dispose();
    root.clear();
  }
  return {update,dispose};
}
