import {T,PI,TAU,sin,cos,X,Y,Z,ink,rubber,navy,steel,iron,light,chrome,blue,cyan,orange,gold,mint,purple,lilac,
  random,paint,gradient,glow,poly,disk,arc,bar,bolt,kit,plane,release,themes,hex,clamp} from './plaza-forms.js';

// Buildings use the same frontage coordinate frame, facing local +Z.
// Width/depth match the solid footprints on the simulation map.
const white=0xeaf8ff, soot=0x1e2844, timber=0x8d4227;
function roof(m,w,d,y,h,c){
  const a=w/2,v=d/2;
  for(const s of [-1,1]){
    m.face([[-a,y,s*v],[a,y,s*v],[0,y+h,s*v]].map(m.P),c,m.turn([0,0,s]));
    m.face([[s*a,y,v],[s*a,y,-v],[0,y+h,-v],[0,y+h,v]].map(m.P),c,m.turn([s,.25,0]));
  }
}

function windowFace(m,x,y,z,w,h,b,lightOn){
  m.rect(x,y,z,w,h,soot);
  m.rect(x,y+.04,z+.013,w-.142,h-.161,-(lightOn?b[3]:b[2]));
  if(w>1.3)m.rect(x,y,z+.024,.106,h,soot);
}
function pennant(m,x,y,z,h,c){
  m.pipe([x,y,z],[x,y+h,z],.05,chrome,5);
  for(const side of [-1,1]){
    m.face([[x,y+h-.09,z],[x,y+.56*h,z],[x+h*.69,y+h*.791,z+.135]].map(m.P),c,m.turn([0,0,side]));
  }
}

// A different shopfront silhouette, roof system and window rhythm per city.
export function house(m,world,x,z,angle,w,d,h,variation=0){
  const {box,beam,place,cyl,pipe,rect,revolve,gem}=m;
  const b=themes[world],r=w*.5,v=d*.5,a=b[2],edge=b[3],top=b[1];
  place(x,0,z,angle,()=>{
    const sign=variation%2?1:-1;
    const stone=world===6?0xffdda0:world===3?0xc2e1ff:b[0];
    const c=world===6?0xe0901b:world===4?0xff8536:world===0?[0x39b6f5,0xa494f9,0x0981cc,0xf07339][variation%4]:a;
    const height=world===2||world===7?h*.71:h;
    box(0,.224,0,w+.158,.448,d+.207,top);
    box(0,height*.5,0,w-.048,height,d-.048,stone);
    box(0,.473,v,.902*w,.164,.214,c);
    if(world===0){
      const lvl=Math.max(1,Math.floor((h-2.78)/2.481));
      box(0,h,0,w+.319,.377,d+.303,soot);
      box(0,h+.279,0,w+.097,.204,d+.1,c);
      box(r*sign*.41,h+.91,-.44,w*.4,1.243,d*.47,steel);
      for(let j=0;j<lvl;j++){
        const py=h-.885-j*2.345;
        for(let i=-1;i<=1;i++)windowFace(m,i*w*.277,py,v,w*.207,1.054,b,(i+j+variation)%3===0);
        box(0,py-.667,v,w*.852,.179,.35,chrome);
        for(const s of [-1,1]){
          place(s*r,py,0,s*PI/2,()=>{
            rect(0,0,0,d*.713,1.087,soot);
            rect(0,0,.027,d*.667,.832,variation%2?0x83c5ed:0x479cde);
            rect(0,0,.04,d*.031,.906,soot);
          });
        }
      }
      rect(0,1.574,v,w*.804,2.369,ink);
      for(let s=-1;s<=1;s+=2){
        rect(s*w*.248,1.584,v+.02,w*.252,1.835,-0x69ccff);
        rect(s*w*.248,1.201,v+.043,w*.252,.222,c);
      }
      // A folded awning with a contrasting, striped edge.
      for(let j=0;j<7;j++){
        const x=(j-3)*w*.139;
        box(x,2.964,v+.28,w*.139,.298,1.157,j%2?white:c);
      }
      if(variation%3===0)pennant(m,-1.7,h+.332,1.051,2.77,gold);
    }else if(world===1||world===4){
      roof(m,w+.486,d+.617,h,.928,top);
      for(const s of [-1,1]){
        box(s*r*.905,height*.5,v,.314,height,.284,iron);
        beam([s*r,h,v+.213],[0,h+.973,v+.213],.181,.13,c);
        box(s*r,height*.57,0,.18,.337,d-.3,c);
      }
      box(0,h+.064,v,w,.302,.329,soot);
      rect(0,1.936,v,w*.641,3.717,ink);
      for(let j=0;j<6;j++)rect(0,.372+.512*j,v+.041,w*.567,.452,j%2?steel:light);
      for(let i=-2;i<=2;i++)beam([i*.739-.218,3.757,v+.111],[i*.739+.219,4.211,v+.111],.301,.102,gold);
      rect(0,h-.744,v,w*.473,.749,soot);rect(0,h-.744,v+.021,w*.416,.478,-c);
      if(world===4){
        for(const s of [-1,1]){
          const H=h+1.864+.717*s;
          cyl(s*r*.643,H*.5,-v*.68,.728,H,soot);
          cyl(s*r*.643,H,-v*.68,.933,.446,-0xa9ff34);
        }
      }
    }else if(world===2){
      for(let j=0;j<3;j++){
        const q=1-j*.2;
        box(0,height+.409+.814*j,0,w*q,.831,d*q,j===2?top:stone);
        box(0,height+.761+.814*j,0,w*q+.216,.129,d*q+.139,j===2?c:b[5]);
      }
      box(0,height*.406,v,2.86,height*.811,.177,soot);
      for(const s of [-1,1]){
        const u=s*r*.707;
        box(u,height*.46,v,.819,height*.926,.7,top);
        for(let j=0;j<3;j++)box(u,.542+j*height*.291,v+.113,1.105,.19,.838,c);
        beam([.335*s,height*.439,v+.084],[1.032*s,height*.609,v+.084],.136,.239,-edge);
      }
      box(0,height-.197,v+.158,w*.646,.356,.644,c);
      gem(0,height+2.227,.069,.867,2.42,c,edge,5);
    }else if(world===3){
      const levels=Math.max(2,Math.floor(h/2.1));
      for(let j=0;j<levels;j++){
        const yy=(j+.618)*h/levels;
        box(0,yy,0,w+.296,h/levels*.766,d+.294,0x1a3871);
        box(0,yy-.235,0,w+.329,.126,d+.323,-(j%2?c:0x5caaff));
      }
      for(const s of [-1,1]){
        box(s*r*.879,h*.58,v+.207,.455,h*1.173,.637,stone);
        rect(s*r*.879,h*.58,v+.535,.117,h*.912,-top);
      }
      box(0,h+.141,0,w+.426,.511,d+.432,chrome);
      cyl(0,h+.646,0,1.777,.776,top);
      cyl(0,h+1.056,0,1.363,.144,-c);
      box(0,1.589,v+.351,w*.536,3.073,.279,soot);
      rect(0,1.394,v+.51,w*.435,2.668,top);
      rect(0,2.865,v+.511,w*.47,.163,-c);
    }else if(world===5||world===6){
      const metal=world===6?0xf9ac17:0xea5dac,beamC=world===6?0x934519:top;
      roof(m,w+.231,d+.46,h,2.472,world===6?0x1895b3:0x713cca);
      for(const s of [-1,1]){
        beam([s*(r+.406),h-.022,v+.272],[0,h+2.548,v+.272],.338,.314,metal);
        beam([s*(r+.393),h-.047,v+.272],[s*(r+.811),h+.538,v+.272],.231,.301,metal);
        box(s*r*.818,h*.5,v,.274,h,.354,beamC);
        box(s*r*.818,h*.76,v+.039,.616,.257,.508,metal);
        for(let i=0;i<2;i++)windowFace(m,s*r*.561,h*.66-i*2.051,v,w*.156,1.122,b,i===0);
      }
      box(0,h,v,w+.233,.326,.469,beamC);
      box(0,h-.255,v,w+.182,.181,.446,metal);
      box(0,h+1.384,0,.373,2.67,d+.198,metal);
      box(0,1.692,v,2.218,3.356,.137,beamC);
      box(0,3.279,v+.095,2.721,.352,.509,metal);
      rect(0,1.537,v+.081,1.816,2.946,top);
      rect(0,1.541,v+.103,.078,2.864,metal);
      rect(0,2.219,v+.129,1.647,.163,-edge);
      gem(0,h+1.087,v+.197,.345,1.281,metal,edge);
      if(world===6&&variation%3!==2){
        for(let i=0;i<5;i++){
          const u=w*.183*(i-2);
          box(u,2.949,v+.963,w*.183,.242,1.863,i%2?0xffda73:0xcf331f);
          box(u,2.71,v+1.903,w*.183,.377,.163,i%2?0xffda73:0xcf331f);
          cyl(u,1.267,v+1.239,.241,.455,i%2?0xde2635:gold,6);
        }
        box(0,.551,v+1.054,w*.867,.958,.905,timber);
        box(0,1.013,v+1.054,w*.963,.196,1.081,metal);
      }
    }else{
      // Trunk dwellings with shell-like roofs and hanging lanterns.
      const t=height;
      revolve([0,t,0],Y,9,[[0,r*1.316,top],[.367,r*1.278,0x14545f],[1.76,r*.88,0x249d88],[3.131,.047,c]]);
      for(let i=-2;i<=2;i++){
        const px=i*w*.198;
        pipe([px,.056,v-.041],[px,t+.171,v-.041],.322,timber,5);
        if(i%2!==0){
          pipe([px,t+.28,v+.49],[px,t-1.383,v+.49],.041,gold,5);
          gem(px,t-1.387,v+.49,.214,.63,c,edge,6);
        }
      }
      for(const s of [-1,1])windowFace(m,s*w*.296,t*.461,v+.197,1.135,1.584,b,true);
      box(0,1.483,v+.193,1.682,2.964,.318,top);
      gem(0,1.138,v+.423,.34,1.174,mint,edge);
      gem(0,height+2.838,0,.351,1.425,c,edge);
    }
  });
}

export function tree(m,world,x,z,h,variety=0){
  const {box,pipe,place,cyl,stone,gem,revolve}=m;
  const b=themes[world];
  place(x,0,z,variety*.792,()=>{
    if(world===4||world===3){
      const c=world===4?0x97ff06:b[2];
      stone(0,0,0,h*.286,h*.213,b[0],6);
      if(world===4){
        gem(0,h*.092,0,h*.169,h*.83,0x5fa527,c,5);
        gem(h*.126,h*.086,h*.081,h*.134,h*.546,0x376f33,c,5);
      }else{
        cyl(0,h*.503,0,.121,h,steel,6);
        for(let i=0;i<3;i++)cyl(0,h*(.473+.198*i),0,.473,.123,-c,6);
      }
      return;
    }
    const bark=world===7?0x682f46:world===2?0x713a2a:0x835338;
    const leaf=world===5?0xfc76c7:world===7?0x1ac4ad:world===6?0xaac53a:world===2?0x19a451:0x52bb36;
    const bright=world===5?0xffb5fb:world===7?0x9cffac:world===6?0xffcc18:0x91e335;
    pipe([0,0,0],[.12,.688*h,0],h*.057,bark,6);
    if(world===1||world===6&&variety%2===0){
      revolve([0,0,0],Y,7,[[h*.303,h*.323,leaf],[h*.638,h*.176,leaf],[h*.631,h*.247,bright],[h*1.085,h*.018,leaf]]);
    }else if(world===0&&variety%2===0){
      box(.079,h*.699,0,h*.539,h*.497,h*.519,leaf,h*.105);
      box(.204,h*.928,0,h*.362,h*.206,h*.392,bright,h*.062);
    }else{
      stone(.023,h*.479,.029,h*.356,h*.558,leaf,7);
      stone(-h*.195,h*.422,-h*.112,h*.216,h*.329,leaf,5);
      stone(h*.116,h*.769,.076,h*.261,h*.32,bright,6);
      if(world===7||world===2){
        for(const s of [-1,1]){
          const xx=s*h*.247;
          pipe([xx,h*.65,0],[xx,h*.257,0],.024,leaf,5);
          gem(xx,h*.204,.01,h*.037,.565,gold,0xfffc8e,5);
        }
      }
    }
  });
}

export function lamp(m,world,x,z,angle){
  const b=themes[world];
  m.place(x,0,z,angle,()=>{
    m.cyl(0,.272,0,.329,.514,b[1],6);
    m.box(0,1.954,0,.139,3.741,.177,soot);
    if(world===0||world===1||world===3||world===4){
      m.beam([0,3.643,0],[0,4.22,.866],.167,.165,light);
      m.box(0,4.244,1.154,.484,.194,1.064,soot);
      m.box(0,4.14,1.18,.357,.113,.926,-b[3]);
    }else{
      m.box(0,3.669,0,.737,.127,.728,gold);
      m.box(0,4.03,0,.495,.671,.533,-b[3]);
      m.gem(0,4.16,0,.536,.804,b[1],b[3],4);
    }
  });
}

// Background buildings use a deliberately simpler silhouette than walkable
// streets. The near city is outlined, the far one dissolves into haze.
export function tower(m,world,x,z,w,d,h,pick=0){
  const b=themes[world],{box,rect,place,stone,cyl}=m;
  place(x,0,z,x>0?-.283:.32,()=>{
    if(world===2||world===4||world===7){
      const radius=w*.692;
      const body=world===2?0x255e57:world===4?0x853724:0x4c2854;
      m.revolve([0,-11,0],Y,6,[[0,radius,body],[h*.43+11,radius*.883,body],[h*.901+11,radius*.68,b[0]],[h+11,radius*.632,b[0]]]);
      if(world===7){
        for(let s=-1;s<=1;s+=2)m.pipe([0,.27*h,0],[s*w*.84,.663*h,1],w*.116,body,5);
        stone(0,h*.77,0,radius*1.322,h*.341,0x176f70,7);
      }else if(world===2)stone(0,h*.901,0,radius*.823,h*.212,0x539d44);
      else m.gem(.5,h-.937,0,.761,4,0xb85e16,0xffd362);
      return;
    }
    if(world===5||world===6){
      const r=w*.517;
      cyl(0,(h-10)*.5,0,r,h+10,b[0]);
      for(let j=0;j<3;j++)cyl(0,h*.33*(1+j),0,r*1.061,.547,b[2]);
      m.revolve([0,h,0],Y,8,[[0,r*1.166,b[1]],[h*.365,.044,world===6?0xffbf21:b[2]]]);
      m.gem(0,h*1.298,0,.867,3.357,b[2],b[3],5);
      return;
    }
    const c=world===3?[0x293d8d,0x263470,0x294674][pick%3]:
      world===1?[0x50709f,0x507e9d,0x649fc4][pick%3]:[0x4981b7,0x69aacd,0x2d6fab,0x525ca2][pick%4];
    box(0,(h-14)/2,0,w,h+14,d,c);
    box(0,h+.36,0,w+.086,.799,d+.157,b[1]);
    if(pick%2===0)box(0,h+1.32,0,w*.583,2.37,d*.67,c);
    if(pick%3===0)box(0,h+3.46,0,.219,5.919,.244,light);
    const high=world===3?0x00cdea:world===1?0x91cef4:0x99deff;
    for(let s=-1;s<=1;s+=2){
      box(s*(w*.5-.456),h*.55,d*.5,.35,h*.893,.343,b[1]);
      for(let i=0;i<3;i++){
        const u=(i+1)*h*.245;
        rect(s*w*.21,u,d*.502,w*.317,world===3?.238:1.021,-high);
      }
    }
    for(let i=0;i<4;i++)box(0,(i+1)*h*.221,0,w+.037,.246,d+.045,world===3?-0x62c5ff:b[1]);
  });
}


// Lower, near-side wings create a clear view of every district landmark
// while giving the player a skyline they can navigate by from a distance.
export function forecourt(m,world,x,z,angle,n){
  const b=themes[world],{box,rect,beam,cyl,revolve,gem,pipe,stone}=m;
  m.place(x,0,z,angle,()=>{
    const band=world===4?0x9aff1a:world===6?0xffbd2f:b[2];
    box(0,.381,0,7.166,.762,7.274,b[0],.166);
    box(0,.827,0,7.324,.168,7.29,b[1]);
    for(const t of [-1,1]){
      box(t*3.411,.523,0,.409,.238,6.983,band);
      box(0,.556,3.636*t,6.332,.138,.102,-b[3]);
    }
    if(world===0){
      // Three kiosks: sports mural, departures, and a rooftop fan.
      if(n===0){
        box(0,1.636,-1.318,5.93,1.661,2.4,0x0e58b0);
        box(0,2.589,-1.319,6.121,.311,2.602,white);
        box(0,2.706,-1.276,6.142,.092,2.711,-cyan);
        for(let i=-1;i<=1;i++)rect(i*1.786,1.681,-.097,1.637,1.144,-[0xfbd529,0xff6587,0x70ffe3][i+1]);
        for(let i=0;i<4;i++)box(3.256-i*.862,1.299,2.807,.803,.844,.436,i%2?0x1d63cd:0xa7dd37);
      }else if(n===1){
        box(0,1.479,0,5.848,1.216,5.321,darkBlue);
        for(let k=0;k<4;k++){
          box(0,2.097+k*.191,-1.15-k*.51,6.133,.27,.54,light);
          rect(0,1.271+k*.223,2.764,4.881,.108,-(k%2?cyan:gold));
        }
        for(const s of [-1,1]){
          box(2.266*s,2.987,.109,.213,2.113,.228,steel);
          box(2.266*s,4.026,.109,.51,.4,.518,-gold);
        }
        box(0,3.284,.168,4.574,.951,.332,0x2457a7);
        for(let k=-1;k<=1;k++)rect(k*1.24,3.293,.361,.951,.319,-cyan);
      }else{
        cyl(0,1.219,0,2.841,.664,steel,10);cyl(0,1.624,0,2.552,.235,-cyan,10);
        cyl(0,1.769,0,2.293,.127,ink,10);
        for(let i=0;i<6;i++)m.place(0,1.871,0,i*PI/3,()=>box(1.134,0,0,2.174,.161,.622,light));
        cyl(0,2.01,0,.664,.324,chrome,8);
      }
    }else if(world===1){
      for(const s of [-1,1]){
        m.place(0,0,s*1.558,-s*.088,()=>{
          box(0,1.936,0,6.224,2.017,2.496,s>0?0xb92f37:0x168492);
          for(let j=0;j<7;j++)box((j-3)*.863,1.933,1.274,.224,1.567,.142,s>0?0xe86438:0x20cfcf);
          for(const d of [-1,1])box(0,1.941+d*.923,0,6.359,.165,2.769,soot);
          rect(1.468,2.123,1.371,.971,.716,-gold);
        });
      }
    }else if(world===2||world===7){
      cyl(0,1.132,0,3.348,.536,b[4],8);
      cyl(0,1.438,0,3.21,.124,-(world===7?0x56ecb6:0x359eff),8);
      for(let j=0;j<5;j++){
        const a=j*TAU/5,x1=2.485*cos(a),z1=2.485*sin(a);
        stone(x1,1.441,z1,.589,.664,b[0],5);
        gem(x1,1.812,z1,.274,1.056,b[2],b[3],5);
      }
      gem(0,1.577,0,1.154,2.561,b[2],b[3]);
      if(world===7){
        for(let q=0;q<2;q++)cyl(0,2.626+q*.378,0,1.232-q*.32,.119,-gold,8);
      }
    }else if(world===3||world===4){
      cyl(0,1.132,0,3.324,.578,soot,10);
      cyl(0,1.437,0,2.886,.127,-band,10);
      for(let j=0;j<4;j++){
        const x1=j%2===0?2.667:-2.667,z1=j<2?2.648:-2.648;
        box(x1,1.783,z1,.792,1.691,.841,steel,.108);
        box(x1,2.656,z1,.572,.079,.634,-band);
      }
      if(world===3){
        cyl(0,1.853,0,2.148,.756,b[0]);cyl(0,2.27,0,1.919,.183,-cyan);
        cyl(0,2.593,0,1.293,.584,ink);
        gem(0,2.516,0,1.041,2.293,b[2],b[3]);
      }else{
        for(let i=-1;i<=1;i++)stone(i,1.869+1.371*cos(i),i*.753,.415,.785,-band,6);
      }
    }else if(world===5){
      for(let i=-1;i<=1;i++){
        const h=3.046-i*i;
        m.place(1.943*i,0,-.851-i*.521,.22*i,()=>{
          box(0,.906+.5*h,0,1.826,h,.317,0x662266);
          rect(0,.916+.5*h,.17,1.61,h-.214,-0x7663ff);
          beam([-.8,1.307,.207],[.747,h+.351,.207],.22,.058,-0xf8a0f4);
          gem(0,h+1.031,0,.296,.853,0xef39c6,white);
        });
      }
    }else{
      // An open-air fruit stand with a silk canopy.
      for(const x1 of [-2.886,2.886]){
        box(x1,2.467,-.633,.277,3.148,.274,timber);
        gem(x1,4.033,-.633,.253,1.042,gold,white);
      }
      for(let j=-3;j<=3;j++){
        const c=j%2===0?(n===1?0x21a8bf:0xe75638):white;
        box(j*.893,3.859,-.612,.893,.213,3.647,c);
        box(j*.893,3.608,1.136,.893,.451,.183,c);
      }
      box(0,1.329,1.245,5.577,.829,1.622,timber);
      box(0,1.774,1.245,5.723,.133,1.777,brass);
      for(let i=-3;i<=3;i++)stone(i*.716,1.82,1.219,.374,.671,i%2?gold:0x55be33,6);
    }
  });
}
const darkBlue=0x304670,brass=0xe8901a;
