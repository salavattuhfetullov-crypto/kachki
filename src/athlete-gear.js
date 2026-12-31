import * as T from '../vendor/three.module.min.js';
import {outfits,sign,points,circle,line,plate,disk,ring,turn,mirror} from './avatar-parts.js';
import {star} from './avatar-forms.js';

const { cos,sin,abs,min,max,PI }=Math, TAU=2*PI;
const sat=x=>max(0,min(1,x)),white=0xfffeef,coal=0x182338;
function ease(value,from,to){const u=sat((value-from)/(to-from));return u*u*(3-2*u)}
const iron=0x485471,steel=0x94a9c5,silver=0xdcedfc,gold=0xffc33e;

// Reward 2 and 4 are layered onto the joint, leaving the underlying outfit
// intact at every stage and keeping hand / elbow articulation independent.
function wrist(b,k,c,s) {
  const r=k===5?.157:k===8?.143:k===4?.129:.121;
  const col=k===2?0xa35b34:k===6?gold:k===4?c[2]:k===5?0x44374d:c[1];
  b.profile([[-.249,r*.976,r,col],[-.241,r,r,k===5?c[0]:c[4]],[-.224,r,r,col],
    [-.164,r,r,col],[-.148,r,r,c[1]]],12,.48,.41);
  if(k===1)b.box(steel,-s*.048,-.184,r,.091,.077,.034,.013);
  else if(k!==5)b.box(k===8?0x509ec1:c[2],.067*s,-.183,r-.008,.066,.049,.044,.009);
  if(k===3)for(let j=0;j<3;j++)
    b.box(silver,(j-1)*.059,-.16,-.121,.044,.099,.047,.013,-.349);
}
function pad(b,k,c,s){
  const r=k===5?.195:k===4||k===8?.164:.151;
  const col=k===5?0x91cf47:k===1?0xc6212a:k===7?steel:k===6?0x7d1422:c[0];
  const edge=k===5?0x4c8836:k===1?0x831627:k===2?0x9a5836:k===4||k===8?gold:k===6?0xf04729:steel;
  // No armour on the green giant. Shoulder upgrade is a larger deltoid.
  if(k===5)b.box(col,s*.051,.023,-.014,.403,.366,.411,.143,0,.088,s*.102,true);
  else{
    b.profile([[-.084,r*.963,r,edge],[-.055,r,r*.995,col],[.051,r,r,col],
      [.103,r*.768,r*.794,col],[.122,r*.465,r*.54,col]],12,.55,.42);
    if(k===2)star(b,0,.01,.16,.061,white);
    if(k===4)b.box(0xe82f29,s*.041,.091,-.013,.292,.081,.271,.019,.075,0,s*.138);
    if(k===7||k===8){
      b.box(k===7?0xc81724:0xb53622,s*.018,.082,-.042,.329,.136,.309,.044,.086,0,s*.186);
      disk(b,.024*s,.039,.159,.079,.023,steel,iron);
      disk(b,.024*s,.039,.161,.059,.019,silver,steel);
    }
  }
}
function accessory(b,k,c) {
  const [,dark,edge,core,trim]=c;
  if(!k) {
    b.box(edge,0,.172,.003,.622,.087,.567,.038);
    b.box(dark,0,.171,.287,.166,.081,.013,.012);
    sign(b,0,0,.172,.297,.073,white);
  }else if(k===7) {
    // Unlockable winged helm. The unhelmeted outfit remains selectable.
    b.box(iron,0,.217,-.024,.68,.26,.655,.118);
    b.box(steel,0,.19,.272,.606,.112,.129,.03,-.163);
    b.box(silver,0,.238,.286,.553,.038,.123,.011,-.163);
    for(const s of [-1,1]){
      plate(b,[[0,.127],[.289,.198],[.293,.251],[.114,.355],[0,.417]].map(([x,y])=>[x*s,y]),.347,.147,silver,iron);
      plate(b,[[.274,.18],[.254,-.031],[.326,-.169],[.368,.158]].map(([x,y])=>[x*s,y]),.236,.221,steel,iron);
      for(let j=0;j<3;j++){
        const w=.583-j*.021,y=.54-j*.119,o=.178-j*.069;
        const path=[[.284,o],[.322,o+.085],[w-.094,y-.079],[w,y],
          [w-.027,y-.143],[.363,o-.018],[.301,o-.034]].map(([x,y])=>[x*s,y]);
        plate(b,path,.104-j*.043,.136,j%2?steel:silver,iron,silver);
        line(b,.352*s,o+.024,(w-.067)*s,y-.105,.111-j*.043,.019,steel);
      }
    }
    plate(b,[[0,.125],[.053,.212],[0,.397],[-.053,.212]],.362,.037,iron,silver);
    b.emblem(points(4,0,.239,.022,.079),.363,core);
  }else if(k===8){
    for(const s of [-1,1])for(let j=0;j<3;j++)
      b.box(j===1?0xfff1a2:gold,s*(.259+j*.009),-.238-.043*j,.252,.067,.034,.061,.009,0,0,-.139*s);
  }else if(k===1){
    for(const s of [-1,1])line(b,s*.089,-.213,s*.158,-.164,.242,.019,0x851628);
  }else if(k===2){
    b.box(steel,0,-.238,.227,.162,.055,.048,.009);
    b.box(0x75463a,0,-.238,.254,.103,.038,.026,.004);
  }else if(k===3){
    for(const s of [-1,1]){
      line(b,s*.034,.083,s*.211,.216,.247,.014,steel);
      line(b,s*.011,.074,s*.058,.21,.254,.011,edge);
    }
  }else if(k===4){
    for(const s of [-1,1])b.box(gold,s*.295,.017,.007,.063,.131,.09,.019,.186);
  }else if(k===5){
    for(const s of [-1,1])line(b,s*.142,-.039,s*.187,-.068,.252,.013,0x4c8f30);
  }else if(k===6){
    for(const s of [-1,1])b.box(silver,s*.298,.117,.009,.038,.111,.139,.009,-.379);
  }
}
function mantle(b,k,c) {
  const king=k===8,mage=k===6;
  const h=king?1.043:mage?.847:.964,w=king?.564:mage?.509:.458;
  const rows=12, cols=18;
  const grid=Array.from({length:rows+1},(_,i)=>{
    const u=i/rows;
    return Array.from({length:cols+1},(_,j)=>{
      const v=2*j/cols-1;
      const crease=sin((king?5:mage?3:4)*PI*v-.68*u);
      const drape=king?.066*abs(v)-.053*(1-v*v)+.031*crease:
        mage?.161*cos(v*PI*2)+.087*v:.061*abs(v)-.045*v;
      return [v*w*((king?.62:.592)+.462*u)+u*u*(king?.041:mage?.069:-.027),
        -h*u+drape*u**4,-u*(king?.22:.151)-.044*(1-v*v)+crease*(king?.047:.033)*(.53+.54*u)];
    });
  });
  const col=king?[0x751724,0xbc351f,0xe75024]:mage?[0x690d26,0xa81026,0xd92d2e]:[0x8e1424,0xcd1025,0xeb202c];
  b.sheet(grid,(i,j)=>i===rows-1||j===0||j===cols-1?col[2]:i===0?col[0]:
    (j%5===1?col[0]:j%5===3?col[2]:col[1]),.46,false);
}
function halo(b,c,k) {
  const [,dark,edge,shine,trim]=c;
  circle(b,0,0,0,.775,.015,edge,48);
  circle(b,0,0,.01,.687,.008,shine,48);
  for(let i=0;i<8;i++){
    const a=TAU*i/8,x=.741*sin(a),y=.741*cos(a);
    b.emblem(points(4,x,y,.096,.096,a),.022,trim,.007,dark);
    b.emblem(points(4,x,y,.079,.079,a),.029,dark,.007,edge);
    sign(b,1+(i+k)%8,x,y,.039,.096,shine);
    circle(b,0,0,.006,.835,.017,trim,5,PI*.115,a+.211);
  }
}
function spark(b,c,k){
  const [, ,edge,shine]=c;
  for(let i=0;i<7;i++){
    const a=TAU*i/7,r=.561+.128*sin(i*1.1+k*.31),y=.171+.094*(i%4);
    b.box(i%2?edge:shine,r*cos(a),y,r*sin(a),.045,.081,.039,0,.16,a,.66);
  }
}
function field(b,c,k){
  const [, ,edge,shine]=c,n=28;
  const lanes=k===8?4:3;
  for(let j=0;j<lanes;j++) {
    const curve=[[],[]];
    for(let i=0;i<=n;i++){
      const u=i/n,a=TAU*(u*.837+j/lanes),r=.596+.204*sin(PI*u);
      const y=.035+u*(.798+(k%3)*.084)+.081*j;
      const width=.031*sin(PI*u)+.001;
      curve[0].push([cos(a)*r,y,sin(a)*r]);curve[1].push([cos(a)*r,y+width,sin(a)*r]);
      if(i%5===3)b.box(j===1?edge:shine,cos(a)*r,y+.16,sin(a)*r,.032,.099,.026,0,.14,a,-.546);
    }
    b.sheet(curve,[j===1?shine:edge],0,false);
  }
}
function spell(b,k,c){
  if(k===1){
    // Three strands flick out in staggered coils along the positive Z axis.
    for(let i=0;i<18;i++){
      const a=i*.917;
      b.box(i%2?0xa9d2fa:white,.033*cos(a),.033*sin(a),i*.088,.022,.021,.113,0,-.331*sin(a),.327*cos(a));
    }
    for(let j=0;j<6;j++){
      const a=j*TAU/6;
      line(b,0,0,.131*sin(a),.131*cos(a),1.534,.018,white);
    }
    circle(b,0,0,1.533,.09,.013,white,6);
  }else if(k===3){
    for(const s of [-1,1]){
      const col=0xb962fa;
      for(let j=0;j<3;j++){
        line(b,.035*s,.229-j*.063,.154*s,.269-.063*j,.206,.011,col);
        line(b,.15*s,.267-.063*j,.238*s,.326-.068*j,.206,.011,c[3]);
      }
      line(b,s*.012,.086,s*.144,.145,.213,.014,c[3]);
      line(b,s*.144,.145,s*.231,.208,.213,.012,col);
      line(b,s*.086,.311,s*.127,.371,.21,.013,col);
    }
  }else if(k===4){
    b.profile([[-.463,.004,.004,0x1261ef],[-.317,.064,.071,0x29b9fd],[-.164,.082,.084,0xacffff],
      [-.075,.053,.057,white]],7,1,0);
  }else if(k===5){
    b.profile([[-.181,.119,.133,0x46534a],[-.016,.226,.194,0x6a7154],[.157,.179,.172,0xa58961],
      [.223,.116,.106,0x9a966e]],8,.733,.119);
    for(let j=0;j<5;j++)b.box(j%2?0x8c7c53:0x594e41,.17*sin(j),.101*cos(j),.11*cos(j+1),.093,.134,.119,.021,.147,j,.316);
  }else if(k===8){
    for(let j=0;j<8;j++){
      const a=TAU*j/8,x=.366*sin(a),y=.366*cos(a);
      b.emblem(points(4,x,y,.091,.108,a),.022,0x4f2e21,.008,0xb45615);
      sign(b,j+1,x,y,.036,.101,0xfff2a0);
      circle(b,0,0,.017,.472,.016,gold,6,PI*.185,a);
    }
    sign(b,8,0,0,.04,.247,0xffef86);
    ring(b,0,0,.029,.215,.014,.017,gold,0xfff3b3,8);
  }
}
function stormThreads(b,c) {
  // Three detached bolts. A common elbow in each path makes the held pose
  // readable before they swing out from the palm towards the opponent.
  for(let i=-1;i<=1;i++){
    const h=1-abs(i)*.163;
    const main=[[.103*i,.016],[.211*i-.04,.193],[.274*i+.071,.391],
      [.308*i-.047,.327],[.367*i+.024,.607],[.394*i-.065,.743],
      [.467*i+.055,h]];
    for(let j=1;j<main.length;j++){
      const [x,y]=main[j-1],[u,v]=main[j];
      line(b,x,y,u,v,.044*i,.024,j%2?c[3]:0x9fe5ff);
    }
    const [x,y]=main[4];
    line(b,x,y,x-.091,y+.087,.044*i,.013,white);
    line(b,x-.091,y+.087,x-.043,y+.183,.044*i,.011,0x9fe5ff);
    b.emblem(points(4,.467*i+.055,h,.046,.071),.044*i+.011,white);
  }
}
const TRAIL=7;
function ribbon(b,c) {
  for(let j=0;j<TRAIL;j++)b.quad([j*.02,.002,0],[j*.02,-.002,0],[(j+1)*.02,-.002,0],[(j+1)*.02,.002,0],j<3?c[3]:c[2]);
}
function follow(mesh,hand,dt) {
  const nodes=mesh.userData.history, points=mesh.geometry.attributes.position;
  const ease=1-Math.exp(-max(.004,dt)*37);
  if(!mesh.visible||dt>.15)for(const h of nodes)h.copy(hand);
  mesh.visible=true;
  nodes[0].copy(hand);
  for(let j=TRAIL;j>0;j--)nodes[j].lerp(nodes[j-1],ease);
  for(let j=0;j<TRAIL;j++){
    const a=nodes[j],b=nodes[j+1],w=.042*(1-j/TRAIL),v=max(0,w-.006);
    points.setXYZ(j*4,a.x+w,a.y+w*.69,a.z);
    points.setXYZ(j*4+1,a.x-w,a.y-w*.69,a.z);
    points.setXYZ(j*4+2,b.x-v,b.y-v*.69,b.z);
    points.setXYZ(j*4+3,b.x+v,b.y+v*.69,b.z);
  }
  points.needsUpdate=true;
}

export function createWardrobe({root,rig,trunk,body,head,limbs,p,part,owned,metal,bar}) {
  const basic=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
  const light=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.73,depthWrite:false,side:T.DoubleSide});
  const fabric=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,specular:0x100b1e,shininess:13});
  light.forceSinglePass=true;

  let current=-1, pieces=[], set={}, previousStep=-1, reward=0, inertia=0, bank=0, lastYaw=0;
  function add(where,name,draw,mat=metal) {
    const obj=part(where,name,draw,mat);pieces.push(obj);return obj;
  }
  function clear(){
    for(const item of pieces) {
      item.removeFromParent();if(owned.delete(item.geometry))item.geometry.dispose();
    }
    pieces=[]; set={};
  }
  function dress(k) {
    clear();
    const c=outfits[k]||[p.top,p.shade,p.edge,p.neon,p.hi,p.band];
    current=k;
    set.crest=add(head,'Crest',b=>accessory(b,k,c));
    for(const leg of limbs){
      const side=leg.s;
      leg.guard=add(leg.arm,'Shoulder',b=>pad(b,k,c,side));
      leg.band=add(leg.forearm,'Gauntlet',b=>wrist(b,k,c,side));
      leg.streak=add(trunk,'Streak',b=>ribbon(b,c),light);
      leg.streak.visible=false;leg.streak.frustumCulled=false;
      leg.streak.userData.history=Array.from({length:TRAIL+1},()=>new T.Vector3());
    }
    if(k>=6) {
      set.cape=add(trunk,'Cape',b=>mantle(b,k,c),fabric);
      set.cape.userData.rest=set.cape.geometry.attributes.position.array.slice();
    }
    if(k>=7) {
      set.imprints=add(body,'Runes',b=>{
        for(let i=0;i<7;i++){
          const x=(i-3)*.056,y=.169+.006*abs(i-3);
          b.emblem(points(4,x,y,.022,.029),.218,k===7?0xffcb49:c[2],.01,c[1]);
        }
      },basic);
      set.eighth=add(trunk,'Keystone',b=>{
        circle(b,0,0,0,.113,.013,c[2],8);
        b.emblem(points(4,0,0,.098,.121),.011,c[1]);
        sign(b,8,0,0,.026,.153,c[3]);
      },basic);
    }
    if(k===1||k===3||k===4||k===5||k===8){
      set.spell=add(trunk,'Focus',b=>spell(b,k,c),k===5?metal:basic);
      if(k===8)set.storm=add(trunk,'Held storm',b=>stormThreads(b,c),light);
      if(k===4){
        set.otherSpell=add(trunk,'Echo',set.spell.geometry,basic);
        set.boots=limbs.map(leg=>{
          const obj=add(leg.foot,'Jet nozzle',set.spell.geometry,basic);
          obj.position.set(0,-.023,.047);return obj;
        });
      }
    }
    set.sparks=add(rig,'Sparks',b=>spark(b,c,k),basic);
    set.field=add(rig,'Spiral',b=>field(b,c,k),light);
    set.crown=add(rig,'Rune disc',b=>halo(b,c,k),basic);
    set.pulse=add(rig,'Impulse',b=>{
      circle(b,0,0,0,.882,.032,c[3],32);
      for(let j=0;j<8;j++)circle(b,0,0,.008,1,.057,c[2],4,.52,TAU*j/8);
    },light);
    set.companion=add(body,'Companion crest',b=>{
      for(const s of [-1,1]) {
        b.box(c[4],s*.233,.384,.227,.072,.077,.034,.01,0,0,PI/4);
        b.box(c[2],s*.233,.384,.249,.044,.043,.012,.004,0,0,PI/4);
      }
    },basic);
    set.link=add(trunk,'Relay',b=>{
      ring(b,0,0,.026,.153,.021,.014,c[3],c[2],11);
      for(let j=0;j<3;j++){
        const a=j*TAU/3;
        b.emblem(points(4,.158*sin(a),.158*cos(a),.043,.061,a),.031,c[4]);
      }
    },light);
    set.press=add(bar,'Charged ends',b=>{
      for(const s of [-1,1]) {
        for(let i=0;i<6;i++){
          const a=TAU*i/6;
          b.box(c[3],.89*s,.292*sin(a),.292*cos(a),.117,.027,.039,0,-a,0,.1*s);
        }
      }
    },basic);
  }
  function pose(s,t,dt,g,effort,stride,pace,attacking,cast,flight,settle) {
    const k=min(8,max(0,s.skin|0)),step=min(10,max(0,s.step|0)),action=s.action||'idle';
    const asc=sat(s.ascend||0),jump=sat(s.jump||0);

    if(k!==current)dress(k);
    const reduced=!!s.reduced,fx=s.aura!==false,clock=reduced?0:t;
    const strike=sat(s.strike||0), form=s.form||k, final=form===8&&asc>0;
    if(previousStep>=0&&step>previousStep)reward=1;
    previousStep=step;reward=max(0,reward-min(.09,dt)*1.59);
    const surge=sin(PI*asc),flash=sin(PI*cast);
    const walking=s.tread||action==='walk'||action==='run';
    const workout=bar.visible||action==='curl'||action==='punch'||action==='duel';
    const pct=reduced?0:surge;
    const scale=1+.22*g;
    set.crest.visible=k===7?!!(s.helmet??(step>=5)):step>=5;
    if(set.crest.visible)set.crest.scale.setScalar(1+(reduced?0:.103*reward*sin(PI*reward)));
    set.companion.visible=step>=7;
    // Both co-op and solo players receive the hand-off at level seven.
    const relay=max(attacking,cast?flash:0,workout?sin(PI*(s.phase||0)):0);
    set.link.visible=fx&&!reduced&&step>=7&&relay>.062;
    if(set.link.visible){
      const partner=!!s.orbit?.length;
      set.link.position.copy(limbs[1].hand.position);
      set.link.position.z+=.127;
      set.link.position.y+=.112+.075*sin(relay*PI);
      set.link.scale.setScalar(relay*(partner?1.179:.933));
      set.link.rotation.z=(partner?1:-1)*clock*2.731;
    }
    set.press.visible=fx&&step>=6&&action==='barbell'&&effort>.21;
    set.press.rotation.x=clock*7;
    for(const leg of limbs) {
      leg.guard.visible=step>=4||!!(k===4&&asc);
      leg.band.visible=step>=2||!!(k===4&&asc);
      if(k===4&&asc&&!reduced) {
        const q=ease(asc,.321+(leg.s>0?.066:0),.534+(leg.s>0?.066:0));
        leg.guard.position.set(leg.s*.36*(1-q),.313*(1-q),-.212*(1-q));
        leg.guard.scale.setScalar(.41+.59*q);
        leg.band.scale.setScalar(.115+.885*ease(asc,.53,.74));
      }else{
        leg.guard.position.set(0,0,0);leg.guard.scale.setScalar(1);leg.band.scale.setScalar(1);
      }
      if(fx&&!reduced&&step>=3&&(walking||workout||flight>.1||asc||cast||s.attack))follow(leg.streak,leg.target,dt);
      else leg.streak.visible=false;
    }
    if(set.cape){
      const cape=set.cape;
      const yaw=root.rotation.y,dyaw=Math.atan2(sin(yaw-lastYaw),cos(yaw-lastYaw));
      lastYaw=yaw;
      const q=dt>0?1-Math.exp(-min(.1,max(0,dt))*7.5):1;
      inertia+=((walking?.57:0)+.58*flight+.22*effort+.78*pct-inertia)*q;
      bank+=(max(-.39,min(.39,dt?dyaw*4:0))-bank)*q;
      cape.position.set(0,.499*body.scale.y,-.241*body.scale.z);
      cape.rotation.set(.103+(reduced?0:inertia*(k===8?.72:1)),reduced?0:bank,.027*sin(clock*3));
      const fold=!reduced&&asc&&form===6?.145+.855*ease(asc,.314,.711):1;
      cape.scale.set((1+.298*g+.168*pct)*fold,min(1,(trunk.position.y+.37)/(k===8?1.14:1.04)),1);
      const attr=cape.geometry.attributes.position,rest=cape.userData.rest;
      if(!reduced||!cape.userData.still){
        for(let n=0;n<rest.length;n+=3){
          const d=-rest[n+1], x=rest[n];
          attr.array[n]=x+d*d*(.041*sin(clock*4.8-d*4)+.48*bank);
          attr.array[n+2]=rest[n+2]+d*(.023+.060*inertia)*sin(clock*6.6+x*6-d*4.2);
        }
        attr.needsUpdate=true;cape.userData.still=reduced;
      }
    }
    if(set.eighth){
      const orb=set.eighth;
      orb.visible=fx&&final&&asc>.712&&strike<.321;
      if(orb.visible){
        orb.position.copy(limbs[0].hand.position);orb.position.y+=.268+.035*sin(clock*4.86);
        orb.position.lerp(limbs[1].hand.position,ease(strike,0,.294));
        orb.rotation.z=clock*.623;
        orb.scale.setScalar((.76+.41*ease(asc,.72,.95))*(1-ease(strike,.202,.324)));
      }
      set.imprints.visible=fx&&!!asc;
      const count=final?min(7,Math.floor(asc*11.2)):7;
      set.imprints.geometry.setDrawRange(0,count*set.imprints.geometry.index.count/7);
    }
    if(set.spell){
      const active=cast>0&&cast<1;
      const a=set.spell, h=limbs[1].hand.position;
      a.visible=fx&&(active||(k===4&&flight>.05));
      if(set.storm)set.storm.visible=a.visible&&!reduced;
      if(k===1&&a.visible){
        a.position.copy(h);a.rotation.set(-.522-.264*flash,trunk.rotation.y*.41,-.318*flash,'YXZ');
        a.scale.set(.86,.86,.143+1.273*flash);
      }else if(k===3){
        a.visible=fx&&(active||s.charged&&s.attack>0||s.absorb>0);
        if(a.visible){
          a.position.z=.002+.007*flash;
          a.scale.copy(body.scale);
        }
      }else if(k===4){
        for(let i=0;i<2;i++){
          const boot=set.boots[i],jet=i?set.otherSpell:a;
          boot.visible=jet.visible=a.visible;
          if(!jet.visible)continue;
          jet.position.copy(limbs[i].hand.position);
          jet.rotation.set(.247+.315*flash,0,-limbs[i].s*.177);
          const power=.562+.467*max(flight,flash)+.081*sin(19*clock+i);
          jet.scale.set(.81,power,.81);boot.scale.set(.91,power*1.35,.91);
        }
      }else if(k===5&&a.visible){
        const fling=sin(PI*ease(cast,.411,.861));
        a.position.copy(h);a.position.y+=.106+.516*fling;a.position.z+=.231+.658*fling;
        a.rotation.x=fling*3.911;a.scale.setScalar(.156+.936*flash);
      }else if(k===8&&a.visible){
        const scatter=ease(cast,.312,.794);
        a.position.copy(h);a.position.z+=.157+scatter*.735;
        a.rotation.z=(reduced?0:clock*.408+scatter*1.33);
        a.scale.setScalar(.093+.537*flash+.43*sin(PI*scatter));
        if(set.storm.visible){
          const send=ease(cast,.514,.821),catching=ease(cast,.063,.272);
          const fork=set.storm;
          fork.position.copy(h);fork.position.z+=.152+send*.891;
          fork.rotation.set(.201+1.161*send,.083,-.371*(1-catching));
          fork.scale.setScalar(.021+.917*catching*(1-ease(cast,.79,.991)));
        }
      }
    }
    set.sparks.visible=fx&&(step>=8||asc>.01);
    set.sparks.rotation.y=clock*(1.9+.08*step);
    set.sparks.position.y=.12+.098*sin(clock*4.7)+surge*.72;
    set.sparks.scale.setScalar(scale*(1+.139*effort));
    set.field.visible=fx&&(step>=9||asc>.01);
    set.field.rotation.y=-clock*(1.35+.76*effort);
    const spread=scale*(1+.124*pct+.046*sin(clock*4.1));
    set.field.scale.set(spread,.851+.065*pct,spread);
    set.crown.visible=fx&&(step>=10||asc>.073);
    set.crown.position.set(0,1.428,-.566-.089*g);
    set.crown.rotation.z=clock*.362+TAU*(reduced?0:asc);
    set.crown.scale.setScalar((.946+.064*g)*(1+.161*pct));
    const footfall=pace>0?stride*2%1:0;
    const stomp=action==='squat'?sat(((s.phase||0)-.66)/.34):settle<1?settle:jump>0?0:
      s.charged&&s.attack?ease(s.attack,.44,.933):footfall;
    const wave=strike?ease(strike,.324,.947):reward>0?1-reward:k===3&&cast?cast:
      k===5&&asc?ease(asc,.434,.699):k===3&&asc?ease(asc,.33,.741):step>=8?stomp:0;
    set.pulse.visible=fx&&!reduced&&wave>.001&&wave<.998;
    const heel=walking&&!asc&&!strike&&!reward&&!jump&&!attacking&&settle===1;
    set.pulse.position.set(heel?(stride>.5?-.211:.211):0,.045,heel?.074:0);
    set.pulse.rotation.x=-PI/2;
    set.pulse.scale.setScalar(heel?.121+.352*wave:.357+1.25*wave);
  }
  return {pose,dispose(){clear();basic.dispose();light.dispose();fabric.dispose()}};
}
