import * as T from '../vendor/three.module.min.js';

// The arena is modelled in metres. The city, decals and contact lighting are
// painted once at load time. No shadow map, render target or downloaded assets.
const PI = Math.PI, TAU = 2 * PI, sin = Math.sin, cos = Math.cos;
const add = (a,b) => [a[0]+b[0], a[1]+b[1], a[2]+b[2]];
const sub = (a,b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
const mul = (a,n) => [a[0]*n,a[1]*n,a[2]*n];
const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit = a => mul(a,1/(Math.sqrt(dot(a,a))||1));
const clamp = t => Math.max(0, Math.min(1,t));
const X = [1,0,0], Y = [0,1,0], Z = [0,0,1];
const ink = 0x0b1632, rubber = 0x15213e, navy = 0x1e3461;
const steel = 0x3e5982, iron = 0x273b62, light = 0x829dc0, chrome = 0xc1def3;
const blue = 0x157fff, cyan = 0x50eaff, orange = 0xff5d20, gold = 0xffcc37;
const mint = 0x1ae594, purple = 0xa455ff, lilac = 0xf3afff;

function random(seed) {
  return () => {
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function paint(w,h,draw) {
  const c = document.createElement('canvas');
  c.width=w; c.height=h;
  const g=c.getContext('2d');
  draw(g,w,h);
  const t = new T.CanvasTexture(c);
  t.colorSpace=T.SRGBColorSpace;
  return t;
}

function gradient(g,x0,y0,x1,y1,...colors) {
  const k = g.createLinearGradient(x0,y0,x1,y1);
  colors.forEach((v,i)=>k.addColorStop(i/(colors.length-1),v));
  return k;
}

function glow(g,x,y,w,h,color,amount=1) {
  g.save();
  g.translate(x,y);
  g.scale(w,h);
  g.globalAlpha*=amount;
  const k=g.createRadialGradient(0,0,0,0,0,1);
  k.addColorStop(0,color);
  k.addColorStop(.4,color+'89');
  k.addColorStop(1,color+'00');
  g.fillStyle=k;
  g.fillRect(-1,-1,2,2);
  g.restore();
}

function path(g,p) {
  g.beginPath();
  g.moveTo(p[0],p[1]);
  for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
  g.closePath();
}
function poly(g,p,fill) {
  path(g,p);
  g.fillStyle=fill;
  g.fill();
}

function disk(g,x,y,r,color) {
  g.fillStyle=color;
  g.beginPath(); g.arc(x,y,r,0,TAU); g.fill();
}
function arc(g,r,a,b,width,color) {
  g.beginPath(); g.arc(0,0,r,a,b);
  g.strokeStyle=color; g.lineWidth=width; g.stroke();
}
function bar(g,x1,y1,x2,y2,width,color) {
  g.beginPath(); g.moveTo(x1,y1); g.lineTo(x2,y2);
  g.strokeStyle=color; g.lineWidth=width; g.stroke();
}
function bolt(g,x,y,h,c1,c2) {
  g.save(); g.translate(x,y); g.scale(h,h);
  poly(g,[-.09,-.5,.36,-.5,.045,-.104,.335,-.104,-.26,.5,-.076,.046,-.36,.046],c1);
  if(c2)poly(g,[-.09,-.5,.36,-.5,.045,-.104,-.36,.046],c2);
  g.restore();
}

// A panoramic matte bends around the playable floor. Two different skies
// meet over the central tower. The nearer rooftops use separate 3D geometry.
function skyline() {
  return paint(2048,512,(g,w,h)=>{
    const rand=random(730);
    const skyL=['#2d5ee1','#299df8','#62daff','#fce0b1','#6678b9','#325282'];
    const skyR=['#705ddb','#b88ce0','#ff9065','#fff497','#ff9860','#865779'];
    g.fillStyle=gradient(g,0,0,0,h,...skyL);
    g.fillRect(0,0,w,h);
    g.fillStyle=gradient(g,0,0,0,h,...skyR);
    for(let i=0;i<128;i++){
      const t=i/127;
      g.globalAlpha=t*t*(3-2*t);
      g.fillRect(w/2-192+i*3,0,3,h);
    }
    g.fillRect(w/2+192,0,w/2-192,h);
    const sx=1285,sy=275;
    glow(g,sx,sy,450,280,'#ffa942',.7);
    glow(g,sx,sy,195,160,'#ffec70',.94);
    // Flat cloud planes with a thin fringe of backlight.
    for(let i=0;i<58;i++){
      const x=rand()*w, y=50+rand()*248, len=30+rand()*115;
      if(Math.abs(x-sx)<83 && Math.abs(y-sy)<32)continue;
      g.save(); g.translate(x,y); g.scale(len,len*(.05+rand()*.16));
      g.globalAlpha=.22+rand()*.34;
      const shape=[-1,.04,-.82,-.24,-.26,-.37,.02,-.8,.26,-.8,.57,-.3,.73,-.3,1,.05,.4,.18,-.34,.23];
      poly(g,shape,x<w/2?'#e7fbff':'#fff0c1');
      g.translate(-.02,-.095);
      poly(g,shape,x<w/2?'#a1f2ff':y>226?'#ffcd77':'#e48bc0');
      g.restore();
    }
    glow(g,sx,sy,65,66,'#fff78b');
    // The azimuth of a texel spans more than its height. Compensate for
    // that and the oblique perspective of the right-hand window.
    const sun=()=>{
      g.save();g.translate(sx,sy);g.scale(.63,1);
      disk(g,0,0,24,'#ffffed');g.restore();
    };
    sun();
    glow(g,sx,sy,225,2.2,'#ffffe4',.43);
    for(let band=0;band<3;band++) {
      let x=-12;
      while(x<w) {
        const bw=10+rand()*24+band*6;
        const hot=x>w*.5, accent=hot?'#ffdc84':'#9aedff';
        const y=295+band*27+rand()*48-(rand()<.22?32+rand()*44:0);
        const mid=Math.abs(x-sx);
        const c=hot?['#ee956e','#c5706a','#845571'][band]:['#68bde7','#569bd3','#426cb0'][band];
        const shade=hot?['#d48272','#996379','#5d4c73'][band]:['#5d97d3','#477cb8','#3d5696'][band];
        g.save();
        if(mid<110)g.globalAlpha=.34+.65*mid/110;
        g.fillStyle=c;
        g.fillRect(x,y,bw,h);
        if(rand()<.74)g.fillRect(x+bw*.21,y-bw*.16,bw*.55,bw*.22);
        if(rand()<.17) {
          g.fillRect(x+bw*.43,y-bw*.73,2,bw*.68);
          disk(g,x+bw*.43+1,y-bw*.73,1.8,accent);
        }
        g.fillStyle=shade;
        g.fillRect(x+(x<sx?0:.73*bw),y,bw*.27,h);
        g.fillStyle=accent;
        g.fillRect(x+(x<sx?bw-1:0),y,1.7,h);
        g.globalAlpha*=.62;
        for(let row=1;row<=10;row++){
          if(rand()>.35)g.fillRect(x+bw*.34,y+row*6,bw*(rand()<.46?.3:.12),2);
        }
        g.restore(); x+=bw+rand()*3-1;
      }
    }
    glow(g,sx,sy+10,140,130,'#ffb22b',.42);
    glow(g,sx,sy+20,77,64,'#ffef91',.65);
    sun();
    glow(g,1024,252,204,367,'#e991b0',.47);
  });
}

// Decals share an atlas. The wordmark is drawn as angular outlines so that
// the Cyrillic lettering is the same on an iPhone and an Android phone.
function emblems() {
  return paint(1024,768,g=>{
    g.save();
    // 0..1024 × 0..320. Twin chrome barbells frame the letters.
    glow(g,512,164,507,169,'#005eff',.58);
    for(const dir of [-1,1]){
      g.save();
      g.translate(512,158);
      g.scale(dir,1);
      const tint=dir<0?'#29dbff':'#ff9223';
      glow(g,407,5,111,135,tint,.38);
      g.fillStyle=gradient(g,0,-12,0,14,'#efeefe','#8fafdf','#3659a6');
      g.fillRect(321,-12,173,25);
      for(let j=0;j<3;j++){
        const w=30-j*4,h=172-32*j;
        const x=376+j*37;
        poly(g,[x,-h/2+6,x+6,-h/2,x+w-5,-h/2,x+w,-h/2+6,x+w,h/2-6,x+w-6,h/2,x+6,h/2,x,h/2-6],gradient(g,x,0,x+w,2,'#524c93',tint,'#ffffff',tint));
        bar(g,x+3,h/2-8,x+w-3,h/2-8,8,dir===-1?'#0676ca':'#d74811');
      }
      g.restore();
    }
    const k=[[0,0,42,0,42,65,52,65,78,0,126,0,89,80,89,88,128,175,79,175,52,107,42,107,42,175,0,175]];
    const a=[[0,175,0,39,25,0,99,0,124,39,124,175,82,175,82,126,42,126,42,175],[42,87,82,87,82,45,75,37,48,37,42,45]];
    const ch=[[0,0,42,0,42,68,49,76,80,76,80,0,122,0,122,175,80,175,80,116,22,116,0,92]];
    const i=[[0,0,40,0,40,94,83,0,125,0,125,175,85,175,85,83,42,175,0,175]];
    g.translate(177,64); g.transform(1,0,-.114,1,0,0);
    for(const glyph of [k,a,ch,k,i]){
      g.beginPath();
      for(const q of glyph){
        g.moveTo(q[0],q[1]);
        for(let j=2;j<q.length;j+=2)g.lineTo(q[j],q[j+1]);
        g.closePath();
      }
      g.lineJoin='round';
      g.save(); g.translate(0,0);
      g.shadowColor='#258dff'; g.shadowBlur=22;
      g.strokeStyle='#182a5a'; g.lineWidth=16; g.stroke();
      g.restore();
      g.shadowColor='#113579'; g.shadowOffsetY=12;
      g.fillStyle=gradient(g,0,0,0,175,'#fffef0','#ffffff','#80ccff');
      g.fill('evenodd'); g.shadowOffsetY=0;
      g.strokeStyle='#e2ffff'; g.lineWidth=2; g.stroke();
      g.translate(141,0);
    }
    g.restore();
    for(const k of [-1,1]){
      g.save();
      g.translate(512,274); g.scale(k,1);
      poly(g,[27,-7,246,-7,318,2,30,4],k===1?'#ff8127':'#2ec7ff');
      g.restore();
    }
    bolt(g,512,274,69,'#ff9b0a','#fff182');
    // 2 × (248 × 400) pennants, cut to a point.
    for(let i=0;i<2;i++){
      g.save(); g.translate(8+i*256,344);
      const low=i?'#b11a25':'#0a41bc', high=i?'#ff611e':'#167eff';
      const edge=i?'#ffb531':'#72f3ff';
      path(g,[0,0,240,0,240,314,120,398,0,314]);
      g.clip();
      g.fillStyle=gradient(g,0,0,0,398,high,high,low,low); g.fillRect(0,0,240,400);
      g.fillStyle=gradient(g,0,0,230,4,'#12162e70','#ffffff24','#0b254a45','#ffffff0a','#00042666');
      g.fillRect(0,0,240,400);
      g.fillStyle=edge; g.fillRect(10,0,4,375);g.fillRect(226,0,4,375);
      for(const y of [216,254,305])poly(g,[0,y,120,y+82,240,y,240,y+24,120,y+106,0,y+24],y===305?edge:high);
      for(let j=0;j<3;j++){
        const p=[];
        for(let a=0;a<10;a++){const r=a%2?7:15;p.push(120+(j-1)*47+r*sin(.2*PI*a),52-r*cos(.2*PI*a));}
        poly(g,p,'#fff2bd');
      }
      bolt(g,120,179,187,low);
      bolt(g,120,170,187,i?'#ffcc2d':'#d2f3ff',i?'#fff38b':'#ffffff');
      g.restore();
    }
    // Portal vortex. Almost black at the centre, hot at the inner rim.
    g.save(); g.translate(768,540);
    let r=g.createRadialGradient(0,0,0,0,0,210);
    ['#180e48','#2b1d6d','#5f1ab0','#c14fff','#fdc2ff'].forEach((c,j)=>r.addColorStop(j*.25,c));
    disk(g,0,0,210,r);
    for(let j=0;j<6;j++){
      g.rotate(TAU/6);
      g.beginPath(); g.moveTo(-25,-20);
      g.bezierCurveTo(32,-101,151,-130,182,68);
      g.bezierCurveTo(132,-72,54,-109,-25,-20);
      g.fillStyle=gradient(g,0,-89,0,56,'#df8aff1b','#eec3ff5a','#eec3ff00');
      g.fill();
    }
    const rand=random(334);
    for(let j=0;j<85;j++){
      let a=rand()*TAU,d=rand()*184;
      disk(g,cos(a)*d,sin(a)*d,.45+rand()*2.2,'#fefaffc0');
    }
    g.restore();
  });
}

function stencil(g,id,c) {
  g.save();
  g.globalAlpha=.83;
  const fill=gradient(g,0,-.56,0,.57,c,c+'83');
  if(id==='curl'||id==='press'){
    const long=id==='press';
    g.rotate(long?0:-.537);
    const plate=long?.563:.397;
    bar(g,-plate-.29,0,plate+.29,0,.113,fill);
    for(const dir of [-1,1]){
      g.save();g.scale(dir,1);
      g.fillStyle=fill;
      g.fillRect(plate-.157,-.404,.198,.808);
      g.fillRect(plate+.084,-.293,.146,.586);
      if(long){
        bar(g,.134,.45,.309,.126,.086,fill);
        bar(g,.134,.45,-.005,.45,.071,fill);
      }
      g.restore();
    }
    if(long)disk(g,0,.245,.097,fill);
  }else if(id==='punch'){
    g.rotate(-.255);
    poly(g,[-.464,.161,-.557,-.184,-.521,-.428,-.296,-.583,.232,-.583,
      .359,-.427,.361,-.181,.19,-.044,.239,.045,.434,-.151,.57,-.135,
      .56,.06,.324,.324,-.297,.324],fill);
    g.fillStyle=fill;g.fillRect(-.292,.388,.617,.232);
    bolt(g,-.096,-.144,.53,'#132542');
    bar(g,-.372,-.418,-.183,-.418,.043,'#ffb45c');
  }else if(id==='cycle'){
    for(let i=0;i<2;i++){
      g.rotate(PI);
      arc(g,.569,-.133,2.284,.127,c);
      poly(g,[-.52,.62,-.209,.36,-.573,.234],c);
    }
    poly(g,[0,-.369,.235,0,0,.369,-.235,0],fill);
  }else{
    // Two up arrows under the squat bar.
    bar(g,-.731,-.343,.731,-.343,.111,c);
    for(const s of [-1,1])bar(g,s*.508,-.591,s*.508,-.106,.151,c);
    for(const y of [-.013,.346]){
      poly(g,[-.403,y+.228,0,y-.111,.403,y+.228,.175,y+.228,0,y+.087,-.175,y+.228],c);
    }
  }
  g.restore();
}

function mat(g,x,z,color,bright,id) {
  const spawn=id==='spawn';
  g.save(); g.translate(x,z);
  glow(g,0,.07,2.44,2.42,'#010616',.91);
  glow(g,0,0,2.24,2.24,color,.45);
  disk(g,0,.038,1.84,'#050d23');
  disk(g,0,0,1.84,'#32466a');
  disk(g,0,0,1.81,'#0c1530');
  disk(g,0,0,1.68,'#152440');
  glow(g,0,.24,1.52,1.32,color,.19);
  // Rubber inlay ring. The outer lip is the 1.75 m activity boundary.
  // Prebaked glow falloff avoids six full-canvas Gaussian blur passes.
  const rim=g.createRadialGradient(0,0,1.53,0,0,1.97);
  rim.addColorStop(0,color+'00');rim.addColorStop(.33,color+'3e');
  rim.addColorStop(.5,color+'c0');rim.addColorStop(.67,color+'50');
  rim.addColorStop(1,color+'00');
  disk(g,0,0,1.97,rim);
  arc(g,1.75,0,TAU,.072,color);
  arc(g,1.768,0,TAU,.018,bright);
  arc(g,1.36,0,TAU,.019,color+'82');
  arc(g,1.23,0,TAU,.013,'#c7e9ff35');
  for(let i=0;i<8;i++){
    const c=spawn?(i<4?'#ff842b':'#26bdff'):color;
    arc(g,1.56,-.30,.30,.15,c+'2f');
    arc(g,1.55,-.326,.326,.032,c);
    arc(g,1.75,.315,.467,.112,'#132340');
    g.rotate(TAU/16);
    for(let k=-1;k<=1;k++){
      bar(g,1.72,k*.075,1.783,k*.075,.027,k?c:bright);
    }
    g.rotate(TAU/16);
  }
  for(const a of [-1,1]){
    g.save(); g.scale(a,1);
    poly(g,[1.62,-.13,1.48,0,1.62,.13],bright);
    poly(g,[1.39,-.08,1.30,0,1.39,.08],color);
    g.restore();
  }
  if(spawn){
    for(let i=0;i<6;i++) {
      g.rotate(TAU/6);
      arc(g,1.05,-.35,.35,.035,'#5da8ff76');
    }
    bolt(g,0,.04,1.85,'#020a27');
    bolt(g,0,0,1.85,'#ffab18','#ffe763');
  } else {
    for(let i=0;i<4;i++){
      g.rotate(PI/2);
      arc(g,.91,-.44,.44,.026,color+'50');
    }
    stencil(g,id,color);
  }
  g.restore();
}

function flooring(shadows) {
  const tile=1.05, rand=random(7201);
  const texture=paint(1536,1536,(g,w,h)=>{
    g.scale(w/21,h/21); g.translate(10.5,9.5);
    g.fillStyle=gradient(g,0,-9.5,0,11.5,'#13223c','#243b60','#203760','#172844','#122240');
    g.fillRect(-10.5,-9.5,21,21);
    glow(g,-6,-2,7,10,'#2f83f0',.38);
    glow(g,7,0,7,9,'#ff843f',.28);
    // Warm shafts through the right windows and a cooler, quieter left fill.
    for(const dir of [-1,1]){
      g.save(); g.scale(dir,1);
      const tint=dir>0?'#ff9b37':'#47cfff';
      for(const row of [-7,-2.5,2,6.5]){
        g.save();
        g.translate(10.55,row);
        g.transform(-1,.52,0,1,0,0);
        const light=gradient(g,0,0,7.7,0,tint+'67',tint+'2a',tint+'00');
        g.fillStyle=light;
        for(let i=0;i<3;i++)g.fillRect(0,i*1.35,7.7,1.26);
        g.restore();
      }
      glow(g,9.8,-1,3.8,12,tint,.24);
      g.restore();
    }
    // A soft recess and a highlight, not painted black grid lines.
    for(let i=0;i<20;i++)for(let j=0;j<20;j++){
      const tx=(i-10)*tile,tz=-9.5+j*tile;
      g.fillStyle=rand()<.52?'#000c2711':'#c8dfff08';
      g.fillRect(tx,tz,tile,tile);
      bar(g,tx,tz,tx+tile,tz,.018,'#030e2c76');
      bar(g,tx,tz,tx,tz+tile,.016,'#030e2c68');
      bar(g,tx,tz+.018,tx+tile,tz+.018,.013,'#b4d7ff32');
      bar(g,tx+.015,tz,tx+.015,tz+tile,.011,'#bae1ff24');
    }
    // Split team lanes at the outer edge leave the paths between mats clear.
    for(const dir of [-1,1]){
      g.save(); g.scale(dir,1);
      const color=dir>0?'#ff8b38':'#4fc4ff';
      const edge=dir>0?'#ff5d21':'#138bff';
      g.lineJoin='round';
      g.beginPath();
      g.moveTo(.5,5.56);g.lineTo(6.6,5.56);
      g.lineTo(7.92,4.24);g.lineTo(7.92,-4.8);g.lineTo(6.5,-6.22);g.lineTo(2.7,-6.22);
      g.strokeStyle=edge;g.lineWidth=.165;g.stroke();
      g.strokeStyle=color;g.lineWidth=.064;g.stroke();
      g.beginPath();g.moveTo(1.6,5.32);g.lineTo(6.5,5.32);
      g.lineTo(7.68,4.14);g.lineTo(7.68,1.64);
      g.strokeStyle=color;g.lineWidth=.024;g.stroke();
      g.beginPath();g.moveTo(1.5,5.82);g.lineTo(6.71,5.82);
      g.lineTo(8.17,4.36);g.lineTo(8.17,-4.9);
      g.strokeStyle='#e2f5ff5a';g.lineWidth=.023;g.stroke();
      // Floor inlays connect all six stations.
      for(const z of [-3.25,2.4]){
        bar(g,1.72,z,3.63,z,.043,color+'7f');
        for(let j=0;j<3;j++){
          g.save();g.translate(2.36+j*.29,z);
          poly(g,[-.14,-.24,-.02,-.24,.15,0,-.02,.24,-.14,.24,.03,0],j===1?'#defcffaa':color);
          g.restore();
        }
      }
      for(let j=0;j<11;j++){
        const x=3+j*.265;
        poly(g,[x,5.48,x+.137,5.48,x+.015,5.645,x-.12,5.645],'#172b4e');
      }
      for(const z of [-3.25,2.4]){
        bar(g,2.664,z-1.6,2.664,z-.83,.027,'#ecf8ff55');
        bar(g,2.664,z+.83,2.664,z+1.6,.027,'#ecf8ff55');
        bar(g,7.47,z,7.84,z,.06,color);
      }
      g.restore();
    }
    for(const x of [-5.35,0,5.35]){
      g.save(); g.translate(x,-.45);
      for(const dir of [-1,1]){
        g.save();g.scale(1,dir);
        for(let j=0;j<2;j++){
          g.translate(0,.27);
          poly(g,[-.22,-.1,0,.03,.22,-.1,.22,.0,0,.13,-.22,.0],j?'#d8edff90':'#94caef88');
        }
        g.restore();
      }
      g.restore();
    }
    glow(g,0,-6,3.6,3.4,'#9516ff',.82);
    mat(g,0,2.4,'#60dfff','#fffdeb','spawn');
    mat(g,-5.35,2.4,'#ffbe13','#fff9ad','curl');
    mat(g, 5.35,2.4,'#ff4a1f','#ffdb93','punch');
    mat(g,-5.35,-3.25,'#109aff','#acffff','press');
    mat(g,0,-3.25,'#c24bff','#ffcdff','cycle');
    mat(g,5.35,-3.25,'#17e699','#afffc6','squat');
    // Occlusion at the base of walls and at every contact patch.
    for(const dir of [-1,1]){
      g.save();g.scale(dir,1);
      g.fillStyle=gradient(g,9,0,10.5,0,'#00082000','#0008206a','#020817ee');
      g.fillRect(9,-9.5,1.5,21);g.restore();
    }
    g.fillStyle=gradient(g,0,-9.5,0,-7,'#00071df8','#0008206a','#00082000');
    g.fillRect(-10.5,-9.5,21,2.5);
    for(const [x,z,width,depth,angle,alpha] of shadows){
      g.save();g.translate(x,z);g.rotate(angle);
      glow(g,0,0,width,depth,'#02091b',alpha);
      glow(g,0,0,width*.7,depth*.54,'#010517',alpha*.8);
      g.restore();
    }
    g.fillStyle=gradient(g,0,7.8,0,11.5,'#101d3500','#101d35');
    g.fillRect(-10.5,7.8,21,3.7);
    // Tiled rubber grain: no large synchronous GPU readback on mobile.
    g.setTransform(1,0,0,1,0,0);
    const noise=document.createElement('canvas');
    noise.width=noise.height=192;
    const ctx=noise.getContext('2d');
    const pixels=ctx.createImageData(192,192),p=pixels.data;
    let seed=444;
    for(let i=0;i<p.length;i+=4){
      seed=(Math.imul(seed,1664525)+1013904223)|0;
      p[i]=p[i+1]=p[i+2]=seed<0?0:255;
      p[i+3]=seed<0?(seed&15):((seed&63)===0?14:seed&3);
    }
    ctx.putImageData(pixels,0,0);
    g.fillStyle=g.createPattern(noise,'repeat');
    g.fillRect(0,0,w,h);
  });
  texture.anisotropy=4;
  return texture;
}

// Vertex-colour batches. We only upload positions and the attributes used by
// the unlit materials. The bevels catch a blue key and an amber window rim.
const linear = Array.from({length:256},(_,i)=>{
  const s=i/255;
  return s<=.04045?s/12.92:Math.pow((s+.055)/1.055,2.4);
});
function lit(color,n,p) {
  let r=(color>>16)&255, g=(color>>8)&255, b=color&255;
  if(n){
    const [x,y,z]=n;
    const left=clamp(.45 - p[0]*.059), right=clamp(.45+p[0]*.059);
    const top=clamp(y), front=clamp(z);
    const cool=clamp(-x*.84+y*.22+z*.29)*left;
    const warm=clamp(x*.86+y*.24+z*.25)*right;
    const rim=clamp(-z*.65+Math.abs(x)*.68);
    const shine=Math.pow(clamp(-x*.31+y*.63+z*.71),12);
    const key=(.61+.36*front+.41*top-.16*clamp(-y))*(.84+.16*clamp(p[1]*2.2));
    r=r*(key+warm*.39+cool*.04)+warm*48+shine*29+rim*right*19;
    g=g*(key+warm*.14+cool*.26)+warm*23+cool*17+shine*38+rim*12;
    b=b*(key+cool*.38)+cool*43+shine*47+rim*left*34;
  }
  return [linear[Math.min(255,r|0)],linear[Math.min(255,g|0)],linear[Math.min(255,b|0)]];
}

class Batch {
  constructor() {
    this.p=[]; this.rgb=[]; this.uv=[]; this.idx=[];
  }
  face(points,color,out,uv,emissive=false) {
    const n=cross(sub(points[1],points[0]),sub(points[2],points[0]));
    const index=this.p.length/3, flip=out && dot(n,out)<0;
    const c=color==null?null:lit(color,emissive?null:unit(flip?mul(n,-1):n),points[0]);
    for(const p of points) {
      this.p.push(p[0],p[1],p[2]);
      if(c)this.rgb.push(c[0],c[1],c[2]);
    }
    if(uv)this.uv.push(...uv);
    for(let j=1;j<points.length-1;j++){
      if(flip)this.idx.push(index,index+j+1,index+j);
      else this.idx.push(index,index+j,index+j+1);
    }
  }
  object(name,material) {
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));
    if(this.rgb.length)g.setAttribute('color',new T.Float32BufferAttribute(this.rgb,3));
    if(this.uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    const m=new T.Mesh(g,material);
    m.name=name;
    this.p=this.rgb=this.uv=this.idx=null;
    return m;
  }
}

const coloured=()=>new T.MeshBasicMaterial({vertexColors:true,toneMapped:false,fog:false});
function modeller(batch,shadows=[]) {
  let offset=[0,0,0], yaw=0, C=1, S=0;

  function turn(p) {
    return [p[0]*C+p[2]*S,p[1],p[2]*C-p[0]*S];
  }
  const P=p=>add(offset,turn(p));
  function place(x,y,z,a,fn) {
    const old=offset, start=yaw;
    offset=P([x,y,z]);yaw+=a;C=cos(yaw);S=sin(yaw);
    fn();
    offset=old;yaw=start;C=cos(yaw);S=sin(yaw);
  }
  function shadow(x,z,rx,rz,opacity=.84,a=0) {
    const p=P([x,0,z]);
    shadows.push([p[0],p[2],rx,rz,a-yaw,opacity]);
  }

  // Local cuboids, cut corners and beams. A negative numeric colour marks an
  // emissive surface, keeping unlit neon strips in the same static draw call.
  function face(p,c,n) {
    batch.face(p,Math.abs(c),n,null,c<0);
  }
  function block(o,u,v,w,color,bevel) {
    const basis=[u,v,w], b=bevel||0;
    const inner=b?basis.map(x=>mul(x,1-b/Math.sqrt(dot(x,x)))):basis;
    for(let i=0;i<3;i++){
      const j=(i+1)%3,k=(i+2)%3,d=inner[j],e=inner[k];
      for(const s of [-1,1]){
        const n=mul(basis[i],s),p=add(o,n);
        face([sub(sub(p,d),e),sub(add(p,d),e),add(add(p,d),e),add(sub(p,d),e)],color,n);
        if(!b)continue;
        for(const t of [-1,1]) {
          const m=mul(basis[j],t),a=add(p,mul(d,t)),q=add(add(o,m),mul(inner[i],s));
          face([sub(a,e),add(a,e),add(q,e),sub(q,e)],color,add(n,m));
          if(i===0)for(const h of [-1,1]){
            const f=mul(basis[k],h),a1=add(a,mul(e,h)),q1=add(q,mul(e,h));
            face([a1,q1,add(add(add(o,f),mul(inner[i],s)),mul(d,t))],color,add(add(n,m),f));
          }
        }
      }
    }
  }
  function box(x,y,z,w,h,d,c,b=0) {
    block(P([x,y,z]),turn([w*.5,0,0]),[0,h*.5,0],turn([0,0,d*.5]),c,Math.min(b,.47*w,.47*h,.47*d));
  }
  function beam(a,b,w,d,color,bevel=0) {
    a=P(a);b=P(b);
    const v=mul(sub(b,a),.5),ax=unit(v);
    const u=unit(cross(ax,Math.abs(ax[2])<.94?Z:Y)), k=cross(u,ax);
    block(mul(add(a,b),.5),mul(u,w*.5),v,mul(k,d*.5),color,Math.min(bevel,.47*w,.47*d));
  }
  // Polygonal cylinders and integrated stepped profiles. A single profile can
  // include the bevels, steel collar, rubber plate and painted competition rim.
  function revolve(o,axis,segments,profile,open=false) {
    const center=P(o),n=turn(axis);
    const u=unit(cross(n,Math.abs(n[2])<.8?Z:Y)),v=cross(n,u);
    const dirs=[];
    for(let j=0;j<segments;j++){
      let a=(j+.5)*TAU/segments;
      dirs.push(add(mul(u,cos(a)),mul(v,sin(a))));
    }
    let prev;
    for(let i=0;i<profile.length;i++){
      const [t,r,c]=profile[i],base=add(center,mul(n,t));
      const row=dirs.map(k=>add(base,mul(k,r)));
      if(i===0) {
        if(!open)face(row,c,mul(n,-1));
      } else {
        for(let j=0;j<segments;j++){
          const k=(j+1)%segments;
          const travel=t-profile[i-1][0];
          const normal=travel===0?mul(n,Math.sign(profile[i-1][1]-r)):
            travel>0?dirs[j]:mul(dirs[j],-1);
          face([prev[j],prev[k],row[k],row[j]],c,normal);
        }
      }
      prev=row;
    }
    if(!open)face(prev,profile[profile.length-1][2],n);
  }
  function pipe(a,b,r,c,segments=8,open=false) {
    const v=sub(b,a);
    revolve(a,unit(v),segments,[[0,r,c],[Math.sqrt(dot(v,v)),r,c]],open);
  }
  return {place,turn,P,shadow,face,box,beam,revolve,pipe,select(next){batch=next;}};
}

// Pivot at the top swivel. Local centre = (0,-1.52,0), radius = .38.
// The caller owns both the material and the geometry of the returned mesh.
export function createBag() {
  const parts=new Batch();
  const {place,turn,P,face,box,revolve,pipe}=modeller(parts);
  // Bake the warm rim at its boxing-corner position, then reset the pivot.
  place(6.7,2.86,0,0,()=>{
    revolve([0,0,0],Y,10,[[-.156,.042,ink],[-.139,.067,steel],[-.081,.067,chrome],
      [-.076,.086,ink],[-.03,.086,steel],[0,.055,light]]);
    for(const s of [-1,1])for(const d of [-1,1]){
      pipe([0,-.106,0],[s*.222,-.71,d*.222],.016,light,6);
      box(s*.222,-.714,d*.222,.078,.152,.08,rubber,.017);
      box(s*.222,-.69,d*.264,.037,.036,.012,chrome,.005);
    }
    revolve([0,0,0],Y,20,[
      [-2.37,.251,ink],[-2.348,.324,ink],[-2.303,.365,0x821329],[-2.254,.375,0xd81a28],
      [-2.202,.377,ink],[-2.165,.378,-0xff9120],[-1.758,.38,0xe7202d],
      [-1.314,.38,0xff292f],[-.94,.378,0xe62130],[-.905,.379,-gold],
      [-.84,.379,rubber],[-.755,.365,0xc11126],[-.701,.333,0x8e1826],[-.67,.293,ink]
    ]);
    for(const a of [-.966,.966]){
      place(0,0,0,a,()=>{
        box(0,-1.566,.377,.021,1.235,.008,0x971122);
        for(let i=0;i<8;i++)box(.026,-1.032-.146*i,.379,.014,.052,.009,0xff7146);
      });
    }
    for(const [dz,col] of [[.382,0x9d1122],[.39,-0xffdf43]]){
      const y=-1.52+(col<0?0:-.042);
      const shape=[[-.055,.34],[.219,.34],[.021,.067],[.193,.067],[-.171,-.339],[-.052,-.038],[-.22,-.038]];
      for(const [j,k,l] of [[0,1,2],[0,2,6],[2,5,6],[2,3,5],[3,4,5]]){
        const p=[j,k,l].map(id=>P([shape[id][0],shape[id][1]+y,dz]));
        face(p,col,turn(Z));
      }
    }
  });
  const result=parts.object('Боксёрская груша',coloured());
  result.geometry.translate(-6.7,-2.86,0);
  return result;
}

export function createGym() {
  const root=new T.Group();
  root.name='КАЧКИ • зал на крыше';
  const world=new Batch(), labels=new Batch(), glows=new Batch(), shafts=new Batch();
  const shadows=[];
  const baseMat=coloured();
  const material=(map,options)=>new T.MeshBasicMaterial({map,toneMapped:false,fog:false,...options});
  const {place,turn,P,shadow,box,beam,face,pipe,revolve,select}=modeller(world,shadows);
  function badge(x,y,z,w,h,u,v,s,t) {
    const a=u/1024,b=1-v/768,d=(u+s)/1024,e=1-(v+t)/768;
    labels.face([[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]].map(P),
      null,turn(Z),[a,e,d,e,d,b,a,b]);
  }
  const fullUV=[0,0,1,0,1,1,0,1];
  function halo(x,y,z,w,h,c) {
    glows.face([[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]].map(P),
      c,turn(Z),fullUV,true);
  }
  function shaft(a,b,w0,w1,c) {
    const right=unit(cross(sub(b,a),Z)),x=mul(right,w0/2),y=mul(right,w1/2);
    shafts.face([sub(b,y),add(b,y),add(a,x),sub(a,x)].map(P),c,turn(Z),fullUV,true);
  }


  // A 240° cyclorama places the sun below the high beams instead of outside
  // the camera frustum. The foreground towers move with true parallax.
  const city=new Batch();
  const skyPoint=(u,y)=>[32*sin((u-.5)*4.08),y,-32*cos((u-.5)*4.08)];
  for(let i=0;i<48;i++){
    const a=i/48,b=(i+1)/48;
    const inward=skyPoint((a+b)/2+PI/4.08,0);
    city.face([skyPoint(a,-8),skyPoint(b,-8),skyPoint(b,13.9),skyPoint(a,13.9)],
      null,inward,[a,0,b,0,b,.996,a,.996]);
    city.face([skyPoint(a,13.9),skyPoint(b,13.9),skyPoint(b,34),skyPoint(a,34)],
      null,inward,[a,.996,b,.996,b,1,a,1]);
  }
  root.add(city.object('Золотой час • панорама',material(skyline())));
  const rng=random(8472);
  for(let i=-16;i<=16;i++) {
    const angle=i*.124+.036;
    if(Math.abs(angle)<.155)continue;
    const dist=20+rng()*6, hot=i>0;
    const w=1.17+rng()*1.14, y=.09+rng()*1.95-(Math.abs(angle-.55)<.12?1.53:0);
    const color=hot?0x985e6b:0x527aba, edge=hot?0xd18065:0x599ddd;
    place(dist*sin(angle),0,-dist*cos(angle),-angle,()=>{
      box(0,y*.5-2.5,0,w,y+5,1.3,color);
      box(0,y+.13,0,w*.71,.26,.85,color);
      box(w*.49,y*.5-2,.665,.1,y+4,.04,-edge);
      if(rng()<.24)box(-w*.1,y+.59,0,.066,.98,.08,steel);
      for(let j=0;j<5;j++)if(rng()>.3){
        box(-.04,y-.21-j*.39,.67,w*.64,.09,.04,-(rng()>.52?edge:hot?0xffbe70:0x8edaef));
      }
    });
  }

  // Walls are constructed facing +Z. One set of punched I-beams wraps the
  // corners, with progressively wider windows toward the open end.
  function girder(x,top,accent,heavy) {
    box(x,top/2,0,.30,top,.34,iron);
    box(x,top/2,.196,.39,top,.1,navy);
    box(x-.13,top/2,.26,.048,top,.048,steel);
    box(x+.13,top/2,.26,.048,top,.048,steel);
    box(x,.24,.05,.57,.48,.64,ink,.05);
    box(x,.57,.04,.5,.18,.52,steel,.037);
    box(x,.56,.31,.38,.07,.032,-accent);
    box(x,2.14,.28,.13,2.35,.055,ink);
    box(x,2.14,.314,.048,2.19,.027,-accent);
    halo(x,2.14,.39,.56,2.85,accent);
    if(heavy){
      for(const y of [1.01,3.24,4.75]){
        box(x,y,.286,.38,.15,.074,steel);
        for(const s of [-1,1])box(x+s*.115,y,.341,.061,.061,.05,light,.012);
      }
    }
    shadow(x,.2,.6,.51);
  }
  function windowBay(a,b,accent,count) {
    const w=b-a,x=(a+b)*.5;
    box(x,.47,0,w,.94,.33,navy);
    box(x,.12,.17,w,.24,.15,ink);
    box(x,.84,.185,w,.14,.12,steel);
    box(x,.95,.16,w,.115,.29,ink);
    box(x,1.01,.22,w,.035,.15,light);
    box(x,.77,.24,w,.045,.06,-accent);
    for(let i=1;i<count;i++){
      const tx=a+w*i/count;
      box(tx,4.1,.005,.075,6.32,.128,iron);
      box(tx-.036,4.1,.076,.018,6.35,.024,light);
      box(tx,.48,.184,.076,.55,.09,steel);
    }
    for(const y of [3.65,5.47,7.21]){
      box(x,y,-.015,w,.075,.16,iron);
      box(x,y+.045,.082,w,.023,.045,-(accent===cyan?0x78a9e3:0xf8a061));
    }
    for(const s of [-1,1]){
      const tx=s<0?a:b;
      beam([tx,5.54,.08],[tx-1.42*s,7.06,.08],.2,.19,navy);
    }
    box(x,7.03,.22,w,.34,.31,iron);
    box(x,6.86,.24,w,.068,.36,steel);
    box(x,6.65,.21,w*.7,.067,.14,-accent);
  }
  for(const s of [-1,1]){
    const accent=s<0?cyan:0xff9f33, fill=s<0?blue:orange;
    place(0,0,-9.41,0,()=>{
      for(const [a,b,n] of [[2.66,6.91,3],[6.91,10.36,2]]){
        windowBay(s<0?-b:a,s<0?-a:b,accent,n);
      }
      for(const x of [2.67,6.91,10.25])girder(s*x,7.49,accent,x<8);
      // Team pennants and their chrome suspension bar.
      const x=s*3.48;
      const low=s<0?0x173996:0x9a2422;
      for(const sign of [-1,1]){
        box(x+sign*.504,5.82,.47,.038,2.36,.055,ink);
        box(x+sign*.504,4.72,.47,.136,.18,.12,light);
      }
      pipe([x-.76,4.68,.46],[x+.76,4.68,.46],.046,chrome,8);
      box(x,4.57,.46,1.21,.1,.041,low);
      badge(x,3.58,.494,1.22,2.06,s<0?6:262,340,244,406);
    });
    place(s*10.48,0,-9.37,-s*PI/2,()=>{
      // The final bay continues beside the neutral apron. Otherwise a wide
      // camera in a front corner can see around the end of the side wall.
      for(const [a,b] of [[0,4.47],[4.47,9.12],[9.12,13.72],[13.72,18.16],[18.16,24.9]]){
        windowBay(s<0?-b:a,s<0?-a:b,accent,b===24.9?5:3);
        girder(s*b,7.52,accent,false);
      }
      // Low safety rail and painted kick plates.
      box(s*12.45,.51,.22,24.9,.26,.12,ink);
      box(s*12.45,.51,.296,24.9,.12,.072,-fill);
    });
  }
  // The reinforced rear bay is deliberately lower than a real arena
  // scoreboard so it reads in the shallow downward mobile camera.
  place(0,0,-9.23,0,()=>{
    box(0,3.92,-.13,5.31,7.84,.46,navy);
    box(0,1.49,.12,4.45,3,.18,ink);
    for(let j=0;j<9;j++)box(0,.14+j*.246,.24,4.12,.205,.075,iron);
    box(0,2.42,.27,5.3,.17,.22,steel);
    box(0,3.45,.29,5.27,2,.48,ink,.14);
    box(0,3.45,.556,5.04,1.79,.154,steel,.067);
    box(0,3.45,.64,4.95,1.695,.088,0x0c1937,.035);
    badge(0,3.49,.695,4.88,1.525,0,0,1024,320);
    for(const s of [-1,1]){
      const accent=s<0?cyan:0xffa134;
      box(s*2.15,1.31,.327,.16,2.16,.11,navy);
      box(s*2.15,1.31,.392,.052,2.03,.053,-purple);
      halo(s*2.15,1.45,.48,.62,3.41,purple);
      box(s*1.08,4.282,.698,2.06,.036,.034,-accent);
      box(s*1.3,2.627,.692,1.7,.048,.036,-accent);
      box(s*2.47,3.43,.6,.15,1.14,.24,iron,.033);
      box(s*2.47,3.43,.738,.06,1.03,.05,-accent);
      halo(s*2.43,3.44,.78,.42,1.77,accent);
      beam([s*.07,4.41,0],[s*2.42,6.68,0],.21,.39,steel);
      beam([s*2.42,4.41,0],[s*.07,6.68,0],.21,.39,steel);
      for(let j=0;j<3;j++){
        beam([s*(.12+j*.205),4.56,.23],[s*(.24+j*.205),4.76,.23],.072,.05,-accent);
      }
    }
    box(0,7.01,0,5.36,.29,.43,ink);
  });
  // The shared camera can rise through the roof when the players run to
  // opposite corners. The canopy and its inlaid fixtures have no top faces.
  function soffit(x,z,w,d,y,c) {
    const a=x-w/2,b=x+w/2,u=z-d/2,v=z+d/2;
    face([[a,y,u],[b,y,u],[b,y,v],[a,y,v]],-c,[0,-1,0]);
  }
  soffit(0,.08,21.12,19.43,7.61,ink);
  for(const z of [-8.65,-4.75,-.09,4.58,8.48]){
    if(z< -8)box(0,7.21,z,20.75,.41,.22,navy);
    soffit(0,z,20.73,.26,7.592,navy);
    for(const s of [-1,1]){
      beam([s*10.23,5.41,z],[s*8.51,7.11,z],.24,.2,iron);
      soffit(s*4.78,z,2.34,.42,7.58,steel);
      soffit(s*4.78,z,2.24,.22,7.57,0x96edff);
    }
  }
  // Shafts continue the colour split in the cover art. Depth-tested, soft
  // edged and additive, so passing in front of one never hides the athlete.
  for(const sign of [-1,1]){
    const c=sign>0?0xff9c46:0x3394ff;
    shaft([8.18*sign,5.94,-8.32],[4.36*sign,.025,-4.58],1.28,3.93,c);
    shaft([9.49*sign,5.61,-8.32],[6.12*sign,.025,-4.56],.26,.58,c);
    shaft([10.08*sign,4.93,-2.26],[6.8*sign,.025,1.32],.71,2.28,c);
    shaft([10.08*sign,4.35,1.27],[7.14*sign,.025,4.13],.24,.69,c);
  }
  halo(8.06,2.95,-8.87,4.45,4.47,0xff963a);
  halo(-8.08,3.26,-8.87,4.72,3.91,0x2587eb);
  halo(0,1.43,-7.66,6.08,4.17,0x7600ff);
  // A simple apron in front of the textured floor prevents a visible edge
  // if the camera pulls back to include both players.
  face([[-10.5,0,11.5],[10.5,0,11.5],[27,0,35],[-27,0,35]],-0x101d35,Y);


  // Competition bars use stepped end caps instead of stacked overlapping
  // cylinders: the bands and bevels read even when the handles are foreshortened.
  function barbell(y,z,c,r,plates) {
    pipe([-1.83,y,z],[1.83,y,z],.05,chrome,10);
    for(const s of [-1,1]){
      const ax=mul(X,s),o=[0,y,z];
      revolve(o,ax,10,[[.27,.055,light],[.34,.056,chrome],[.77,.055,steel],[.81,.061,light]]);
      const p=[[1.075,.12,chrome],[1.15,.12,steel],[1.15,r*.91,rubber]];
      let d=1.15;
      for(let j=0;j<plates;j++){
        const step=j===0?.241:.159, rr=r*(1-j*.087);
        p.push([d+.026,rr,iron],[d+.071,rr,rubber],
          [d+.109,rr,-c],[d+step-.019,rr,rubber],[d+step,rr*.915,steel]);
        d+=step;
        if(j<plates-1)p.push([d,rr*.82,rubber]);
      }
      p.push([d+.008,r*.71,rubber],[d+.015,r*.65,-c],
        [d+.027,r*.48,ink],[d+.032,.125,iron],[d+.076,.112,chrome],
        [d+.102,.091,steel],[1.78,.086,chrome],[1.79,.059,steel]);
      revolve(o,ax,12,p);
      box(s*.81,y+.001,z,.053,.11,.11,c);
    }
  }

  function liftingRack(squat) {
    const color=squat?mint:cyan, panel=squat?0x119568:0x086dfa;
    const barY=squat?1.84:1.48;
    const height=squat?2.54:1.99;
    shadow(0,-.17,2.52,1.08,.7);
    shadow(0,.29,1.9,.55,.49);
    for(const s of [-1,1]){
      const x=.94*s;
      shadow(x,0,.39,1.14);
      shadow(x*1.52,.07,.45,.57,.53);
      box(x,.114,-.34,.274,.15,1.71,steel,.023);
      for(const z of [-1.17,.49]) {
        box(x,.094,z,.34,.188,.31,rubber,.025);
        box(x,.15,z+.088,.273,.045,.17,-color);
        shadow(x,z,.37,.31);
      }
      // Tapped uprights and contrasting J hooks.
      box(x,height*.5,-.136,.16,height,.183,light,.016);
      box(x,height*.5,-.027,.1,height-.15,.035,panel);
      box(x,height-.02,-.145,.22,.105,.23,ink,.02);
      box(x,height-.037,-.013,.145,.041,.046,-color);
      box(x,.33,-.14,.238,.37,.234,panel,.023);
      for(let j=0;j<(squat?11:8);j++){
        box(x,.623+j*.151,-.005,.047,.048,.017,ink);
      }
      box(x,barY-.099,.025,.18,.108,.352,iron,.015);
      box(x,barY-.03,.185,.186,.17,.082,panel,.014);
      box(x,barY-.075,.221,.115,.058,.028,-color);
      if(squat){
        box(x,1.35,-1.03,.161,2.46,.17,iron,.018);
        box(x,2.43,-.587,.218,.167,1.16,steel,.025);
        box(x,2.51,-.59,.111,.075,1.07,panel);
        box(x,.816,-.36,.205,.157,1.26,panel,.029);
        box(x,.913,-.36,.153,.06,1.2,ink);
        box(x,.817,.22,.228,.115,.132,-color);
      }else{
        beam([x,.157,-1],[x,1.25,-.139],.1,.139,iron,.014);
      }
    }
    box(0,.231,-.782,1.97,.153,.177,iron,.021);
    if(squat){
      box(0,2.392,-1.008,2.02,.224,.183,iron,.022);
      box(0,2.398,-.904,1.76,.051,.041,-mint);
      pipe([-.93,2.456,-.181],[.93,2.456,-.181],.046,light);
      for(const s of [-1,1]){
        pipe([.243*s,2.456,-.181],[.624*s,2.456,-.181],.061,rubber);
        beam([.62*s,.15,-.38],[.94*s,.727,-.92],.08,.11,steel);
      }
    } else {
      shadow(0,.33,.79,1.33);
      box(0,.185,.29,.21,.23,1.41,steel,.02);
      for(const z of [-.61,.91]){
        box(0,.227,z,.17,.397,.185,steel,.03);
        box(0,.091,z,.701,.164,.196,ink,.031);
        box(0,.117,z,.51,.107,.226,panel,.016);
        shadow(0,z,.54,.24);
      }
      // Blue double cushion with an upholstered lip and a contrasting seam.
      box(0,.419,.257,.581,.114,1.878,ink,.042);
      box(0,.539,-.002,.672,.193,1.307,panel,.074);
      box(0,.539,.941,.672,.193,.496,panel,.068);
      for(const s of [-1,1])box(s*.267,.622,.008,.036,.023,1.123,-cyan);
      box(0,.527,1.187,.315,.056,.025,light);
    }
    barbell(barY,.078,color,squat?.433:.378,squat?3:2);
  }
  place(-5.35,0,-6.24,0,()=>liftingRack(false));
  place( 5.35,0,-6.02,0,()=>liftingRack(true));

  function dumbbell(x,y,z,r,accent,detail) {
    const length=.31, seg=detail?10:8;
    pipe([x,y,z-length],[x,y,z+length],.038,chrome,6,true);
    for(const s of [-1,1]){
      const p=detail?[[.119,.09,light],[.128,r*.88,iron],[.16,r,rubber],
        [.21,r,navy],[.244,r,-accent],[.288,r,rubber],
        [.313,r*.864,steel],[.314,r*.651,rubber],[.325,r*.326,accent],[.347,r*.26,chrome]]:
        [[.117,r*.83,iron],[.142,r,rubber],[.227,r,iron],[.258,r,-accent],[.301,r,rubber],[.318,r*.81,steel],[.32,r*.39,rubber]];
      revolve([x,y,z],mul(Z,s),seg,p);
    }
  }
  function dumbbellTree(rows) {
    const small=rows===1;
    shadow(0,0,2.13,.77);
    for(const s of [-1,1]){
      const x=s*1.25;
      box(x,.078,-.056,.202,.152,small?.846:1.38,ink,.025);
      beam([x,.068,.28],[x,rows*.365,-.304],.106,.12,steel,.015);
      beam([x,.072,-.35],[x,rows*.365,-.304],.115,.102,light);
      box(x,.079,.35,.226,.139,.11,small?gold:blue,.023);
      shadow(x,.03,.223,.62);
    }
    for(let i=0;i<rows;i++){
      const y=(small?.217:.274)+i*.403,z=.159-i*.214;
      const col=small?gold:[cyan,blue,gold][i];
      box(0,y-.006,z,2.67,.092,.519,iron,.026);
      box(0,y+.024,z+.25,2.72,.092,.11,ink,.022);
      box(0,y+.018,z+.306,2.37,.032,.019,-col);
      for(let j=0;j<5;j++){
        const r=(small?.213:.181)-i*.0125-Math.abs(j-2)*.018;
        const tint=small?[0xff8113,gold,0xffd627,gold,0xff8113][j]:col;
        dumbbell((j-2)*.494,y+.045+r,z,r,tint,small);
      }
    }
  }
  // The only furniture between rows stays below knee height.
  place(-5.61,0,-.195,.089,()=>dumbbellTree(1));
  place(-9.24,0,1.67,1.16,()=>dumbbellTree(3));

  function plateTree(s) {
    shadow(0,0,1.28,.72);
    box(0,.087,0,1.38,.157,.29,iron,.037);
    box(0,.951,-.044,.17,1.78,.182,steel,.02);
    for(const dir of [-1,1]){
      box(dir*.541,.086,0,.203,.158,.842,rubber,.026);
      shadow(dir*.541,0,.25,.58);
      beam([dir*.513,.124,-.03],[0,1.708,-.03],.129,.15,light,.017);
    }
    const colors=s<0?[blue,cyan,gold]:[orange,gold,mint];
    // Coloured bumper plates hung by size on the A-frame.
    for(const [x,y,index] of [[-.381,.539,0],[.381,.539,1],[0,1.228,2]]){
      const r=index===2?.292:.36;
      const plate=colors[index];
      revolve([x,y,0],Z,12,[[.062,r*.92,rubber],[.121,r,rubber],
        [.238,r,iron],[.26,r*.879,plate],[.274,r*.809,plate],
        [.274,r*.681,ink],[.284,r*.346,navy],[.305,.084,chrome],[.395,.064,steel]]);
    }
  }
  for(const s of [-1,1]){
    place(s*8.342,0,-6.927,-s*.55,()=>plateTree(s));
  }

  // Boxing corner: red gloves on a low padded kit bench.
  place(5.85,0,-.24,-.159,()=>{
    shadow(0,0,1.51,.624);
    for(const s of [-1,1]){
      box(s*.752,.139,0,.223,.264,.51,steel,.033);
      box(s*.752,.075,0,.303,.136,.688,ink,.03);
      shadow(s*.752,0,.362,.48);
    }
    box(0,.259,0,2.01,.184,.65,ink,.063);
    box(0,.29,0,1.8,.044,.66,-orange);
    box(0,.344,0,1.91,.039,.614,steel);
    for(const s of [-1,1]){
      place(.281*s,.352,-.05,-s*.324,()=>{
        box(0,.175,-.06,.394,.326,.385,0xf4212a,.077);
        box(-.141*s,.114,.037,.172,.181,.254,0xc11427,.06);
        box(0,.121,.182,.34,.236,.21,0x821b32,.042);
        box(0,.121,.202,.354,.24,.122,0xff3535,.04);
        box(0,.139,.285,.216,.111,.023,-gold,.01);
      });
    }
  });
  // Three hand-modelled trophies on a stepped podium. The active punching
  // bag is a separate mesh owned and animated by the game.
  place(9.37,0,1.37,-1.161,()=>{
    shadow(0,0,2.139,.927);
    box(0,.122,0,3.126,.236,.74,ink,.036);
    for(const j of [0,-1,1]){
      const x=j*1.013,h=j===0?.89:j<0?.645:.493;
      const col=j===0?0xffab0b:j<0?0x9dbfe7:0xd8742b;
      const lit=j===0?0xfff284:j<0?0xe5f7ff:0xffae5f;
      const k=j===0?1:.711;
      box(x,(h+.182)*.5,0,.993,h-.182,.74,navy,.046);
      box(x,h,0,.999,.101,.776,steel,.033);
      box(x,h-.087,.374,.913,.048,.035,-col);
      box(x,h-.211,.384,.34,.132,.026,ink,.012);
      for(let d=-1;d<=1;d++)box(x+d*.075,h-.211,.411,.043,.063-.02*Math.abs(d),.028,-lit);
      shadow(x,0,.7,.706);
      place(x,h+.056,0,0,()=>{
        box(0,.056*k,0,.473*k,.107*k,.391*k,ink,.019);
        box(0,.067*k,.2*k,.224*k,.056*k,.023*k,-lit);
        const inner=j===0?0xb86714:j<0?0x506491:0x9b4726;
        revolve([0,0,0],Y,12,[
          [.103*k,.203*k,col],[.153*k,.192*k,lit],[.176*k,.087*k,col],
          [.302*k,.052*k,col],[.378*k,.169*k,lit],[.483*k,.247*k,col],
          [.752*k,.31*k,col],[.779*k,.337*k,lit],[.813*k,.337*k,col],
          [.842*k,.31*k,-lit],[.842*k,.269*k,-lit],
          [.799*k,.265*k,col],[.672*k,.216*k,inner],[.559*k,.134*k,inner]
        ]);
        for(const s of [-1,1]){
          const a=[s*.264*k,.716*k,0],b=[s*.43*k,.726*k,0],c=[s*.398*k,.538*k,0],d=[s*.214*k,.425*k,0];
          pipe(a,b,.037*k,col,6,true);pipe(b,c,.036*k,lit,6,true);pipe(c,d,.037*k,col,6,true);
        }
        halo(0,.68*k,-.21,1.458*k,1.289*k,lit);
        halo(.192*k,.823*k,.192*k,.37*k,.141*k,lit);
      });
    }
  });


  // Vertical rings share a plane so a small set of moving segments can run
  // around the stator using a single transform and no per-frame allocations.
  function segment(x,y,z,inner,outer,start,end,count,color) {
    function at(a,r){return P([x+cos(a)*r,y+sin(a)*r,z]);}
    for(let i=0;i<count;i++){
      const a=start+(end-start)*i/count,b=start+(end-start)*(i+1)/count;
      face([at(a,inner),at(a,outer),at(b,outer),at(b,inner)],color,turn(Z));
    }
  }
  const gateZ=-6.31,gateY=1.38;
  place(0,0,gateZ,0,()=>{
    shadow(0,0,2.38,1.019);
    box(0,.122,0,2.11,.23,.785,ink,.081);
    box(0,.23,.031,1.96,.122,.714,steel,.045);
    box(0,.136,.383,1.73,.091,.073,-purple);
    box(0,.138,.42,1.18,.042,.022,-lilac);
    halo(0,.18,.51,2.47,.412,purple);
    for(const s of [-1,1]){
      const x=1.115*s;
      shadow(x,0,.61,.596);
      box(x,.183,.026,.594,.36,.929,iron,.082);
      beam([x,.234,0],[1.321*s,1.079,0],.387,.53,ink,.049);
      beam([x,.236,.253],[1.291*s,1.024,.253],.118,.052,-purple);
      box(x,.283,.458,.453,.079,.063,-0xdc68ff);
      halo(x,.404,.548,.8,1,purple);
    }
    const o=[0,gateY,0];
    const wall=[[-.225,1.331,ink],[-.117,1.431,iron],[.116,1.431,steel],
      [.19,1.36,navy],[.199,1.239,ink],[.241,1.224,-purple],[.243,1.168,iron],
      [.217,1.116,steel],[.209,1.084,-lilac],[.046,1.059,-purple]];
    revolve(o,Z,16,wall,true);
    // The matte is inscribed in the inner metal rim.
    badge(0,gateY,.032,2.222,2.222,558,330,420,420);
    for(let j=0;j<12;j++){
      const a=j*PI/6+PI/12;
      segment(0,gateY,.256,1.247,1.333,a-.198,a+.198,3,j%3?steel:light);
      segment(0,gateY,.26,1.269,1.305,a-.15,a+.15,3,j%3?-purple:-lilac);
      if(j%3===0)halo(1.33*cos(a),gateY+1.33*sin(a),.28,.6,.62,purple);
    }
    halo(0,gateY,.105,2.41,2.41,0x861aea);
  });
  const rotorParts=new Batch();select(rotorParts);
  for(let i=0;i<3;i++){
    const a=TAU*i/3;
    segment(0,0,.266,1.161,1.21,a,a+1.1,10,-0x8c27ff);
    segment(0,0,.269,1.155,1.214,a+.81,a+1.11,4,-lilac);
    segment(0,0,.26,.922,.95,-a-.04,-a+1.25,10,-0xeb76ff);
    for(let k=0;k<3;k++){
      const b=a+1.27+k*.147;
      segment(0,0,.266,1.159,1.201,b,b+.084,2,-lilac);
    }
  }
  // Opposed swooping arrows suggest a fresh cycle without another text label.
  for(const s of [0,PI]){
    segment(0,0,.282,.626,.702,s+.063,s+2.337,16,-lilac);
    const pt=(a,r)=>[r*cos(a+s),r*sin(a+s),.283];
    face([pt(2.284,.828),pt(2.284,.50),pt(2.69,.67)],-0xffefff,Z);
  }
  const rotor=rotorParts.object('Возрождение • кольца',baseMat);
  rotor.position.set(0,gateY,gateZ);root.add(rotor);
  const gemParts=new Batch();select(gemParts);
  for(let j=0;j<6;j++){
    const a=j*TAU/6,b=a+TAU/6;
    const ring1=[.297*cos(a),0,.297*sin(a)],ring2=[.297*cos(b),0,.297*sin(b)];
    const direction=[cos(a+.49),0,sin(a+.49)];
    face([[0,.473,0],ring1,ring2],-[0xffffcc,0xffcb37,0xffec6a][j%3],direction);
    face([[0,-.477,0],ring1,ring2],-[0xff9f11,0xff6314,0xffbf22][j%3],direction);
  }
  const gem=gemParts.object('Янтарный кристалл',baseMat);
  gem.position.set(0,gateY,gateZ+.48);root.add(gem);
  select(world);

  // Pack the fixed parts into one coloured draw, one ground draw and a
  // single decal sheet. No transparent labels are drawn over the avatar.
  root.add(world.object('Арена • сталь и инвентарь',baseMat));
  const court=new Batch();
  court.face([[-10.5,0,11.5],[10.5,0,11.5],[10.5,0,-9.5],[-10.5,0,-9.5]],null,Y,fullUV);
  root.add(court.object('Резиновое покрытие',material(flooring(shadows))));
  const signs=labels.object('Вывеска и флаги',material(emblems(),{
    transparent:true,alphaTest:.016,depthWrite:false
  }));
  signs.renderOrder=1;root.add(signs);
  const bloom=paint(128,128,g=>glow(g,64,64,64,64,'#ffffff'));
  const addon=(map,opacity)=>material(map,{
    blending:T.AdditiveBlending,vertexColors:true,transparent:true,
    depthWrite:false,opacity
  });
  const accents=glows.object('Неон',addon(bloom,.282));
  accents.renderOrder=2;
  root.add(accents);
  const beamTexture=paint(128,128,(g,w,h)=>{
    const alpha=gradient(g,0,0,w,0,'#ffffff00','#ffffff67','#ffffffca','#ffffff6f','#ffffff00');
    g.fillStyle=alpha;g.fillRect(0,0,w,h);
    g.globalCompositeOperation='destination-in';
    g.fillStyle=gradient(g,0,0,0,h,'#ffffff00','#ffffffff','#ffffffb0','#ffffff5f','#ffffff00');
    g.fillRect(0,0,w,h);
  });
  const rays=shafts.object('Лучи в окнах',addon(beamTexture,.164));
  rays.renderOrder=3;root.add(rays);
  const sparks=new Batch();
  for(let i=0;i<73;i++){
    const s=i%2?1:-1, t=rng(),h=.47+rng()*3.52;
    const x=s*(4.04+t*3.86),z=-7.583+rng()*3.9;
    const d=.007+rng()*.021;
    const quad=[[x-d,h,z],[x,h-d*1.52,z],[x+d,h,z],[x,h+d*1.52,z]];
    sparks.face(quad,s>0?0xffd26e:0x8ae6ff,Z,null,true);
  }
  const dust=sparks.object('Пылинки в свете',addon(null,.66));
  dust.renderOrder=4;root.add(dust);

  function update(t) {
    rotor.rotation.z=t*.51;
    gem.rotation.y=t*1.17;
    gem.position.y=gateY+.051*sin(t*2.7);
    dust.position.y=.158*sin(.73*t);
    dust.position.x=.062*cos(.66*t);
    dust.material.opacity=.55+.19*sin(2.05*t);
    accents.material.opacity=.269+.047*sin(2.69*t);
  }
  function dispose() {
    const materials=new Set();
    root.traverse(o=>{
      if(!o.isMesh)return;
      o.geometry.dispose();
      materials.add(o.material);
    });
    for(const mat of materials){
      if(mat.map)mat.map.dispose();
      mat.dispose();
    }
    root.clear();
    root.removeFromParent();
  }
  return {root,update,dispose};
}
