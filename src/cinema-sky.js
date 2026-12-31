import * as T from '../vendor/three.module.min.js';

const {sin,cos,PI,abs,pow,max,min,sqrt}=Math;
const TAU=2*PI,sat=v=>max(0,min(1,v));
const ease=(a,b,t)=>{const u=sat((t-a)/(b-a));return u*u*(3-2*u)};
const pulse=(t,start,length)=>{const q=(t-start)/length;return q<0||q>1?0:sin(PI*sqrt(q))**2};
const hue=[0x4efadd,0x4c9dff,0xd584ff,0xff9637,0x91ff45,0xff65d5,0x64e4ff,0xffcf61];
const skies=[0x1d7191,0x235cbb,0x7949b4,0xb25668,0x247069,0x923282,0x2165a9,0x6146a4];
const gold=0xffc252,ice=0x9cebff,pearl=0xfff6cf;
const signs=[[[-0.55,0.74],[0.45,0.29],[-0.44,-0.23],[0.5,-0.75]],[[0,-0.8],[-0.6,-0.2],[-0.6,0.64],[0,0.24],[0.6,0.64],[0.6,-0.2],[0,-0.8],[0,0.24]],[[-0.74,-0.1],[-0.45,0.28],[-0.2,-0.55],[0.23,0.7],[0.44,-0.07],[0.72,0.24]],[[-0.61,-0.58],[0,0.76],[0.61,-0.58],[0,-0.18],[-0.61,-0.58]],[[0,0.77],[-0.6,0.16],[-0.31,-0.58],[0.45,-0.58],[0.58,0.26],[-0.56,0.16],[0.45,-0.58]],[[0.2,0.71],[-0.42,0.71],[-0.6,-0.2],[0.16,-0.25],[0.16,0.22],[-0.18,0.22],[-0.18,-0.72],[0.58,-0.72],[0.58,0.16]],[[0.1,0.82],[-0.54,0.02],[0.36,0.1],[-0.18,-0.79]]];

export function createCinema(scene){
  const root=new T.Group();root.name='Небесная арена';scene.add(root);
  let seed=13927,disposed=false,last=0;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const geos=new Set(),mats=new Set();
  function mat(add=false,options={}){
    const material=new T.MeshBasicMaterial({side:T.DoubleSide,fog:false,vertexColors:true,
      toneMapped:false,...(add?{transparent:true,blending:T.AdditiveBlending,depthWrite:false,forceSinglePass:true}:{}),...options});
    mats.add(material);return material;
  }
  const solid=mat(),distant=mat(false,{color:0xafbde6}),light=mat(true),dye=mat(true),beam=mat(true),mist=mat(true);
  const rgb=new Map();
  function color(hex){
    if(!rgb.has(hex))rgb.set(hex,new T.Color(hex).toArray());
    return rgb.get(hex);
  }
  function group(parent,name){
    const obj=new T.Group();obj.name=name;parent.add(obj);return obj;
  }
  function batch(){return {p:[],c:[]}}
  function vertex(b,p,h,f=1){
    const c=color(h);b.p.push(p[0],p[1],p[2]);b.c.push(c[0]*f,c[1]*f,c[2]*f);
  }
  function tri(b,a,d,e,h,f=1){vertex(b,a,h,f);vertex(b,d,h,f);vertex(b,e,h,f)}
  function quad(b,a,d,e,k,h,f=1){tri(b,a,d,e,h,f);tri(b,a,e,k,h,f)}
  function gradient(b,a,d,e,k,h,j,lo=1,hi=1){
    vertex(b,a,h,lo);vertex(b,d,h,lo);vertex(b,e,j,hi);
    vertex(b,a,h,lo);vertex(b,e,j,hi);vertex(b,k,j,hi);
  }
  function obj(parent,geo,material){
    geos.add(geo);const m=new T.Mesh(geo,material);parent.add(m);return m;
  }
  function mesh(b,parent=root,material=solid){
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(b.p,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(b.c,3));
    return obj(parent,geo,material);
  }
  const flat=(x,y,r,a,z)=>[x+cos(a)*r,y+sin(a)*r,z];
  const polar=(r,a,y)=>[sin(a)*r,y,cos(a)*r];
  function line(b,x,y,u,v,z,w,c,f=1){
    const s=w/(2*Math.hypot(u-x,v-y)||1),dx=(v-y)*s,dy=(x-u)*s;
    quad(b,[x+dx,y+dy,z],[x-dx,y-dy,z],[u-dx,v-dy,z],[u+dx,v+dy,z],c,f);
  }
  function ring(b,x,y,z,r,w,h,count=36,amount=1){
    for(let i=0;i<count;i++){
      const a=i*TAU/count,d=(i+amount)*TAU/count;
      quad(b,flat(x,y,r,a,z),flat(x,y,r,d,z),flat(x,y,r+w,d,z),flat(x,y,r+w,a,z),h);
    }
  }
  function disc(b,x,y,z,r,h,count=20){
    for(let i=0;i<count;i++)tri(b,[x,y,z],flat(x,y,r,i*TAU/count,z),flat(x,y,r,(i+1)*TAU/count,z),h);
  }
  function prism(b,x,y,z,w,h,d,c,lit=false){
    const a=x-w/2,q=x+w/2;
    quad(b,[a,y,z],[q,y,z],[q,y+h,z],[a,y+h,z],c);
    quad(b,[q,y,z],[q,y,z-d],[q,y+h,z-d],[q,y+h,z],c,.57);
    quad(b,[a,y,z-d],[a,y,z],[a,y+h,z],[a,y+h,z-d],c,.73);
    quad(b,[a,y+h,z],[q,y+h,z],[q,y+h,z-d],[a,y+h,z-d],lit?pearl:c,lit?.92:1.75);
  }

  // Vertex gradients make the sky independent of device resolution and postprocessing.
  const sphere=new T.SphereGeometry(64,40,24),pos=sphere.getAttribute('position');
  const skyColor=new T.BufferAttribute(new Float32Array(pos.count*3),3);
  sphere.setAttribute('color',skyColor);
  const sky=obj(root,sphere,mat(false,{side:T.BackSide,depthWrite:false}));
  sky.renderOrder=-50;
  function paintSky(i){
    const a=new T.Color(0x040725),b=new T.Color(skies[i-1]),c=new T.Color(0x070b27),mix=new T.Color();
    for(let k=0;k<pos.count;k++){
      const y=pos.getY(k)/64;
      mix.copy(y<-.06?c:a).lerp(b,pow(max(0,1-abs(y+.06)*1.32),2.16));
      skyColor.setXYZ(k,mix.r,mix.g,mix.b);
    }
    skyColor.needsUpdate=true;
    dye.color.setHex(hue[i-1]);
  }
  const stars=batch(),ridges=batch(),aurora=batch();
  for(let j=0;j<390;j++){
    const x=(rand()-.5)*68,y=rand()*25-1,z=-20-rand()*13,r=.009+rand()**5*.059;
    const c=j%7?0xc1ebff:gold;
    quad(stars,[x-r,y,z],[x,y+r*1.6,z],[x+r,y,z],[x,y-r*1.6,z],c);
    if(j%19===0)quad(stars,[x-r*3,y,z],[x,y+r*.24,z],[x+r*3,y,z],[x,y-r*.24,z],pearl);
  }
  const starsObj=mesh(stars,root,mist);
  for(let j=0;j<3;j++){
    const count=82,r=28-5*j;
    const ridgesAt=Array.from({length:count},(_,k)=>{
      const a=k*TAU/count,high=1.6+rand()**2*5.15-j*.87+sin(a*8);
      return polar(r+rand()*2,a,high-1.6);
    });
    for(let k=0;k<count;k++){
      const a=ridgesAt[k],b=ridgesAt[(k+1)%count],c=[a[0],-14,a[2]],d=[b[0],-14,b[2]];
      gradient(ridges,c,d,b,a,0x070920,[0x3e417b,0x242b64,0x131839][j]);
      tri(ridges,a,b,[(a[0]+b[0])*.475,-7,(a[2]+b[2])*.475],[0x3b5289,0x24346b,0x101736][j],.48+rand()*.32);
    }
  }
  mesh(ridges);
  for(let j=0;j<3;j++){
    const path=(u,v)=>{
      const x=u*.84-28,y=6.7+j*2.7+sin(u*.22+j)*1.74+cos(u*.067+j)*2;
      return [x,y+v*(3+1.6*sin(u*.17)),-14-j*2-.55*sin(u*.43)];
    };
    for(let k=0;k<67;k++){
      const f=.07+sin(k*.15+j)**2*.14;
      gradient(aurora,path(k,0),path(k+1,0),path(k+1,1),path(k,1),0xffffff,0xffffff,f,0);
      gradient(aurora,path(k,0),path(k+1,0),path(k+1,-.28),path(k,-.28),0xffffff,0xffffff,f,0);
    }
  }
  const skyRibbon=mesh(aurora,root,dye);
  // A solid plinth with a faceted lip, dark stone inlays and moving luminous trim.
  const base=batch(),trim=batch(),orbit=batch();
  const stone=(r1,y1,r2,y2,c,N=48)=>{
    for(let j=0;j<N;j++){
      const a=j*TAU/N,b=(j+1)*TAU/N;
      quad(base,polar(r1,a,y1),polar(r1,b,y1),polar(r2,b,y2),polar(r2,a,y2),c,.87+.13*cos(a*3));
    }
  };
  stone(0,-.013,1.98,-.013,0x151d3c);
  stone(1.98,-.013,2.1,-.024,0x8c7049);
  stone(2.1,-.024,3.21,-.032,0x27355c);
  stone(3.21,-.032,3.36,-.14,0x6a7194);
  stone(3.36,-.14,3.36,-.51,0x152744);
  stone(3.36,-.51,3.15,-.68,0x453359);
  stone(3.15,-.68,2.31,-.86,0x19142f);
  stone(2.31,-.86,1.08,-1.7,0x131938,12);
  for(let j=0;j<48;j++){
    const a=j*TAU/48,b=(j+1)*TAU/48;
    const band=(bat,r,w,y,c,f=1)=>{
      const u=a+(b-a)*f;
      quad(bat,polar(r,a,y),polar(r,u,y),polar(r+w,u,y),polar(r+w,a,y),c);
    };
    band(trim,1.97,.018,.002,0xffffff);band(trim,3.076,.042,-.011,0xffffff,.82);
    band(trim,2.155,.124,-.01,0xffffff,.057);
    band(orbit,1.74,.026,.008,0xffffff,j%6===0?.81:.27);
    band(base,2.83,.022,-.016,0xecc379);
    quad(trim,polar(3.37,a,-.21),polar(3.37,b,-.21),polar(3.37,b,-.265),polar(3.37,a,-.265),0xffffff);
    if(j%4===0){
      quad(base,polar(2.36,a,-.004),polar(2.59,a-.044,-.004),polar(2.78,a,-.004),polar(2.59,a+.044,-.004),gold,.82);
      quad(base,polar(2.44,a,-.003),polar(2.59,a-.02,-.003),polar(2.71,a,-.003),polar(2.59,a+.02,-.003),0x111638);
    }
  }
  mesh(base);mesh(trim,root,dye);const orbitObj=mesh(orbit,root,dye);

  // Portals are miniature dioramas. The same geometry becomes a distant landmark
  // on the corresponding solo stage. No sprite sheets or additional cameras.
  function city(b,i){
    const c=hue[i-1],ink=0x0c1131,slate=0x263457;
    const block=(x,h,w=.116,y=-.33,z=.066,lit=false)=>prism(b,x,y,z,w,h,.115,ink,lit);
    const roof=(x,y,w,h,z=.085,m=gold)=>tri(b,[x-w,y,z],[x+w,y,z],[x,y+h,z],m);
    const trace=(x,y,u,v,r=.022,fill=c)=>line(b,x,y,u,v,.159,r,fill);
    const tower=(x,h,w)=>{
      block(x,h,w);
      for(let j=0;j<3;j++)trace(x-w*.27+j*w*.27,-.28,x-w*.27+j*w*.27,h-.404,w*.065,j===1?pearl:c);
      roof(x,h-.33,w*.6,.11,.08,c);
    };
    if(i===1){
      for(const [x,h,w] of [[-.61,.48,.16],[-.37,.68,.21],[-.076,1,.215],[.14,.47,.16],[.37,.82,.22],[.6,.59,.13]])tower(x,h,w);
      trace(-.078,.64,-.078,.9,.025,pearl);
    }else if(i===2){
      block(-.34,.87,.11);block(-.36,.1,.79,.41);block(-.39,.14,.23,.49,.11,true);
      trace(-.68,.46,-.37,.78,.038,gold);trace(-.37,.78,.38,.453,.038,gold);
      trace(-.76,.455,.58,.455,.088,gold);trace(.39,.45,.39,.148,.019,pearl);
      block(.39,.13,.208,.058,.069,true);
      quad(b,[-.04,-.32,.08],[.57,-.32,.08],[.77,-.063,.08],[-.21,-.063,.08],ink);
      block(.048,.107,.24,-.064);
      trace(-.12,-.14,.669,-.14,.025,gold);
    }else if(i===3){
      for(let j=0;j<4;j++)block(0,.141,1.35-j*.253,.134*j-.21,.06+j*.01,true);
      roof(0,.322,.283,.39,.078,ink);
      trace(0,.3,0,.588,.043,c);
      for(const s of [-1,1]){
        block(s*.582,.49,.167);roof(s*.582,.15,.13,.19,.09,gold);
        trace(s*.39,.062,s*.36,-.35,.094,ice);
        trace(s*.28,.062,s*.26,-.35,.042,c);
      }
    }else if(i===4){
      for(const s of [-1,1]){
        tower(s*.516,.77,.135);block(s*.66,.53,.098);
        trace(s*.45,-.04,s*.24,-.29,.067,gold);
      }
      ring(b,0,.212,.126,.31,.085,ink,18);
      ring(b,0,.212,.14,.247,.038,pearl,24,.75);
      disc(b,0,.212,.14,.136,pearl,8);block(0,.174,.322);
    }else if(i===5){
      quad(b,[-.78,-.31,.02],[.78,-.31,.02],[.206,.42,.02],[-.124,.42,.02],ink);
      roof(-.43,-.29,.33,.41,.071,slate);roof(.49,-.29,.32,.49,.071,slate);
      trace(-.17,.41,.23,.41,.054);
      for(const k of [-1,1]){
        trace(k*.102,.416,k*.248,.18,.049);trace(k*.248,.18,k*.14,.128,.045);
        trace(k*.14,.128,k*.4,-.199,.035);
        trace(0,.441,k*.223,.688,.043,pearl);
      }
    }else if(i===6){
      for(const s of [-1,1]){
        for(let j=0;j<3;j++){
          const x=s*(.25+j*.15),d=.5-.122*j;
          block(x,d,.121,-.35);
          block(-x,d*.55,.116,.43-.076*j,.071,true);
        }
      }
      ring(b,0,.175,.174,.224,.036,gold,12);
      trace(0,.175,0,.31,.032,pearl);trace(0,.175,-.115,.114,.032);
    }else{
      for(let j=-2;j<=2;j++){
        const x=j*.251,h=.899-abs(j)*.181;
        block(x,h,.21);
        roof(x,h-.33,.114,.255,.082,gold);
        trace(x,h-.49,x,-.32,.038,gold);
      }
      trace(-.69,-.242,.69,-.242,.041,pearl);
    }
    for(let k=0;k<8;k++){
      const a=PI*(1.145+k*.71/8),d=PI*(1.145+(k+1)*.71/8);
      tri(b,[0,-.303,.094],flat(0,0,.831,a,.094),flat(0,0,.831,d,.094),k%2?ink:slate);
    }
    line(b,-.731,-.334,.731,-.334,.18,.043,c);
    line(b,-.472,-.506,.472,-.506,.18,.023,pearl);
  }
  const arch=group(root,'Пройденные миры');arch.position.z=.42;
  const portals=[],landmarks=[],glyphs=[];
  const gateGlow=batch();
  for(let i=1;i<=7;i++){
    const c=hue[i-1],rim=batch(),b=batch(),p=group(arch,'Мир '+i);
    for(let k=0;k<44;k++){
      const a=k*TAU/44,d=(k+1)*TAU/44;
      const A=flat(0,0,.89,a,-.12),B=flat(0,0,.89,d,-.12);
      vertex(rim,[0,.06,-.12],c,1.24);vertex(rim,A,skies[i-1],.54);vertex(rim,B,skies[i-1],.54);
      quad(rim,A,B,flat(0,0,.9,d,.16),flat(0,0,.9,a,.16),0x11152d);
      quad(rim,flat(0,0,1.01,a,-.19),flat(0,0,1.01,d,-.19),flat(0,0,1,d,.16),flat(0,0,1,a,.16),0x8c642c);
    }
    disc(rim,.334,.36,-.091,.235,c);disc(rim,.334,.36,-.084,.18,pearl);
    ring(rim,0,0,.164,.876,.122,0x211c42);
    ring(rim,0,0,.17,.857,.029,pearl);
    ring(rim,0,0,.178,.917,.062,c,16,.818);
    ring(rim,0,0,.18,.997,.022,gold);
    city(b,i);
    // One draw for the portal and all of its architectural details.
    rim.p.push(...b.p);rim.c.push(...b.c);mesh(rim,p);
    // The full-size islands are cut from the same world, with deep foundations.
    for(let k=0;k<12;k++){
      const a=k*TAU/12,d=(k+1)*TAU/12;
      const ledge=(v,s,y)=>[sin(v)*.94*s,y,cos(v)*.52*s-.11];
      const l=ledge(a,1,-.35),r=ledge(d,1,-.35);
      const v=ledge(a,.82,-.67-.15*cos(3*a)),w=ledge(d,.82,-.67-.15*cos(3*d));
      tri(b,l,r,[0,-.35,-.11],0x293259);
      quad(b,l,r,w,v,k%2?0x29284b:0x111337);
      tri(b,v,w,[.146,-1.47,-.219],k%2?0x0b102b:0x161b39);
      line(b,l[0],-.39,r[0],-.39,.44,.021,c,.48);
    }
    const pair=group(root,'Рубеж '+i);
    const m=mesh(b,pair,distant);
    for(const s of [-1,1]){
      const tower=s===-1?m:obj(pair,m.geometry,distant);
      tower.position.set(s<0?-6.34:7.85,s<0?1.09:.27,s<0?-7.16:-8.51);
      tower.scale.set(s*(s<0?3.58:4.29),s<0?4.23:5.15,4.2);tower.rotation.y=-s*.25;
    }
    pair.visible=false;landmarks.push(pair);portals.push(p);
    const trace=batch(),sigil=signs[i-1];
    ring(trace,0,0,0,.888,.077,c,6);disc(trace,0,0,-.01,.883,0x111537,6);
    for(let k=1;k<sigil.length;k++)line(trace,...sigil[k-1],...sigil[k],.019,.15,pearl);
    const rune=mesh(trace,arch);rune.name='Знак спутника '+i;glyphs.push(rune);
  }
  for(let k=0;k<7;k++){
    const a=TAU*k/7;
    const r=flat(0,0,1.05,a,.18);
    quad(gateGlow,r,flat(0,0,1.195,a+.054,.18),flat(0,0,1.34,a,.18),flat(0,0,1.195,a-.054,.18),gold);
  }
  const seal=mesh(gateGlow,arch,light);
  seal.position.set(0,3.8,-2.14);
  const chips=[];
  for(let j=0;j<20;j++){
    const a=TAU*(j+rand()*.53)/20;
    chips.push({x:sin(a),z:cos(a),v:rand()*1.04+.72,h:rand()*1.36+.44,r:.062+rand()*.145});
  }
  const rocks=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),mat(false,{vertexColors:false}),chips.length);
  root.add(rocks);geos.add(rocks.geometry);rocks.frustumCulled=false;
  rocks.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const rockPose=new T.Object3D();
  for(let i=0;i<chips.length;i++)rocks.setColorAt(i,new T.Color([0x3c4774,0x585278,0x272944,0x7883a2][i%4]));

  // One streamed mesh carries every transient, including rain, trails and lightning.
  const trailGeo=new T.BufferGeometry(),trail=obj(root,trailGeo,beam);
  const verts=new T.BufferAttribute(new Float32Array(1152*18),3).setUsage(T.DynamicDrawUsage);
  const paint=new T.BufferAttribute(new Float32Array(1152*18),3).setUsage(T.DynamicDrawUsage);
  trailGeo.setAttribute('position',verts);trailGeo.setAttribute('color',paint);
  trail.frustumCulled=false;trail.renderOrder=3;
  let index=0;
  function dot(x,y,z,c,f){
    verts.setXYZ(index,x,y,z);paint.setXYZ(index++,c[0]*f,c[1]*f,c[2]*f);
  }
  function ray(x,y,z,u,v,w,size,h,alpha=1,fade=alpha){
    if(index+6>verts.count||alpha+fade<=.001)return;
    const c=color(h),dx=u-x,dy=v-y,dz=w-z;
    let a=-dy,b=dx,d=0;
    if(abs(dz)>abs(dy)&&abs(dy)<.034){a=dz;b=0;d=-dx}
    const k=size/(sqrt(a*a+b*b+d*d)||1);
    a*=k;b*=k;d*=k;
    dot(x-a,y-b,z-d,c,alpha);dot(x+a,y+b,z+d,c,alpha);dot(u+a,v+b,w+d,c,fade);
    dot(x-a,y-b,z-d,c,alpha);dot(u+a,v+b,w+d,c,fade);dot(u-a,v-b,w-d,c,fade);
  }
  function wave(x,y,z,r,w,h,power,vertical=false,steps=40,phase=0,arc=TAU){
    if(power<.005)return;
    for(let k=0;k<steps;k++){
      const a=phase+k/steps*arc,b=phase+(k+1)/steps*arc;
      if(vertical)ray(x+cos(a)*r,y+sin(a)*r,z,x+cos(b)*r,y+sin(b)*r,z,w,h,power);
      else ray(x+cos(a)*r,y,z+sin(a)*r,x+cos(b)*r,y,z+sin(b)*r,w,h,power);
    }
  }
  function spark(x,y,z,r,h,opacity){
    ray(x,y-r,z,x,y,z,r*.141,h,0,opacity);
    ray(x,y,z,x,y+r,z,r*.141,h,opacity,0);
    ray(x-r*.69,y,z,x+r*.69,y,z,r*.076,h,opacity);
  }
  function zap(x,y,z,a,b,c,h,f,phase){
    if(f<.007)return;
    let sx=x,sy=y,sz=z;
    for(let j=1;j<=14;j++){
      const u=j/14,dev=sin(u*PI)*.265;
      const ex=x+(a-x)*u+dev*sin(j*91.23+phase),ey=y+(b-y)*u+dev*cos(j*22.2-phase),ez=z+(c-z)*u;
      ray(sx,sy,sz,ex,ey,ez,.061,h,f*.16);ray(sx,sy,sz,ex,ey,ez,.013,h,f*1.52);
      if(j===5||j===9){
        const s=j===5?-1:1;
        ray(ex,ey,ez,ex+s*.28,ey+.22,ez,.012,h,f*.9);
        ray(ex+s*.28,ey+.22,ez,ex+s*.79,ey+.34,ez,.009,h,f*.9,0);
      }
      sx=ex;sy=ey;sz=ez;
    }
  }
  function burst(x,y,z,t,start,duration,h,distance,count=19){
    const u=sat((t-start)/duration);
    if(u<=0||u>=1)return;
    const r=distance*(1-(1-u)**2);
    for(let j=0;j<count;j++){
      const a=j*2.39996,dx=sin(a)*r,dz=cos(a)*r,dy=(.1+.63*abs(sin(j*.71)))*r-.65*u*u;
      ray(x+dx*.74,y+dy*.81,z+dz*.74,x+dx,y+dy,z+dz,.012,j%3?h:pearl,0,1.22*(1-u));
    }
  }
  const rain=Array.from({length:136},()=>[rand()*11-5.5,rand()*8,rand()*6.2-4,2.4+rand()*2.2]);
  const embers=Array.from({length:64},()=>[rand()*TAU,rand()*2.58+.74,rand()*4.13,rand()*.63+.36]);
  // One energy pulse for each chapter. Keep a clear sight line to the face.
  const beats=[0,4.13,4.02,4.51,5.02,3.78,6.16,6.15,7.5];
  function chapterFx(ch,t,h,calm){
    const at=beats[ch],u=sat((t-at)/1.14);
    if(!calm&&u>0&&u<1){
      wave(0,.068,.36,.33+3.1*sqrt(u),.062*(1-u),h,1.4*(1-u));
      wave(0,.072,.36,.29+2.55*sqrt(u),.016,h,1-u);
      burst(0,1,.25,t,at,.83,h,2.96,32);
    }
    const charge=ease(at-1.42,at,t)*(1-ease(at,at+.77,t));
    if(charge>0){
      for(let j=0;j<20;j++){
        const a=j*TAU/20,r=1.53+.25*sin(5*j);
        if(cos(a)>.366)continue;
        ray(sin(a)*r,.066,.32+cos(a)*r,sin(a)*r*1.24,2.76+cos(6*j),.32+cos(a)*r*1.24,.146,h,(calm?.06:.22)*charge,0);
      }
    }
    if(calm)return;
    if(ch===1){
      for(let j=0;j<2;j++){
        const side=j?1:-1,k=(t-(j?2.38:1.35))/.89;
        if(k<0||k>1)continue;
        const alpha=sin(PI*k)**.5;
        for(let l=0;l<3;l++)for(let q=0;q<16;q++){
          const a=q/16,b=(q+1)/16;
          const arm=r=>side*(.31+r*5.03);
          const height=r=>1.51+r*(2.23+.6*l)-sin(PI*r)*(.18+1.23*(1-k));
          ray(arm(a),height(a),1.01-a*2,arm(b),height(b),1.01-b*2,l===1?.018:.007,h,alpha);
          if(q%4===2&&l<2)ray(arm(a),height(a),1.01-a*2,arm(a),height(a)+a*.6,1.01-a*2,.011,pearl,alpha*.67);
        }
      }
      const glint=pulse(t,4.1,.53);
      if(glint)for(const d of [-1,1])spark(d*.22,1.8,1.12,.17,h,glint);
    }else if(ch===2){
      const k=sat((t-2.82)/1.2);
      if(k>0&&k<1){
        for(let j=0;j<18;j++){
          const a=max(0,k-j*.016),b=max(0,k-(j+1)*.016);
          const x=q=>sin(q*TAU)*3.11,y=q=>1.23+sin(q*PI)*1.44,z=q=>.59-4.1*sin(q*PI);
          ray(x(a),y(a),z(a),x(b),y(b),z(b),.054,h,(1-j/18)*.9);
          if(!j)wave(x(a),y(a),z(a),.28,.045,pearl,1,true,8,k*5);
        }
      }
      const guard=pulse(t,3.99,1.68);
      for(let j=0;j<3;j++)wave(0,1.41,-.43,1.41+.24*j,.026,h,guard,true,6,.524+j*.08);
    }else if(ch===3){
      for(const beat of [0,.71,1.32,2.04]){
        const v=sat((t-beat)/.78);
        wave(0,.07,.63,.54+v*1.94,.054,h,sin(PI*v));
      }
      const cut=pulse(t,3.99,1.32);
      for(const s of [-1,1])for(let q=0;q<3;q++){
        const x=s*(.87+.28*q);
        ray(x,.93,.6,x+s*.84,2.43+.22*q,-.3,.063,h,cut,0);
        ray(x,.93,.6,x-s*.18,.55,.72,.035,pearl,cut,0);
      }
    }else if(ch===4){
      for(const [j,beat] of [.34,.94,1.55,2.21,4.16].entries()){
        const v=sat((t-beat+.14)/.68);
        if(!v||v===1)continue;
        for(let k=0;k<4;k++)wave(0,.37+.321*j,.78,2.36-v*1.96,.041,h,sin(PI*v),false,6,k*PI*.5+v,.92);
      }
      const thrust=ease(4.84,5.28,t)*(1-ease(6.39,7,t));
      for(const s of [-1,1])for(let j=0;j<8;j++){
        const x=s*(.31+.087*sin(j*1.71));
        ray(x,.84,.84+cos(j)*.07,x*2.3,.04,.62+cos(j)*.54,.063,j%3?h:ice,thrust*.47,0);
      }
    }else if(ch===5){
      const f=ease(2.58,3.22,t);
      for(let i=0;i<9;i++){
        const a=i*TAU/9;
        let x=0,z=.52;
        for(let j=1;j<=6;j++){
          const q=a+sin(7*i+j*4.2)*.082,b=sin(q)*j*.427,d=.52+cos(q)*j*.427;
          ray(x,.038,z,b,.038,d,.018*(1.3-j*.093),h,f*1.23);
          x=b;z=d;
        }
      }
      const jump=sat((t-3.78)/1.34);
      rocks.visible=jump>0&&jump<1;
      if(rocks.visible){
        chips.forEach(({x,z,v,h,r},j)=>{
          const d=.49+jump*(v+1);
          rockPose.position.set(x*d,.065+4*h*jump*(1-jump),.35+z*d);
          rockPose.rotation.set(v*jump*5,j*2.02,h*jump*4);
          rockPose.scale.setScalar(r*(1-ease(.66,1,jump)));
          rockPose.updateMatrix();rocks.setMatrixAt(j,rockPose.matrix);
        });
        rocks.instanceMatrix.needsUpdate=true;
      }
    }else if(ch===6){
      const f=ease(.24,2.34,t)*(1-ease(6.16,7.05,t));
      for(let j=0;j<3;j++){
        const a=t*.88+j*TAU/3,r=1.95*f;
        const x=r*cos(a),y=1.98+sin(a)*r*.58,z=-.62+.51*sin(a);
        wave(x,y,z,.73*f,.029,h,f,true,28);
        wave(x,y,z,.62*f,.022,pearl,f,true,6,-t*1.06);
        for(let k=0;k<7;k++){
          const angle=k*TAU/7+t*1.32;
          spark(x+cos(angle)*.81*f,y+sin(angle)*.81*f,z,.086,pearl,.92*f);
        }
      }
    }else if(ch===7){
      for(const b of [.06,1.55,3.05])burst(0,.87,0,t,b,.71,gold,1.55);
      burst(0,.6,.03,t,4.44,1.19,h,2.23);
      const power=pulse(t,5.81,1.62);
      for(const s of [-1,1])zap(s*5,5.2,-2.16,.19,2.47,-.28,h,power,Math.floor(t*13.8)*s);
      wave(0,2.26,-1.7,1.84,.019,h,power,true,40);
    }
  }

  const gateOrder=[-3,3,-2,2,-1,1,0];
  const positions=gateOrder.map(n=>[3.31*sin(n*.456),1.01+3.46*cos(n*.456),-2.28+.164*abs(n)]);
  const gatePos=new T.Vector3(),starPos=new T.Vector3(),origin=new T.Vector3();
  const companions=[];
  const rainFlash=new T.PointLight(0xffca72,0,6);root.add(rainFlash);
  rainFlash.position.set(.13,1.51,1.84);
  // All seven miniatures form one arc around the hero. Runes leave three
  // companion orbits and dock as glowing keystones of their home portals.
  function finale(movie,t,calm){
    const freeze=ease(6.7,7,t);
    const contact=movie.contact||t>=7.5;
    const blast=contact&&!calm?max((1-ease(7.5,8.06,t))**2,sat(movie.impact||0)*.22):0;
    const viewRatio=(globalThis.innerWidth||1024)/(globalThis.innerHeight||640);
    const aspect=min(1,max(.38,(calm?1.026:1.32)*viewRatio));
    arch.position.x=calm?-.19:0;
    arch.rotation.y=calm?.48:.48-.77*sat((t-1.7)/2.5);
    arch.updateMatrix();
    companions.length=0;
    if(!calm&&t>=3.08&&t<6.89){
      for(const group of scene.children){
        if(!group.visible||group.name!=='Companions')continue;
        for(const pet of group.children)if(pet.visible&&pet.userData.code)companions.push(pet);
        if(companions.length)break;
      }
    }
    seal.visible=t>=6.8;
    seal.rotation.z=calm?0:Math.min(t,7)*.15+(contact?(t-7.5)*.23:0);
    seal.position.y=calm?3.77-.69*aspect:3.96+(1-aspect)*1.69;
    seal.scale.setScalar(.68*aspect*(1+blast*.35));
    for(let j=0;j<7;j++){
      const portal=portals[j],rune=glyphs[j],p=positions[j];
      const time=3.08+j*.545,begin=2.15+j*.113;
      const open=calm?1:ease(begin,begin+.58,t);
      const r=.675*aspect*open;
      portal.visible=r>.001;rune.visible=t>=time;
      const x=p[0]*aspect,z=p[2],side=abs(gateOrder[j]);
      const y=calm?.82*p[1]+.1:p[1]+.16+(1-aspect)*(1.05+.28*side+(side===3?.64:0));
      portal.position.set(x,y,z);
      portal.scale.setScalar(r*(1+.085*pulse(t,time+.38,.63)+blast*.1));
      if(!rune.visible)continue;
      const k=calm?1:ease(time,time+.52,t),s=j%2===0?-1:1;
      origin.set(s*(1.09+.32*(j%3)),.668,.52-.76*(j%3));
      if(k<1&&companions.length){
        const pet=companions[j%companions.length];
        pet.getWorldPosition(origin);origin.y+=.16;arch.worldToLocal(origin);
      }
      rune.position.set(origin.x+(x-origin.x)*k,origin.y+(y-origin.y-r*.91)*k+.73*sin(PI*k),origin.z+(z+.186-origin.z)*k);
      rune.rotation.y=calm?0:TAU*k;
      rune.scale.setScalar((.213-.064*k)*aspect*(calm?1:ease(time,time+.078,t)));
      if(!calm&&k<1){
        starPos.copy(rune.position).applyMatrix4(arch.matrix);
        gatePos.copy(origin).applyMatrix4(arch.matrix);
        ray(gatePos.x,gatePos.y,gatePos.z,starPos.x,starPos.y,starPos.z,.028,hue[j],0,.87);
        spark(starPos.x,starPos.y,starPos.z,.263,pearl,.92);
      }
      if(contact&&!calm&&blast>.003){
        gatePos.set(x,y,z).applyMatrix4(arch.matrix);
        ray(.07,.49,.28,gatePos.x,gatePos.y,gatePos.z,.18,gold,blast*1.6,0);
        ray(.07,.49,.28,gatePos.x,gatePos.y,gatePos.z,.028,pearl,blast,blast*.38);
      }
    }
    // Time is intentionally clamped through both the wait and the silent gesture.
    if(!calm){
      const clock=min(t,7),dissolve=1-ease(7.5,8.14,t);
      if(dissolve>0)for(let k=0;k<rain.length;k++){
        const [x,o,z,v]=rain[k];
        const y=7.4-(clock*v+o)%8;
        if(abs(x)<1.17&&y<2.8&&z>-.78)continue;
        const l=.168-.104*freeze;
        ray(x,y,z,x+.22*l,y+l,z,.006+.0045*freeze,ice,dissolve*(.41+freeze*.39),dissolve*.023);
        if(k%7===0&&freeze)spark(x,y,z,.057,ice,dissolve*.63*freeze);
      }
      if(blast>.001){
        wave(.03,1,-1.23,.65+4.4*(1-blast),.18*blast,pearl,.96*blast,true);
        for(let j=0;j<26;j++){
          const a=j*TAU/26;
          ray(0,1.21,.11,cos(a)*6,1.21+sin(a)*6,-.41,j%3?.131:.215,pearl,blast*.64,0);
        }
        for(const s of [-1,1])zap(5*s,5.21,-.54,0,.61,.12,pearl,blast,jitter(t)*s);
      }
    }
    const crown=contact?ease(7.5,8.64,t):0;
    if(crown>0){
      const v=calm?0:t*.18;
      wave(0,1.54,-2.62,2.77,.018,pearl,.51*crown,true,64);
      for(let j=0;j<12;j++){
        const a=v+j*TAU/12;
        ray(cos(a)*2.77,1.54+sin(a)*2.77,-2.62,cos(a)*7,1.54+sin(a)*7,-4.06,.201,gold,.19*crown,0);
      }
    }
    return blast;
  }
  function jitter(t){return Math.floor(t*13.4)}
  function update(movie,p,t=0,dt=0,calm=false){
    if(disposed||!movie)return;
    const i= Math.min(8,Math.max(1,movie.i|0));
    const clock=Math.max(0,Number(movie.t??t)||0),h=hue[i-1];
    const still=calm||i===8&&clock>=7&&clock<7.5;
    const phase=calm?0:still?7:clock;
    if(last!==i){
      paintSky(i);
      landmarks.forEach((g,k)=>{g.visible=i===k+1});
      arch.visible=i===8;
      rainFlash.color.setHex(i===8?pearl:h);
      last=i;
    }
    orbitObj.rotation.y=phase*.264;
    starsObj.rotation.z=sin(phase*.048)*.077;
    skyRibbon.position.x=sin(phase*.237)*.84;
    mist.opacity=.71+.088*sin(phase*1.78);
    beam.opacity=calm?.43:1;
    const boost=calm?0:pulse(clock,beats[i]-.11,.8);
    dye.opacity=.56+.2*boost;
    index=0;rocks.visible=false;
    const flash=i===8?finale(movie,clock,calm):0;
    chapterFx(i,clock,h,calm);
    rainFlash.intensity=calm?0:boost*2.4+flash*6.8;
    rainFlash.visible=!calm;
    for(let k=0;k<(calm?20:embers.length);k++){
      const [a,r,q,v]=embers[k],u=(phase*v+q)%4.13;
      const x=sin(a+phase*.172)*r,z=cos(a+phase*.172)*r-1.09;
      if(abs(x)<.79&&z>-.64&&u<2.4)continue;
      const f=sin(u*PI/4.13);
      spark(x,u,z,k%5===0?.092:.046,k%3?h:gold,(.69+boost*.29)*f);
    }
    trailGeo.setDrawRange(0,index);
    for(const attr of [verts,paint]){
      if(attr.clearUpdateRanges){attr.clearUpdateRanges();attr.addUpdateRange(0,index*3)}
      attr.needsUpdate=true;
    }
  }
  function dispose(){
    if(disposed)return;
    disposed=true;root.removeFromParent();root.clear();
    rocks.dispose();geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());
    companions.length=0;geos.clear();mats.clear();rgb.clear();
  }
  update({i:1,t:0},null,0,0,true);
  return {root,update,dispose};
}

