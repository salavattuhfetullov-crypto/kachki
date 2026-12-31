import {T,PI,TAU,sin,cos,X,Y,Z,ink,rubber,navy,steel,iron,light,chrome,blue,cyan,orange,gold,mint,purple,lilac,
  random,paint,gradient,glow,poly,disk,arc,bar,bolt,kit,plane,release,themes,hex,clamp} from './plaza-forms.js';
import {paving,board,records,beltTexture} from './plaza-art.js';
import {training} from './plaza-training.js';

const cobalt=0x1063ef, lapis=0x163693, ice=0x80eaff, lemon=0xffea46;
const wood=0x9b4927, brass=0xed8d1d, velvet=0xb33330;
const body=0x163059;

function lightning(m,x,y,z,size,c) {
  const shape=[[-.071,.5],[.344,.5],[.04,.088],[.334,.088],[-.258,-.5],[-.074,-.068],[-.36,-.068]];
  const p=shape.map(a=>m.P([x+a[0]*size,y+a[1]*size,z]));
  for(const [a,b,d] of [[0,1,2],[0,2,6],[2,5,6],[2,3,5],[3,4,5]])m.face([p[a],p[b],p[d]],-c,m.turn(Z));
}
function diamond(m,x,y,z,r,c){
  m.face([[x,y+r,z],[x+r*.737,y,z],[x,y-r,z],[x-r*.737,y,z]].map(m.P),-c,m.turn(Z));
}

// Arch clearance is a true 11 × 8. The next mesh past z=-12 belongs to
// the course renderer. The empty face on the lintel accepts the live label.
function buildGate(m,b,world){
  const {place,box,beam,shadow,pipe,revolve}=m;
  const accent=world===0?0xffdd37:b[2],edge=world===0?ice:b[3];
  place(0,0,-10.984,0,()=>{
    for(const dir of [-1,1]){
      const x=6.66*dir;
      shadow(x,0,2.079,1.58);
      box(x,.367,0,2.32,.734,1.986,lapis,.088);
      box(x,.88,0,2.17,.304,1.89,cobalt,.035);
      box(x,1.078,0,2.129,.134,1.852,-edge);
      box(x,4.633,0,1.937,7.089,1.574,cobalt,.133);
      box(x,4.559,.786,1.346,6.722,.205,lapis,.067);
      box(x,4.56,.915,.913,6.439,.088,body,.037);
      box(x-dir*.811,4.532,.79,.132,6.621,.149,-edge);
      box(x+dir*.812,4.532,.758,.119,6.62,.175,0x6797ff);
      for(let j=0;j<4;j++){
        const y=1.977+1.536*j;
        box(x,y,.984,.658,.658,.109,0x5184da,.066);
        box(x,y,1.058,.539,.541,.067,-(j===3?accent:0xbaffff),.031);
        diamond(m,x,y,1.098,.171,0xffffff);
      }
      box(x,7.994,0,2.276,.761,1.913,lapis,.066);
      box(x,7.831,.091,2.309,.098,1.876,-accent);
      box(x,9.045,0,2.197,1.645,1.837,cobalt,.084);
      box(x,9.058,.903,1.923,1.531,.162,lapis,.046);
      lightning(m,x,9.08,1.007,1.313,lemon);
      box(x,9.979,0,2.317,.291,1.922,-edge,.05);
      box(x,10.22,0,2.352,.288,1.954,lapis,.04);
      // A folded wing on each shoulder. Each district changes the crest.
      const crest=10.701+world*.073;
      beam([x-dir*.55,10.36,0],[x+dir*.745,crest+.411,0],.338,.954,cobalt,.037);
      beam([x-dir*.29,10.303,.453],[x+dir*.864,crest+.314,.453],.107,.127,-accent);
      if(world===6||world===7){
        m.gem(x,10.304,0,.47,1.914,brass,lemon);
      }
      if(world===1||world===4)for(let j=0;j<3;j++)
        beam([x-.631+.44*j,7.845,1.015],[x-.394+.44*j,8.166,1.015],.164,.036,-gold);
      for(let j=0;j<2;j++)box(x+(j-.5)*.696,3.994,-.79,.116,5.51,.166,-edge);
      // Slabs at the edge of the doorway reveal the landscape behind.
      for(let j=0;j<3;j++){
        const col=j===1?b[1]:b[0],x1=(8.056+j*.644)*dir;
        const h=j===0?4.26:j===1?2.93:1.694;
        box(x1,h*.5,0,.681,h,1.693,col,.064);
        box(x1,h,.024,.732,.238,1.795,b[5],.048);
        box(x1,h-.271,.844,.522,.083,.086,-edge);
        shadow(x1,.013,.611,1.244);
      }
    }
    box(0,9.24,0,11.345,2.48,1.612,cobalt,.124);
    box(0,9.119,.795,10.72,2.205,.236,0x339af4,.071);
    box(0,9.12,.949,10.286,2.149,.139,0x123989,.056);
    box(0,9.12,-.813,10.621,1.944,.162,lapis,.073);
    for(const d of [-1,1]) {
      box(0,10.313,d*.794,11.349,.109,.104,-edge);
      for(const s of [-1,1]){
        beam([s*4.77,10.427,.091*d],[s*.14,11.701,.091*d],.217,.481,cobalt);
        beam([s*4.31,10.469,.354*d],[s*.121,11.621,.354*d],.076,.125,-edge);
      }
    }
    box(0,10.57,0,11.623,.264,1.711,lapis,.063);
    box(0,10.753,0,10.932,.163,1.368,-edge,.043);
    revolve([0,11.366,0],Z,8,[[-.67,.76,lapis],[.46,.913,lapis],[.574,.787,-accent],[.601,.62,body]]);
    lightning(m,0,11.398,.63,1.043,lemon);
    for(const s of [-1,1])pipe([s*5.313,8.27,.985],[s*5.313,10.115,.985],.066,-edge);
  });
}

function hatchery(shadows,contents,anim){
  const base=kit(shadows),g=new T.Group();g.name='Инкубатор';
  const {place,box,shadow,beam,revolve}=base;
  // Three concentric, rounded steps turn the display towards the spawn.
  place(-9,0,0,0,()=>{
    for(let i=0;i<3;i++){
      const lo=.136*i,hi=lo+.138,w=4.127-i*.238,lead=1.918-i*.241,back=-2.251+i*.18;
      const pos=(k,y,f=1)=>{
        const x=(k/5-1)*w;
        return [x,y,(f?lead:back)+.093*x*x];
      };
      for(let j=0;j<10;j++){
        const c=i===0?0x295aab:i===1?0x4d83cb:0x74afdb;
        base.face([pos(j,hi),pos(j+1,hi),pos(j+1,hi,0),pos(j,hi,0)].map(base.P),c,Y);
        base.face([pos(j,lo,0),pos(j+1,lo,0),pos(j+1,hi,0),pos(j,hi,0)].map(base.P),steel,[0,0,-1]);
        base.face([pos(j,lo),pos(j+1,lo),pos(j+1,hi),pos(j,hi)].map(base.P),0x2257b1,Z);
        const a=pos(j,hi-.048),b=pos(j+1,hi-.048);a[2]+=.01;b[2]+=.01;
        beam(a,b,.052,.041,-(i===2?lemon:ice));
      }
      for(const k of [0,10])base.face([pos(k,lo),pos(k,hi),pos(k,hi,0),pos(k,lo,0)].map(base.P),steel,[k?1:-1,0,0]);
    }
    shadow(0,0,5.476,3.26);
  });
  const a=.34;
  place(-9,0,-2.16,a,()=>{
    for(const d of [-1,1]){
      const x=d*3.431;
      box(x,2.245,0,.344,4.487,.411,lapis,.058);
      box(x,2.207,.225,.093,3.951,.057,-ice);
      box(x,1.018,0,.611,1.764,.68,cobalt,.036);
      box(x,3.746,0,.652,.334,.742,gold,.06);
      box(x,4.892,0,.517,2.263,.536,cobalt,.049);
      base.gem(x,5.743,0,.327,1.053,0xff9832,lemon,6);
      shadow(x,0,.782,.812);
    }
    box(0,4.867,0,7.418,1.972,.406,lapis,.108);
    box(0,4.855,.247,7.185,1.813,.139,-ice,.054);
    for(const d of [-1,1]){
      beam([d*3.291,5.836,0],[d*.366,6.34,0],.107,.19,gold);

    }
    diamond(base,0,6.236,.091,.43,lemon);
  });
  const label=plane('ЯЙЦА',board('ЯЙЦА'),7.075,1.754,-9+.333*sin(a),4.859,-2.16+.333*cos(a),a);
  g.add(label);
  for(let i=0;i<3;i++){
    const x=-9+(i-1)*2.32,z=i===1?-.08:.68;
    const c=[0x52de44,0xff8622,0xa84bff][i],hi=[0xd5ff7c,0xffed63,0xffadfe][i];
    place(x,0,z,0,()=>{
      revolve([0,.409,0],Y,10,[[0,.977,iron],[.082,1.061,lapis],[.136,1.044,-hi],
        [.267,.914,navy],[.326,.944,c],[.368,.832,-hi],[.371,.72,iron]]);
      shadow(0,0,1.489,1.337);
    });
    const m=kit(),k=i===1?1.071:.953;
    m.revolve([0,0,0],Y,12,[
      [.006,.17*k,c],[.079,.426*k,c],[.289,.593*k,c],[.56,.673*k,c],
      [.847,.652*k,c],[1.129,.559*k,c],[1.422,.394*k,c],[1.601,.199*k,hi],[1.642,.081*k,hi]
    ]);
    for(let j=0;j<6;j++){
      m.place(0,0,0,j*PI/3,()=>{
        if(i===2){
          diamond(m,0,.618,.668*k,.182,0xffdd61);
          diamond(m,0,.621,.671*k,.112,0xa645dd);
        }else if(i===1){
          m.beam([-.341*k,.762,.564*k],[0,.562,.679*k],.127,.072,-hi);
          m.beam([0,.562,.679*k],[.341*k,.762,.564*k],.127,.072,-hi);
        }else{
          m.revolve([0,.54,.641*k],Z,8,[[0,.121,hi],[.017,.122,-hi]]);
        }
        m.revolve([0,1.121,.515*k],Z,7,[[0,.089,hi],[.036,.074,-hi]]);
      });
    }
    m.place(0,0,0,-.09,()=>{
      m.beam([-.318,1.028,.493*k],[-.219,1.248,.433*k],.115,.107,-0xfffce4,.038);
      m.box(-.366,.969,.49*k,.081,.099,.063,-0xfffce8,.019);
    });
    if(i===2)m.revolve([0,.298,0],Y,12,[[0,.597*k,c],[.052,.638*k,-lemon]]);
    const egg=m.finish(['Яйцо • росток','Яйцо • солнце','Яйцо • комета'][i]);
    egg.position.set(x,.893,z);
    anim.push((t)=>{egg.position.y=.888+.071*sin(t*2.117+2.113*i);egg.rotation.y=.281+.162*sin(t*1.151+i);});
    g.add(egg);
  }
  g.add(base.finish('Три постамента'));contents.add(g);return g;
}

function smithy(shadows,contents,anim){
  const m=kit(shadows),g=new T.Group();g.name='Очаг мастера';
  const {box,beam,pipe,place,revolve,shadow}=m;
  shadow(9,-.534,5.1,3.284);
  place(9,0,-.413,-.306,()=>{
    // Open-sided foundry: the player can walk all the way to the anvil.
    for(const s of [-1,1]){
      const x=s*3.176;
      box(x,2.275,-.588,.413,4.55,.445,wood,.052);
      box(x,.532,-.588,.648,1.054,.72,steel,.051);
      box(x,1.047,-.588,.706,.176,.781,brass,.036);
      box(x,3.185,-.588,.579,.765,.635,brass,.083);
      beam([x,2.964,-.62],[x*.603,4.146,-.62],.216,.264,wood);
      box(x,3.88,-.585,.798,.206,.731,0xffc42c);
      m.cyl(x,2.548,-.127,.211,.676,-0xffd839,6);
      for(const h of [2.192,2.884])box(x,h,-.127,.522,.126,.52,iron,.041);
      shadow(x,-.51,.71,.879);
    }
    // Deep red tiled roof with projecting lap joints and gold trim.
    for(let j=0;j<3;j++){
      const z=1.14-j*1.763;
      box(0,4.481+j*.287,z,7.624-j*.167,.367,1.831,velvet,.055);
      box(0,4.642+j*.287,z+.88,7.705,.101,.142,0xff8a35,.03);
      for(let k=-4;k<=4;k++)box(.799*k,4.662+j*.287,z,.076,.066,1.724,0xdb5735);
    }
    box(0,4.418,2.108,7.88,.234,.29,wood,.04);
    box(0,4.279,2.132,7.91,.068,.302,-gold);
    box(0,4.486,2.241,5.534,1.402,.289,wood,.063);
    box(0,4.493,2.421,5.314,1.281,.107,-lemon,.037);
    box(1.528,5.709,-1.682,1.033,2.47,1.047,iron,.055);
    box(1.528,6.841,-1.682,1.31,.387,1.251,steel,.052);
    box(1.528,7.038,-1.682,1.067,.096,1.015,ink);
    box(0,1.044,-1.817,5.884,2.088,.372,wood,.059);
    for(let i=-5;i<=5;i++)box(i*.514,1.815,-1.616,.377,3.2,.138,0x743c28);
    // Forge opening and ember layers.
    box(.931,1.257,-1.264,2.517,2.5,1.161,iron,.135);
    box(.931,1.116,-.658,2.119,1.436,.159,ink,.063);
    box(.931,1.062,-.558,1.891,1.13,.089,-0xb62624,.042);
    box(.931,.521,-.262,2.27,.401,1.427,steel,.077);
    box(.931,.746,-.265,1.975,.081,1.297,-0xff5d0b,.036);
    for(const s of [-1,1]){
      const x=.94+s*1.107;
      box(x,1.205,-.48,.249,1.258,.559,steel,.037);
      beam([x,1.746,-.477],[.926+s*.712,2.174,-.477],.263,.579,steel,.032);
    }
    box(.931,2.193,-.477,1.56,.298,.641,steel,.041);
    for(let i=-3;i<=3;i++)m.gem(.932+.255*i,.751,-.199+cos(i)*.138,.189,.481+.298*cos(i*2),0xff6a00,lemon,5);
    // Anvil on a faceted wood stump.
    revolve([-1.347,0,.721],Y,9,[[0,.763,wood],[.198,.732,brass],[.249,.724,iron],
      [.963,.658,wood],[1.075,.657,iron],[1.184,.602,wood]]);
    box(-1.348,1.294,.722,1.191,.232,.891,iron,.039);
    box(-1.348,1.593,.722,.675,.435,.671,steel,.047);
    box(-1.257,1.933,.722,1.474,.338,.809,chrome,.074);
    revolve([-1.836,1.921,.722],X,7,[[-.749,.036,chrome],[-.137,.278,light]]);
    diamond(m,-1.353,1.576,1.064,.174,lemon);
    beam([-1.217,2.136,.871],[-.462,2.162,.625],.093,.109,wood);
    box(-1.39,2.223,.873,.35,.287,.517,steel,.037);
  });
  const label=plane('КУЗНИЦА',board('КУЗНИЦА','red'),5.201,1.214,9+sin(-.306)*2.489,4.488,-.413+cos(-.306)*2.489,-.306);
  g.add(label);
  // A separate animation transform moves all five tongues of fire.
  const spark=kit();
  for(let i=-2;i<=2;i++)spark.gem(.323*i,.02,.128*cos(i),.219,.513+.374*cos(i*3),0xff9a0b,0xfff786,5);
  const fire=spark.finish('Жар горна');fire.position.set(9.993,.793,-.204);fire.rotation.y=-.306;
  anim.push(t=>{fire.scale.y=1+.192*sin(9*t)+.079*sin(15*t);});g.add(fire);

  // Display weapons lean on independent hooks outside the entrance.
  place(12.832,0,1.117,-.573,()=>{
    shadow(0,0,1.691,.74);
    box(0,.179,0,2.393,.354,.626,wood,.051);
    box(0,1.077,0,2.038,1.799,.258,iron,.047);
    for(let i=-1;i<=1;i++){
      const x=.589*i;
      box(x,1.069,.186,.112,1.684,.105,brass);
      box(x,1.42,.253,.523,.122,.127,lemon,.026);
      if(i===0)m.gem(x,1.421,.225,.194,1.336,0x44ccff,0xfbffff);
      else if(i===1)box(x,1.924,.217,.629,.441,.437,steel,.054);
      else beam([x-.186,1.671,.243],[x+.223,2.283,.258],.284,.298,chrome,.036);
    }
  });
  const angle=-.948;
  place(14.99,0,2.47,angle,()=>{
    for(const s of [-1,1])box(s*1.167,1.131,0,.241,2.262,.315,wood,.049);
    box(0,2.482,0,3.31,3.304,.276,brass,.068);
    box(0,2.482,.167,3.131,3.153,.076,-lemon);
    m.gem(0,4.11,0,.269,.667,brass,lemon,5);
    shadow(0,0,2.11,.646);
  });
  const leaderboard=records();
  const scores=plane('Доска друзей',leaderboard.texture,3.043,3.067,14.99+.22*sin(angle),2.482,2.47+.22*cos(angle),angle);
  anim.push(leaderboard.refresh);
  g.add(scores,m.finish('Кузница • оружейная'));contents.add(g);return g;
}

function treadmill(m,contents,anim){
  const {place,box,shadow,pipe}=m;
  for(let i=0;i<3;i++){
    const x=(i-1)*4,c=[0x27e88a,0x19c9ff,0xf077ff][i];
    place(x,0,-5.4,0,()=>{
      shadow(0,0,1.98,2.674);
      box(0,.108,.052,2.292,.212,3.396,body,.059);
      for(const side of [-1,1]){
        const u=side*1.179;
        box(u,.155,0,.279,.312,3.412,body,.043);
        box(u,.304,.058,.176,.051,3.188,-c,.02);
        box(u,.171,1.634,.319,.344,.201,steel,.032);
        box(u,.169,-1.638,.339,.339,.201,steel,.032);
        pipe([u,.116,-1.407],[u,.933,-1.13],.075,steel);
        pipe([u,.933,-1.129],[u,.933,-.498],.07,body);
        pipe([u,.933,-.542],[u,.933,-.412],.075,-c);
      }
      box(0,.166,-1.687,2.356,.298,.296,body,.052);
      box(0,.283,-1.688,1.956,.088,.326,-c,.027);
      for(let j=0;j<=i;j++)box((j-i*.5)*.297,.347,-1.615,.207,.051,.157,-0xffffff);
    });
    const texture=beltTexture(c);texture.wrapT=T.RepeatWrapping;texture.anisotropy=4;
    const belt=plane('Дорожка '+(i+1),texture,2.132,3.328,x,.22,-5.348,0,true);
    anim.push(t=>{texture.offset.y=(t*(.33+i*.17))%1;});
    contents.add(belt);
  }
}

export function plazaHall(world){
  const group=new T.Group(),shadows=[],anim=[];
  group.name='Спортивная площадь';
  const b=themes[world],trim=kit(shadows),door=kit(shadows);
  buildGate(door,b,world);
  const gate=door.finish('Арка этапа');
  group.add(gate);
  const nest=hatchery(shadows,group,anim);
  const forge=smithy(shadows,group,anim);
  treadmill(trim,group,anim);
  const stations=training(world,shadows,group,anim);
  group.add(trim.finish('Беговые дорожки'));
  const floor=plane('Площадь • серо-синие плиты',paving(world,shadows),48,35,0,0,5.5,0,true);
  group.add(floor);
  const blockers=[
    [nest,-9,-.723,4.004,6.33],[forge,9,-.114,3.464,6.29],
    ...stations.map((obj,i)=>[obj,[-11,-6,6,11][i],11.828,1.82,3.8])
  ];
  function update(t,p,eye,players){
    for(const step of anim)step(t,p,players);
    if(!eye||!p)return;
    const dx=p.x-eye.x,dz=p.z-eye.z,dd=dx*dx+dz*dz;
    const hits=(x,z,r,h)=>{
      const u=((x-eye.x)*dx+(z-eye.z)*dz)/(dd||1);
      return u>=0&&u<.957&&eye.y*(1-u)+.36*u<h&&
        (x-eye.x-u*dx)**2+(z-eye.z-u*dz)**2<r*r;
    };
    for(const [obj,x,z,r,h] of blockers)obj.visible=!hits(x,z,r,h);
    gate.visible=!(hits(-6.66,-11,1.41,10)||hits(6.66,-11,1.41,10));
  }
  return {group,update};
}
