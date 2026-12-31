import * as T from '../vendor/three.module.min.js';

// Each palette is a complete outfit, independent from the player's team colour.
// Shell, deep fabric, piping, energy core, polished trim and mantle.
const outfits = [
  null,
  [0x077873,0x0c2940,0x19dcc0,0x6fffdb,0xd4fff0,0x0b5557],
  [0x244fc6,0x10264a,0x448dff,0x4fe9ff,0xd5edff,0x233d83],
  [0x52298b,0x201c45,0xa36eff,0xff85ff,0xcac0ff,0x482372],
  [0xeb6317,0x293655,0xffae29,0x7affff,0xfff1d0,0x592e21],
  [0x267144,0x173b38,0x78b944,0xc9ff56,0xcfdb8d,0x125448],
  [0xa62c84,0x311e51,0xff49b2,0xff91f6,0x8cfff9,0x76238d],
  [0x18619a,0x0e2843,0x50caff,0x8afaff,0xb7e4ff,0x11548a],
  [0xffedc2,0x42304c,0xffb728,0xfff994,0xffffee,0x552f71]
];
const { cos, sin, abs, min, max, PI } = Math, TAU=2*PI;
const sat=x=>max(0,min(1,x)), white=0xfffeef, coal=0x182338;
function ease(value,from,to){const u=sat((value-from)/(to-from));return u*u*(3-2*u)}
const signs=[
  [[-.18,.44,.28,.44,-.06,.02,.28,.02,-.26,-.46,.01,-.11,-.29,-.11,.03,.44]],
  [[-.46,-.12,-.16,.33,.13,-.31,.46,.12],[-.44,.2,-.25,.44],[.26,-.43,.44,-.18]],
  [[-.41,.33,0,.48,.41,.33,.31,-.17,0,-.48,-.31,-.17,-.41,.33],[-.14,.11,0,-.14,.14,.11]],
  [[-.49,-.02,-.29,-.02,-.17,.23,0,-.41,.18,.43,.27,-.02,.49,-.02]],
  [[-.46,.36,0,-.43,.46,.36],[-.21,.43,0,.06,.21,.43]],
  [[-.42,.15,-.14,.41,.29,.33,.46,-.05,.14,-.43,-.31,-.33,-.42,.15],[-.14,.41,.11,.08,-.13,-.07,.14,-.43]],
  [[-.03,.46,-.39,.14,-.11,-.23,.14,.04],[.03,-.46,.39,-.14,.11,.23,-.14,-.04]],
  [[-.39,.3,-.24,.08,.07,.08,-.11,-.43,.39,.2,.08,.2,.21,.44]],
  [[0,.5,-.4,.02,0,-.5,.4,.02,0,.5],[0,.49,0,-.46],[-.43,.36,-.21,.21],[.43,.36,.21,.21]]
];
function line(b,x,y,u,v,z,w,c) {
  const l=Math.hypot(u-x,v-y); if(l<1e-5)return;
  b.box(c,(x+u)/2,(y+v)/2,z,l+w*.37,w,max(.004,w*.45),0,0,0,Math.atan2(v-y,u-x));
}
function sign(b,k,x,y,z,s,c) {
  for(const path of signs[k])for(let i=2;i<path.length;i+=2)
    line(b,x+s*path[i-2],y+s*path[i-1],x+s*path[i],y+s*path[i+1],z,.102*s,c);
}
function points(n,x,y,r,h=r,a=0) {
  return Array.from({length:n},(_,i)=>[x+r*sin(a+TAU*i/n),y+h*cos(a+TAU*i/n)]);
}
function circle(b,x,y,z,r,w,c,n=18,span=TAU,start=0) {
  let a=start;
  for(let j=1;j<=n;j++){
    const d=start+span*j/n;
    b.quad([x+sin(a)*(r-w),y+cos(a)*(r-w),z],[x+sin(d)*(r-w),y+cos(d)*(r-w),z],
      [x+sin(d)*r,y+cos(d)*r,z],[x+sin(a)*r,y+cos(a)*r,z],c);
    a=d;
  }
}
function gem(b,x,y,z,w,h,d,c,lit,n=5) {
  const ring=points(n,x,y,w,h,PI/n);
  for(let i=0;i<n;i++) {
    const a=ring[i],f=ring[(i+1)%n];
    b.quad([f[0],f[1],z],[a[0],a[1],z],[x+(a[0]-x)*.31,y+(a[1]-y)*.39,z+d],
      [x+(f[0]-x)*.31,y+(f[1]-y)*.39,z+d],i%3?c:lit);
  }
  b.emblem(points(n,x,y,w*.312,h*.392,PI/n),z+d,lit);
}
function mirror(b,start) {
  for(let i=start;i<b.p.length;i+=3) {
    b.p[i]*=-1;b.p[i+2]*=-1;b.n[i]*=-1;b.n[i+2]*=-1;
  }
}
function cuirass(b,k,c,team) {
  const [shell,dark,edge,shine,trim]=c;
  // Distinct chest and back plates leave the face and player's wrist colour visible.
  b.profile([[.082,.275,.184,dark],[.116,.278,.188,edge],[.131,.282,.192,shell],
    [.209,.31,.203,shell],[.286,.345,.224,dark],[.338,.363,.233,dark]],16,.53);
  for(const s of [-1,1]){
    b.box(dark,s*.251,.404,.119,.097,.225,.133,.029,.31,0,s*.14);
    b.box(trim,s*.236,.386,.202,.048,.095,.03,.009,.29,0,s*.23);
    line(b,s*.109,.284,s*.255,.355,.234,.035,edge);
    line(b,s*.111,.23,s*.222,.281,.229,.016,trim);
    b.box(team,s*.26,.334,.233,.056,.025,.013,.003);
    if(k===8||k===7)for(let j=0;j<3;j++)
      sign(b,j+1+(s===1?3:0),s*(.147+j*.051),.238+j*.016,.246,.037,shine);
  }
  b.emblem(points(k===2?6:8,0,.279,.129,.124),.245,edge,.035,dark);
  b.emblem(points(k===2?6:8,0,.279,.107,.101),.251,dark,.007,shell);
  sign(b,k,0,.279,.264,.17,shine);
  const start=b.p.length;
  b.box(dark,0,.307,.214,.391,.321,.091,.04);
  b.emblem(points(6,0,.311,.159,.156),.27,edge,.022,shell);
  b.emblem(points(6,0,.311,.132,.132),.279,dark,.011,dark);
  sign(b,k,0,.308,.293,.191,shine);
  if(k===1){
    for(const s of [-1,1]){
      for(let j=0;j<4;j++)circle(b,s*.205,.307,.301+j*.011,.086,.011,j%2?edge:trim,12);
      line(b,s*.18,.227,s*.28,.104,.288,.018,shine);
    }
  }
  if(k===3||k===4){
    for(const s of [-1,1]) {
      const wing=k===4;
      b.box(dark,s*.228,.31,.279,.125,.33,.128,.021,0,0,-s*.162);
      b.box(edge,s*.205,.148,.288,.126,.041,.134,.01);
      b.box(shine,s*.203,.125,.289,.093,.027,.093,.006);
      for(let i=0;i<3;i++){
        const x=.238+i*.09, y=.337-i*.057;
        const u=wing?.826-i*.085:.552-i*.013,v=wing?.732-i*.106:.784-i*.066;
        const q=[[x,y],[u,v],[u-.056,v-.141],[x+.019,y-.083]].map(([x,y])=>[x*s,y]);
        b.emblem(q,.304+i*.006,i===1?shell:dark,.088,shell);
        line(b,s*x,y,s*u,v,.332,.018,i===1?shine:trim);
      }
    }
  }
  mirror(b,start);
}
function headdress(b,k,c,extra){
  const [shell,dark,edge,shine,trim]=c;
  // The head silhouettes stay distinct even when the small-screen camera pulls back.
  if(extra&&k<7){
    if(k===0){
      b.box(dark,0,.159,.322,.161,.093,.047,.012);
      b.box(trim,0,.159,.348,.128,.071,.02,.005);
      line(b,-.041,.17,0,.146,.364,.02,shell);
      line(b,0,.146,.041,.17,.364,.02,shell);
    }else if(k===1){
      b.box(dark,0,.169,.337,.328,.085,.052,.019);
      for(const s of [-1,1]){
        circle(b,.079*s,.166,.375,.069,.021,trim,14);
        circle(b,.079*s,.166,.376,.036,.012,shine,12);
        line(b,.145*s,.141,.291*s,.234,.356,.023,edge);
      }
    }else if(k===2){
      b.emblem([[-.31,.223],[-.103,.29],[.103,.29],[.31,.223],[.274,.138],[0,.105],[-.274,.138]],
        .334,trim,.091,dark);
      b.emblem([[-.269,.207],[0,.246],[.269,.207],[.205,.161],[0,.145],[-.205,.161]],.343,dark);
      for(let j=-1;j<2;j++)b.box(shine,j*.079,.196,.352,.039,.068,.017,.004);
    }else if(k===3){
      b.box(dark,0,.178,.33,.458,.107,.041,.011);
      for(let j=-3;j<=3;j++){
        const h=[.216,.099,.149,.063][abs(j)];
        b.box(j%2?edge:shine,j*.058,.141+h/2,.351,.035,h,.023,.005);
      }
    }else if(k===4){
      b.emblem([[-.286,.239],[-.153,.275],[.153,.275],[.286,.239],[.262,.141],[.069,.125],[0,.17],[-.069,.125],[-.262,.141]],.354,dark,.084,edge);
      for(const s of [-1,1]){
        b.box(edge,s*.153,.201,.369,.189,.075,.025,.011,0,0,.076*s);
        line(b,s*.239,.223,s*.103,.202,.388,.019,shine);
        line(b,s*.242,.239,s*.383,.315,.292,.039,trim);
      }
    }else if(k===5){
      for(let j=-2;j<=2;j++){
        const h=.143-.029*abs(j);
        b.box(dark,j*.103,.16,.29,.12,.099,.072,.014);
        gem(b,j*.102,.159+h*.402,.337,.069,h,.035,j%2?shell:edge,shine);
      }
    }else{
      for(const s of [-1,1]){
        line(b,.061*s,.157,.293*s,.242,.333,.039,edge);
        line(b,.091*s,.179,.278*s,.271,.341,.015,trim);
        circle(b,.256*s,.232,.319,.121,.023,shine,13,.863*PI,s>0?.02:-.883*PI);
      }
      gem(b,0,.194,.356,.073,.117,.037,trim,shine,4);
    }
    return;
  }
  for(const s of [-1,1]){
    if(!extra){
      b.box(dark,s*.339,.049,.036,.096,.197,.172,.037,-.07);
      b.box(edge,s*.372,.057,.032,.069,.118,.123,.024,-.07);
      b.box(shine,s*.405,.058,.027,.015,.069,.063,.006);
      if(k===1){
        line(b,s*.351,.11,s*.459,.346,.04,.031,trim);
        b.box(shine,s*.459,.346,.04,.057,.053,.054,.013);
      }else if(k===2||k===4){
        b.box(trim,s*.316,.114,.219,.061,.099,.149,.02,.084,0,-s*.22);
        b.box(edge,s*.26,.102,.289,.133,.049,.052,.009,0,0,.131*s);
      }else if(k===3||k===6){
        circle(b,s*.309,.151,-.087,.207,.026,edge,14,PI*1.16,s<0?PI+.1:-.1);
        b.box(shine,s*.373,.329,-.078,.068,.071,.061,.012,0,0,s*.731);
      }else if(k===5){
        gem(b,s*.312,.131,.206,.083,.101,.084,shell,edge);
        b.box(edge,s*.338,.234,.163,.092,.146,.094,.014,.192,0,-s*.34);
      }else{
        b.box(edge,s*.283,.104,.277,.047,.212,.056,.012,0,.061,s*.152);
        b.box(dark,s*.29,.011,.258,.066,.103,.057,.014,0,0,-s*.121);
      }
    }else{
      const high=k===8, n=high?3:2;
      for(let i=0;i<n;i++){
        const x=.115+.074*i,y=.194;
        const tip=high?.494-.067*i:k===5?.414-.066*i:.342-.039*i;
        const q=[[x-.056,y],[x+.024,tip-.038],[x+.084,tip],[x+.051,y-.024]].map(([x,y])=>[s*x,y]);
        b.emblem(q,.336-i*.007,i%2?trim:edge,.071,dark);
        line(b,s*x,y+.011,s*(x+.046),tip-.046,.345-i*.007,.013,shine);
      }
    }
  }
  if(extra){
    b.emblem([[-.24,.187],[-.147,.253],[0,.207],[.147,.253],[.24,.187],[0,.119]],.354,edge,.045,dark);
    gem(b,0,.202,.359,.072,.089,.023,dark,shine,4);
  }else{
    b.profile([[.116,.337,.314,dark],[.131,.353,.325,shell],[.186,.353,.325,edge],[.216,.347,.321,edge]],24,.39);
    b.box(shine,0,.148,.326,.159,.015,.012,.003);
  }
}
function spaulder(b,k,c,s) {
  const [shell,dark,edge,shine,trim]=c;
  if(k===5){
    b.box(dark,0,.019,0,.352,.223,.326,.052,0,.22,s*.27);
    for(let i=-1;i<=1;i++) {
      b.box(i===0?edge:shell,s*(.092+.021*i),.093-.018*abs(i),i*.093,.139,.174,.133,.02,0,.18*i,-s*(.25+i*.07));
    }
    gem(b,s*.068,.018,.158,.112,.105,.044,edge,shine,5);return;
  }
  b.profile([[-.094,.157,.165,dark],[-.074,.18,.184,edge],[-.054,.185,.189,shell],
    [.044,.174,.177,shell],[.111,.128,.139,trim],[.133,.086,.095,dark]],10,.72,.24);
  b.box(dark,s*.066,.017,.155,.118,.094,.041,.013,0,.219*s);
  line(b,s*.031,.016,s*.097,.016,.184,.023,shine);
  if(k===2||k===8||k===7){
    for(let i=0;i<2;i++)b.box(i===0?edge:trim,s*(.127+.034*i),.079-.035*i,0,.055,.107,.235,.011,0,0,-s*.518);
  }
}
function bracer(b,k,c,s) {
  const [shell,dark,edge,shine,trim]=c;
  b.profile([[-.25,.121,.124,dark],[-.231,.128,.131,trim],[-.211,.129,.132,shell],
    [-.117,.126,.135,shell],[-.085,.134,.139,edge],[-.063,.128,.131,edge]],10,.724);
  b.box(dark,0,-.157,.13,.104,.117,.028,.009);
  b.box(shine,0,-.151,.146,.031,.083,.016,.005,0,0,-s*.264);
  if(k===1||k===6){
    b.box(edge,s*.121,-.141,0,.074,.113,.141,.02);
    b.box(shine,s*.152,-.139,0,.052,.061,.085,.011);
  }
}
function shield(b,c) {
  const [,dark,edge,shine,trim]=c;
  const outline=[[-.264,.194],[-.083,.33],[.083,.33],[.264,.194],[.254,-.112],[0,-.368],[-.254,-.112]];
  b.box(dark,0,.013,.015,.316,.311,.087,.033);
  for(const [scale,z,col] of [[1,.104,trim],[.916,.119,edge],[.783,.136,dark]])
    b.emblem(outline.map(([x,y])=>[scale*x,scale*y]),z,col,.048,dark);
  sign(b,2,0,.019,.152,.35,shine);
  for(const s of [-1,1])line(b,s*.167,.171,s*.172,-.071,.153,.022,trim);
}
function maul(b,k,c) {
  const [shell,dark,edge,shine,trim]=c;
  // Split impact head and a suspended crystal. The tool is centred on the grip.
  b.profile([[-.238,.049,.049,edge],[-.212,.062,.062,trim],[-.184,.036,.036,dark],
    [.183,.037,.037,edge],[.241,.065,.065,trim],[.289,.056,.056,dark]],8,.87);
  for(let i=0;i<4;i++)b.box(edge,0,-.152+i*.079,0,.081,.013,.078,.003);
  b.box(dark,0,.347,0,.414,.188,.169,.028);
  for(const s of [-1,1]){
    b.box(edge,s*.186,.349,0,.092,.292,.223,.02,0,0,-s*.078);
    b.box(shell,s*.14,.349,0,.119,.216,.213,.023);
    b.box(trim,s*.253,.342,0,.08,.237,.179,.015,0,0,-s*.081);
    b.box(shine,s*.294,.337,0,.019,.157,.119,.006,0,0,-s*.066);
    if(k===8)b.box(edge,s*.107,.445,0,.072,.162,.083,.012,0,0,-s*.57);
  }
  for(let back=0;back<2;back++) {
    const start=b.p.length;
    b.emblem(points(4,0,.353,.152,.166),.136,edge,.045,dark);
    b.emblem(points(4,0,.353,.117,.131),.144,dark,.011,edge);
    sign(b,k,0,.353,.152,.177,shine);
    if(back)mirror(b,start);
  }
}

function mantle(b,k,c) {
  const [,dark,edge,shine,trim,fabric]=c;
  const w=k===6?.424:.483, h=k===7?.771:.889;
  // The cut, pleats and border are all part of one two-sided piece of fabric.
  const grid=Array.from({length:10},(_,i)=>{
    const u=i/9;
    return Array.from({length:15},(_,j)=>{
      const v=j/7-1;
      const cut=k===6?.143*cos(v*PI*2):k===7?-.179*v:.051*abs(v);
      return [v*w*(.56+.51*u),-h*u+cut*u**4,
        -.096*u-.046*(1-v*v)+.023*sin(4*PI*v+u*.44)*(.55+u*.53)];
    });
  });
  b.sheet(grid,(i,j)=>i===8||j===0||j===13?edge:i===0?dark:(j===2||j===11)?dark:fabric,.48,false);
  const begin=b.p.length;
  sign(b,k,0,-.415,.148,.331,k===8?trim:shine);
  for(const s of [-1,1]){
    line(b,0,-.667,s*.225,-.446,.151,.014,edge);
    if(k===8){
      for(let j=0;j<4;j++) {
        const x=s*(.17+.035*j),y=-.369-.117*j;
        b.emblem(points(4,x,y,.021,.027),.157,shine,.005,trim);
      }
    }
  }
  mirror(b,begin);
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
  const [, ,edge,shine,trim]=c;
  if(k===1) {
    for(let i=0;i<18;i++){
      const a=i*.89;
      b.box(i%2?edge:shine,.032*cos(a),.032*sin(a),i*.082,.026,.026,.103,0,-.24*sin(a),.24*cos(a));
    }
    b.box(trim,0,0,1.48,.135,.137,.087,.024,0,0,.64);
  }else if(k===4){
    b.profile([[-.483,.005,.005,shine],[-.317,.064,.071,edge],[-.164,.082,.084,trim],
      [-.075,.053,.057,shine]],7,1,0);
  }else if(k===5){
    b.box(0x315e4b,0,0,.293,.386,.385,.39,.112,.44,.28,.17);
    for(let j=0;j<5;j++)b.box(edge,.141*sin(j),.177*cos(j),.301,.116,.164,.195,.026,.31,j,.265);
  }else{
    circle(b,0,0,0,.26,.025,edge,24);
    circle(b,0,0,.003,.195,.014,shine,k===6?6:9);
    for(let i=0;i<6;i++)b.emblem(points(4,.25*sin(TAU*i/6),.25*cos(TAU*i/6),.04,.04),.011,trim);
    sign(b,k,0,0,.012,.248,shine);
  }
}

// Keep a compact recolour table for the original uniform. This avoids rebuilding
// the fingers, head, shoes and moving limbs every time the wardrobe opens.
function dyes(root,p){
  const swatches=[p.top,p.shade,p.edge,p.neon,p.band,p.seam,p.skin];
  const source=swatches.map(x=>new Float32Array(new T.Color(x).toArray()));
  const map=new Map();
  function collect(o){
    if(!o.geometry||map.has(o.geometry)||o.name==='Bar'||o.name==='Dumbbell')return;
    const attr=o.geometry.attributes.color;if(!attr)return;
    const shell=['Singlet','Wrist','Shin','Thigh','Deltoid'].includes(o.name);
    const entries=[];
    for(let i=0;i<attr.array.length;i+=3) {
      for(let j=0;j<(shell?7:6);j++) {
        if(attr.array[i]===source[j][0]&&attr.array[i+1]===source[j][1]&&attr.array[i+2]===source[j][2]){
          entries.push(i,j);break;
        }
      }
    }
    if(entries.length)map.set(o.geometry,{attr,entries,shell,name:o.name});
  }
  let ready=false;
  return (k,c)=>{
    if(!ready){root.traverse(collect);ready=true}
    const colors=c.map(x=>new T.Color(x).toArray());
    const paint=[colors[0],colors[1],colors[2],colors[3],colors[2],colors[4],colors[1]];
    for(const entry of map.values()){
      const {attr,entries,name}=entry, uncovered=name==='Deltoid'&&k!==4&&k!==5&&k!==8;
      for(let i=0;i<entries.length;i+=2){
        const index=entries[i], j=entries[i+1];
        const color=(!k||(j===6&&uncovered))?source[j]:paint[j];
        attr.array[index]=color[0];attr.array[index+1]=color[1];attr.array[index+2]=color[2];
      }
      attr.needsUpdate=true;
    }
  };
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
  const recolor=dyes(root,p);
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
    if(k||current>0)recolor(k,c);
    current=k;
    if(k){
      set.chest=add(body,'Carapace',b=>cuirass(b,k,c,p.band));
      set.head=add(head,'Headgear',b=>headdress(b,k,c,false));
    }
    set.crest=add(head,'Crest',b=>headdress(b,k,c,true));
    for(const leg of limbs){
      const side=leg.s;
      leg.guard=add(leg.arm,'Shoulder',b=>spaulder(b,k,c,side));
      leg.band=add(leg.forearm,'Gauntlet',b=>bracer(b,k,c,side));
      leg.streak=add(trunk,'Streak',b=>ribbon(b,c),light);
      leg.streak.visible=false;leg.streak.frustumCulled=false;
      leg.streak.userData.history=Array.from({length:TRAIL+1},()=>new T.Vector3());
    }
    if(k>=6) {
      set.cape=add(trunk,'Cape',b=>mantle(b,k,c),fabric);
      set.cape.userData.rest=set.cape.geometry.attributes.position.array.slice();
    }
    if(k===2||k>=7)set.tool=add(trunk,k===2?'Aegis':'Maul',b=>k===2?shield(b,c):maul(b,k,c));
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
    if(k===1||k===3||k===4||k===5||k===6){
      set.spell=add(trunk,'Focus',b=>spell(b,k,c),k===5?metal:basic);
      if(k===4||k===6)set.otherSpell=add(trunk,'Echo',set.spell.geometry,basic);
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
    set.press=add(bar,'Charged ends',b=>{
      for(const s of [-1,1]) {
        for(let i=0;i<6;i++){
          const a=TAU*i/6;
          b.box(c[3],.89*s,.292*sin(a),.292*cos(a),.117,.027,.039,0,-a,0,.1*s);
        }
      }
    },basic);
  }
  function pose(s,t,dt,g,effort) {
    const k=min(8,max(0,s.skin|0)),step=min(10,max(0,s.step|0)),action=s.action||'idle';
    const asc=sat(s.ascend||0),cast=sat(s.cast||0),jump=sat(s.jump||0);
    if(!k&&!step&&!asc&&current<0)return;
    if(k!==current)dress(k);
    const reduced=!!s.reduced,fx=s.aura!==false,clock=reduced?0:t;
    const strike=sat(s.strike||0), form=s.form||k, final=form===8&&asc>0;
    const slam=final?ease(strike,.009,.5/1.53)*(1-ease(strike,.39,.897)):0;
    if(previousStep>=0&&step>previousStep)reward=1;
    previousStep=step;reward=max(0,reward-min(.09,dt)*1.59);
    const surge=sin(PI*asc),flight=sin(PI*jump),flash=sin(PI*cast);
    const walking=action==='walk'||action==='run';
    const workout=bar.visible||action==='curl'||action==='punch'||action==='duel';
    const pct=reduced?0:surge;
    const scale=1+.22*g;
    set.crest.visible=step>=5||k===8;
    if(set.crest.visible)set.crest.scale.setScalar(1+(reduced?0:.103*reward*sin(PI*reward)));
    set.companion.visible=step>=7;
    set.press.visible=fx&&step>=6&&action==='barbell'&&effort>.21;
    set.press.rotation.x=clock*7;
    for(const leg of limbs) {
      leg.guard.visible=k>=2||step>=5;
      leg.band.visible=k>0||step>=3;
      if(k===4&&asc&&!reduced) {
        const q=ease(asc,.321+(leg.s>0?.066:0),.534+(leg.s>0?.066:0));
        leg.guard.position.set(leg.s*.36*(1-q),.313*(1-q),-.212*(1-q));
        leg.guard.scale.setScalar(.41+.59*q);
        leg.band.scale.setScalar(.115+.885*ease(asc,.53,.74));
      }else{
        leg.guard.position.set(0,0,0);leg.guard.scale.setScalar(1);leg.band.scale.setScalar(1);
      }
      if(fx&&!reduced&&step>=4&&(walking||workout||flight>.1||asc||cast))follow(leg.streak,leg.target,dt);
      else leg.streak.visible=false;
    }
    if(set.cape){
      const cape=set.cape;
      const yaw=root.rotation.y,dyaw=Math.atan2(sin(yaw-lastYaw),cos(yaw-lastYaw));
      lastYaw=yaw;
      const q=1-Math.exp(-min(.1,max(0,dt))*7.5);
      inertia+=((walking?.57:0)+.58*flight+.22*effort+.78*pct-inertia)*q;
      bank+=(max(-.39,min(.39,dyaw*4))-bank)*q;
      cape.position.set(0,.499*body.scale.y,-.241*body.scale.z);
      cape.rotation.set(.103+(reduced?0:inertia),reduced?0:bank,.027*sin(clock*3));
      const fold=!reduced&&asc&&form===6?.145+.855*ease(asc,.314,.711):1;
      cape.scale.set((1+.298*g+.168*pct)*fold,min(1,(trunk.position.y+.302)/.87),1);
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
    if(set.tool) {
      const tool=set.tool,hand=limbs[1].hand.position;
      tool.visible=!s.pull;
      if(workout||walking&&!cast){
        tool.position.set(k===2?0:.186,k===2?.233:.156,k===2?-.322:-.451);
        tool.rotation.set(.061,PI,k===2?0:.653,'YXZ');
        tool.scale.setScalar(.873);
      }else{
        tool.position.copy(hand);
        tool.rotation.set(k===2?-.084:.129, k===2?.412:.074,k===2?-.094:-.327,'YXZ');
        tool.scale.setScalar(1+.118*g);
        if(k===2&&asc){
          const fly=1-ease(asc,.331,.65);
          if(!reduced){tool.rotation.z+=fly*TAU;tool.position.x+=fly*1.384;tool.position.y+=fly*.581}
        }
        if(k>=7&&final){
          tool.rotation.set(.129+slam*(PI-.129-trunk.rotation.x),.074*(1-slam),-.327*(1-slam),'YXZ');
        }
        if(cast){
          const toss=sin(PI*sat((cast-.231)/.648));
          tool.position.z+=toss*.717;tool.position.y+=toss*.149;
          if(!reduced)tool.rotation[k===2?'z':'x']+=TAU*sat((cast-.231)/.648);
        }
      }
    }
    if(set.eighth){
      const orb=set.eighth;
      orb.visible=final&&asc>.712&&strike<.321;
      if(orb.visible){
        orb.position.copy(limbs[0].hand.position);orb.position.y+=.268+.035*sin(clock*4.86);
        orb.position.lerp(limbs[1].hand.position,ease(strike,0,.294));
        orb.rotation.z=clock*.623;
        orb.scale.setScalar((.76+.41*ease(asc,.72,.95))*(1-ease(strike,.202,.324)));
      }
      const count=final?min(7,Math.floor(asc*11.2)):7;
      set.imprints.geometry.setDrawRange(0,count*set.imprints.geometry.index.count/7);
    }
    if(set.spell){
      const active=cast>0&&cast<1;
      for(let i=0;i<(set.otherSpell?2:1);i++){
        const a=i?set.otherSpell:set.spell;
        a.visible=active||(k===6&&!workout&&!walking&&!s.pull)||(k===4&&flight>.05);
        if(!a.visible)continue;
        a.position.copy(limbs[1-i].hand.position);
        a.position.z+=k===4?0:.102;
        a.rotation.set(k===4?.182:0,0,k===6?(i?1:-1)*clock*2.7:0,'YXZ');
        a.scale.setScalar(active?.51+.61*flash:k===6?.628:.82);
      }
    }
    set.sparks.visible=fx&&(step>=2||asc>.01);
    set.sparks.rotation.y=clock*(1.9+.08*step);
    set.sparks.position.y=.12+.098*sin(clock*4.7)+surge*.72;
    set.sparks.scale.setScalar(scale*(1+.139*effort));
    set.field.visible=fx&&(step>=9||asc>.01||k===8);
    set.field.rotation.y=-clock*(1.35+.76*effort);
    const spread=scale*(1+.124*pct+.046*sin(clock*4.1));
    set.field.scale.set(spread,.851+.065*pct,spread);
    set.crown.visible=fx&&(k===8||step>=10||asc>.073);
    set.crown.position.set(0,1.428,-.566-.089*g);
    set.crown.rotation.z=clock*.362+TAU*(reduced?0:asc);
    set.crown.scale.setScalar((.946+.064*g)*(1+.161*pct));
    const stomp=action==='squat'?sat(((s.phase||0)-.66)/.34):jump>.75?(jump-.75)*4:0;
    const wave=strike?ease(strike,.324,.947):reward>0?1-reward:k===3&&cast?cast:
      k===5&&asc?ease(asc,.434,.699):k===3&&asc?ease(asc,.33,.741):step>=8?stomp:0;
    set.pulse.visible=fx&&!reduced&&wave>.001&&wave<.998;
    set.pulse.position.y=.086;
    set.pulse.rotation.x=-PI/2;
    set.pulse.scale.setScalar(.357+1.25*wave);
  }
  return {pose,dispose(){clear();basic.dispose();light.dispose();fabric.dispose()}};
}
