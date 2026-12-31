import {T,PI,TAU,sin,cos,X,Y,Z,ink,rubber,navy,steel,iron,light,chrome,blue,cyan,orange,gold,mint,purple,lilac,
  random,paint,gradient,glow,poly,disk,arc,bar,bolt,kit,plane,release,themes,hex,clamp} from './plaza-forms.js';

// Permanent racks and practice machines. The central 2.8 m stays empty:
// the live weights, gloves, bag and rope follow the avatar's hands.
const hot=[0xffca24,0xff6639,0x3bcbff,0x49efa1],brite=[0xfff778,0xffac82,0x95fbff,0xc0ffb3];
const pads=[0x9d4b14,0x962d27,0x14479a,0x11684f];
const chalk=0xe6fcff,oak=0x9e542d;

function apparatus(m,id,c,shine) {
  const {box,beam,pipe,place,revolve,stone,cyl,gem}=m;
  const tire=(x,y,z,r,axis=Z,b=ink,hub=steel)=>{
    const l=r*.4;
    revolve([x,y,z],axis,12,[
      [-l,.33*r,hub],[-l,.83*r,b],[-l*.71,r,b],[l*.71,r,b],
      [l,.83*r,b],[l,.52*r,ink],[l*1.04,.34*r,hub]
    ]);
  };
  function bar(x,y,z,r,len,color){
    pipe([x-len*.5,y,z],[x+len*.5,y,z],.05,chrome);
    for(const s of [-1,1]){
      const x1=x+s*(len*.5-r*.52);
      revolve([x1,y,z],X,8,[[-r*.49,r*.84,ink],[-r*.32,r,rubber],[r*.24,r,rubber],[r*.39,r*.88,color]]);
    }
  }
  function rack(h=2.69,cross=true){
    for(const s of [-1,1]){
      const x=s*1.58;
      box(x,.214,0,.411,.328,.96,navy,.051);
      box(x,h*.5,0,.186,h,.236,steel,.033);
      box(x,h*.57,-.126,.13,h*.733,.034,c);
      box(x,h,0,.293,.311,.342,c,.037);
    }
    if(cross)box(0,h,0,3.126,.192,.232,chrome,.03);
  }
  function plateStack(x,y,z,r=.371){
    for(let i=0;i<4;i++)cyl(x,y+.133*i,z,r,.12,i===2?c:steel,10);
    cyl(x,y+.621,z,.064,.35,chrome);
  }
  function pillar(x,h){
    cyl(x,h*.5,0,.278,h,steel);
    for(const y of [.215,h-.168]){
      cyl(x,y,0,.374,.269,gold);
      cyl(x,y+.1,0,.385,.049,-shine);
    }
  }
  function portal(x,y,r,colour=shine,n=10){
    for(let j=0;j<n;j++){
      const a=TAU*j/n,b=TAU*(j+1)/n;
      beam([x+cos(a)*r,y+sin(a)*r,0],[x+cos(b)*r,y+sin(b)*r,0],.109,.117,-colour);
    }
  }
  function crate(x,y,z,w){
    box(x,y,z,w,w,w,oak,.059);
    for(const s of [-1,1]){
      const v=w*.498*s;
      box(x,y+v,z,w+.041,.09,w+.063,c);
      box(x+v,y,z,.127,w,w+.078,0xe59841);
    }
    beam([x-w*.44,y-w*.39,z-w*.519],[x+w*.44,y+w*.39,z-w*.519],.11,.106,0xe99d55);
  }
  switch(id){
    case 0:
      for(const s of [-1,1])beam([1.37*s,.091,.314],[1.37*s,1.533,-.22],.137,.13,steel);
      for(let j=0;j<2;j++){
        const y=.523+j*.698,z=.191-j*.31;
        box(0,y,z,3.14,.135,.58,steel,.036);
        for(let i=-1;i<=1;i++)bar(i*.991,y+.267,z,j?.201:.239,.826,i===0?gold:c);
      }break;
    case 1:case 11:
      rack(3.41);
      for(const s of [-1,1]){
        beam([s*1.577,2.733,0],[s*.904,3.419,0],.141,.135,iron);
        box(s*1.58,1.314,0,.39,1.73,.394,c,.076);
        for(let i=0;i<2;i++)box(s*1.58,.64+i*1.369,0,.403,.118,.414,chalk);
      }
      if(id===11)portal(0,2.951,.284,c);
      break;
    case 2:case 3:case 18:
      rack(id===2?1.722:id===18?.782:2.732,false);
      bar(0,id===2?1.49:id===18?.559:2.354,-.092,.511,3.879,c);
      if(id===2){
        box(0,.271,.312,1.976,.449,.688,navy);
        box(0,.575,.34,2.77,.237,.701,c,.083);
      }else for(const s of [-1,1])plateStack(s*1.117,.1,.289);
      break;
    case 4:case 5:case 8:case 24:
      rack(3.44);
      if(id===5){
        for(const s of [-1,1]){
          pipe([s*.55,3.44,0],[s*1.23,3.44,0],.129,rubber);
          pipe([s*.68,3.44,0],[s*.68,3.44,-.451],.073,chrome);
        }
      }else for(const s of (id===4?[0]:[-1,1])){
        const x=s*.86;
        pipe([x,3.516,0],[x,.211,.12],.095,id===24?steel:0xb77527);
        for(let j=0;j<9;j++)cyl(x,.336*j+.465,.103-.011*j,.128,.102,j===8?c:id===24?gold:0xffd974,6);
        for(let i=0;i<2;i++)cyl(x,.164+.163*i,.18,.41-.06*i,.145,id===24?steel:0xda963d);
      }
      break;
    case 6:case 14:
      for(const s of [-1,1]){
        box(0,.224,s*.335,2.878,.222,.187,c,.04);
        pipe([s*1.25,.25,0],[s*1.25,1.261,0],.085,chrome);
      }
      if(id===6)plateStack(0,.388,0,.54);
      else {
        tire(.681,.859,0,.669,Z,steel,c);
        box(-.694,.539,0,.688,.236,.713,rubber,.05);
      }break;
    case 7:case 9:
      if(id===7){
        crate(-.594,.599,0,1.057);crate(.659,.55,0,.933);crate(-.388,1.629,.061,.939);
      }else for(let i=0;i<3;i++){
        const y=.579+i*.46;
        box(i-1,.5*y,0,.919,y,.92,navy,.061);box(i-1,y,0,.949,.141,.954,c,.05);
      }break;
    case 10:case 13:case 19:
      rack(3.2);
      for(const s of [-1,1]){
        const x=s*1.088;
        box(x,1.771,0,.122,2.884,.147,chrome);
        for(let i=0;i<6;i++)box(x,.253+i*.135,0,.462,.119,.489,i===4?c:iron);
        if(id===10)tire(x,3.147,0,.259,Z,rubber,c);
      }
      if(id!==10){
        box(0,1.972,0,2.678,id===19?1.701:.361,.491,c,.078);
        box(0,2.661,0,.328,1.09,.324,chrome,.047);
      }else pipe([-.828,2.521,0],[.828,2.521,0],.064,chrome);
      break;
    case 12:
      box(0,.289,0,3.033,.569,.773,steel,.072);
      for(let i=-3;i<=3;i++)box(i*.399,.571,0,.071,.084,.701,-shine);
      for(const s of [-1,1])beam([1.441*s,.301,0],[1.149*s,1.822,0],.134,.14,chrome);
      box(0,1.826,0,2.35,.372,.393,c,.071);break;
    case 15:case 23:case 31:
      for(let i=-1;i<=1;i++){
        const y=i===0?2.45:1.393,x=i*1.193;
        pipe([x,.07,0],[x,y,0],.072,steel);
        tire(x,y,0,.507,Z,rubber,c);portal(x,y,.398,i===0?shine:c,8);
      }break;
    case 16:
      tire(0,1.038,0,1.015,Z,ink,c);
      for(let i=0;i<12;i++){
        const a=i*TAU/12;
        beam([.885*cos(a),1.038+.885*sin(a),-.265],[1.044*cos(a),1.038+1.044*sin(a),.25],.197,.141,rubber);
      }break;
    case 17:
      for(let i=-1;i<=1;i++){
        const r=i===0?.752:.535;
        stone(i*1.051,.105,0,r,r*1.975,0x775946,6);gem(i*1.051,r*1.435,-.13,.186,.586,0x97ff13,shine);
      }break;
    case 20:case 26:
      for(let i=-1;i<=1;i++)pillar(i*1.185,1.517+.747*cos(i*2));break;
    case 21:case 28:
      pillar(-1.489,1.828);pillar(1.489,1.828);
      portal(0,1.46,1.235,c,12);portal(0,1.46,.913,shine,12);
      if(id===21)for(let i=0;i<4;i++){
        const a=PI*i/4;
        beam([1.213*cos(a),1.46+1.213*sin(a),0],[-1.213*cos(a),1.46-1.213*sin(a),0],.097,.105,gold);
      }
      break;
    case 22:
      for(let i=0;i<4;i++)box(0,.248+i*.379,0,2.669-i*.158,.345,.922,i===3?c:steel,.058);
      break;
    case 25:case 29:
      cyl(0,.488,0,.627,.889,oak);
      box(0,1.009,0,1.235,.304,.659,steel,.062);box(.163,1.245,0,1.774,.259,.776,chrome,.057);
      beam([-1.33,1.118,0],[.027,1.826,0],.128,.128,oak);
      box(.068,1.891,0,.789,.489,.584,gold,.069);break;
    case 27:case 30:
      pillar(-1.47,2.364);pillar(1.47,2.364);portal(0,1.992,1.051,c,12);
      if(id===30)stone(0,1.332,0,.61,1.271,0x90dafa,9);
      else {
        beam([.211,2.837,0],[-.209,1.949,0],.212,.194,-shine);
        beam([-.209,1.949,0],[.172,2.063,0],.212,.202,-shine);
        beam([.172,2.063,0],[-.259,1.172,0],.212,.194,-shine);
      }break;
  }
}

export function training(world,shadows,group,anim) {
  const machines=[],base=kit(shadows);
  const xStart=[-11,-6,6,11];
  for(let i=0;i<4;i++){
    const x=xStart[i],c=hot[i],shine=brite[i];
    base.place(x,0,10,0,()=>{
      base.shadow(0,.148,2.485,2.837,.74);
      base.revolve([0,0,0],Y,12,[
        [.001,2.126,ink],[.068,2.201,navy],[.114,2.161,c],
        [.157,2.012,-c],[.172,1.918,-pads[i]],[.178,1.693,-pads[i]],[.18,1.691,-rubber]
      ]);
      for(const side of [-1,1]){
        base.box(side*1.913,.147,.136,.228,.294,1.814,steel,.039);
        base.box(side*1.913,.304,.137,.166,.043,1.622,-shine);
      }
      for(let k=0;k<3;k++){
        const h=.219+.053*k;
        base.box((k-1)*.434,h*.5,-1.826,.398,h,.303,c,.022);
        base.box((k-1)*.434,h,-1.826,.343,.035,.217,-shine);
      }
    });
    const m=kit(shadows);
    m.place(x,0,11.929,0,()=>{
      m.shadow(0,.004,2.502,.991);
      m.box(0,.079,0,3.722,.158,1.137,iron,.038);
      m.box(0,.15,-.513,3.293,.031,.087,-shine);
      apparatus(m,world*4+i,c,shine);
      // Three ascending levels on the raised back of every station.
      for(let k=0;k<3;k++){
        const h=.438+k*.194,u=(k-1)*.568;
        m.box(u,h*.5,.515,.525,h,.315,pads[i],.023);
        m.box(u,h,.515,.538,.093,.341,c,.02);
      }
    });
    const machine=m.finish('Тренировка '+(world*4+i+1));
    machines.push(machine);group.add(machine);
  }
  group.add(base.finish('Клуб • платформы тренировок'));
  return machines;
}
