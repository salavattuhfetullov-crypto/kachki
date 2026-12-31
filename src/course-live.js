import {PI,INK,DARK,SKY,CREAM,GOLD,LEMON,PURPLE,AMBER,MINT,HOT,FOAM} from './course-paint.js';
import {AERIAL,STRIKE,CRUSH,SKILLS,START,motion,aperture,clamp,rampHeight,padAt,branchHeight} from './course-data.js';
import {crest,ARMOUR,roofDrone,flagCup} from './course-figures.js';
import {ARCH,obstruction} from './course-view.js';
function doors(b,r,g,d){
  const at=g.z,[,,edge,metal,,power,shade]=r.segments[g.local-1].deck;
  const open=aperture(g,d),span=5.56-open;
  if(span<.06)return;
  for(let sign of [-1,1]){
    let cx=(open+span/2)*sign;
    b.box(shade,cx,2.0,at,span,4.0,.48);
    b.box(metal,cx,2.01,at+.097,span*.92,3.83,.41);
    for(let i=0;i<4;i++)b.box(r.w===0?0x2785f1:metal,cx, .59+i*.94,at+.21,span*.82,.858,.32);
    b.lit(edge,sign*(open+.055),2,at+.29,.095,3.96,.21);
    b.lit(power,cx,.27,at+.414,span*.87,.083,.061);
    if(span>1.35){
      for(const ty of [-1,1])b.strut(LEMON,cx-sign*.41,1.97+ty*.59,at+.432,cx+sign*.31,1.97,at+.432,.173,.077,true);
    }
  }
}
function plank(b,c,x,y,z,width){
  b.box(INK,x,y+.31,z,width,.54,.42);
  b.lit(c,x,y+.365,z+.066,width*.98,.37,.391);
  for(let k=0;k<Math.floor(width/1.26);k++)b.box(INK,x-width*.5+.68+k*1.26,y+.367,z+.29,.32,.44,.075,0,0,.49);
  b.lit(LEMON,x,y+.628,z,width,.091,.31);
}
function pillar(b,o,x,y,z,h,c){
  const w=o==='hammer'?3.88:4.78;
  b.disk(0xd0e2f5,x,y+h+(5.45-h)*.5,z,.86,5.45-h,.86);
  b.disk(INK,x,y+h+1.18,z,1.15,.42,1.15);
  b.box(INK,x,y+h+.66,z,w,1.27,2.25);
  b.box(c,x,y+h+.73,z,w+.14,.77,2.43);
  b.lit(h>1.5?LEMON:HOT,x,y+h+.22,z+1.18,w-.16,.21,.128);
  if(o==='hammer'){
    for(let sign of [-1,1]){
      b.box(GOLD,x+sign*1.9,y+h+.65,z,.47,1.63,2.64);
      b.prism(FOAM,x+sign*1.84,y+h+.71,z+1.32,.37,.63,.17);
    }
    b.prism(LEMON,x,y+h+.76,z+1.265,.7,.86,.21,0,0,0,true);
  }else for(let j=0;j<5;j++)b.box(INK,x-1.6+j*.8,y+h+.65,z+1.25,.25,.58,.1,0,0,-.45);
}
function discharge(b,a,t,h,m,reduced){
  const x=a.x,z=a.z;
  if(!m){
    for(let side of [-1,1])b.lit(MINT,x+side*2.35,h+.145,z,.097,.045,2.79);
    return;
  }
  const tone=m===1?GOLD:HOT;
  b.lit(tone,x,h+.078,z,4.78,.057,3.37);
  for(let j=0;j<5;j++)b.box(DARK,x-1.96+j*.98,h+.115,z,.195,.037,2.96,0,-.15);
  // A fixed warning shape remains readable without flashes or audio.
  b.box(INK,x,h+.19,z,1.4,.15,2.83);
  b.lit(LEMON,x,h+.275,z-.3,.29,.05,1.37);
  b.lit(LEMON,x,h+.275,z+.76,.36,.05,.35);
  for(let v of [-1,1]){
    b.lit(tone,x+v*2.46,h+.15,z,.14,.12,3.58);
    b.lit(tone,x,h+.15,z+v*1.72,5.1,.12,.12);
  }
  if(m!==2)return;
  if(a.type==='bolt'){
    for(let j=0;j<5;j++){
      const xx=j%2?.54:-.46,dx=(j+1)%2?.54:-.46;
      b.strut(0x56c2ff,x+xx,h+j*1.6,z,x+dx,h+1.63+j*1.6,z,.37,.33,true);
      b.strut(WHITE_INNER,x+xx,h+j*1.6,z+.23,x+dx,h+1.63+j*1.6,z+.23,.127,.1,true);
    }
    b.ring(LEMON,x,h+.26,z,4.6,3.3,PI/2);
  }else for(let j=0;j<5;j++){
    const up=reduced?.42:(t*.83+j*.21)%1;
    b.disk(0xff9d3e,x+(j-2)*.91,h+.52,z,.29,.98,.44,0,0,0,true);
    b.prism(FOAM,x+(j-2)*.91,h+.59+up*2.1,z,.67+up,1.04+up,.84,0,j*.9,0,true);
  }
}
const WHITE_INNER=0xf5ffff;
function warden(b,w,a,s,t,m,reduced){
  const q=s?.q,z=a.z,idx=q?.guard||0;
  if(q?.mini){
    b.lit(MINT,0,.324,z-2.8,4.11,.07,.87);
    for(const dir of [-1,1])b.prism(LEMON,4.92*dir,1.42,z,.39,.86,.46,0,.22,0,true);
    return;
  }
  const locked=idx?2.75:-2.75;
  for(let side of [-1,1]){
    const x=side*2.75;
    b.ring(x===locked?GOLD:side===-1?MINT:SKY,x,.21,z+1.76,2.61,2.61,PI/2);
    if(x===locked){
      for(let j of [-1,1])b.lit(LEMON,x+j*.26,.93+(reduced?0:.1*Math.sin(t*4)),z+1.26,.81,.19,.19,0,0,j*.72);
    }
  }
  if(m){
    b.lit(m===1?GOLD:HOT,0,.078,z+1.9,3.6,.054,2.84);
    b.box(INK,0,.123,z+1.83,.28,.05,1.33);
    b.box(INK,0,.123,z+2.87,.32,.05,.32);
  }
  const head=z-2.76,h=reduced?0:Math.sin(t*2.9)*.055;
  const accent=idx?AMBER:ARMOUR[w];
  // Original training sentry with two lock pins and physically moving fists.
  for(let sign of [-1,1]){
    b.box(INK,sign*.77,1.12,head,.95,1.72,1.21);
    b.box(0x4c6992,sign*.83,.61,head+.23,1.12,.54,1.48);
    b.box(accent,sign*1.73,3.12+h,head,1.03,1.21,1.28,0,0,sign*.17);
    const handZ=m===2?z+1.34:head+.59,handY=m===2?.86:m===1?3.9:2.17+h;
    const handX=m===2?sign*.91:sign*2.18;
    b.strut(0x6382ae,sign*1.71,2.97,head,handX,handY,handZ,.66,.82);
    b.box(INK,handX,handY,handZ,1.13,1.18,1.39);
    b.box(m===2?HOT:accent,handX,handY+.11,handZ+.73,1.04,.81,.13);
    b.lit(LEMON,handX,handY+.06,handZ+.817,.6,.11,.056);
  }
  b.box(0x223959,0,2.52+h,head,2.52,1.92,1.41);
  b.box(accent,0,2.76+h,head+.49,2.28,1.08,.56);
  b.prism(GOLD,0,2.77+h,head+.83,.65,.82,.22,0,0,0,true);
  b.box(INK,0,3.99+h,head,1.67,1.16,1.31);
  b.box(0x7893be,0,4.42+h,head,1.82,.33,1.46);
  b.lit(m?HOT:MINT,0,3.96+h,head+.69,1.24,.19,.106);
  crest(b,w,head,h,accent,t,reduced);
  // A low, striped force barrier across the deck signals a required action.
  for(let i=0;i<3;i++)b.lit(idx?0xffb43d:SKY,0,.34+i*.52,z-.075,13.12,.087,.078);
}
function seal(b,a,h,s,t,reduced){
  const x=a.x,z=a.z,k=a.type,hit=s?.solved?.has(a.id)||s?.q?.flag>a.n;
  const col=hit?MINT:k==='pulse'?0xc897ff:k==='portal'?0xf689ff:k==='rune'?LEMON:SKY;
  b.ring(col,x,h+.18,z+1.45,3.02,3.02,PI*.5);
  if(k==='mirror'){
    const side=x>0?-1:1,receiver=side*5.73;
    b.strut(INK,6.52*side,h+1.32,z,receiver,h+2.91,z-2.37,.15);
    b.disk(INK,receiver,h+2.91,z-2.37,1.22,.21,1.22,PI/2,-side*.44);
    b.ring(col,receiver,h+2.91,z-2.25,1.05,1.05,0,-side*.44);
    b.prism(hit?MINT:LEMON,receiver,h+2.91,z-2.19,.47,.71,.29,0,0,0,true);
  }
  if(hit){
    for(let side of [-1,1])b.lit(MINT,x+side*.37,h+.21,z-.18,.89,.105,.16,0,-side*.54);
    return;
  }
  b.ring(col,x,h+1.85,z,3.43,3.46);
  const a0=reduced?0:t*1.8;
  for(let i=0;i<4;i++){
    const k=a0+i*PI*.5;b.prism(GOLD,x+Math.sin(k)*1.71,h+1.85+1.71*Math.cos(k),z,.25,.37,.3,0,k,.1,true);
  }
  if(k==='portal'){
    b.ring(GOLD,x,h+1.85,z,2.81,2.83,.1,0,.1);
    b.strut(col,x,h+1.85,z,5.88,3.63,z-3.1,.12,.1,true);
    b.ring(SKY,5.89,3.65,z-3.1,1.44,1.78,0,-.75);
  }else if(k==='mirror'){
    b.disk(0x639fdf,x,h+1.73,z,1.48,.21,1.48,PI*.5,.13);
    b.ring(CREAM,x,h+1.73,z+.14,1.26,1.26);
    b.prism(GOLD,x,h+1.73,z+.235,.61,.86,.25,0,0,.07,true);
  }else if(k==='pulse'){
    b.disk(INK,x,h+1.62,z,1.12,1.56,1.12);
    for(let j=0;j<3;j++)b.disk(col,x,h+1.23+j*.38,z,1.23,.14,1.23,0,0,0,true);
  }else{
    b.prism(k==='rune'?0x36557d:0x9b69b4,x,h+1.79,z,1.8,2.26,.82,0,.07,.06);
    for(let dir of [-1,1])b.strut(col,x,h+1.6,z+.44,x+dir*.36,h+2.12,z+.44,.119,.08,true);
    b.lit(col,x,h+1.76,z+.48,.114,1.17,.07);
  }
  for(const sign of [-1,1]){
    const edge=sign*6.43,inner=x+sign*1.75;
    b.lit(col,(edge+inner)/2,.47,z,Math.abs(edge-inner),.083,.11);
  }
}
function hazard(b,r,a,t,p,s,d,reduced){
  const k=a.type,h=rampHeight(r.segments[a.n],a.d),z=a.z,x=a.x,u=motion(a,t);
  const deck=r.segments[a.n].deck;
  if(k==='guard')return warden(b,r.w,a,s,t,u,reduced);
  if(SKILLS.has(k))return seal(b,a,h,s,t,reduced);
  if(STRIKE.has(k))return discharge(b,a,t,h,u,reduced);
  if(k==='beam'||k==='sweep'||k==='gate'){
    if(s?.flat?.has(a.id))return;
    if(k==='sweep'){
      plank(b,AMBER,u,h,z,3.58);
      if(r.segments[a.n].roof)roofDrone(b,u,h,z,t,reduced);
    }
    else plank(b,k==='gate'?0xff612e:GOLD,0,h,z,k==='beam'?12.64:7.41);
  }else if(CRUSH.has(k)){
    pillar(b,k,x,h,z,.16+3.46*(1-u),k==='hammer'?0x4777b0:0xff7c10);
  }else if(k==='wall'){
    if(s?.solved?.has(a.id)||s?.q?.flag>a.n)return;
    for(let row=0;row<3;row++)for(let i=0;i<4;i++){
      const xx=(i-1.5)*1.21+(row%2?.085:-.085);
      b.box((i+row)%2?0xa9aac1:0x81839d,xx,h+.38+row*.74,z,1.177,.703,1);
    }
    for(const side of [-1,1]){
      b.lit(LEMON,side*.244,h+1.17,z+.52,.16,.93,.12,0,0,side*.61);
      b.lit(LEMON,side*.59,h+1.64,z+.52,.156,.54,.12,0,0,-side*.61);
    }
  }else if(k==='belt'||k==='shield'){
    const a=k==='belt'?1.56:2.19;
    if(k==='belt'){
      b.box(INK,u,h+1,z,3.1,1.95,.91);
      b.box(deck[3],u,h+1,z+.13,2.95,1.69,.99);
      for(let i=-1;i<=1;i++)b.lit(LEMON,u+i*.68,h+1,z+.661,.28,1.26,.08,0,0,-.18);
    }else{
      b.disk(INK,u,h+1.58,z,4.29,.57,3.18,PI/2);
      b.disk(deck[3],u,h+1.58,z+.17,3.98,.49,2.96,PI/2);
      b.ring(LEMON,u,h+1.58,z+.46,3.74,2.63);
      b.prism(GOLD,u,h+1.58,z+.54,.86,1.48,.44);
    }
    b.box(DARK,0,h+.016,z,12.42,.041,1.42);
    b.lit(HOT,u,h+.085,z+.72,a*2,.056,.16);
  }else if(k==='blink'){
    if(u<2){
      b.box(u?0xe9a64a:0x42c6fd,0,h-.19,z,13.93,.44,a.delta*2);
      for(let i=-3;i<=3;i++)b.lit(u?LEMON:MINT,i*1.92,h+.043,z,1.66,.044,a.delta*1.77);
    }
  }else if(AERIAL.has(k)){
    if(k==='cable'){
      const freed=s?.solved?.has(a.id)||s?.q?.flag>a.n;
      for(const sign of [-1,1]){
        b.box(INK,x+sign*.94,7.83,z,.66,1.37,.55);
        b.lit(freed?MINT:GOLD,x+sign*.94,7.72,z+.31,.43,.69,.085);
      }
    }
    if(d<=a.from||d>=a.to||!s?.inRun||s.fall||s.ride!==a.id)return;
    const heroY=h+(p.y||0)+1.57+(p.jump||0);
    if(k==='cable'){
      b.strut(INK,x,7.88,z,p.x,heroY,p.z,.115,.115);
      b.strut(0x7dffe3,x,7.85,z+.08,p.x,heroY,p.z+.08,.047,.044,true);
    }else for(let dir of [-1,1]){
      b.strut(0xffbe62,p.x+.43*dir,heroY-.53,p.z,p.x+.56*dir,heroY-.97,p.z+1.49,.18,.16,true);
    }
  }
}
function effect(b,r,s,t,reduced,p){
  const f=s?.fx;
  if(!f)return;
  const v=(t-f.time)/.69;if(v<0||v>=1)return;
  if(f.kind==='paid'){
    const height=reduced?2.16:1.75+v*1.1;
    flagCup(b,0,height,f.z,reduced?0:v*PI*.72);
  }
  const color=f.kind==='hurt'?HOT:f.kind==='break'?GOLD:0x88ffec;
  if(f.kind==='mirror'){
    const a=r.all[f.id],side=a.x>0?-1:1;
    const shot=clamp(v/.37,0,1),rebound=clamp((v-.37)/.63,0,1);
    const x=f.x+(a.x-f.x)*shot+(5.73*side-a.x)*rebound;
    const z=f.z+1.82-1.6*shot-2.44*rebound;
    const y=f.y+1.43+.32*shot+1.16*rebound;
    if(shot<1)b.ring(SKY,a.x,f.y+1.76,a.z,1.48);
    if(rebound>0)b.strut(SKY,a.x,f.y+1.75,a.z+.22,x,y,z,.07,.07,true);
    b.disk(GOLD,x,y,z,.9,.13,.9,1.12,-side*.51,v*PI,true);
    b.disk(MINT,x,y+.05,z+.08,.62,.082,.62,1.12,-side*.51,v*PI,true);
  }else if(f.kind==='rune'||f.kind==='portal'){
    const u=f.kind==='rune'?Math.sin(v*PI):v;
    const x=p.x+(f.x-p.x)*u,y=f.y+1.49+Math.sin(PI*v)*.89;
    const z=p.z+(f.z-p.z)*u-u*3.1;
    if(f.kind==='rune'){
      b.box(GOLD,x,y,z,.85,.47,.45,0,0,v*PI*2);
      b.box(INK,x-.31*Math.sin(v*PI*2),y+.31*Math.cos(v*PI*2),z,.12,.91,.15,0,0,v*PI*2);
    }else b.disk(color,x,y,z,.96,.16,.96,.7,.4,.15,true);
  }
  if(reduced)return;
  if(f.kind==='pulse'){
    b.ring(0xca91ff,f.x,f.y+.27,f.z,1.1+v*6.28,1.1+v*6.28,PI/2);
    b.ring(LEMON,f.x,f.y+.08,f.z,1.32+v*2.7,1.32+v*2.7,PI/2);
  }
  if(f.kind==='break'||f.kind==='detach'||f.kind==='seal'){
    for(let i=0;i<6;i++){
      const side=i%2?1:-1,scale=(1-v)*.65;
      const tint=f.kind==='seal'?0xcaa7ff:f.kind==='break'?0x8794b7:GOLD;
      b.box(tint,f.x+side*(.41+v*(1.68+.21*i)),f.y+.5+(1.25+i*.27)*Math.sin(PI*(.2+.8*v)),
        f.z-.45-i*v*.49,scale,scale*.76,scale*.84,v*4,side*v*5,side*3*v);
    }
  }
  b.ring(color,f.x,f.y+.15,f.z,1+v*3.85,1+v*3.85,PI/2);
  for(let j=0;j<7;j++){
    const ang=j*PI*2/7,sz=.21*(1-v);
    b.prism(j%2?color:CREAM,f.x+Math.sin(ang)*v*2.1,f.y+.5+Math.sin(v*PI)*1.46,
      f.z+Math.cos(ang)*v*1.43,sz,sz*1.36,sz,ang,0,ang,true);
  }
}
export function livePaint(b,r,t,p,s,reduced,hidden){
  const d=-START-(p.z||0);
  b.begin();
  for(const g of r.gates)if(Math.abs(g.d-d)<126&&!(hidden[g.local-1]&ARCH))doors(b,r,g,d);
  for(const a of r.all){
    const range=CRUSH.has(a.type)||a.type==='blink'||a.type==='guard'?113:82;
    if(Math.abs(a.d-d)<range&&!(hidden[a.n]&obstruction(a.i)))hazard(b,r,a,t,p,s,d,reduced);
  }
  const section=r.segments[2],v=section.branch;
  if(!s?.q?.secret&&!(s?.q?.skipped&2)&&Math.abs(d-v.token)<48){
    const z=-START-v.token,h=branchHeight(v,v.token)+rampHeight(section,v.token);
    b.disk(INK,v.x,h+.08,z,1.54,.18,1.54);
    b.prism(GOLD,v.x,h+1.01+(reduced?0:Math.sin(t*2.42)*.12),z,.86,1.33,.84,0,reduced?0:t,.05,true);
    b.ring(MINT,v.x,h+.19,z,1.53,1.53,PI/2);
  }
  if(s?.pad){
    const i=clamp(Math.round(d/r.span),0,5),z=-START-padAt(r,i),x=s.pad==='hall'?-5:5;
    const f=clamp(s.hold/.6,0,1);
    b.box(DARK,x,.4,z+1.21,2.91,.145,.16);
    b.lit(LEMON,x-1.41+1.41*f,.42,z+1.31,f*2.82,.16,.12);
  }
  effect(b,r,s,t,reduced,p);
  b.end();
}

