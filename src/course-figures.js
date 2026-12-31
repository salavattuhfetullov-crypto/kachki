// Distinct workshop silhouettes. All parts go into the existing moving
// instance batches. The high planes stay above the runner and jump envelope.
import {INK,SKY,CREAM,GOLD,LEMON,MINT,AMBER,HOT,PI} from './course-paint.js';

const COPPER=0xb15b30;
export const ARMOUR=[0x398cff,0xe68222,0x21c3ae,0x8155ef,0xbf5235,0xb64cd5,0x227eae,0x318e69];
export function crest(b,w,z,h,colour,t,reduced){
  const y=4.61+h;
  if(w===0){
    // Mechanic's visor and two round amber beacons.
    b.box(colour,0,y+.04,z+.14,2.07,.22,1.56);
    for(let i of [-1,1])b.disk(AMBER,i*.63,y+.27,z,.39,.33,.41,0,0,0,true);
  }else if(w===1){
    // Harbourside gantry with a suspended two-prong grab.
    for(let i of [-1,1]){
      b.box(COPPER,i*.8,y+.41,z,.24,.98,.44);
      b.box(INK,i*.21,y+.44,z+.27,.14,.42,.18,0,0,i*.32);
    }
    b.box(GOLD,0,y+.89,z,2.54,.34,.64);
    for(let i=-1;i<=1;i++)b.box(INK,i*.64,y+.89,z+.345,.19,.3,.055,0,0,-.52);
  }else if(w===2){
    for(let i=-1;i<=1;i++){
      b.prism(0x184569,i*.74,y+.18,z,.83,1.34,.66,0,.2,-i*.38);
      b.prism(MINT,i*.74,y+.31,z+.19,.57,1.03,.39,0,.2,-i*.38,true);
    }
  }else if(w===3){
    for(let i of [-1,1]){
      const x=i*.67;
      b.disk(INK,x,y+.55,z,.61,1.22,.61);
      for(let j=0;j<3;j++)b.disk(j===2?CREAM:0xc38cff,x,y+.27+j*.31,z,.67,.092,.67,0,0,0,true);
    }
    b.prism(GOLD,0,y+.41,z+.2,.53,.74,.38);
  }else if(w===4){
    b.box(0x462e38,0,y+.17,z,1.66,.47,1.17);
    for(let i of [-1,1]){
      b.prism(0x382d46,i*.74,y+.36,z,.75,1.37,.99,0,.18,i*.36);
      b.strut(HOT,i*.27,y-.06,z+.66,i*.62,y+.54,z+.42,.13,.12,true);
      b.prism(AMBER,i*1.72,3.8,z,.85,1.08,.82,0,.37,i*.12);
    }
  }else if(w===5){
    const ang=reduced?.28:t*.68;
    b.ring(0xff9bf8,0,y+.31,z,2.88,1.93,PI*.32,0,ang*.24);
    for(let i of [-1,1])b.prism(SKY,1.22*i*Math.cos(ang),y+.54,z+.8*i*Math.sin(ang),.48,.76,.42,0,ang,0,true);
  }else if(w===6){
    b.box(GOLD,0,y+.03,z,2.04,.22,1.49);
    for(let i of [-1,1]){
      b.strut(GOLD,i*.63,y+.1,z,i*1.28,y+.72,z,.26,.42);
      b.strut(LEMON,i*1.28,y+.72,z,i*1.1,y+1.13,z,.16,.28,true);
      b.prism(MINT,i*1.7,3.29,z+.68,.5,.75,.19,0,0,0,true);
    }
    b.prism(SKY,0,y+.24,z+.72,.36,.78,.28,0,0,0,true);
  }else{
    for(let i of [-1,1]){
      b.strut(COPPER,i*.42,y-.13,z,i*.79,y+.76,z,.27,.25);
      b.strut(GOLD,i*.64,y+.29,z,i*1.45,y+.6,z,.17,.19);
      b.strut(GOLD,i*.79,y+.76,z,i*.62,y+1.19,z,.15,.15);
      b.prism(MINT,i*1.43,y+.68,z,.45,.69,.48,0,0,-i*.61);
    }
    b.prism(LEMON,0,y+.44,z+.4,.42,.81,.39,0,0,0,true);
  }
}

// A patrolling search drone carries the yellow sweep beam on the roof.
// Its x and z are the actual hit line and not an independent cosmetic cycle.
export function roofDrone(b,x,y,z,t,reduced){
  const bob=reduced?0:.1*Math.sin(t*3);
  const top=y+3.97+bob;
  b.box(INK,x,top,z,1.46,.63,1.12);
  b.box(AMBER,x,top+.2,z,1.65,.31,1.21);
  b.box(INK,x,top-.12,z+.39,1.36,.41,.42);
  b.lit(HOT,x,top-.067,z+.623,1.03,.15,.056);
  b.lit(LEMON,x,top-.32,z,.61,.09,.43);
  for(let i of [-1,1]){
    const xx=x+1.17*i;
    b.strut(INK,x+i*.59,top,z,xx,top+.16,z,.2,.24);
    b.disk(INK,xx,top+.24,z,.79,.18,.79);
    b.disk(SKY,xx,top+.35,z,.6,.076,.6,0,0,0,true);
    b.strut(GOLD,xx,top+.07,z,x+i*1.67,y+.64,z,.045,.045,true);
    b.lit(HOT,x+i*1.58,y+.043,z+.48,.24,.064,.39);
  }
}
export function flagCup(b,x,y,z,angle){
  b.box(INK,x,y-.41,z,.77,.13,.57);
  b.box(GOLD,x,y-.32,z,.63,.1,.48);
  b.disk(AMBER,x,y-.19,z,.18,.31,.18);
  b.disk(GOLD,x,y+.017,z,.49,.21,.49);
  b.disk(GOLD,x,y+.28,z,.83,.47,.83);
  b.disk(LEMON,x,y+.52,z,.91,.08,.91,0,0,0,true);
  for(let j of [-1,1])b.ring(GOLD,x+.42*j*Math.cos(angle),y+.33,z+.42*j*Math.sin(angle),.47,.42,0,-angle);
  b.prism(CREAM,x,y+.29,z+.42,.21,.28,.09,0,0,0,true);
}
