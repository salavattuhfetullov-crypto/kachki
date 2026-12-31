// Load only the nearest district geometry. All measurements match course-data.
import {START,PITS,AERIAL,SKILLS,padAt,rampHeight,branchHeight} from './course-data.js';
import {ARCH,obstruction} from './course-view.js';
import {PI,INK,DARK,SKY,CREAM,GOLD,LEMON,PURPLE,AMBER,MINT,HOT,FOAM} from './course-paint.js';

function arrow(b,x,y,z,c,scale=1){
  for(const s of [-1,1])b.lit(c,x+s*.31*scale,y,z,.82*scale,.035,.15*scale,0,-s*.55,0);
}
function landing(b,r,n){
  const at=padAt(r,n),z=-START-at;
  for(let side of [-1,1]){
    const x=5*side,claim=side===1,face=claim?AMBER:PURPLE,rim=claim?LEMON:0xd9aeff;
    b.box(DARK,x,.04,z,3.54,.12,3.01);
    b.box(face,x,.124,z,3.39,.12,2.88);
    b.lit(rim,x,.194,z,3.16,.025,2.66);
    b.lit(face,x,.21,z,2.95,.024,2.45);
    b.box(INK,x,1.05,z-1.49,3.42,1.01,.176);
    b.box(INK,x,.3,z-1.49,.18,.65,.16);
    if(claim){
      b.lit(CREAM,x,.246,z-.27,.87,.03,.69);
      b.lit(CREAM,x,.246,z+.15,.17,.03,.48);
      b.lit(CREAM,x,.246,z+.48,.72,.03,.18);
      for(const s of [-1,1])b.lit(CREAM,x+.48*s,.246,z-.33,.26,.03,.23);
    }else{
      b.lit(CREAM,x,.245,z+.13,1.01,.033,.79);
      b.lit(face,x,.266,z+.36,.28,.018,.37);
      for(const s of [-1,1])b.lit(CREAM,x+.28*s,.245,z-.41,.86,.033,.21,0,-s*.62,0);
    }
    for(let i=0;i<3;i++)b.lit(rim,x+side*1.29,.251,z-.56+i*.54,.088,.05,.22);
  }
  if(n>0){
    // Crossing line, pennant and gemstone at a safe stopping point.
    for(let i=0;i<12;i++){
      b.box(i%2?INK:CREAM,-2.75+i*.5,.019,z+.34,.5,.035,.41);
      b.box(i%2?CREAM:INK,-2.75+i*.5,.019,z-.07,.5,.035,.41);
    }
    for(const s of [-1,1]){
      const x=s*3.13;
      b.disk(INK,x,.125,z,.5,.22,.5);
      b.disk(FOAM,x,1.69,z,.1,3.33,.1);
      b.prism(GOLD,x,3.48,z,.34,.45,.34);
      b.box(0x108663,x+s*.48,2.9,z,.95,.72,.075);
      b.lit(MINT,x+s*.48,2.9,z+.051,.87,.64,.035);
      b.lit(INK,x+s*.37,2.89,z+.08,.25,.085,.035,0,0,-.8*s);
      b.lit(INK,x+s*.56,2.92,z+.08,.39,.085,.035,0,0,.79*s);
    }
  }
}
function arch(b,r,n){
  const g=r.gates[n],z=g.z,[,,edge,metal,,power,,trim]=r.segments[n].deck;
  const blue=n===0&&r.w===0?0x126ff6:metal;
  const glint=r.w>=6?GOLD:edge;
  if(n)b.box(INK,0,5.91,z,11.02,3.65,1.13);
  b.box(blue,0,7.59,z,11.85,.54,1.35);
  if(n){
    b.box(blue,0,4.14,z,11.33,.37,1.31);
    b.lit(glint,0,4.02,z+.691,10.48,.095,.07);
  }else{
    b.box(INK,0,7.28,z,10.95,.26,1.18);
    b.lit(glint,0,7.25,z+.61,10.48,.095,.07);
    for(let side of [-1,1]){
      b.strut(blue,side*5.31,5.4,z,side*3.86,7.29,z,.34,.63);
      b.strut(glint,side*5.31,5.4,z+.33,side*3.86,7.29,z+.33,.09,.062,true);
    }
  }
  b.lit(glint,0,7.76,z+.689,10.18,.084,.08);
  b.box(INK,0,7.98,z,3.34,.42,1.05);
  b.box(blue,0,8.17,z,2.35,.32,.88);
  for(const sign of [-1,1]){
    const x=sign*6.19;
    b.box(INK,x,3.65,z,1.43,7.36,1.85);
    b.box(blue,x,3.91,z+.075,1.21,6.36,2);
    b.box(blue,x,.43,z,1.59,.84,2.32);
    b.box(blue,x,6.99,z,1.57,1.05,2.27);
    b.lit(glint,x,.87,z+.01,1.41,.12,2.14);
    b.box(0x102752,x,3.54,z+1.106,.71,4.62,.12);
    for(let i=0;i<5;i++){
      b.lit(i<=n?LEMON:0x719fc9,x,1.92+i*.81,z+1.18,.47,.49,.055);
      b.box(trim,x,2.20+i*.81,z+1.15,.54,.07,.08);
    }
    b.box(trim,x,6.22,z+.175,1.4,.15,2.07);
    b.box(INK,sign*5.52,3.91,z,.42,.9,1.43,0,0,-sign*.62);
    b.lit(power,sign*5.16,4.15,z+.736,.76,.19,.075,0,0,-sign*.65);
    b.box(blue,sign*4.85,7.81,z,.98,.89,1.04,0,0,-sign*.36);
    b.lit(glint,sign*4.84,8.17,z,.79,.099,1.1,0,0,-sign*.36);
    b.box(blue,sign*5.28,5.92,z,.38,3.4,1.39);
    b.lit(glint,sign*5.24,5.87,z+.713,.098,2.79,.084);
    if(r.w===1){
      b.box(GOLD,x,7.79,z,.92,.62,.94);
      b.disk(HOT,x,8.26,z,.52,.45,.52);
    }else if(r.w===2||r.w===5){
      b.prism(glint,x,7.98,z,1.17,1.97,1.25);
      b.prism(trim,x,8.23,z+.41,.29,.85,.39);
    }else if(r.w===3||r.w===4){
      b.disk(INK,x,7.62,z,1.15,.61,1.15);
      b.disk(power,x,7.98,z,.8,.41,.8,0,0,0,true);
    }else if(r.w>=6){
      b.prism(GOLD,x,8.13,z,1.34,2.39,1.4);
      for(let j=0;j<3;j++)b.box(GOLD,sign*(1.46+j*.88),8.16+j*.22,z,1.25,.25,.67,0,0,sign*.38);
    }
    // Rail feet are under the panels; no invisible box across the entrance.
    b.box(INK,sign*3.6,.01,z,4.27,.064,.7);
    b.lit(glint,sign*3.62,.051,z+.25,4.31,.034,.07);
  }
  b.box(INK,0,7.92,z+.41,1.22,1.22,.55,0,0,PI/4);
  b.lit(LEMON,0,7.92,z+.704,.91,.91,.075,0,0,PI/4);
  b.box(GOLD,0,7.92,z+.755,.62,.62,.065,0,0,PI/4);
  b.lit(CREAM,0,7.92,z+.81,.19,.51,.06,0,0,-.42);
}
function slab(b,r,s,a,c){
  if(c-a<.001)return;
  const h0=rampHeight(s,a),h1=rampHeight(s,c),dy=h1-h0,flat=Math.abs(dy)<.00001;
  const len=Math.hypot(c-a,dy),rx=Math.atan2(dy,c-a);
  const mid=(h0+h1)/2,z=-START-(a+c)/2;
  const [tile,alt,edge,metal,light,trim,shade]=s.deck;
  const rainbow=r.w===6&&s.n===0;
  b.box(shade,0,mid-.422,z,14,.718,len,rx);
  b.box(tile,0,mid-.06,z,13.93,.117,len,rx);
  const count=Math.ceil(len/3.65),size=(c-a)/count;
  if(rainbow){
    const hues=[0x8687eb,0x337fd7,0x34c8ea,0x42c8a9,0xcac052,0xe68c47,0xd86082];
    for(let j=0;j<7;j++)b.box(hues[j],(j-3)*1.8,mid,z,1.78,.036,len,rx);
  }
  for(let j=0;j<count;j++){
    const d=a+(j+.5)*size,zz=-START-d,y=rampHeight(s,d);
    if(!rainbow&&flat){
      for(let k=0;k<5;k++)if((j+k)%2===0)b.box(alt,(k-2)*2.52,y,zz,2.48,.031,size-.04);
    }
    if(flat&&size>1.3){
      for(const v of [-1,1])b.box(shade,v*5.78,y+.033,zz,.136,.038,size*.52);
      if(r.w>0&&j%3===0)for(let k=-2;k<=2;k++)b.box(light,k*2.15,y+.035,zz-size*.39,.061,.033,.061);
    }
  }
  for(let sign of [-1,1]){
    b.box(metal,sign*6.69,mid-.09,z,.55,.31,len,rx);
    b.lit(edge,sign*6.4,mid+.019,z,.12,.068,len,rx);
    b.box(shade,sign*6.9,mid-.59,z,.19,.17,len,rx);
    if((s.roof||s.tower)&&len>2.8&&flat){
      // The façade hangs below the playable roof. No collision boxes on
      // the running line. Window rows remain visible from a lower district.
      const tone=s.roof?0x24447b:0x172b52;
      b.box(tone,sign*6.66,mid-3.1,z,.61,4.76,len);
      for(let j=0;j<count;j++){
        const zz=-START-a-(j+.5)*size;
        b.box(INK,sign*6.94,mid-2.67,zz,.085,2.52,size*.81);
        b.lit((j%3===0)?LEMON:edge,sign*6.972,mid-2.7,zz,.041,1.87,size*.65);
      }
    }else if(s.train&&len>3&&flat){
      b.box(0xcbe5f8,sign*6.81,mid-1.72,z,.25,2.61,len);
      b.box(0x1e6bdc,sign*6.96,mid-1.09,z,.057,.23,len);
      for(let j=0;j<count;j++)b.box(INK,sign*6.96,mid-1.88,-START-a-(j+.5)*size,.055,1.01,size*.68);
    }
  }
}
function catwalk(b,s){
  const v=s.branch, x=v.x;
  const [,,edge,metal,,power,shade]=s.deck;
  const cuts=[v.start,v.entry,v.exit,v.end];
  for(const [d] of s.profile)if(d>v.start&&d<v.end)cuts.push(d);
  cuts.sort((a,c)=>a-c);
  for(let i=1;i<cuts.length;i++){
    const lo=cuts[i-1],hi=cuts[i];
    if(hi-lo<.001)continue;
    const a=branchHeight(v,lo)+rampHeight(s,lo),c=branchHeight(v,hi)+rampHeight(s,hi);
    const h=(a+c)*.5,z=-START-(hi+lo)/2,len=Math.hypot(hi-lo,c-a);
    const rx=Math.atan2(c-a,hi-lo);
    b.box(shade,x,h-.14,z,v.width,.28,len,rx);
    b.box(metal,x,h-.041,z,v.width-.14,.091,len,rx);
    for(let dir of [-1,1])b.lit(dir>0?GOLD:edge,x+dir*1.31,h+.034,z,.116,.064,len,rx);
    b.lit(power,x,h+.037,z,.093,.069,len,rx);
  }
  const left=x-v.width/2+.088;
  const knots=[v.entry,...s.profile.map(o=>o[0]).filter(d=>d>v.entry&&d<v.exit),v.exit];
  for(let j=0;j<knots.length;j++){
    const d=knots[j],h=branchHeight(v,d)+rampHeight(s,d),z=-START-d;
    b.box(shade,left,h-.06,z,.18,1.47,.21);
    b.prism(GOLD,left,h+.78,z,.31,.51,.31);
    if(j){
      const last=knots[j-1],y=branchHeight(v,last)+rampHeight(s,last);
      b.strut(edge,left,y+.55,-START-last,left,h+.55,z,.093,.093,true);
    }
  }
  b.lit(MINT,x, .055,-START-v.start+.36,2.44,.064,.13);
  arrow(b,x,.083,-START-v.start+.69,MINT,.73);
}
function deck(b,r,s){
  const end=s.n===4?r.length:s.b;
  const cuts=[s.a,end];
  for(const [knot] of s.profile)cuts.push(knot);
  for(const a of s.parts){
    if(PITS.has(a.type))cuts.push(a.from,a.to);
  }
  cuts.sort((a,c)=>a-c);
  for(let i=1;i<cuts.length;i++){
    const lo=cuts[i-1],hi=cuts[i],mid=(lo+hi)*.5;
    if(!s.parts.some(a=>PITS.has(a.type)&&mid>=a.from&&mid<=a.to))slab(b,r,s,lo,hi);
  }
  // Low guide rails stay out of the landing line. Portal light is distinct
  // from yellow jump marks and red hazards, even when the district changes.
  for(let d=s.a+10;d<s.b-4;d+=8){
    if(s.parts.some(a=>a.delta>0&&d>a.from-1.5&&d<a.to+1.5))continue;
    const h=rampHeight(s,d),z=-START-d;
    for(let sign of [-1,1]){
      let x=6.7*sign;
      b.box(s.deck[6],x,h+.29,z,.48,.54,.68);
      b.lit(s.deck[2],x,h+.62,z,.43,.14,.56);
      if(r.w===2||r.w===4||r.w===5){
        b.prism(s.deck[3],x,h+1.02,z,.55,1.31,.79,0,0,.16*sign);
        b.prism(s.deck[2],x,h+1.45,z,.34,.48,.35);
      }else if(r.w===7){
        b.strut(0x7d492d,x,h-1,z+.7,x-.27*sign,h+1.45,z-.26,.35,.32);
        b.prism(MINT,x-.28*sign,h+1.55,z-.26,.51,.86,.62);
      }
    }
  }
  for(const k of [-1,1])arrow(b,2*k,.076,-START-s.a-6.75,s.deck[2],.83);
  if(s.branch)catwalk(b,s);
  if(s.train){
    for(let k of [-1,1])b.box(0x778698,k*2.35,-4,-START-(s.a+s.b)/2,.28,.39,s.b-s.a);
    for(let j=0;j<16;j++)b.box(0x372d40,0,-4.21,-START-s.a-(j+.5)*(s.b-s.a)/16,9,.21,.53);
  }
}
function warnLine(b,y,z,w=12.4,x=0){
  b.box(INK,x,y+.027,z,w,.049,.46);
  const m=Math.max(2,Math.floor(w/.94));
  for(let j=0;j<m;j++)b.lit(GOLD,x+((j+.5)/m-.5)*w,y+.066,z,.39,.028,.44,0,-.27);
}
function wallTrim(b,x,h,z,c){
  b.box(INK,x,h+1.66,z,.61,3.34,.72);
  b.box(c,x,h+1.65,z,.42,2.83,.81);
  b.lit(LEMON,x,h+2.95,z+.43,.29,.18,.07);
}
function waitingLine(b,s,a){
  // Two short, uninterrupted ice-blue bars mean a safe observation point.
  // The actual impact lane starts only beyond the broken yellow stripe.
  const d=a.from-4.52;
  if(d<s.a+7.82||s.parts.some(o=>o!==a&&d>=o.from-1.6&&d<=o.to+2.6))return;
  const h=rampHeight(s,d),z=-START-d;
  if(Math.abs(rampHeight(s,d-.29)-rampHeight(s,d+.29))>.01)return;
  for(let sign of [-1,1]){
    const x=sign*2.39;
    b.box(INK,x,h+.037,z,1.52,.063,.32);
    b.lit(MINT,x,h+.08,z,1.28,.031,.13);
    b.lit(MINT,x+sign*.666,h+.084,z+.15,.11,.031,.37);
  }
}
function part(b,r,s,a){
  const k=a.type,x=a.x,h=rampHeight(s,a.d),z=a.z;
  const [,,edge,metal,light,power,shade,trim]=s.deck;
  if(!a.i||['bolt','jet','hammer','press','guard','blink','shield'].includes(k))waitingLine(b,s,a);
  if(PITS.has(k)){
    const take=-START-a.from,land=-START-a.to;
    const h0=rampHeight(s,a.from),h1=rampHeight(s,a.to);
    warnLine(b,h0,take+.32);
    b.lit(MINT,0,h1+.035,land-.21,12.41,.055,.26);
    for(const sign of [-1,1]){
      const xx=sign*6.66;
      b.box(DARK,xx,h0+.26,take+.46,.47,.53,.78);
      b.lit(LEMON,xx,h0+.61,take+.46,.42,.165,.66);
      b.box(shade,0,(sign>0?h1:h0)-.66,sign>0?land-.21:take+.21,13.93,1.16,.39);
    }
    if(k==='hop'){
      b.box(shade,x,h-.18,z,4.12,.73,2*a.delta);
      b.box(edge,x,h+.156,z,4.10,.128,2*a.delta);
      b.box(metal,x,h+.21,z,3.72,.05,a.delta*1.89);
      arrow(b,x,h+.276,z,CREAM);
    }
    if(AERIAL.has(k)){
      arrow(b,x,h0+.08,take+1.68,LEMON,1.45);
      arrow(b,x,h0+.08,take+2.59,LEMON,.94);
      for(let j=0;j<3;j++){
        const d=a.from+(j+1)*a.delta*.5;
        const y=1.36+(k==='cable'?2.8:2.2)*Math.sin((j+1)*PI/4);
        b.ring(j===1?LEMON:edge,x,y,-START-d,4.62,4.32);
      }
      if(k==='cable'){
        for(let v of [-1,1]){
          b.box(0xfaa51c,v*6.27,3.17,z,.59,12.54,.91);
          for(let j=0;j<3;j++)b.box(DARK,v*6.27,4.7+j*.57,z,.68,.22,.96);
          b.strut(GOLD,v*6.26,6.12,z,v*3.61,8.48,z,.36);
        }
        b.box(INK,0,8.64,z,13.76,.36,1.22);
        b.box(0xffaf12,0,9.12,z,13.48,.76,1.16);
        b.box(INK,x,8.25,z,1.12,.53,1.19);b.disk(GOLD,x,7.9,z,.67,.42,.67);
      }
    }else{
      for(let v of [-1,1])arrow(b,k==='hop'?x+v*.78:v*1.26,h0+.076,take+1.36,LEMON,.84);
    }
    return;
  }
  if(k==='press'||k==='hammer'){
    const cx=x;
    for(const v of [-1,1]){
      const xx=cx+v*3.01;
      wallTrim(b,xx,h,z,metal);b.box(shade,xx,h+4.05,z,.63,2.54,.79);
      b.box(power,xx,h+4.23,z+.45,.47,1.43,.17);
      b.box(shade,xx,h+.25,z,.96,.49,1.94);
    }
    b.box(shade,cx,h+5.68,z,6.86,.94,1.65);
    b.box(metal,cx,h+5.82,z+.29,6.34,.53,1.44);
    b.lit(light,cx,h+5.84,z+1.056,4.41,.16,.08);
    warnLine(b,h,z+1.7,5.13,cx);
  }else if(k==='beam'||k==='sweep'||k==='gate'){
    const spread=k==='gate'?4.21:6.16;
    for(let sign of [-1,1]){
      b.box(shade,sign*spread,h+.45,z,.52,.88,.86);
      b.box(power,sign*spread,h+.72,z,.64,.42,.94);b.lit(LEMON,sign*spread,h+1,z,.41,.17,.59);
    }
    warnLine(b,h,z+.82,k==='gate'?7.86:12.32);
    arrow(b,0,h+.08,z+1.62,LEMON,1.21);
  }else if(k==='fence'||k==='box'){
    b.box(shade,x,h+1.14,z,3.72,2.24,1.47);
    b.box(metal,x,h+1.14,z+.051,3.5,2.01,1.45);
    for(const sign of [-1,1])b.box(power,x,h+1.14,z+.82,3.83,.22,.125,0,0,sign*.49);
    b.box(GOLD,x,h+2.27,z,3.75,.15,1.49);
  }else if(k==='bolt'||k==='jet'){
    for(let j=0;j<4;j++)b.box(shade,x,h+.035,z+(.75-j*.5),5.05,.062,.28);
    for(let v of [-1,1])b.box(trim,x+v*2.47,h+.089,z,.16,.16,2.9);
  }else if(SKILLS.has(k)){
    b.disk(shade,x,h+.055,z+1.41,3.26,.11,3.26);
    b.disk(metal,x,h+.112,z+1.41,2.95,.09,2.95);
    arrow(b,x,h+.17,z+1.56,CREAM);
    for(const v of [-1,1]){
      b.box(INK,6.52*v,h+1.31,z,.65,2.58,.65);
      b.prism(edge,6.52*v,h+2.82,z,.63,1.19,.67);
    }
  }else if(k==='guard'){
    for(const sign of [-1,1]){
      const xx=sign*2.75,zz=z+1.76;
      b.disk(INK,xx,h+.03,zz,3.13,.14,3.13);
      b.disk(metal,xx,h+.102,zz,2.81,.06,2.81);
      for(let j=0;j<(sign<0?1:2);j++)b.lit(CREAM,xx+(sign<0?0:j*.53-.25),h+.15,zz,.22,.04,1.04);
    }
    b.box(shade,0,h+.13,z-2.8,4.28,.28,2.74);
  }else if(k==='ramp'){
    const slope=Math.atan2(h,a.delta);
    for(let j=0;j<3;j++){
      const yy=h*(j+1)*.25;
      for(const v of [-1,1])b.lit(LEMON,v*.58,yy+.084,z+a.delta*(3-j)*.25,1.43,.045,.24,slope,-v*.55);
    }
  }
}
export function buildDistrict(paint,r,s){
  deck(paint,r,s);landing(paint,r,s.n);
  if(s.n===4)landing(paint,r,5);
  for(const a of s.parts){
    paint.section(obstruction(a.i));part(paint,r,s,a);
  }
  paint.section(ARCH);arch(paint,r,s.n);paint.section(0);
  paint.end();
}

