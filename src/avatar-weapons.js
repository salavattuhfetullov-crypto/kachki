import * as T from '../vendor/three.module.min.js';
import {sign,points,line,circle,plate,disk,ring,turn,mirror,rod,gem} from './avatar-parts.js';
import {star} from './avatar-forms.js';

const {PI,min,max,cos,sin,abs}=Math, TAU=2*PI;
const sat=x=>max(0,min(1,x)),lerp=(a,b,t)=>a+(b-a)*t;
function smooth(p,a,b){const x=sat((p-a)/(b-a));return x*x*(3-2*x)}
const pulse=(p,a,b,c,d)=>smooth(p,a,b)*(1-smooth(p,c,d));
const steel=0x9caec8,silver=0xe0f3ff,slate=0x485a78,ink=0x171731,bronze=0xad5720,gold=0xffb52b,ivory=0xffe98a;
const red=0xd91e30,blue=0x1c4cb8,darkRed=0x6d1125,grip=0x723423,orange=0xff8a1f,ice=0x80f6ff;
const pairs=[true,false,false,true,true,false,true,false,true,false,true,false,false,false,false,false];
const defaultGear=[-1,1,2,4,6,8,10,12,-1];
export function costumeMove(p,k){
  if(!(p.cast>0&&p.cast<1)||(p.training!=null&&p.training>=0&&p.training<=3)||p.tread)return 0;
  // The retro scene and previews can request a pure costume move. In V3
  // exploration it is the equipped item that determines which move to play.
  return p.world==null||p.weapon==null||p.weapon<0||p.weapon===defaultGear[k]||
    k===8&&p.weapon>=14 ? sat(p.cast):0;
}
const colour=[0xffd743,0xc0feff,0xa9d2ff,0x71d2ff,0xbe66ff,0xbd82ff,ice,0xff8635,0xcdf66a,0xc0ff6f,0xffad43,0x43f9ba,ice,0xbfe9ff,0xffec6b,0x98fff5];

function handle(b,top,bottom,r,c,band,garnish=gold){
  b.profile([[bottom,r*1.17,r*1.17,garnish],[bottom+.061,r*.98,r*.98,c],
    [top-.079,r,r,band],[top,r*1.23,r*1.23,band]],10,1,.46);
  for(let y=bottom+.087;y<top-.084;y+=.064)
    b.profile([[y,r*1.11,r*1.11,band],[y+.011,r*1.11,r*1.11,band]],9);
}
// Short handle, heft in the broad head and a leather strap. The upper face
// is at +.539 local, coinciding with the floor at the final rune strike.
export function hammerShape(b,rune=false){
  const rim=rune?gold:steel,body=rune?0x263552:slate,light=rune?ivory:silver;
  handle(b,.301,-.184,.037,rune?0x391e32:grip,rune?bronze:steel,rim);
  ring(b,0,-.243,.008,.072,.016,.02,rune?bronze:grip,0x512321,12);
  b.box(body,0,.395,0,.479,.259,.245,.031);
  b.box(rim,0,.395,0,.337,.283,.256,.013);
  b.box(body,0,.396,0,.304,.265,.279,.017);
  for(const s of [-1,1]){
    b.box(rim,s*.214,.395,0,.117,.288,.288,.031);
    b.box(body,s*.258,.395,0,.036,.242,.239,.014);
    for(const j of [-1,1]) {
      b.box(light,s*.198,.395,.139*j,.023,.222,.017);
      b.box(light,s*.144,.395,.136*j,.021,.229,.02);
    }
    const i=b.p.length;
    plate(b,[[0,.503],[.114,.473],[.114,.32],[0,.289],[-.114,.32],[-.114,.473]],.144,.016,rune?slate:steel,body);
    if(rune){
      sign(b,8,0,.397,.16,.193,light);
      for(const k of [-1,1])line(b,.073*k,.362,.089*k,.428,.15,.014,light);
    }else{
      disk(b,0,.396,.149,.081,.013,body,slate);
      circle(b,0,.396,.151,.067,.012,light,9);
      circle(b,0,.396,.152,.04,.011,light,6);
    }
    if(s<0)mirror(b,i);
  }
  if(rune){
    for(const s of [-1,1]){
      const i=b.p.length;
      ring(b,0,0,.036,.106,.017,.024,light,body,8);
      gem(b,0,0,.03,.067,.072,.027,rim,light,4);
      turn(b,i,s*.251,.395,0,s*PI/2);
    }
  }
}

function shield(b) {
  // A convex spun shield with concentric metal and enamel ribbons.
  const i=b.p.length;
  b.profile([[.096,.037,.037,slate],[.121,.262,.262,slate],[.139,.387,.387,steel],
    [.163,.395,.395,red],[.189,.383,.383,red],[.239,.318,.318,silver],
    [.271,.251,.251,red],[.293,.186,.186,blue],[.309,.119,.119,blue],[.314,.009,.009,blue]],32,1,.96);
  turn(b,i,0,0,0,0,PI/2);
  star(b,0,0,.316,.171,0xfffcfb);
  for(const s of [-1,1])b.box(grip,.088*s,0,.064,.046,.262,.139,.014,.1);
}

function arcane(b,side) {
  const alt=side<0,x=alt?0xffab29:0xe86317,c=alt?0xffdf77:0xffb02c;
  ring(b,0,0,.172,.252,.017,.031,x,c,28);
  ring(b,0,0,.168,.218,.009,.025,c,orange,24);
  for(let i=0;i<2;i++)ring(b,0,0,.179,.178,.017,.017,x,c,alt?4:6,TAU,i*(alt?PI/4:PI/6));
  for(let j=0;j<12;j++){
    const a=TAU*j/12;
    b.emblem(points(4,.23*sin(a),.23*cos(a),.011,.023,a),.185,c);
    if(j%2===0)circle(b,0,0,.18,.289,.013,c,4,PI*.21,a);
  }
  if(alt)sign(b,6,0,0,.179,.162,c);
  else ring(b,0,0,.173,.077,.014,.021,c,orange,10);
}

function weaponMesh(b,id,s,tier){
  const shade=colour[id];
  switch(id) {
    case 0:
      b.box(red,0,-.018,.036,.269,.268,.272,.08);
      b.box(darkRed,0,.093,.003,.231,.093,.225,.022);
      b.box(ink,-s*.105,.002,.095,.104,.167,.154,.038,-.121);
      b.box(ink,0,-.006,.17,.176,.129,.033,.014);
      sign(b,0,0,-.009,.193,.111,shade);
      break;
    case 1:{
      b.box(ink,0,.063,-.011,.217,.092,.172,.021);
      b.box(steel,.049*s,.052,.086,.173,.119,.127,.027);
      disk(b,s*.065,.051,.157,.068,.017,blue);
      disk(b,s*.065,.051,.162,.042,.013,silver);
      disk(b,s*.065,.051,.17,.024,.021,ink);
      const i=b.p.length;
      disk(b,0,0,.058,.103,.071,slate,ink);
      ring(b,0,0,.064,.091,.029,.026,silver,steel,12);
      disk(b,0,0,.069,.046,.02,red);
      turn(b,i,.099*s,.055,.014,s*PI/2);
      break;
    }
    case 2:shield(b);break;
    case 3:{
      const i=b.p.length;
      for(let j=-1;j<=1;j++){
        disk(b,0,0,j*.06,.199,.044,blue,steel,20);
        ring(b,0,0,j*.06+.004,.197,.024,.012,silver,steel,20);
        ring(b,0,0,j*.06+.005,.139,.028,.012,red,darkRed,16);
        star(b,0,0,.068,.086,silver);
      }
      turn(b,i,0,0,.123,0,-.791,-.21*s);
      break;
    }
    case 4:
      b.box(0x282e46,0,.063,.071,.232,.124,.159,.036);
      for(let j=-1;j<=1;j++){
        b.box(steel,.071*j,.05,.139,.042,.098,.053,.008);
        b.box(0x9d53ef,.071*j,.077,.165,.022,.042,.013);
      }
      break;
    case 5:{
      handle(b,.761,-.393,.028,ink,slate,steel);
      b.profile([[.647,.036,.036,steel],[.713,.049,.049,ink],[.761,.046,.046,steel],[.932,.004,.004,silver]],5);
      const shape=[[-.067,.616],[-.106,.788],[0,1.035],[.106,.788],[.067,.616],[0,.69]];
      plate(b,shape,.023,.055,steel,slate,silver);
      plate(b,[[0,.71],[.063,.794],[0,.961],[-.063,.794]],.029,.067,0x512f78,ink,0x512f78);
      b.emblem(points(4,0,.817,.032,.094),.031,shade);
      b.box(0x913cf2,0,.524,0,.092,.051,.092,.012);
      break;
    }
    case 6:
      b.box(red,0,.077,.019,.225,.149,.203,.044);
      disk(b,0,0,.108,.107,.079,darkRed);
      ring(b,0,0,.132,.095,.019,.031,gold,bronze,12);
      disk(b,0,0,.127,.081,.038,ice);
      disk(b,0,0,.131,.054,.021,silver);
      break;
    case 7:{
      const i=b.p.length;
      b.profile([[-.177,.124,.124,darkRed],[-.136,.162,.162,red],[.053,.17,.17,bronze],
        [.133,.183,.183,gold],[.217,.161,.161,slate],[.364,.152,.152,red],
        [.406,.172,.172,ink],[.447,.127,.127,red]],12,.639,.13);
      turn(b,i,0,0,0,0,PI/2);
      for(let j=0;j<4;j++)b.box(steel,s*.149,0,.104+j*.064,.051,.177,.034);
      disk(b,0,0,.457,.113,.035,ink);
      ring(b,0,0,.471,.097,.022,.021,gold,bronze,12);
      disk(b,0,0,.469,.074,.022,ice);
      b.box(darkRed,0,.173,.037,.134,.072,.177,.017);
      b.box(shade,0,.202,.133,.086,.022,.047,.004);
      break;
    }
    case 8:
      b.box(0x4b4d43,0,-.007,.014,.309,.311,.319,.063,.188,0,s*.197);
      for(let j=0;j<3;j++){
        b.box(j===1?0x8c8778:0x696b5d,(j-1)*.119,-.011,.104,.127,.257,.231,.034,-.166,.021,s*.069);
        b.box(shade,(j-1)*.119,.061,.221,.044,.069,.013,.004,-.18,.06*j,.278*s);
      }
      b.box(0x656558,-.147*s,-.011,.007,.155,.249,.164,.038,-.126,.052,-.261*s);
      break;
    case 9:
      handle(b,.438,-.267,.046,0x42281b,0x896044,slate);
      b.profile([[.143,.087,.109,0x5b584a],[.233,.149,.161,0x737260],[.51,.205,.211,0x484739],[.626,.166,.183,0x5b5744]],8,.616,.059);
      for(let j=0;j<6;j++){
        const a=j*PI/3;
        b.box(j%2?0xa2a287:0x88867c,.151*sin(a),.422,.151*cos(a),.124,.225,.116,.017,.12,a,-.038);
      }
      b.profile([[.277,.174,.179,shade],[.302,.18,.18,0x52564a],[.347,.182,.182,0x696956]],9);
      break;
    case 10:arcane(b,s);break;
    case 11:
      handle(b,.646,-.498,.03,grip,gold,bronze);
      ring(b,0,.701,.039,.172,.036,.074,gold,bronze,18,1.601*PI,.63);
      ring(b,0,.701,.031,.114,.019,.054,orange,bronze,8,1.524*PI,-.471);
      gem(b,0,.705,-.019,.051,.116,.073,0x10bf8d,0xc3ffbb,6);
      b.box(orange,0,.45,0,.108,.048,.118,.023);
      break;
    case 12:hammerShape(b);break;
    case 13:
      handle(b,.679,-.326,.039,0x61351f,bronze,steel);
      for(const d of [-1,1]){
        const outline=[[.036,.357],[.186,.407],[.266,.346],[.311,.502],[.281,.71],[.163,.606],[.034,.587]].map(([x,y])=>[x*d,y]);
        plate(b,outline,.051,.101,slate,steel);
        plate(b,[[.237,.389],[.267,.35],[.316,.506],[.281,.71],[.22,.658],[.253,.522]].map(([x,y])=>[x*d,y]),.057,.115,silver,steel,silver);
        line(b,.182*d,.468,.206*d,.569,.061,.018,ice);
      }
      plate(b,points(6,0,.516,.105,.17),.096,.191,steel,slate);
      sign(b,7,0,.507,.107,.16,0x145e82);
      break;
    case 14:hammerShape(b,true);break;
    case 15:
      b.box(gold,0,.041,.013,.266,.318,.223,.059,.078);
      b.box(bronze,0,.133,0,.298,.097,.261,.029);
      for(let j=-1;j<=1;j++)b.box(ivory,j*.081,-.082,.071,.084,.173,.159,.026,-.169);
      disk(b,0,.037,.168,.131,.081,ink,bronze,12);
      ring(b,0,.037,.176,.117,.023,.016,gold,ivory,12);
      for(const d of [-1,1]){
        b.emblem([[-.065,.037+d*.067],[.065,.037+d*.067],[0,.037]],.177,shade);
        circle(b,0,.037,.189,.154,.009,ivory,9,PI*.814,d*PI/2);
      }
  }
  // Forging changes the material and the number of raised pins. Higher tiers
  // are distinguishable even with aura and other transient effects disabled.
  if(tier){
    const c=[0,0xd38750,silver,gold][tier];
    const y=[.078,.119,-.257,.118,.07,.513,.121,.137,.109,.254,-.201,.447,.295,.369,.295,.136][id];
    const z=[.164,.147,.283,.162,.155,.049,.138,.419,.205,.18,.186,.064,.157,.076,.157,.153][id];
    const radius=[5,9,11,12,13,14].includes(id)?.023:.027;
    for(let i=0;i<tier;i++){
      const x=(i-(tier-1)/2)*.054;
      b.emblem(points(4,x,y,radius,1.27*radius),z,c,.019,bronze);
      b.emblem(points(4,x,y,radius*.491,.75*radius),z+.0014,shade);
    }
    if([5,9,11,12,13,14].includes(id)){
      b.profile([[.126,.057,.057,c],[.149,.058,.058,ink],[.166,.056,.056,c],[.179,.053,.053,c]],8);
    }
  }
}
function claws(b){
  for(let j=-1;j<=1;j++){
    const x=j*.071;
    const i=b.p.length;
    b.profile([[0,.023,.019,steel],[.069,.026,.014,silver,.019],[.191,.019,.011,silver,.03],
      [.291-abs(j)*.04,.002,.001,silver,.081]],5,.8,.123);
    turn(b,i,x,.037,.143,j*.202,1.57);
  }
}
function lineCast(b) {
  for(let j=0;j<12;j++){
    const a=j*.71;
    b.box(j%2?0xdfedfd:silver,.012*cos(a),.012*sin(a),j*.081,.027,.028,.123,0,-.114*sin(a),.107*cos(a));
  }
  for(const s of [-1,1])b.box(steel,.037*s,0,.948,.037,.056,.147,.009,.034,s*.338);
}
function power(b,id) {
  const c=colour[id];
  for(let j=0;j<7;j++){
    const a=TAU*j/7;
    b.emblem(points(4,.217*sin(a),.217*cos(a),.021,.067,a),.011,c);
    circle(b,0,0,.007,.283,.021,c,5,.65,a+.071);
  }
  circle(b,0,0,.005,.156,.013,c,16);
}

const heavy=[5,9,11,12,13,14], blunt=[9,12,13,14];
const named=['Sparring gloves','Line caster','Shield','Discs','Panther claws','Vibranium spear','Repulsor','Impulse cannon',
  'Boulder fists','Seismic club','Mystic circles','Mystic staff','Mjolnir','Storm axe','Runic hammer','Fate gauntlet'];

export function createArsenal({trunk,limbs,part,owned,metal}){
  const light=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.83,depthWrite:false,side:T.DoubleSide});
  light.forceSinglePass=true;
  const items=[];
  let key=-11,which=-1,tier=0,mode=0,attack=0,charged=false,prep=0,hit=0,travel=0,returning=0,sweep=0;
  let previousStrike=0,jabSide=1;
  let left=false,paired=false,long=false,club=false,busy=false,active=false,special=false,show=true,move=false;
  const equip=(side,builder,name,material=metal)=>{
    const mesh=part(trunk,name,builder,material);
    mesh.visible=false;mesh.userData.side=side;return mesh;
  };
  function clear(){
    for(const item of items)for(const obj of item.meshes){
      obj.removeFromParent();if(owned.delete(obj.geometry))obj.geometry.dispose();
    }
    items.length=0;
  }
  function forge(id,grade){
    const token=((id+1)*4+grade)*2+(left?1:0);
    if(token===key)return;
    clear();key=token;
    if(id===-1)return;
    for(const s of [-1,1]){
      if(!paired&&s!==(left?-1:1))continue;
      const tool=equip(s,b=>weaponMesh(b,id,s,grade),named[id]);
      const flare=equip(s,b=>power(b,id),'Charge',light);
      const blade=id===4?equip(s,claws,'Claws'):id===1?equip(s,lineCast,'Grapple'):null;
      items.push({s,tool,flare,blade,meshes:blade?[tool,flare,blade]:[tool,flare]});
    }
  }
  function begin(p,skin,workout,walking) {
    // An explicitly empty equipment slot is respected in the wardrobe. A
    // story shot still binds the acquired object on its scripted keyframe.
    const film=p.ascend>0,skill=p.cast>0&&p.cast<1&&!workout;
    const configured=p.weapon==null?defaultGear[skin]:(p.weapon|0);
    const story=film&&p.form===8?14:defaultGear[skin];
    special=skill&&!!costumeMove(p,skin);
    which=film||special&&p.world==null?story:configured;
    if(which<0||which>15)which=-1;
    tier=max(0,min(3,p.weaponTier|0));mode=max(0,min(1,p.attack||0));
    // The king holds the optional mallet low in his left hand, leaving the
    // gesture hand completely free. The ceremonial strike still uses the right.
    paired=!!pairs[which];left=which===2||skin===8&&which===14&&!film;
    long=heavy.includes(which);club=blunt.includes(which);
    busy=workout;move=walking;
    attack=!busy&&!film&&!p.pull?(skill?sat(p.cast):mode):0;
    active=attack>0&&attack<1;charged=!!p.charged||skill;
    if(previousStrike>.52&&attack<previousStrike-.33)jabSide*=-1;
    previousStrike=attack;
    prep=pulse(attack,0,charged?.258:.169,charged?.297:.191,charged?.411:.342);
    hit=pulse(attack,charged?.218:.126,charged?.465:.394,.546,.876);
    travel=sin(PI*smooth(attack,.287,.822));
    returning=pulse(attack,.628,.802,.859,1);
    sweep=sin(PI*attack);
    show=!p.pull&&(which>0||which===0&&(p.step>0||active));
    forge(which,tier);
    return active?sweep:0;
  }
  function body(p){
    if(!active||special||p.reduced)return;
    const swing=(left?-1:which<=0?jabSide:1)*(charged?1.32:1), strike=hit-.54*prep;
    trunk.rotation.y-=swing*strike*(paired&&which!==4?.101:club?.367:.247);
    trunk.rotation.x+=(club?.272:which===4?.189:.122)*strike-.052*prep;
    trunk.position.y-=.056*prep+(club?.111:.026)*hit;
    trunk.position.z+=.084*hit-.049*prep;
    if(which===10||which===11)trunk.rotation.z+=.104*sweep;
  }
  function aim(side,target,spread){
    if(show&&!busy&&!special){
      // Outfits and weapons are independent. In particular a crouching hero
      // must clear the floor when carrying someone else's shield or staff.
      if(which===2&&side<0&&!move)target.y=max(.215,target.y);
      if(which===10)target.y=max(.119,target.y);
      if((which===5||which===11)&&side>0)target.y=max(.165,target.y);
    }
    if(!active||special)return;
    const use=(paired||side===(left?-1:1));
    const minor=paired&&side!==(which===0?jabSide:1),gain=charged?1.1:1;
    const wind=prep*(charged?1.279:1);
    const q=smooth(attack,0,.148)*(1-smooth(attack,.796,1));
    let x,y,z;
    if(!use){
      x=spread+.148+.139*hit;y=.212+.109*prep;z=.162+.093*prep-.116*hit;
    }else if(long){
      x=spread+.073+.137*wind;
      y=.277+.395*wind+(club?.424*sweep-.13*hit:.219*hit);
      z=.291-.289*wind+.372*hit;
    }else if(which===10){
      x=spread+.021+.111*sin(attack*TAU+side);y=.372+.164*cos(attack*TAU+side);z=.337+.213*hit;
    }else if(which===2||which===3){
      x=spread+.117*wind-.196*hit;y=.297+.101*prep+.179*hit-.072*returning;
      z=.237+.354*hit-.149*prep+.115*returning;
    }else if(which===4){
      const cross=pulse(attack,.147,.399,.482,.71);
      x=spread+.176*prep-(charged?.246:spread+.169)*cross;
      y=.389+.307*prep-.026*hit+side*(charged?.041:.136)*cross;z=.341-.127*prep+.286*hit;
    }else if(which===8){
      x=spread+.163;y=.14+.438*wind-.121*hit;z=.19+.331*hit;
    }else{
      const strong=!minor||charged;
      x=spread+.061*wind-(strong?.149:.08)*hit;
      y=.192+.098*wind+(strong?.263:.079)*hit;
      z=.241+(strong?.443:.131)*hit*gain-.145*wind-.08*returning;
    }
    target.x=lerp(target.x,side*x,q);target.y=lerp(target.y,y,q);target.z=lerp(target.z,z,q);
  }
  function draw(p,t,g,slam){
    const reduced=!!p.reduced,clock=reduced?0:t,asc=p.ascend||0;
    const isThrow=which===2&&charged||which===3||which===5&&charged||which===12||which===14&&charged;
    const launched=isThrow&&active;
    const hide=(busy&&which!==2)||!show;
    for(const {s,tool,flare,blade} of items){
      const hand=limbs[s>0?1:0].hand;
      tool.visible=!hide;flare.visible=false;if(blade)blade.visible=false;
      if(hide)continue;
      const back=which===2&&(busy||move&&!active&&!asc);
      const noPalm=!long&&which!==2&&which!==3;
      const size=1+(long?.118:.184)*g+.023*tier+.029*prep;
      tool.scale.setScalar(size);
      if(back){
        tool.position.set(0,.274,-.272-.052*g);tool.rotation.set(.07,PI,0);continue;
      }
      if(long||which===2||which===3)hand.geometry=limbs[s>0?1:0].closed;
      tool.position.copy(hand.position);
      let pitch=0,yaw=0,roll=0;
      if(noPalm){
        yaw=.182*s;roll=hand.rotation.z;
        if(which===0||which===8||which===15){
          roll*=.44;pitch=-.186*prep+.211*hit;
          if(which===8&&p.skin===5)tool.scale.multiplyScalar(1.241);
        }
        if(which===1){roll=-.34;pitch=active&&p.cast?-.779:-trunk.rotation.x*.87}
        if(which===4){pitch=.21-.493*prep+.117*hit;yaw+=s*(.183*prep-.32*hit)}
        if(which===7)yaw=.041*s-.097*hit;
        if(which===10){
          roll=s*(clock*.497+attack*TAU*1.53);
          tool.position.z+=.091;
        }
        if(which===6){
          pitch=p.cast?.858*prep+.815*hit:0;
          if(p.jump)pitch+=.71*(p.world==null?sin(PI*p.jump):p.jump);
        }
      }else if(which===2){
        yaw=-.352+hit*(charged?.663:-.981);pitch=-.108+.16*hit;roll=.064;
        if(asc&&!reduced){
          const arrival=1-smooth(asc,.276,.616);
          roll+=TAU*arrival;tool.position.x-=arrival*1.211;tool.position.y+=arrival*.463;
        }
      }else if(which===3){yaw=.191*s;pitch=.122;roll=s*.078}
      else{
        pitch=.127+(which===5?1.287:which===11?.419:1.518)*hit-(club?.758:.414)*prep-.132*returning;
        roll=(which===5||which===11?-.201:-.296)-.313*prep+.379*hit;
        yaw=.036-.067*prep;
        if(move&&!active){pitch+=.219;roll-=.057}
        if(asc&&which===12&&!reduced){
          const arrival=1-smooth(asc,.217,.584);
          tool.position.y-=arrival*.753;tool.position.x-=arrival*.392;
          tool.position.z+=arrival*.237;roll+=TAU*arrival;
        }
        roll*=s;
        if(which===13&&charged&&!reduced)pitch+=TAU*smooth(attack,.23,.787);
        if(slam){
          yaw*=1-slam;roll*=1-slam;
          pitch=lerp(pitch,PI-trunk.rotation.x,slam);
          tool.scale.setScalar(1+.118*g);
        }
      }
      if(launched&&(which!==3||s>0||charged)){
        tool.position.z+=travel*(charged?1.238:.747);
        tool.position.y+=travel*(.286+max(0,trunk.rotation.x)*(charged?1.236:.759));
        tool.position.x+=s*.207*sin(TAU*smooth(attack,.287,.822));
        if(!reduced){
          const spin=TAU*smooth(attack,.287,.822);
          if(which===12||which===14)pitch+=spin;else if(which!==5)roll+=spin*(which===3?2:1);
        }
      }
      tool.rotation.set(pitch,yaw,roll,'YXZ');
      if(blade){
        blade.visible=which===4||active&&!special;
        blade.position.copy(tool.position);
        blade.quaternion.copy(tool.quaternion);
        blade.scale.setScalar(size);
        if(which===4){
          const extend=.489+tier*.087+(charged?.671:.487)*sweep;
          blade.scale.z*=extend;
          blade.translateZ(.14*size*(1-extend));
        }else{
          blade.translateX(.056);
          blade.translateZ(.155);
          blade.scale.z*=max(.051,hit)*(charged?2.176:1.416);
        }
      }
      if(p.aura!==false&&!reduced&&active&&(charged||tier>=2)){
        flare.visible=true;flare.position.copy(tool.position);
        flare.quaternion.copy(tool.quaternion);
        if(long){flare.translateY(which===5||which===11?.78:.381);flare.translateZ(.151)}
        else flare.translateZ(which===7?.49:which===2?.328:which===10?.223:.191);
        flare.scale.setScalar((.193+.811*sweep)*(charged?1.414:.963));
        flare.rotateZ((which===10?1:-1)*t*2.7);
      }
    }
  }
  return {begin,body,aim,draw,dispose(){clear();light.dispose()}};
}
