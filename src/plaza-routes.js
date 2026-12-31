import {T,PI,TAU,sin,cos,X,Y,Z,ink,rubber,navy,steel,iron,light,chrome,blue,cyan,orange,gold,mint,purple,lilac,
  random,paint,gradient,glow,poly,disk,arc,bar,bolt,kit,plane,release,themes,hex,clamp} from './plaza-forms.js';
import {house,tree,lamp,tower,forecourt} from './plaza-city.js';
import {district,bossHorizon,detail,approach} from './plaza-sights.js';
const dark=0x203159,white=0xe6fcff;

function promontory(m,world,x,z,r){
  const b=themes[world];
  m.disk(x,.016,z,r*1.044,-b[4],9);
  m.cyl(x,.148,z,r,.282,b[0],8);
  m.cyl(x,.312,z,r*.983,.093,b[5],8);
}

function plazaEdge(world){
  const b=themes[world],m=kit(),rng=random(world+177);
  const visitors=[],g=new T.Group();
  g.name='Панорама клуба';
  for(const s of [-1,1]){
    const facing=-s*PI*.5;
    m.box(s*36.5,-1.681,5.5,25,3.362,35,b[4]);
    m.box(s*23.792,.29,5.5,.409,.574,35,b[0]);
    m.box(s*23.792,.61,5.5,.427,.071,35,b[2]);
    for(const [x,z,w,d,h,a] of [[19.74,-6.8,7.44,6.42,7.943,facing],[20.55,13.21,6.26,9.12,6.331,facing],[12.64,20.65,7.12,3.9,6.171,PI]]){
      const k=kit();
      const long=a===PI?w:d,wide=a===PI?d:w;
      house(k,world,s*x,z,a,long,wide,h+(s<0?.744:0),Math.floor(x+s));
      const block=k.finish('Клубный квартал');
      m.ground(s*x,z,w+.962,d+.966,-b[0],.014);
      visitors.push({block,x:x*s,z,r:Math.max(w,d)*.51,h:h+2});
      g.add(block);
    }
    for(const [x,z,h] of [[15.747,-1.8,5.21],[21.084,1.235,6.84],[16.77,17.92,4.676],[6.682,20.852,5.76]]){
      promontory(m,world,x*s,z,.946);tree(m,world,x*s,z,h,Math.floor(x));
    }
    lamp(m,world,s*15.391,6.011,facing);
    lamp(m,world,s*4.046,17.125,facing);
    for(let i=0;i<3;i++){
      const x=s*(25.971+5*rng()),z=-6+i*11;
      tower(m,world,x,z,7.757,8.494,8+11*rng(),i+2);
      tower(m,world,s*(46+9*rng()),z,10,9.922,17+20*rng(),i);
    }
    for(let j=0;j<3;j++){
      const x=s*(5.669+j*10.963);
      tower(m,world,x,29.073,8.722,7.855,7.453+7*rng(),j);
      tower(m,world,x+s*2.6,42.23,9.11,9,15+24*rng(),j+2);
    }
    // Perimeter benches leave both approaches to the relic open.
    for(const x of [4.249,19.36]){
      m.place(s*x,0,x<5?21.511:4.513,x<5?PI:facing,()=>{
        for(const t of [-1,1])m.box(t*1.271,.332,.036,.152,.616,.586,dark);
        m.box(0,.614,0,3.018,.216,.692,b[2],.067);
        m.box(0,1.134,-.331,3.018,.611,.172,b[0],.056);
      });
    }
  }
  m.box(0,-1.701,34.123,98,3.387,22.246,b[4]);
  m.box(0,.333,22.778,48,.667,.428,b[0]);
  m.box(0,.716,22.778,48,.111,.478,b[3]);
  g.add(m.finish('Роща у клуба'));
  return {g,visitors};
}

const roadPaint=[0x687d9f,0x547497,0x347a71,0x384480,0x755255,0x945f9f,0xbb8642,0x447378];
const rainbow=[0xff3769,0xff9637,0xffec58,0x58ef8d,0x30ddff,0x469fff,0xc45dff];

function arrow(m,x,z,c,y=.026){
  const part=(x1,z1,x2,z2,x3,z3,x4,z4)=>{
    m.face([[x+x1,y,z+z1],[x+x2,y,z+z2],[x+x3,y,z+z3],[x+x4,y,z+z4]].map(m.P),-c,Y);
  };
  for(const s of [-1,1])part(0,-.572,s*.786,.089,s*.786,.429,0,-.179);
}

function road(m,world,s,z,d,area,rng){
  const b=themes[world],c=roadPaint[world],x=11*s;
  const sight=world===6&&area===0;
  // No face, even a hidden underside, crosses the centre or the boss field.
  m.ground(15.5*s,z,17,d,-b[5],0);
  m.ground(38*s,z,28,d,-(world===1||world===6?0x248cc4:b[4]),-.431);
  m.box(s*7.138,-2.241,z,.276,4.481,d,b[4]);
  m.box(s*23.963,-.906,z,.074,1.811,d,b[4]);
  m.ground(x,z,5.917,d,-b[4],.005);
  m.ground(x,z,5.421,d,-c,.009);
  for(const dx of [-2.653,2.653]){
    m.ground(x+dx,z,.143,d,-b[3],.019);
    m.ground(x+dx*.871,z,.057,d,-b[2],.022);
  }
  if(sight){
    for(let i=0;i<7;i++)m.ground(x+(i-3)*.624,z,.578,d,-rainbow[i],.023);
  }
  for(let i=0;i<9;i++){
    const u=z+(i-4)*d/9;
    if(!sight){
      m.ground(x,u,5.106,.054,-b[0],.016);
      if(i%3===0)arrow(m,x,u,white);
      else m.ground(x,u+.426,.115,1.417,-b[3],.024);
    }else m.ground(x,u,4.847,.058,-white,.026);
    if(i%2===1){
      m.ground(s*7.421,u,.584,.586,-b[4],.021);
      m.ground(s*7.421,u,.419,.145,-b[3],.024);
    }
  }
  for(let j=0;j<17;j++){
    const v=z+(rng()-.5)*(d-1.6),u=s*(14.41+8.9*rng());
    m.ground(u,v,.391+rng()*.91,.263+rng()*.92,-(j%3===0?b[4]:b[3]),.013);
  }
  if(world===6||world===3){
    for(let j=0;j<4;j++)m.ground(x+s*3.411,z+(j-1.5)*d*.25,.166,d*.187,-b[2],.029);
  }
}

function outskirts(world,length,from,to,area,index){
  const m=kit(),rng=random(560283+index*545+world*569),b=themes[world];
  const d=to-from,z=-12-(from+to)/2,zc=-12-(area+.5)*length/3;
  for(const s of [-1,1]){
    const orient=-s*PI/2;
    road(m,world,s,z,d,area,rng);
    if(index===0)approach(m,world,s);
    for(let i=0;i<3;i++){
      const u=z+(i-1)*d*.3333;
      const dist=Math.abs(u-zc);
      if(dist>15){
        const x=s*(15.172+rng()*1.383);
        m.disk(x,.023,u,1.167,-b[4],7);
        tree(m,world,x,u,3.612+2.99*rng(),i+index);
        const mid=x+3.015*s, zz=u+2.289;
        if(world===0||world===1||world===3){
          m.ground(mid,zz,3.08,1.465,-b[4],.016);
          m.box(mid,.364,zz,2.877,.683,1.216,b[0]);
          m.box(mid,.757,zz,2.695,.176,1.036,b[5]);
        }else{
          m.stone(mid,.024,zz,1.408,.576,b[4],6);
          m.stone(mid+.966*s,.024,zz-.445,.783,.834,b[0],6);
        }
        if(i===1)lamp(m,world,14.627*s,u-3.77,orient);
      }
      if(dist>18){
        const x0=s*(30.266+rng()*4.1);
        const h=7.21+9*rng()+area*3.9;
        if(i===0&&world!==7){
          house(m,world,x0,u,orient,8.905,8.053,h*.788,index+i);
        }else tower(m,world,x0,u,8.372,8.537,h,i+index);
      }
      const back=s*(49.237+9*rng());
      if(i!==1||world===0||world===3)tower(m,world,back,u,11.632,11.782,14.169+rng()*21+area*4,index+i);
    }
    const a=length/3*area+length/12;
    if(from<=a&&to>a&&s===(world%2===0?1:-1)){
      const u=-12-a,x=11*s;
      m.disk(x,.032,u,1.865,-b[3],12);
      m.disk(x,.04,u,1.675,-b[1],12);
      m.disk(x,.045,u,1.519,-b[2],12);
      m.disk(x,.05,u,1.277,-b[1],12);
      for(let j=0;j<2;j++)arrow(m,x,u+.393-j*.794,b[3],.056);
      lamp(m,world,s*14.216,u,orient);
    }
    if(Math.abs(z-zc)>11)detail(m,world,s,z,area,index,rng);
  }
  return m.finish('Маршрут · квартал '+index);
}

function courtyard(world,length,i){
  const z=-12-(i+.5)*length/3;
  const m=kit(),b=themes[world],main=world%2?1:-1;
  const g=new T.Group(),visitors=[];
  g.name='Вход в район '+(i+1);
  for(const s of [-1,1]){
    const facing=-s*PI/2;
    for(const j of [-1,1]){
      const x=s*19.77,u=z+j*7.86,h=6.273+i*.864+(j===s?2.151:0);
      m.ground(x,u,7.934,8.244,-b[4],.022);
      const k=kit();
      if(j===1)forecourt(k,world,x,u,facing,i);
      else house(k,world,x,u,facing,7.24,7.31,h-.887,i*5+(s===1?1:2));
      const block=k.finish('Флигель');
      g.add(block);visitors.push({block,x,z:u,r:3.819,h:j===1?4.7:h+2.586});
      lamp(m,world,s*14.689,z+j*3.871,facing);
    }
    // The arcade opens from the road into a 7.5 m-wide cross street.
    m.ground(s*18.456,z,11.086,7.835,-b[0],.031);
    m.ground(s*18.456,z,11.086,6.893,-b[6],.036);
    m.ground(s*18.456,z,11.086,5.103,-roadPaint[world],.04);
    for(let j=0;j<7;j++)m.ground(s*(13.335+j*1.61),z,.094,6.882,-b[0],.046);
    m.disk(s*11,.054,z,2.406,-b[1],12);
    m.disk(s*11,.058,z,2.147,-b[2],12);
    m.disk(s*11,.062,z,1.93,-b[1],12);
    for(let k=0;k<=i;k++)m.ground(s*11+(k-i*.5)*.686,z,.398,1.963,-b[3],.068);
    m.place(s*14.514,0,z,facing,()=>{
      for(const dir of [-1,1]){
        m.box(dir*3.262,2.409,0,.543,4.818,.533,b[1]);
        m.box(dir*3.262,4.819,0,.796,.487,.883,b[2]);
        m.box(dir*3.262,2.818,.268,.122,2.923,.106,-b[3]);
      }
      m.box(0,4.757,0,6.531,.515,.573,b[0]);
      m.box(0,5.045,0,6.771,.136,.657,-b[2]);
      for(let j=0;j<=i;j++)m.gem((j-i*.5)*.643,4.394,.389,.286,.765,b[2],b[3],4);
    });
    if(i===1&&s===main){
      m.place(s*20,0,z,facing,()=>{
        m.disk(0,.056,0,1.917,-b[1],10);
        m.disk(0,.068,0,1.731,-b[2],10);
        m.disk(0,.071,0,1.539,-b[0],10);
        m.box(0,.442,-.828,1.934,.739,1.025,0x873828,.063);
        m.box(0,1.031,-.834,1.935,.52,1.016,0xe26632,.204);
        for(const t of [-1,1])m.box(.637*t,.674,-.827,.163,1.212,1.079,gold,.05);
        m.box(0,.832,-.284,1.978,.115,.129,gold);
        m.box(0,.813,-.197,.359,.372,.128,-0xffe54a,.043);
        m.gem(0,1.797,-.813,.396,.958,0x18fff7,white,5);
      });
    }
    district(m,world,s,z,i);
  }
  g.add(m.finish(g.name+' · ориентир'));
  return {g,visitors};
}

function occlude(visitors,eye,p){
  if(!visitors)return;
  for(const v of visitors){
    if(!eye){v.block.visible=true;continue;}
    const dx=p.x-eye.x,dz=p.z-eye.z;
    const u=clamp(((v.x-eye.x)*dx+(v.z-eye.z)*dz)/(dx*dx+dz*dz||1));
    v.block.visible=!(u<.999 && eye.y*(1-u)+.4*u<v.h &&
      (v.x-eye.x-u*dx)**2+(v.z-eye.z-u*dz)**2<v.r*v.r);
  }
}

// The chunks are positioned in world coordinates, so the floor has no
// seams during streaming. Retain one extra block to avoid re-building if a
// player oscillates at the edge, then free its buffers and material.
export function neighborhoods(world,length){
  const group=new T.Group();group.name='Земли и кварталы';
  const hub=plazaEdge(world),slots=[];
  group.add(hub.g);
  const n=Math.ceil(length/135);
  for(let i=0;i<3;i++){
    for(let j=0;j<n;j++){
      const index=i*n+j,from=index*length/(3*n),to=(index+1)*length/(3*n);
      slots.push({from,to,build:()=>({g:outskirts(world,length,from,to,i,index)})});
    }
    const mid=(i+.5)*length/3;
    slots.push({from:mid-16,to:mid+16,build:()=>courtyard(world,length,i)});
  }
  slots.push({from:length-12,to:length+61,build:()=>({g:bossHorizon(world,length)})});
  function update(p,eye){
    const u=-12-p.z;
    hub.g.visible=u<157;
    if(hub.g.visible)occlude(hub.visitors,eye,p);
    let next=null,min=Infinity;
    for(const s of slots){
      const d=Math.max(0,s.from-u,u-s.to);
      if(d<70&&!s.g){
        Object.assign(s,s.build());
        group.add(s.g);
      }else if(d<=170&&!s.g&&d<min){
        next=s;min=d;
      }
      if(s.g){
        if(d>216){
          release(s.g);s.g=null;s.visitors=null;continue;
        }
        s.g.visible=d<160;
        if(s.g.visible)occlude(s.visitors,eye,p);
      }
    }
    if(next){
      Object.assign(next,next.build());
      group.add(next.g);
      next.g.visible=min<160;
    }
  }
  return {group,update};
}
