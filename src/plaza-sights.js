import {T,PI,TAU,sin,cos,X,Y,Z,ink,rubber,navy,steel,iron,light,chrome,blue,cyan,orange,gold,mint,purple,lilac,
  random,paint,gradient,glow,poly,disk,arc,bar,bolt,kit,plane,release,themes,hex,clamp} from './plaza-forms.js';
import {house,tree,lamp,tower} from './plaza-city.js';
const cloud=0xf5fbff, sea=0x1acdff, dark=0x172b52, bark=0x803928, brass=0xe8901a, pool=0x0676d4;
const spectrum=[0xfe5685,0xff9637,0xffec58,0x58ef8d,0x30ddff,0x469fff,0xc45dff];

function spoke(m,x,y,z,r,c,n=12,width=.293,a0=0,end=n){
  for(let i=0;i<end;i++){
    const a=TAU*(i/n)+a0,b=a+TAU/n;
    m.beam([x+r*cos(a),y+r*sin(a),z],[x+r*cos(b),y+r*sin(b),z],width,width,c);
  }
}
function twinkle(m,x,y,z,r,c){
  for(let j=0;j<4;j++){
    const a=j*PI/2,q=a+PI/2;
    const w=a===0||j===2?.69*r:r;
    const v=j%2?.69*r:r;
    const pts=[[x+w*cos(a),y+w*sin(a),z],[x+.203*r*(cos(a)+cos(q)),y+.203*r*(sin(a)+sin(q)),z],[x+v*cos(q),y+v*sin(q),z],[x,y,z]];
    for(let i=0;i<2;i++)m.face([pts[0],pts[1],pts[3],pts[2]].slice(i===0?0:1,i===0?3:4).map(m.P),-c,m.turn(Z));
  }
}
function container(m,x,y,z,w,c){
  const {box,rect}=m;
  box(x,y+1.018,z,w,2.025,2.272,c);
  for(let i=0;i<6;i++)box(x+(i-2.5)*w/6,y+.982,z+1.12,w*.046,1.725,.203,c);
  for(const s of [-1,1])box(x,y+1.019+s*.914,z,w+.096,.176,2.389,iron);
}
function falls(m,x,z,y,w,h,hot=false){
  const blue=hot?0xff5d0e:0x30bcff,flare=hot?0xffec37:0xf4ffff;
  m.box(x,y+h/2,z,w,h,.636,-blue);
  for(let k=0;k<6;k++){
    const x0=x+w*(k-2.5)/6,hh=h*(.52+.354*cos(k*8));
    m.rect(x0,y+hh/2+(k%2?h-hh:0),z+.339,w*.063,hh,-(k%2?flare:hot?0xffac20:0x75f5ff));
    m.stone(x0,y+.061,z+.18,w*.178,(k%3+1)*.381,-(k%3?flare:blue),5);
  }
  m.box(x,y+.213,z+.457,w*1.013,.425,1.01,-blue);
}
function battlements(m,x,y,z,w,c,trim){
  m.box(x,y,z,w,.822,2.528,c);
  m.box(x,y+.481,z,w+.14,.147,2.671,trim);
  for(let i=0;i<7;i++)m.box(x+w*(i-3)/7,y+.928,z,w*.071,.911,2.248,c);
}
function mural(m){
  const {box,rect,beam}=m;
  box(0,5.78,0,20,11.56,1.73,0x2a4473);
  box(0,11.497,0,20.354,.52,1.958,0x1673d7);
  for(let j=0;j<9;j++)rect(0,.762+j*1.258,.883,19.86,.049,steel);
  const slash=(a,b,w,c,depth)=>beam([...a,depth],[...b,depth],w,.111,-c);
  for(let j=0;j<9;j++){
    const x=j*1.388-6.57,y=5+1.702*sin(j);
    slash([x-1.6,y-2.5],[x+2.42,y+2.64],1.61,[0xf03576,0x6249d9,0x23c6e8][Math.floor(j/3)],.989+j*.011);
  }
  for(const [w,c,d] of [[1.87,ink,1.183],[1.518,cloud,1.298],[1.023,0xffcf1b,1.412]]){
    const pts=[[-3.61,4.914],[-.97,4.781],[.992,8.781],[-1.064,4.121],[1.927,5.017],[.075,1.524],[4.435,7.166]];
    for(let i=0;i<pts.length-1;i++)slash(pts[i],pts[i+1],w,c,d+i*.001);
  }
  twinkle(m,-5.631,8.038,1.613,1.136,whiteGold);
  twinkle(m,6.531,4.118,1.617,1.577,cloud);
  for(const s of [-1,1]){
    box(s*8.784,5.817,1,.431,11.721,.399,dark);
    box(s*8.774,8.089,1.237,.173,5.561,.134,-sea);
    box(s*5.724,.519,1.782,3.713,1.034,1.257,light);
    box(s*5.724,1.132,1.782,3.652,.718,1.162,0x45c54a);
  }
}
const whiteGold=0xffec82;
function train(m){
  const {box,rect,cyl,pipe}=m;
  for(const x of [-10.76,10.76]){
    box(x,2.839,-2,1.483,5.678,4.638,light);
    box(x,5.474,-2,3.836,.872,5.314,steel);
  }
  box(0,6.149,-2,32,.623,5.857,steel);
  box(0,6.125,.953,32,.246,.151,-gold);
  for(let j=-1;j<=1;j++){
    const x=j*10.183;
    box(x,8.334,-2,9.978,3.109,3.043,0xe1ecff,.29);
    box(x,7.538,-2.047,9.989,.319,3.185,0x156ce3);
    box(x,8.157,-2,10.163,1.231,2.039,navy);
    box(x,10.007,-2,6.359,.571,1.833,light);
    for(let k=-2;k<=2;k++){
      rect(x+k*1.782,8.594,-.456,1.472,1.26,dark);
      rect(x+k*1.782,8.594,-.444,1.303,1.057,-(k%2?0xa9d9ff:0x55adf5));
    }
    for(const s of [-1,1])pipe([x+s*3.029,6.866,-.512],[x+s*3.029,6.866,-.246],.462,ink);
  }
  box(0,2.487,-2,12.41,4.974,2.867,0x264f97);
  rect(0,1.744,-.55,7.019,3.477,dark);
  box(0,3.926,-.416,8.832,.341,.667,-sea);
  // A pair of departure arrows in the glass entrance.
  for(const s of [-1,1])for(const q of [-1,1])m.beam([s*.46,1.71+q*.638,-.421],[1.061*s,1.71,-.421],.19,.166,-gold);
}
function crane(m,x,z,h,side){
  const {box,beam,pipe}=m;
  const c=0xff8e15;
  for(const q of [-1,1]){
    beam([x+q*3.363,0,z],[x+q*1.112,h,z],.711,1.681,c);
    pipe([x,h+3.89,z],[x+side*(q>0?10.359:-5.191),h+.791,z],.121,iron);
  }
  for(let i=0;i<5;i++){
    const w=(2.618-.343*i)*(i%2?1:-1);
    beam([x+w,h*i/5,z],[x-w,h*(i+1)/5,z],.264,.561,0xc95d21);
  }
  box(x,h+1.486,z,.606,5.811,.639,c);
  box(x+side*2.85,h,z,17.332,1.171,1.772,c);
  for(let i=0;i<8;i++)box(x+side*(i*2.059-4.609),h,z,.448,1.213,1.803,dark);
  box(x-side*4.183,h+.611,z,2.949,2.773,2.492,steel);
  box(x+side*2.046,h-.738,z,3.142,2.361,2.87,c);
  box(x+side*2.046,h-.486,z,3.241,1.23,2.933,-0x69edff);
  for(const q of [-1,1])pipe([x+side*9.234,h,z],[x+side*9.234+q*2.739,h*.451+2.059,z],.069,ink,5);
  container(m,x+side*9.234,h*.451,z,5.911,side>0?0xf54041:0x07b5a4);
}
function deck(m){
  const {box,beam}=m;
  box(0,1.495,-2,26,3.021,13.13,steel,.269);
  box(0,3.043,-2,28.687,.421,13.74,0x3c4774);
  box(0,3.091,4.921,27.783,.239,.149,-gold);
  box(0,5.902,-4,6.701,5.79,4.562,light);
  box(0,9.226,-4,8.973,1.738,5.953,dark);
  box(0,9.122,-4,9.172,.76,6.341,-0x95d9ff);
  box(0,11.094,-4,4.368,2.414,3.539,steel);
  box(0,14.553,-4,.338,6.711,.434,chrome);
  box(0,16.98,-4,4.739,.323,.467,steel);
  for(const x of [-8,7]){
    const y=4.178;
    box(x,y,1.011,7.161,.858,.967,chrome);
    box(x+.831,y+.528,1.011,2.013,.549,.793,0x59d0f9);
    beam([x-.816,y,-2.331],[x+.874,y,1.011],1.839,.18,steel);
    beam([x-.816,y,4.353],[x+.874,y,1.011],1.839,.18,steel);
    beam([x-3.157,y,1.011],[x-3.479,y+1.526,1.011],.829,.213,steel);
  }
}
function waterfall(m){
  const {box,stone}=m;
  for(let i=-2;i<=2;i++){
    const h=12.49+5.48*cos(i*.75),x=i*4.32,z=-1.482-1.291*cos(i*.742);
    m.revolve([x,0,z],Y,7,[[0,4.119,0x184463],[h*.47,3.984,0x376586],[h,3.22,0x387a73],[h+.46,3.369,0x55b239]]);
    tree(m,2,x,z,h*.23,2+i);
    if(i===0||Math.abs(i)===2)falls(m,x,z+3.839,0,i===0?4.564:2.096,h+.38);
  }
  for(const t of [-1,1])for(let i=0;i<2;i++){
    const x=t*(5.582+3.947*i),z=3.116-.837*i;
    stone(x,-.074,z,1.784,1.983,0x195d66,6);
    m.gem(x,.685,z,1.019,3.926,0x5634ef,0x6fffdb);
  }
}
function mine(m,world){
  const b=themes[world],hot=world===4;
  for(const t of [-1,1]){
    m.stone(t*6.837,0,-1.558,5.811,9.771,b[0],6);
    m.box(t*3.493,2.985,2,.872,5.977,1.838,b[1]);
    m.beam([t*3.493,4.915,2],[t*1.617,6.393,2],.371,2.127,brass);
    m.gem(t*5.117,.278,3.051,1.078,4.588,b[2],b[3],5);
    m.ground(t*1.121,1.671,.326,6.342,-chrome,.014);
  }
  m.box(0,4.136,-.092,9.821,8.272,3.242,ink);
  m.box(0,6.887,1.933,9.759,1.401,1.824,b[1]);
  m.box(0,6.941,2.903,6.117,.268,.341,-b[3]);
  for(let j=0;j<5;j++)m.ground(0,j*1.156,3.311,.315,-brass,.019);
  m.box(0,.83,2.664,2.487,1.398,1.193,steel,.118);
  for(let j=-1;j<=1;j++)m.gem(.782*j,.969,2.68,.527,j===0?2.16:1.381,hot?0x58cd0e:purple,hot?0xdbff26:cyan,5);
}
function jungleSanctum(m){
  for(let j=0;j<5;j++){
    const w=19.731-2.493*j;
    m.box(0,1.248+j*2.482,-2,w,2.513,12.347-1.311*j,0x584087);
    m.box(0,2.342+j*2.482,-2,w+.281,.417,12.412-1.311*j,0x304875);
    m.box(0,2.619+j*2.482,-2,w+.125,.14,12.415-1.311*j,-cyan);
  }
  for(let i=0;i<12;i++)
    m.box(0,.613+i*.373,4.264-i*.272,4.821,.749,1.032,i%3===0?0x8855c4:0x7854cb);
  m.gem(0,12.121,-2,2.353,8.446,0x9141ed,0x8bffdf);
  for(const s of [-1,1]){
    m.gem(8.151*s,.123,3.977,1.434,6.318,0x584bdc,0x89fcff);
    m.box(4.451*s,5.953,3.286,1.111,11.743,1.029,dark);
    m.gem(4.431*s,11.666,3.263,1.078,3.927,0x65f7ff,0xb7ffff);
    m.beam([s*4.281,9.112,3.221],[0,11.705,2.741],.37,.884,-0x88ffff);
  }
  m.rect(0,7.131,2.018,5.809,5.241,ink);
  spoke(m,0,7.268,3.41,1.641,0xffd452,4,.292,0);
}

function citySpire(m,world,s,boss=false){
  const b=themes[world],h=boss?33.141:18.193;
  m.box(0,h*.5,-1,12.41,h,8.36,b[0]);
  for(let i=0;i<8;i++){
    const y=h*(.113+i*.111);
    m.box(0,y,-1,12.591,.431,8.624,b[1]);
    for(let j=0;j<4;j++)m.rect((j-1.5)*2.726,y+1.031,3.226,2.067,1.083,-(i%3===0?b[3]:b[2]));
  }
  for(const t of [-1,1]){
    const x=t*5.917;
    m.box(x,h*.5+.839,3.184,.684,h+1.697,.783,b[1]);
    m.box(x,h*.516,3.587,.244,h*.871,.057,-b[2]);
    m.box(x,h+1.714,3.184,.941,.454,.911,-b[8]);
  }
  m.box(0,h+.317,-1,15.831,.671,11.311,b[1]);
  m.box(0,h+.824,-1,15.379,.328,10.741,b[2]);
  m.cyl(0,h+1.472,-1,3.954,1.222,b[0]);
  m.box(0,h+3.173,-1,2.942,2.229,3.166,b[1]);
  m.box(0,h+6.184,-1,.487,4.421,.453,chrome);
  m.gem(0,h+8.23,-1,.482,1.516,gold,whiteGold);
  spoke(m,0,h*.571,3.446,3.936,-b[3],8,.587);
  m.revolve([0,h*.571,3.463],Z,8,[[-.115,3.624,b[1]],[.229,3.624,b[1]]]);
  twinkle(m,0,h*.571,3.866,3.192,whiteGold);
}

export function detail(m,world,s,z,area,index,rng){
  const b=themes[world];
  m.place(s*20,0,z,-s*PI/2,()=>{
    if(world===1){
      container(m,0,.026,0,4.617,index%2?0x2d67b2:0xde4225);
      if(area!==2)container(m,.05,2.076,0,4.638,index%2?0xde4225:0x30a885);
    }else if(world===0){
      const c=[0xff9611,0x0981e1,0x82bd22][index%3];
      m.box(0,.623,0,4.798,.88,2.231,c,.173);
      m.box(-.286,1.288,0,2.992,1.056,1.981,0x194677,.21);
      m.box(-.279,1.802,0,2.848,.163,1.893,c);
      m.box(0,1.431,0,.143,.776,2.104,c);
      for(const q of [-1,1]){
        m.pipe([q*1.556,.528,-1.167],[q*1.556,.528,1.207],.49,ink);
        m.pipe([q*1.556,.528,1.21],[q*1.556,.528,1.266],.226,chrome);
        m.box(q*2.414,.814,0,.062,.243,1.832,q>0?-0xffe26e:-0xff3365);
      }
    }else if(world===3){
      m.cyl(0,1.465,0,1.074,2.93,steel);
      m.cyl(0,1.628,0,1.084,1.874,-cyan);
      m.cyl(0,3.037,0,.781,.236,navy);
      m.gem(0,3.213,0,.767,1.844,0x27dbf3,cloud);
    }else if(world===5||world===6){
      for(const q of [-1,1])m.cyl(q*2,1.33,.115,.178,2.689,bark);
      for(let j=-2;j<=2;j++)m.box(j*.897,2.71,0,.897,.422,2.779,j%2?cloud:b[2]);
      m.box(0,.59,.071,4.196,1.178,1.411,bark);
      for(let j=-2;j<=2;j++)m.stone(j*.692,1.163,.347,.376,.59,j%2?0xf6594b:gold,5);
    }else{
      m.stone(0,-.116,0,1.243,1.302,b[0],6);
      m.gem(0,1,0,.761,2.16,b[2],b[3]);
      for(let i=0;i<3;i++)m.gem((i-1)*.674,.031,1.056,.368,.762+rng(),b[1],b[3]);
    }
  });
}

function sceneOf(m,world,s,i,boss=false){
  if(world===0){
    if(i===0)mural(m);
    else if(i===1)train(m);
    else citySpire(m,world,s,boss);
  }else if(world===1){
    if(i===0){
      for(let j=0;j<3;j++)for(let k=0;k<j+2;k++)container(m,(j-1)*5.31,2.093*k,-1,5.08,[0x008ec6,0xff6532,0x18b794][(k+j)%3]);
      crane(m,-s*6.37,-4,18.614,s);
    }else if(i===1)crane(m,-s*4.29,-1.5,23.847,s);
    else deck(m);
  }else if(world===2){
    if(i===0)waterfall(m);
    else if(i===1)mine(m,world);
    else jungleSanctum(m);
  }else if(world===3)future(m,s,i,boss);
  else if(world===4)dust(m,s,i,boss);
  else if(world===5)mirror(m,s,i,boss);
  else if(world===6)goldCoast(m,s,i,boss);
  else forest(m,s,i,boss);
}

export function district(m,world,s,z,i){
  const x=s*28.929,angle=-s*PI/2;
  m.place(x,0,z,angle,()=>{
    m.box(0,-.68,-2,32,1.329,13.858,themes[world][4]);
    sceneOf(m,world,s,i);
  });
}

export function bossHorizon(world,length){
  const m=kit(),b=themes[world],z=-12-length;
  m.box(0,-1.326,z-48.5,79,2.652,33,b[4]);
  for(const s of [-1,1]){
    m.box(s*27.5,-1.363,z-16,25,2.711,32,b[4]);
    for(let j=0;j<3;j++){
      const u=z-5.339-j*10.67;
      tower(m,world,s*(26.761+j%2*4.81),u,9.246,9.39,18.243+j*5.28,j+1);
      tree(m,world,s*18.861,u,j%2?6.125:5.849,j);
      lamp(m,world,17.432*s,u+3.532,-s*PI/2);
    }
    tower(m,world,21.368*s,z-49.16,11.615,11.618,33.014,s+1);
  }
  m.place(0,0,z-48,0,()=>sceneOf(m,world,1,2,true));
  return m.finish('За ареной');
}


// High-tech district. The port doors, articulated manipulators and the
// reactor crown share the same cool glass and white ceramic housings.
function future(m,s,i,boss){
  const {box,beam,pipe,rect,cyl,gem,revolve}=m;
  const ceramic=0xaac9fc,steelBlue=0x4561bd;
  if(i===0){
    box(0,5.917,-2.163,21.746,11.834,7.383,steelBlue,.631);
    box(0,12.106,-2.163,22.129,.75,7.478,ceramic);
    box(0,11.442,1.581,21.151,.214,.424,-cyan);
    for(let n=0;n<3;n++)rect(0,1.961+n*3.556,1.55,18.994,3.151,dark);
    for(const t of [-1,1]){
      const x=8.633*t;
      box(x,5.814,1.891,2.067,11.658,2.134,ceramic,.362);
      rect(x,6.293,2.966,1.242,7.967,navy);
      rect(x,6.293,2.985,.266,7.417,-cyan);
      beam([x,6.127,2.741],[4.662*t,10.33,2.741],1.151,.986,ceramic,.094);
      beam([x,5.98,3.282],[4.51*t,10.467,3.282],.158,.175,-cyan);
      box(t*4.573,13.269,-2.141,4.117,1.661,2.937,navy);
      box(t*4.573,13.266,-2.141,4.305,.419,3.149,-cyan);
    }
    // A compact winged shuttle in the bay.
    revolve([0,2.066,1.944],Z,8,[[-2,1.787,ceramic],[.23,1.722,ceramic],[2.124,.694,chrome]]);
    box(0,3.116,2.649,1.593,1.136,1.728,0x098ae1,.319);
    for(const t of [-1,1]){
      beam([.231*t,2.492,2.033],[5.826*t,1.187,2.493],.682,2.162,chrome);
      revolve([4.776*t,1.565,2.446],Z,8,[[-1.42,.97,navy],[.829,1.073,ceramic],[.992,.766,-cyan]]);
    }
  }else if(i===1){
    box(0,1.17,-2,22,2.34,6.46,navy);
    for(let j=0;j<14;j++){
      const x=(j-6.5)*1.527;
      box(x,2.351,-2,1.388,.241,6.721,steelBlue);
      box(x,1.828,1.327,.88,.311,.183,-cyan);
      if(j%3===0){
        box(x,3.367,-2,2.811,1.848,2.469,ceramic,.164);
        box(x,3.313,-2,2.946,.667,2.611,0x1568c6);
      }
    }
    for(const t of [-1,1]){
      const p=[t*8.116,1.218,1.537],el=[t*5.31,7.714,1.537],w=[t*2.15,6.66,1.537];
      cyl(p[0],.761,p[2],1.623,1.526,dark);
      beam(p,el,1.212,1.873,ceramic,.133);
      beam(el,w,1.104,1.196,steelBlue,.08);
      for(const q of [p,el,w]){
        revolve(q,Z,9,[[-.979,1.092,dark],[.931,1.093,dark],[1.098,.789,ceramic],[1.162,.568,-cyan]]);
      }
      for(const k of [-1,1])beam([w[0],w[1],1.609],[w[0]+k*1.014,w[1]-1.773,1.609],.36,.511,gold);
    }
    for(const t of [-1,1]){
      box(t*8.883,7.553,-7,1.114,15.224,2.736,steelBlue);
      box(t*8.883,15.249,-7,2.219,1.113,3.261,-cyan);
    }
    box(0,12.843,-7,17.901,1.228,2.573,navy);
    box(0,12.756,-5.684,12.627,.328,.277,-cyan);
  }else{
    const h=boss?33.58:22.417;
    cyl(0,1.291,-1,7.846,2.582,steelBlue,12);
    cyl(0,h/2,-1,3.818,h,0x1340ac,12);
    cyl(0,h/2,-1,3.997,h*.799,-0x4bddff,12);
    for(let j=0;j<5;j++){
      const py=(j+1)*h*.179;
      cyl(0,py,-1,4.465,.777,navy,12);
      cyl(0,py+.296,-1,4.486,.152,-0xa8ffff,12);
    }
    for(let j=0;j<6;j++){
      const a=j*PI/3;
      m.place(0,0,-1,a,()=>{
        beam([0,.6,6.764],[0,h*.265,4.601],1.379,1.689,ceramic);
        box(0,h*.61,4.597,1.115,h*.729,1.196,ceramic);
        box(0,h*.611,5.216,.314,h*.607,.153,steelBlue);
      });
    }
    cyl(0,h-.427,-1,6.573,1.641,dark,12);
    cyl(0,h+.514,-1,6.749,.387,-cyan,12);
    spoke(m,0,h+4.521,-1,3.92,chrome,12,.688);
    spoke(m,0,h+4.521,-.618,3.43,-cyan,12,.216);
    gem(0,h+1.499,-1,1.428,6.141,0x13dfff,cloud);
  }
}

function dust(m,s,i,boss){
  const {box,beam,rect,cyl,pipe,stone,gem,revolve}=m;
  const acid=0xbaff22,sulphur=0xffad33;
  if(i===0){
    box(0,3.375,-2,17.827,6.751,5.171,0x5d4143);
    box(0,6.756,-2,18.282,.531,5.643,orange);
    for(let j=-1;j<=1;j++){
      const x=j*5.796,h=j===0?13.13:9.448;
      cyl(x,h*.5,.996,2.033,h,dark,10);
      cyl(x,h*.551,.996,2.154,h*.624,-0x65c935,10);
      for(let k=0;k<4;k++){
        const a=k*PI/2-.353;
        cyl(x+2.06*sin(a),h*.548,.996+2.061*cos(a),.247,h*.689,steel,5);
      }
      for(const y of [h*.248,h*.863]){
        cyl(x,y,.996,2.428,.944,0x955632,10);
        cyl(x,y+.388,.996,2.448,.23,-acid,10);
      }
      cyl(x,h+.531,.996,1.147,1.531,light,8);
      pipe([x,h+.873,1],[x,h+.873,-3],.441,chrome);
      gem(x,.414,3.283,.891,3.221,0x65c32f,acid,5);
    }
  }else if(i===1){
    box(0,7.382,-2.873,23.769,14.764,4.643,0x6a6276);
    for(let j=-2;j<=2;j++){
      const x=j*5.094;
      beam([x,0,2.953],[x,14.516,-.033],1.181,2.261,steel);
      box(x,14.616,.107,1.967,1.38,1.737,orange);
      if(j<2){
        rect(x+2.542,7.683,-.51,4.131,11.336,dark);
        falls(m,x+2.546,1.247,.061,2.669,9.961);
        box(x+2.546,11.581,.275,4.148,2.979,2.314,0x873a38);
        box(x+2.546,11.733,1.57,3.133,.251,.33,-sulphur);
      }
    }
    box(0,14.049,.847,25.39,.482,4.233,0x86453e);
    box(0,14.219,3.01,25.36,.203,.157,-sulphur);
  }else{
    const h=boss?28.318:18.94;
    revolve([0,0,-7],Y,10,[[0,14.2,0x5b3941],[h*.234,11.92,0x773332],[h*.283,10.984,0x522934],[h*.781,5.483,0x8e3724],[h*.962,4.863,0xc8482d],[h,4.979,-orange],[h+.261,3.366,-0xffff62]]);
    for(let j=0;j<5;j++){
      const a=(j-2.27)*.594;
      m.place(0,0,-7,a,()=>{
        const x=sin(a*10)*1.138,w=j%2?.661:1.381;
        beam([0,h+.179,4.647],[x,h*.72,6.193],w,.757,-orange);
        beam([x,h*.72,6.193],[x*.45,h*.412,10.15],w,.845,-0xff5811);
        beam([x*.45,h*.412,10.15],[.24,h*.202,12.782],w,.751,-orange);
        beam([.24,h*.202,12.782],[1.28,0,14.526],w,.764,-0xff920d);
        stone(x,h+.643+j*1.291,.541,.754+.233*cos(j),1.498,-(j%2?orange:sulphur),5);
      });
    }
    for(let i=0;i<5;i++)stone(s*i*.979,h+4.08+i*2.616,-8,2.177+i*.55,4.361,0x5a3441,7);
  }
}

// Time city's architecture is mirrored in air, not in an off-screen target.
function mirror(m,s,i,boss){
  const {box,beam,pipe,rect,cyl,gem,revolve}=m;
  const velvet=0x3b266e, sky=0xfd91f3;
  if(i===0){
    house(m,5,0,-2,0,13.912,8.474,9.056,4);
    for(let j=0;j<3;j++){
      const w=17.206-j*3.368,y=9.157+j*3.074;
      box(0,y,-2,w,.518,w*.663,velvet);
      box(0,y+.336,-2,w*.986,.218,w*.672,-sky);
      box(0,y+1.497,-2,w*.58,2.376,w*.373,0x9442b3);
      for(const t of [-1,1]){
        beam([t*.473*w,y,-2],[t*.576*w,y+.964,-2],.569,w*.671,velvet);
        box(t*.201*w,y+1.637,w*.183-1.773,w*.098,1.726,.269,-0xfcb660);
      }
    }
    gem(0,16.889,-2,1.286,6.83,purple,sky);
  }else if(i===1){
    for(let j=-1;j<=1;j++){
      const x=j*7.296,h=j===0?4.663:7.829;
      const gap=6.2;
      for(const t of [-1,1]){
        const py=t===1?0:gap+2*h;
        box(x,py+h*.5*t,-1,6.51,h,5.768,0x6744ab);
        box(x,py+(h-.319)*t,-1,6.931,.454,6.392,velvet);
        box(x,py+(h-.034)*t,-1,6.793,.168,6.557,-sky);
        for(let row=1;row<=3;row++)for(const q of [-1,1]){
          rect(x+1.38*q,py+t*(h-.469)*.277*row,1.903,1.345,.916,-(row%2?sky:0x9caaff));
        }
        for(const q of [-1,1])beam([x+3.379*q,py+h*t,2.04],[x,py+(h+1.476)*t,2.04],.414,.587,0x832cbb);
      }
      gem(x,h+1.812,1.956,.917,2.569,0xf046ca,0xfcf1ff);
    }
    box(0,22.421,-1,24,.704,8.63,velvet);
    box(0,22.886,-1,24,.169,8.454,-sky);
  }else{
    const h=boss?22.813:16.737;
    box(0,h*.5,-1,11.861,h,7.462,velvet);
    for(const t of [-1,1]){
      const x=8.784*t;
      box(x,5.837,-1,5.353,11.674,6.991,bark);
      for(let l=0;l<5;l++){
        box(x,l*2.107+.618,-1,5.458,.211,7.927,brass);
        for(let j=0;j<7;j++){
          const hh=1.503+.317*sin(l+j*5);
          box(x+(j-3)*.708,l*2.106+hh*.5+.731,2.607,.616,hh,.684,[0xb63174,0x2d7891,0x713194,0xe48131][(l+j)%4]);
        }
      }
      box(x,11.682,-1,5.45,.541,7.883,gold);
      box(t*5.711,h*.501,2.79,.663,h,.494,0x944db0);
    }
    box(0,h+.306,-1,13.696,.743,8.432,gold);
    const y=h-5.599;
    revolve([0,y,2.857],Z,20,[[0,5.428,gold],[.437,5.416,brass],[.462,4.936,0x263e83]]);
    for(let j=0;j<12;j++){
      const a=j*PI/6;
      beam([3.81*cos(a),y+3.81*sin(a),3.369],[4.576*cos(a),y+4.576*sin(a),3.369],j%3?.249:.457,.242,-whiteGold);
    }
    beam([0,y,3.649],[2.287,y+1.955,3.649],.387,.223,-cloud);
    beam([0,y,3.658],[-.747,y+3.676,3.658],.287,.231,-cloud);
    gem(0,y-.613,3.794,.564,1.262,gold,whiteGold);
    gem(0,h+.79,-1,2.519,7.581,purple,sky);
  }
}


// Gold coast. These porticos sit on the side streets themselves, with an
// open nave (width 5.3) all the way to the anvil or the throne dais.
function portico(m,boss){

  for(const d of [4.57,9.636,13.016]){
    for(const s of [-1,1]){
      const x=s*3.294;
      m.cyl(x,.407,d,.652,.811,brass);
      m.cyl(x,3.349,d,.391,5.511,0xffd379);
      m.cyl(x,5.837,d,.674,.367,brass);
      m.box(x,5.129,d,.857,.125,.917,-whiteGold);
      m.gem(x,3.313,d+.454,.237,.928,sea,cloud);
    }
    m.box(0,6.239,d,7.833,.634,.954,brass);
    m.box(0,6.497,d,8.209,.151,1.116,-whiteGold);
    for(const s of [-1,1]){
      m.beam([s*4.137,6.514,d],[0,8.528,d],.518,.89,gold);
      m.beam([s*3.032,4.729,d],[s*1.669,6.27,d],.241,.313,brass);
    }
  }
  for(const s of [-1,1]){
    m.beam([s*4.474,6.463,8.614],[0,8.634,8.614],.285,9.231,0x016d92);
    m.box(s*3.274,6.011,8.614,.747,.293,9.553,brass);
    m.ground(s*1.42,8.441,.067,10.031,-gold,.082);
  }
  m.ground(0,8.446,2.781,10.111,-0xab2541,.079);
}

function throne(m,boss){
  const {box,beam,gem,cyl,pipe}=m;
  const z=boss?5.093:5.331;
  m.place(0,0,z,0,()=>{
    for(let i=0;i<3;i++){
      const w=5.614-i*.628;
      box(0,.229+.273*i,.178-i*.147,w,.294,3.758-.341*i,0x85352a);
      box(0,.354+.273*i,.178-i*.147,w+.093,.074,3.856-.341*i,-gold);
    }
    box(0,2.671,-.82,2.475,3.841,.669,brass,.162);
    box(0,2.903,-.451,1.913,2.859,.477,0x94113e,.096);
    box(0,1.311,.313,2.027,.743,1.763,0xd02250,.127);
    for(const s of [-1,1]){
      const x=1.169*s;
      box(x,1.473,.325,.431,1.205,1.958,brass,.065);
      box(x,2.041,.411,.521,.31,2.112,gold,.086);
      gem(x,1.997,1.316,.223,.741,0x12c6fb,cloud);
      beam([x,4.153,-.794],[x*1.266,5.509,-.794],.311,.53,gold);
    }
    gem(0,4.181,-.773,.491,1.892,gold,whiteGold);
    gem(0,3.088,-.156,.277,.943,0x30ddff,cloud);
    for(const t of [-1,1]){
      cyl(2.449*t,.742,1.094,.324,1.281,brass);
      gem(2.44*t,1.329,1.094,.411,1.176,gold,whiteGold);
    }
  });
}

function goldCoast(m,s,i,boss){
  const {box,beam,rect,gem,cyl,revolve}=m;
  if(i===0){
    waterfall(m);
    // A rainbow viaduct that carries on past the waterfalls.
    for(let n=0;n<7;n++)box(0,5.114,n*.471+1.201,30.119,.171,.484,-spectrum[n]);
    for(const x of [-10.161,-4.37,4.37,10.161]){
      box(x,2.464,2.557,.969,4.928,4.786,brass);
      cyl(x,5.285,4.811,.326,3.117,gold);
      gem(x,6.664,4.811,.378,1.644,sea,cloud);
    }
    m.place(0,0,-1.864,0,()=>portico(m,false));
  }else if(i===1){
    house(m,6,0,-2.746,0,15.135,9.112,9.093,s>0?1:0);
    for(const t of [-1,1]){
      const x=6.431*t;
      box(x,6.188,1.043,2.463,12.377,2.536,0x855144);
      box(x,12.293,1.043,3.197,1.213,3.207,brass);
      gem(x,12.671,1.043,.792,2.949,orange,whiteGold);
    }
    portico(m,false);
    if(s<0){
      cyl(0,.472,6.41,.89,.954,bark);
      box(0,1.218,6.403,1.433,.577,.939,dark,.084);
      box(0,1.583,6.408,2.267,.381,1.237,chrome,.067);
      m.revolve([1.116,1.568,6.408],X,7,[[0,.44,chrome],[1.041,.071,chrome]]);
      beam([-.927,1.876,6.402],[.469,2.712,6.412],.226,.184,bark);
      box(.426,2.671,6.431,.61,.931,.821,brass,.068);
    }else{
      for(let j=0;j<3;j++){
        const x=(j-1)*1.378;
        box(x,.683,6.843,.961,1.366,1.481,0x8c4122);
        gem(x,1.254,6.847,.592,j===1?1.933:1.324,[0xff5688,0x0ae7ff,0xd5ff47][j],cloud);
      }
    }
  }else{
    const h=boss?29.298:18.218;
    box(0,h*.428,-4,18.071,h*.856,10.279,0x186991);
    for(let n=-2;n<=2;n++){
      const x=n*4.631,height=h-Math.abs(n)*3.736;
      cyl(x,height*.5,0,2.24,height,0xf2bc59);
      cyl(x,height,0,2.72,.863,brass);
      cyl(x,height*.881,0,2.39,.171,-whiteGold);
      revolve([x,height+.31,0],Y,8,[[0,2.619,0x1464a3],[5.854,.182,0x0d95c1],[6.243,.211,gold]]);
      gem(x,height+6.181,0,.487,2.358,gold,whiteGold);
      for(let j=0;j<3;j++){
        box(x,2.937+j*3.565,2.089,.897,2.864,.231,0x0b4379);
        rect(x,2.951+j*3.564,2.218,.286,2.363,-whiteGold);
      }
    }
    for(const t of [-1,1])falls(m,10.683*t,1.932,0,2.472,h*.62);
    portico(m,boss);
    throne(m,boss);
  }
}

function forest(m,s,i,boss){
  const {box,beam,pipe,rect,cyl,stone,gem,revolve}=m;
  const h=boss?29.644:19.441;
  // Paired branch fans trace a soft glowing rib over the central shrine.
  for(const t of [-1,1]){
    const x=t*8.371;
    revolve([x,0,-2],Y,7,[[0,5.361,0x402746],[h*.241,3.986,0x65314b],[h*.641,3.132,0x4c2854],[h,2.324,bark]]);
    for(let j=-1;j<=1;j++){
      const root=[x+2.251*j,0,4.117+cos(j*3)*1.622];
      pipe([x,h*.374,-1.75],root,.946,0x653953,6);
      pipe([x,h*.366,.135],root,.067,-gold,5);
    }
    for(let j=0;j<3;j++){
      const ax=x+(j-1)*6.191;
      pipe([x,h*.51,-2],[ax,h*.93,-2],1.189,0x652c59,5);
      stone(ax,h*.79,-2,4.117+cos(j),5.426,j===1?0x148b83:0x245d6d,7);
      stone(ax,h*.956,-2,3.669,3.607,0x4ecca8,6);
      pipe([ax,h*.899,-.816],[ax,h*.512,-.688],.046,gold,4);
      gem(ax,h*.438,-.644,.536,1.892,j===1?gold:0x31ffe8,whiteGold);
    }
    beam([t*6.582,h*.377,.729],[0,h*.621,.729],.541,.652,brass);
    beam([t*6.704,h*.387,1.138],[0,h*.634,1.138],.117,.102,-0x8dffee);
  }
  if(i===0){
    m.revolve([0,.087,1],Y,10,[[0,4.121,0x3a456a],[.833,4.407,0x194263],[.969,4.589,gold],[1.011,4.288,-0x16ead5]]);
    gem(0,1.061,1,1.761,5.648,0x1bd7bd,0x9dffff,8);
    spoke(m,0,4.541,.873,3.645,-gold,14,.141);
    for(let j=0;j<8;j++){
      const a=PI*j/4;
      gem(3.568*cos(a),1.027,1+3.516*sin(a),.266,1.256,0xffb634,whiteGold);
    }
  }else if(i===1){
    box(0,5.389,-2,13.367,10.784,3.541,0x4f2149);
    for(let j=0;j<12;j++){
      const x=(j-5.5)*.873;
      box(x,3.376+.042*x*x,.171,.862,.398,1.877,bark);
      if(j%2===0)box(x,4.286+.042*x*x,.984,.124,1.877,.15,brass);
    }
    for(let k=0;k<8;k++){
      const x=(k-4)*1.316;
      pipe([x,4.991+.042*x*x,.989],[x+1.316,4.991+.042*(x+1.316)**2,.989],.063,gold,5);
    }
    for(let i=0;i<5;i++){
      const t=TAU*i/5;
      box(2.239*cos(t),1+.938*i,2.914+1.131*sin(t),1.683,.381,1.141,0x477571);
      box(2.239*cos(t),1.146+.938*i,2.943+1.131*sin(t),1.711,.102,1.186,-0x68ffd3);
    }
  }else{
    // The string hall. The floating keys are actual geometry on the cables.
    for(let i=-5;i<=5;i++){
      const x=i*.904,y=11.11-.555*Math.abs(i);
      pipe([x,.863,1.622],[x,y,1.622],i===0?.077:.044,-(i%2?0x2dfff4:0xffe57a),5);
      gem(x,2.217+1.242*cos(i*4.27),1.622,.303,1.371,i%2?gold:mint,whiteGold,4);
    }
    box(0,.331,1.626,11.074,.674,3.042,0x61365e);
    box(0,.771,1.626,10.731,.239,2.926,brass);
    spoke(m,0,6.073,1.755,5.259,0xf6a240,16,.451);
    spoke(m,0,6.066,1.985,4.782,-0xfff763,16,.091);
    gem(0,3.576,2.107,1.083,4.936,0x7d49e9,0x78ffff);
    for(const t of [-1,1]){
      beam([0,5.862,2.621],[t*2.045,7.423,2.621],.273,.338,-whiteGold);
      beam([0,4.721,2.631],[t*1.039,6.067,2.634],.239,.325,-whiteGold);
    }
  }
}


// High silhouettes just beyond the plaza. Their bases are outside the
// lanes; the suspended cable and island bottoms have over 5.8 m clearance.
export function approach(m,world,s){
  if(world===0)return;
  const {box,beam,pipe,rect,cyl,stone,gem,revolve}=m,b=themes[world];
  m.place(s*22.38,0,-23.648,0,()=>{
    if(world===1){
      if(s===-1){
        crane(m,0,0,13.644,1);
      }else{
        cyl(0,5.712,0,1.942,11.424,steel);
        cyl(0,9.174,0,1.963,2.053,orange);
        cyl(0,11.527,0,2.513,.561,light);
        cyl(0,12.254,0,2.316,1.029,-0x8fe8ff);
        cyl(0,12.829,0,2.471,.282,dark);
        cyl(0,14.881,0,.142,3.994,chrome,6);
        for(let i=0;i<2;i++)box(0,14.226+i*1.562,0,3.481-i,.206,.332,steel);
        gem(0,16.672,0,.284,.786,gold,whiteGold);
      }
    }else if(world===2){
      const h=s>0?13.688:10.348;
      revolve([0,0,0],Y,7,[[0,3.037,0x265b63],[h*.26,3.531,0x264f67],[h*.888,2.671,0x387a73],[h,3.254,0x65b039]]);
      if(s===1)falls(m,-1.993,2.761,0,2.851,h-.531);
      else {
        for(let j=0;j<4;j++)pipe([j-1.6,h,2.933],[j-1.6,h-2.552-j*.561,2.913],.071,b[4],5);
        gem(0,h,0,1.511,5.026,purple,cyan);
      }
      stone(-2.656*s,h+.031,0,1.441,1.382,b[5],5);
    }else if(world===3){
      const h=s>0?11.27:14.163;
      for(const q of [-1,1]){
        beam([q*2.841,0,0],[q*3.431,h,0],.918,1.024,steel);
        beam([q*2.841,0,.538],[q*3.431,h,.538],.216,.143,-cyan);
      }
      cyl(0,h*.372,0,1.822,h*.744,b[1]);
      cyl(0,h*.717,0,2.083,.419,-cyan);
      for(let j=0;j<3;j++)cyl(0,h*.72+j*.724,0,2.529-j*.46,.133,-(j%2?cloud:cyan),10);
      gem(0,h*.861,0,1.287,3.837,0x44fff8,cloud);
      spoke(m,0,h*.938,0,3.243,steel,10,.381);
      spoke(m,0,h*.938,.212,3.052,-0x20eeff,10,.107);
    }else if(world===4){
      if(s===-1){
        revolve([0,-.214,0],Y,7,[[0,4.145,0x5b3939],[9.435,2.413,0x94372a],[12.417,1.619,0xff6533],[12.675,1.585,-gold]]);
        for(const t of [-1,1]){
          beam([t*.513,12.627,1.471],[t*1.509,8.483,2.147],.631,.383,-gold);
          stone(t*.672,12.89+t*.633,0,.51,1.213,-gold,6);
        }
        stone(-.792,14.679,0,1.376,2.298,0x734043,6);
      }else{
        for(let j=0;j<2;j++){
          const x=j*3.68-1.87,h=10.383+j*3.451;
          cyl(x,h*.5,0,1.261,h,0x493040);
          for(let k=0;k<2;k++)cyl(x,h-.742-k*2.325,0,1.277,1.041,-0xaff31c);
          cyl(x,h,0,1.523,.446,steel);
        }
      }
    }else if(world===5){
      m.place(-s*4.156,s===-1?11.422:9.848,0,0,()=>{
        revolve([0,0,0],Y,6,[[-3.344,.243,-0x8651f9],[-1.357,2.067,0x562dac],[0,2.332,0x933dbe],[.341,2.467,-lilac]]);
        if(s<0){
          box(0,2.119,0,2.761,3.468,2.717,0xb971d4,.122);
          for(const d of [-1,1])rect(d*.646,2.469,1.376,.671,.988,-whiteGold);
          revolve([0,3.686,0],Y,4,[[0,2.716,b[1]],[3.432,.141,b[2]]]);
        }else {
          spoke(m,0,3.05,0,2.496,0xff9d26,12,.46);
          for(let i=0;i<3;i++)gem((i-1)*1.061,1.872,0,.466,i===1?2.871:1.923,0x8c4ff7,0xfbe0ff);
        }
      });
    }else if(world===6){
      const h=s<0?12.184:9.761;
      cyl(0,h*.5,0,1.676,h,0x3278a4);
      for(let j=0;j<3;j++){
        cyl(0,h-j*1.514,0,2.104,.832,brass);
        cyl(0,h+.387-j*1.514,0,2.124,.172,-whiteGold);
      }
      gem(0,h+.339,0,1.716,5.352,0xffb51a,0xfffb78);
      for(let j=0;j<3;j++){
        const w=2.382+j*.541,y=h-2.45+j*1.214;
        beam([-s*1.361,y,0],[-s*w*2.2,y+2.142,0],.843,.687,gold);
        beam([-s*1.361,y,.376],[-s*w*2.2,y+2.142,.374],.196,.107,-whiteGold);
      }
    }else{
      const h=12.4+(s>0?2:0);
      pipe([0,-.53,0],[-s*1.615,h,0],1.853,0x502548,7);
      for(let i=0;i<3;i++){
        const x=-s*(i*2.561-1),y=h-1.471+.758*i;
        pipe([0,6.124,0],[x,y,0],.74,0x573357,6);
        stone(x,y,0,3.461,4.071,i%2?0x0b7e7c:0x33b59d,6);
        pipe([x,y+.641,1.521],[x,y-2.424,1.452],.042,gold,4);
        gem(x,y-3.117,1.449,.437,1.192,0xffbe24,whiteGold,5);
      }
      for(let i=0;i<4;i++)twinkle(m,-s*(4.592+i),h-2.826+1.415*sin(i*2.754),1.812,.286,cloud);
    }
  });
}
