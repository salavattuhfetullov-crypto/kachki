// Dynamic equipment only. The hall module owns all stationary structures.
// IDs are world*4 + local station. All hand contact points are calculated in
// the same local frame as the item and then passed into the two-bone arm IK.
import * as T from '../vendor/three.module.min.js';
import {sign,points,line,circle,plate,disk,ring,turn,mirror,rod,gem} from './avatar-parts.js';
import {hammerShape} from './avatar-weapons.js';
const {PI,min,max,sin,cos,abs}=Math, TAU=2*PI;
const amber=0xffc333,gold=0xf59a1b,copper=0xb65a29,ember=0xff5625;
const metal=0x94abc4,light=0xe6fcff,slate=0x3f506c,iron=0x232e48,black=0x0e1728;
const tan=0xf7c57a,oak=0xb16a36,walnut=0x713720,ice=0x6aebff,orchid=0xcd6bff;
const clamp=t=>max(0,min(1,t));
function ease(t,a,b){const x=clamp((t-a)/(b-a));return x*x*(3-2*x)}
const pulse=(t,a,b,c,d)=>ease(t,a,b)*(1-ease(t,c,d));
const stations=[
  'Dumbbells','Bag','Bar','Squats',
  'Climbing rope','Chin-up bar','Sled grips','Crate',
  'Battle ropes','Box jump','Cable grip','Sparring',
  'Treadmill','Rail press','Oar','Magnetic gloves',
  'Tyre','Boulder','Deadlift','Crossbeam',
  'Balance','Portal wheel','Slab','Reflex',
  'Chain pull','Forge mallet','Pillar','Charge',
  'Rune wheel','Hammer return','Celestial vault','Deflection'
];
const exerciseNames=['curl','punch','barbell','squat'];
function worldOf(p){return p.retro?0:max(0,min(7,(p.world??p.stage??0)|0))}
export function exercise(p){
  if(p.tread||p.training==null||p.training<0||p.training>3)return -1;
  if(!exerciseNames.includes(p.action)&&p.action!=='training'&&p.action!=='train'&&p.action!=='workout'&&p.action!=='run')return -1;
  return worldOf(p)*4+(p.training|0);
}
export function activity(p,id) {
  if(p.tread||id===12)return 'run';
  if(id<0&&p.action==='punch'&&(p.attack>0||p.source==='tap'&&p.weapon!=null))return 'tap';
  if(id<0)return p.action||'idle';
  if(id<4)return exerciseNames[id];
  if(id===11)return 'punch';
  return 'station';
}
function barShape(b,id){
  const r=id===10?.592:.723;
  rod(b,[-r,0,0],[r,0,0],.035,metal,12);
  for(const s of [-1,1]){
    rod(b,[s*.279,0,0],[s*.531,0,0],.048,iron);
    rod(b,[s*.519,0,0],[s*.562,0,0],.053,id===10?orchid:amber);
    if(id===10)rod(b,[0,0,0],[s*.189,.121,0],.017,slate);
    if(id===13||id===18){
      b.box(iron,s*.652,0,0,.172,.315,.302,.038);
      b.box(id===13?ice:ember,s*.708,0,0,.052,.341,.324,.017);
      b.box(slate,s*.589,0,0,.052,.306,.32,.017);
      b.box(id===13?ice:amber,s*.651,0,.155,.091,.109,.024,.01);
    }
  }
  if(id===10)rod(b,[0,0,0],[0,.679,0],.017,metal);
  if(id===14){
    b.box(slate,0,0,.091,.116,.116,.282,.024);
    rod(b,[0,0,.231],[0,0,.826],.018,metal);
  }
}
function worldSphere(b,k) {
  const globe=k===30,r=globe?.369:.245;
  const col=globe?0x293d81:0x1558ae;
  const rings=[];
  for(let i=0;i<9;i++){
    const a=PI*(i/8-.5),w=max(.001,cos(a)*r);
    rings.push([r*sin(a),w,w,i%3===0?0x244eb2:col]);
  }
  b.profile(rings,12,1,.4);
  for(let j=0;j<3;j++){
    const i=b.p.length;
    ring(b,0,0,.018,r+.023,.031,.034,j?ice:amber,metal,22);
    turn(b,i,0,0,0,j*1.04,j===1?.691:-.18,0);
  }
  if(globe)sign(b,8,0,0,r+.011,.26,amber);
  else sign(b,7,0,0,r+.011,.247,ice);
}
function gear(b,id,s){
  switch(id){
    case 4:
      b.profile([[-.761,.044,.044,oak],[.936,.044,.044,tan]],10);
      for(let j=0;j<=12;j++)b.box(tan,0,-.726+j*.129,0,.098,.049,.097,.017,0,.48,-.348);
      for(const d of [-1,1])b.box(walnut,0,d*.749,0,.13,.099,.136,.021);
      break;
    case 5:case 10:case 13:case 14:case 18:barShape(b,id);break;
    case 6:
      for(const d of [-1,1]){
        b.box(iron,d*.381,-.135,0,.073,.656,.077,.022);
        b.box(walnut,d*.381,.012,0,.113,.256,.11,.015);
        b.box(metal,d*.381,-.143,0,.13,.063,.113,.015);
        b.box(amber,d*.381,-.362,.086,.085,.077,.246,.013);
      }
      b.box(slate,0,-.365,.179,.819,.099,.097,.017);
      break;
    case 7:
      b.box(oak,0,0,0,.548,.469,.403,.029);
      for(const d of [-1,1]){
        b.box(tan,0,d*.201,0,.641,.081,.442,.011);
        b.box(walnut,d*.269,0,0,.069,.389,.439,.009);
        b.box(iron,d*.301,0,0,.106,.183,.09,.024);
        b.box(gold,d*.301,.093,.017,.106,.049,.103,.011);
        line(b,-.227,d*.166,.227,-d*.166,.21,.062,tan);
      }
      break;
    case 8:
      // A low-resolution hose deformed continuously by the alternating arms.
      b.profile(Array.from({length:17},(_,j)=>[j/16,.039,.039,j%2?oak:tan]),7);
      break;
    case 15:
      b.box(iron,0,-.007,.004,.277,.26,.267,.059);
      b.box(s>0?0xff5842:0x45bcff,0,-.047,.07,.309,.139,.227,.028);
      disk(b,0,0,.184,.161,.117,slate,metal);
      ring(b,0,0,.195,.142,.037,.021,s>0?ember:ice,metal,14);
      disk(b,0,0,.191,.083,.012,black);
      break;
    case 16:{
      const i=b.p.length;
      ring(b,0,0,.149,.458,.171,.298,iron,black,20);
      for(let j=0;j<18;j++){
        const a=TAU*j/18;
        b.box(0x263346,.459*sin(a),.459*cos(a),0,.131,.047,.297,0,.073,0,-a);
      }
      for(const d of [-1,1]){
        const j=b.p.length;
        circle(b,0,0,.151,.426,.068,black,20);
        circle(b,0,0,.155,.409,.016,amber,16,PI*.48,.521);
        if(d<0)mirror(b,j);
      }
      turn(b,i,0,0,0,0,-PI/2);break;
    }
    case 17:
      b.profile([[-.263,.187,.158,0x645343],[0,.301,.252,0x826850,.037],
        [.172,.283,.239,0x9a866a],[.291,.151,.138,0xb4a38c]],8,.782,.021);
      for(let j=0;j<5;j++)b.box(j%2?0x98846a:0x897461,.218*sin(j*1.403),.162-.051*j,.193*cos(j*1.403),.196,.177,.169,.039,.123*j,.265*j,.263*j);
      break;
    case 19:
      b.box(slate,0,.117,0,1.581,.177,.231,.019);
      b.box(iron,0,.127,.108,1.49,.082,.021);
      b.box(ember,0,.128,.122,.668,.037,.012);
      for(const d of [-1,1]){
        b.box(metal,.708*d,.122,0,.097,.239,.253,.023);
        b.box(amber,.411*d,.029,0,.173,.059,.236,.014);
      }
      break;
    case 21: case 28: {
      const col=id===21?orchid:gold;
      ring(b,0,0,.044,.389,.071,.089,id===21?0x472366:slate,metal,22);
      ring(b,0,0,.057,.379,.014,.013,col,slate,24);
      disk(b,0,0,.049,.11,.079,iron,metal);
      for(let j=0;j<8;j++){
        const a=TAU*j/8,x=sin(a)*.31,y=cos(a)*.31;
        if(j%2===0)rod(b,[0,0,0],[x,y,0],.023,metal);
        const r=id===28?.261:.347;
        b.emblem(points(4,sin(a)*r,cos(a)*r,.028,.041,a),.063,col);
        if(id===28)sign(b,j+1,x*.795,y*.795,.072,.089,ice);
      }
      sign(b,id===28?8:6,0,0,.059,.141,col);break;
    }
    case 22:
      b.box(0x5d5576,0,0,0,.531,.476,.213,.023);
      b.box(0x392b5e,0,0,.11,.411,.367,.046,.026);
      ring(b,0,0,.137,.161,.018,.026,orchid,metal,9);
      sign(b,6,0,0,.141,.201,light);
      for(const d of [-1,1])b.box(gold,.248*d,0,.041,.046,.442,.163,.012);
      break;
    case 24:
      for(let j=0;j<11;j++){
        const start=b.p.length;
        ring(b,0,0,.024,.091,.032,.048,j%3?slate:metal,iron,9);
        turn(b,start,0,-.47+j*.115,0,j%2?PI/2:0);
      }
      break;
    case 25:case 29:hammerShape(b,id===29);break;
    case 26:
      b.profile([[-.561,.218,.221,slate],[-.48,.222,.228,gold],[-.429,.236,.239,metal],
        [-.39,.18,.18,0x86939e],[.398,.18,.18,metal],[.447,.252,.252,amber],
        [.497,.233,.233,slate],[.589,.221,.221,slate]],9,.83,.117);
      for(let j=0;j<6;j++)b.box(slate,.18*sin(j*PI/3),0,.18*cos(j*PI/3),.041,.771,.03,0,0,j*PI/3);
      sign(b,7,0,.093,.204,.207,ice);break;
    case 27:case 30:worldSphere(b,id);break;
    case 31:
      ring(b,0,0,.151,.138,.021,.029,metal,slate,7);
      sign(b,8,0,0,.154,.193,amber);
      for(let j=0;j<4;j++)rod(b,[.047*s,.084*j,.087+j*.051],[-s*.076,.084*(j+1),.138+j*.056],.011,ice,5);
      break;
  }
}

const pairProps=[8,15,31];
const nilProps=[9,20,23];
const noStation=(id)=>id<4||id===11||id===12;
export function createTraining({rig,trunk,limbs,part,owned,metal:material}){
  let key=-1,objects=[],time=0,p=0,work=0,slow=0,h=0,charge=0,release=0,wave=0,speed=0,clock=0,landing=0;
  let x=0,y=0,z=0,rx=0,ry=0,rz=0,width=0,dy=0,dz=0,lift=0,active=false;
  const frame=new T.Object3D(),hand=new T.Vector3(),inv=new T.Quaternion(),tmp=new T.Vector3();
  const shape=(id,s)=>{
    const mesh=part(trunk,stations[id],b=>gear(b,id,s),material);
    if(id===8){
      mesh.userData.rest=mesh.geometry.attributes.position.array.slice();
      mesh.frustumCulled=false;
    }
    objects.push(mesh);
  };
  function reset(){
    for(const obj of objects){
      obj.removeFromParent();if(owned.delete(obj.geometry))obj.geometry.dispose();
    }
    objects=[];
  }
  function begin(id,phase,t,g,reduced){
    active=!noStation(id);
    if(!active){for(const obj of objects)obj.visible=false;return 0}
    if(key!==id){
      reset();key=id;
      if(!nilProps.includes(id)){
        if(pairProps.includes(id))shape(id,-1);
        shape(id,1);
      }
    }
    for(const obj of objects)obj.visible=true;
    p=phase;clock=reduced?0:t;speed=g;
    work=pulse(p,0,.461,.529,1);
    slow=pulse(p,.081,.579,.662,.989);
    charge=pulse(p,0,.186,.214,.433);
    release=pulse(p,.187,.417,.541,.819);
    wave=sin(TAU*p);time=cos(TAU*p);
    landing=pulse(p,.614,.784,.813,.972);
    lift=key===4?.101+.227*work:key===5?.069+.367*work:
      key===9?.464*max(0,sin(PI*clamp((p-.236)/.486))):0;
    return lift;
  }
  function posture(){
    if(!active)return;
    const pos=trunk.position,rot=trunk.rotation;
    switch(key){
      case 4:rot.y+=.191*wave;pos.x+=.044*wave;rot.x-=.145;break;
      case 5:rot.x-=.131*work;pos.z+=.049*work;break;
      case 6:rot.x+=.204+.144*work;pos.y-=.151-.034*work;pos.z+=.089*work;break;
      case 7:rot.x-=.071;pos.y-=.052*wave*wave;rot.z=.035*wave;break;
      case 8:pos.y-=.102+.086*wave*wave;rot.y+=.211*wave;rot.x+=.171;break;
      case 9:pos.y-=.226*charge+.166*landing;rot.x+=.417*charge+.252*landing;break;
      case 10:rot.x-=.11*work;pos.y-=.043*work;break;
      case 13:rot.x-=.133*work;pos.y-=.035*work;break;
      case 14:rot.x+=.347-.55*work;pos.y-=.201;pos.z+=.084-.193*work;break;
      case 15:rot.y-=.283*wave;pos.y-=.064+.069*wave*wave;rot.x=.081;break;
      case 16:pos.y-=.284*(1-work);pos.z-=.141*(1-work);rot.x+=.448*(1-work);break;
      case 17:pos.y-=.273*(1-release);pos.z-=.085*(1-release);rot.x+=.496*(1-release)-.089*release;break;
      case 18:pos.y-=.24*(1-work);pos.z-=.192*(1-work);rot.x+=.48*(1-work)-.068*work;break;
      case 19:case 30:pos.y-=.127*(1-work);rot.z+=sin(clock*26)*.008;break;
      case 20:pos.x=.151;rot.z=.127*wave;break;
      case 21:case 28:rot.z+=.079*wave;rot.y+=.092*wave;break;
      case 22:case 27:pos.y-=.192*(1-work);rot.x+=.207*(1-work);break;
      case 23:rot.y+=.334*wave;pos.x+=.17*wave;pos.y-=.119;break;
      case 24:rot.y-=.152*wave;pos.y-=.096*(1-wave);rot.x=.026-.13*wave;break;
      case 25:rot.x-=.143*charge-.423*release;pos.y-=.209*release;break;
      case 26:pos.y-=.045*wave*wave;rot.y+=.087*wave;break;
      case 29:rot.y+=.271*charge-.314*release;rot.x+=.118*release;break;
      case 31:rot.y-=.263*wave;rot.x-=.12*work;break;
    }
  }
  function foot(leg){
    if(!active)return;
    const s=leg.s;
    if(key===4||key===5||key===9){
      const high=key===9?lift*2:key===4?.65-wave*s*.256:.71;
      leg.ankle.y+=.152*high;
      leg.ankle.z-=.183*high;
      leg.foot.rotation.x+=.529*high;
    }else if(key===6||key===7||key===26) {
      const knee=max(0,wave*s);
      leg.ankle.y+=.112*knee;
      leg.ankle.z+=s*.188*time;
      leg.foot.rotation.x+=.18*knee;
    }else if(key===20&&s<0) {
      leg.ankle.y+=.19+.141*work;
      leg.ankle.z+=.09+.139*wave;
    }else if(key===14){
      leg.ankle.z+=.211;
    }else if(key===16||key===17||key===18||key===24||key===25) {
      leg.ankle.x+=.095*s;
      leg.ankle.z+=.071*s;
    }
    leg.foot.position.copy(leg.ankle);
  }
  function hold(){
    if(!active)return;
    x=0;y=0;z=0;rx=0;ry=0;rz=0;width=.404;dy=dz=0;
    // The local anchor is shared by the prop and both hands. The few world-
    // anchored objects stay fixed while the avatar pulls up or bends down.
    inv.copy(trunk.quaternion).invert();
    function anchor(ax,ay,az){
      tmp.set(ax,ay,az).sub(trunk.position).applyQuaternion(inv);
      x=tmp.x;y=tmp.y;z=tmp.z;
    }
    switch(key){
      case 4:
        anchor(0,1.311,.41);rx=-trunk.rotation.x;ry=-trunk.rotation.y;
        width=.041;break;
      case 5:
        anchor(0,1.862,.343);rx=-trunk.rotation.x;width=.428+.039*speed;break;
      case 6:
        y=.282+.154*work;z=.364+.229*work;rx=-trunk.rotation.x;width=.381;break;
      case 7:
        y=.098+.032*work;z=.468+.058*speed;rz=-trunk.rotation.z*.731;width=.304;break;
      case 10:
        y=1.109-.677*work;z=.381+.045*speed+.047*work;width=.391;break;
      case 13:
        y=.39+.263*work;z=.337+.289*work;width=.429;break;
      case 14:
        y=.211+.052*work;z=.639-.309*work;width=.379;break;
      case 16:{
        const a=PI*.806*work;
        anchor(0,.018+.165*abs(cos(a))+.489*sin(a),.821+.373*work);
        rx=a-trunk.rotation.x;width=.288;dz=-.341;break;
      }
      case 17:
        anchor(0,.313+.982*release,.574+.113*release);width=.278;rx=-.13*release;break;
      case 18:
        anchor(0,.214+.459*work,.379+.025*work);width=.415+.056*speed;rx=-trunk.rotation.x;break;
      case 19:
        y=.869+.244*work;z=.244-.102*work;rz=-trunk.rotation.z;width=.415;break;
      case 21:case 28:
        y=.377;z=.483+.057*speed;rz=(key===28?1.363:.786)*wave;width=.347;break;
      case 22:
        y=-.046+.536*slow;z=.398+.071*speed;width=.281;break;
      case 24:
        y=.484;z=.384;rx=.237;rz=-.159*wave;width=.036;break;
      case 25:
        x=.287;y=.344+.417*charge-.105*release;z=.346-.199*charge+.199*release;
        rx=.114-.713*charge+1.677*release;rz=-.247+.126*release;width=.038;break;
      case 26:
        y=.199+.041*work;z=.482+.047*speed;rz=.069*wave;width=.206;break;
      case 27:
        y=.144+.227*work;z=.469+.041*speed;width=.289;rx=.171;break;
      case 29:
        x=.459;y=.277+.336*charge+.213*release;z=.27-.167*charge+.319*release;
        rz=-.43+.392*release;rx=.246-.79*charge+.723*release;width=0;break;
      case 30:
        y=1.27+.102*work;z=.234;dy=-.204;width=.348;break;
    }
    frame.position.set(x,y,z);frame.rotation.set(rx,ry,rz,'YXZ');
    if(objects.length===1){
      const o=objects[0];
      o.position.copy(frame.position);o.quaternion.copy(frame.quaternion);
      if(key===17){
        const air=sin(PI*ease(p,.432,.767));
        o.position.z+=.791*air;o.position.y+=.576*air;o.rotation.x-=air*1.173;
      }else if(key===29){
        const flight=ease(p,.313,.816),air=sin(PI*flight);
        o.position.z+=1.36*air;o.position.y+=.319*air;o.rotation.x+=TAU*flight;
      }else if(key===30||key===27)o.rotation.y=clock*(key===27?2.16:.731);
    }
  }
  function aim(leg){
    if(!active)return;
    const s=leg.s,q=s>0?1:0,h=leg.target;
    hand.set(s*width,dy,dz);
    if(key===4||key===24)hand.y=.023+s*.212*time-.123*wave;
    if(key===25)hand.y=.08*s;
    if(key===26)hand.y=.177*s;
    h.copy(hand).applyQuaternion(frame.quaternion).add(frame.position);
    if(key===8){
      h.set(s*(.408+.034*speed),.203+s*.269*wave,.427+.094*time);
      const m=objects[q];m.position.copy(h);
      const pos=m.geometry.attributes.position,rest=m.userData.rest;
      const i=pos.array;
      tmp.set(s*.618,.091,1.756).sub(trunk.position).applyQuaternion(inv).sub(h);
      for(let j=0;j<i.length;j+=3){
        const u=rest[j+1];
        // Wave amplitude decays towards the fixed end of the rope.
        i[j]=rest[j]+tmp.x*u;i[j+2]=tmp.z*u;
        i[j+1]=rest[j+2]+tmp.y*u+.138*sin(2*TAU*(u-p))*s*sin(PI*u);
      }
      pos.needsUpdate=true;
    }else if(key===9){
      h.set(s*.438,.036+.793*release,.114-.331*charge+.256*release);
    }else if(key===15){
      const thrust=max(0,wave*s);
      h.set(s*.399,.294+.123*thrust,.319+.36*thrust);
      const m=objects[q];m.position.copy(h);m.rotation.set(0,.18*wave,-.228*wave);
    }else if(key===20)h.set(s*(.906+.144*speed),.332+s*.116*wave,.048);
    else if(key===23)h.set(s*(.433+.233*wave*s),.364+s*.126*time,.312+.331*max(0,wave*s));
    else if(key===29&&s<0)h.set(-.442,.118+.138*charge,.191);
    else if(key===31){
      h.set(s*.437,.693+.203*s*wave,.381+.119*s*time);
      const m=objects[q];m.position.copy(h);m.rotation.set(-.551+.137*s*time,s*.154,-.408*s*wave);
    }
  }
  return {
    begin,posture,foot,hold,aim,get effort(){return active?max(work,charge,release):0},
    get enabled(){return active},dispose:reset
  };
}
