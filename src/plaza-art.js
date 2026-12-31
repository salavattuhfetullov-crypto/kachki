import {T,PI,TAU,sin,cos,X,Y,Z,ink,rubber,navy,steel,iron,light,chrome,blue,cyan,orange,gold,mint,purple,lilac,
  random,paint,gradient,glow,poly,disk,arc,bar,bolt,kit,plane,release,themes,hex,clamp} from './plaza-forms.js';

// Procedural, seamless 360° skyline, bright around the horizon. Its lower
// half carries the cloud sea visible through the gaps between districts.
export function atmosphere(scene,world) {
  const b=themes[world],haze=hex(b[6]),light=hex(b[3]);
  const dark=[3,5,7].includes(world);
  scene.background=new T.Color(b[6]);
  scene.fog=new T.Fog(b[6],32,150);
  const hemisphere=new T.HemisphereLight(0xfffcfa,0xb0c3ed,1.97);
  const sun=new T.DirectionalLight(world===7?0xffebce:0xfff0d7,2.1);
  const rim=new T.DirectionalLight(0x86dfff,2.15);
  const back=new T.DirectionalLight(0xffb766,1.12);
  sun.position.set(-5.3,9,-3.3);
  rim.position.set(6,4,4);
  back.position.set(7,3,-7);
  const sky=paint(2048,768,(g,w,h)=>{
    const rand=random(97531+world);
    g.fillStyle=gradient(g,0,0,0,h*.57,hex(b[7]),hex(b[7]),hex(b[7]),haze);
    g.fillRect(0,0,w,h);
    g.fillStyle=gradient(g,0,385,0,h,haze,hex(b[5]),hex(b[1]));
    g.fillRect(0,385,w,h);
    if(dark)for(let i=0;i<320;i++)disk(g,w*rand(),rand()*321,rand()*1.23,'#ffffffcd');
    const sx=925,sy=301;
    glow(g,sx,sy,220,128,world===4?'#ff8b23':'#fffce9',.7);
    glow(g,sx,sy,73,71,'#fff9c9');
    g.save();g.translate(sx,sy);g.scale(.748,1);
    disk(g,0,0,world===7?30:22,'#fffde4');
    if(world===7)disk(g,-12,-8,26,'#524992');
    g.restore();
    // Rolled painterly clouds in a few broad graphic layers.
    for(let i=0;i<68;i++){
      const x=rand()*w,y=166+rand()*218,len=22+rand()*81;
      if(x<len||x>w-len||(Math.abs(x-sx)<54&&Math.abs(y-sy)<32))continue;
      g.save();g.translate(x,y);g.scale(len,len*(.11+rand()*.21));
      const shape=[-1,.04,-.82,-.24,-.26,-.37,.02,-.8,.26,-.8,.57,-.3,.73,-.3,1,.05,.4,.18,-.34,.23];
      g.globalAlpha=.54+rand()*.36;
      poly(g,shape,dark?'#dfd0ff':'#fffefd');
      g.translate(-.02,.191);g.scale(.875,.86);
      poly(g,shape,dark?hex(b[7]):haze);
      g.restore();
    }
    for(let band=0;band<3;band++){
      let x=-12;
      while(x<w){
        let bw=11+rand()*25+band*7,y=352+band*16+rand()*28-(rand()<.25?23+rand()*27:0);
        const c=hex(b[band]), shade=hex(b[0]);
        g.globalAlpha=.19+.13*band;
        if(world===0||world===1||world===3||world===5){
          g.fillStyle=c;g.fillRect(x,y,bw,516-y);
          if(rand()<.74)g.fillRect(x+bw*.21,y-bw*.16,bw*.55,bw*.22);
          if(rand()<.25)g.fillRect(x+bw*.43,y-bw*.73,1.56,bw*.68);
          g.fillStyle=shade;g.fillRect(x+(x<sx?0:.73*bw),y,bw*.27,520-y);
          g.fillStyle=light;g.fillRect(x+(x<sx?bw-1:0),y,.85,518-y);
          for(let row=1;row<=10;row++)if(rand()>.36)g.fillRect(x+bw*.29,y+row*6,bw*(rand()<.46?.57:.25),1.81);
        }else{
          const pt=[x-20,490,x+bw*.43,y,x+bw*.67,y+1,x+bw+18,490];
          poly(g,pt,c);
          poly(g,[x+bw*.43,y,x+bw*.67,y+1,x+bw+18,490,x+.3*bw,490],shade);
        }
        g.globalAlpha=1;x+=Math.max(3,bw+rand()*2-2);
      }
    }
    g.fillStyle=gradient(g,0,389,0,584,haze+'00',haze,haze);
    g.fillRect(0,389,w,h-389);
  });
  const mat=new T.MeshBasicMaterial({map:sky,side:T.BackSide,depthWrite:false,fog:false,toneMapped:false});
  const globe=new T.Mesh(new T.SphereGeometry(160,48,20),mat);
  globe.rotation.y=-PI/2; // longitude zero faces the first gate
  globe.name='Купол горизонта';globe.renderOrder=-30;globe.frustumCulled=false;
  globe.onBeforeRender=(renderer,scene,camera)=>{
    const e=camera.matrixWorld.elements, radius=Math.min(173,camera.far*.88);
    globe.scale.setScalar(radius/160);
    globe.matrixWorld.makeRotationY(-PI/2).scale(globe.scale).setPosition(e[12],e[13],e[14]);
  };
  const group=new T.Group();
  group.add(globe,sun,rim,hemisphere,back);
  return group;
}

function text(g,msg,x,y,H,W,fill='#ffffff',shade='#0d2554'){
  g.save();g.translate(x,y);
  g.textAlign='center';g.textBaseline='middle';
  g.font='900 '+H+'px "Russo One", Arial, sans-serif';
  g.lineJoin='round';
  g.strokeStyle=shade;g.lineWidth=.117*H;
  g.strokeText(msg,0,.062*H,W);
  g.fillStyle=shade;g.fillText(msg,0,.062*H,W);
  g.lineWidth=.028*H;g.strokeStyle=fill;
  g.strokeText(msg,0,0,W);
  g.fillStyle=fill;g.fillText(msg,0,0,W);
  g.restore();
}
export function board(word,tone='blue'){
  const c=tone==='blue'?'#19e5ff':tone==='red'?'#ffb341':'#ffce40';
  return paint(768,192,(g,w,h)=>{
    const bg=tone==='blue'?['#247eff','#1542b3','#042169']:tone==='red'?['#dd552a','#912842','#411645']:['#7c39cf','#412b94','#172360'];
    g.fillStyle=gradient(g,0,0,0,h,...bg);g.fillRect(0,0,w,h);
    const rand=random(717);
    for(let i=0;i<38;i++){
      const x=rand()*w,y=rand()*h;
      poly(g,[x,y,x+12,y+10,x+22,y,x+12,y-10],'#ffffff11');
    }
    bar(g,0,3,w,3,7,c);
    bar(g,0,186,w,186,7,c);
    if(word==='ЯЙЦА'){
      for(const sign of [-1,1]){
        g.save();g.translate(w/2+sign*306,98);
        poly(g,[0,-53,24,-35,35,-1,33,23,20,43,-17,43,-31,30,-36,-1,-24,-36],gradient(g,0,-53,0,43,'#fff194','#ffc40f','#ef7a14'));
        poly(g,[-32,-11,-13,4,1,-11,15,3,34,-13,35,3,15,20,0,7,-14,20,-35,5],'#fffae1');
        disk(g,-11,-29,5,'#fffce1');
        g.restore();
      }
    }else{
      for(const x of [49,719])bolt(g,x,94,83,'#ffb414','#fff09a');
    }
    text(g,word,w/2,104,word==='ЯЙЦА'?139:117,word==='ЯЙЦА'?505:606);
  });
}
const jersey=['Синий','Рыжий','Лайм'],stripe=['#4aafff','#ff7841','#8af84f'];
function scoreLabel(n){
  if(n<1000000)return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  const i=n>=1e12?3:n>=1e9?2:1,scale=10**(3+3*i);
  return String(Math.round(n*10/scale)/10).replace('.',',')+['',' млн',' млрд',' трлн'][i];
}
function drawScores(g,w,h,rows){
  g.fillStyle=gradient(g,0,0,0,h,'#4e298b','#1c2674','#101849');
  g.fillRect(0,0,w,h);
  text(g,'РЕКОРДЫ',256,57,65,427);
  text(g,'ИГРОК',183,118,26,135,'#dcd7ff');
  text(g,'СИЛА',390,118,26,158,'#ffe87d');
  for(let i=0;i<3;i++){
    const y=197+i*117,col=['#ffda34','#bef6ff','#fa9557'][i];
    g.fillStyle='#06193caa';g.fillRect(22,y-45,468,94);
    disk(g,66,y,28,col);
    text(g,String(i+1),66,y+1,36,39);
    if(rows[i]){
      const {id,best}=rows[i];
      g.fillStyle=stripe[id];g.fillRect(105,y-29,9,58);
      text(g,jersey[id],198,y+1,39,144);
      text(g,scoreLabel(best),386,y+1,39,183,col);
    }else{
      text(g,'—',198,y+1,34,72,'#848ac2');
      text(g,'—',386,y+1,34,72,'#848ac2');
    }
  }
}
export function records(){
  const texture=paint(512,512,(g,w,h)=>drawScores(g,w,h,[]));
  let signature='',next=-10;
  function refresh(t,p,players){
    // Use only the actors the game has already made visible in this world.
    // Avoid uploading a new 1 MiB texture every frame or on unchanged scores.
    if(t<next&&next-t<1)return;
    const rows=[];
    for(const a of players??[p]){
      if(!a||!Number.isInteger(a.id)||a.id<0||a.id>2)continue;
      const best=Math.floor(Math.max(Number(a.best)||0,Number(a.power)||0));
      if(Number.isFinite(best))rows.push({id:a.id,best});
    }
    if(!rows.length&&!signature)return;
    next=t+.675;
    rows.sort((a,b)=>b.best-a.best||a.id-b.id);
    const key=rows.map(({id,best})=>id+'='+best).join('/');
    if(signature===key)return;
    signature=key;
    drawScores(texture.image.getContext('2d'),512,512,rows);
    texture.needsUpdate=true;
  }
  return {texture,refresh};
}
export function beltTexture(c){
  return paint(256,384,(g,w,h)=>{
    g.fillStyle=gradient(g,0,0,w,0,'#1a2e47','#3a4e65','#192d4a');
    g.fillRect(0,0,w,h);
    for(let i=0;i<16;i++){
      bar(g,0,i*24,w,i*24,3,'#112136');
      bar(g,0,i*24+3,w,i*24+3,1,'#93b7d2');
    }
    for(let i=0;i<3;i++){
      const y=70+i*128;
      poly(g,[66,y,128,y-38,190,y,190,y+18,128,y-20,66,y+18],hex(c));
    }
    for(const x of [8,237])for(let i=0;i<8;i++){
      g.fillStyle=i%2?'#ffffff':hex(c);
      g.fillRect(x,i*48+9,11,30);
    }
  });
}

// The hub is a single tiled floor. Paint both the bevels and ambient
// occlusion once; all movement and all pads share an exact y=0 reference.
export function paving(world,shadows){
  const b=themes[world],rand=random(410);
  const tex=paint(1536,1120,(g,w,h)=>{
    g.scale(32,32);g.translate(24,12);
    g.fillStyle=gradient(g,0,-12,0,23,hex(b[0]),'#4584b0','#577baf');
    g.fillRect(-24,-12,48,35);
    glow(g,0,2,23,21,'#73dbff',.71);
    for(let i=-16;i<16;i++)for(let j=-8;j<16;j++){
      const x=i*1.5,z=j*1.5;
      g.fillStyle=rand()<.5?'#21447f1a':'#d0ecff14';g.fillRect(x,z,1.5,1.5);
      bar(g,x,z,x+1.5,z,.04,'#18325a6b');bar(g,x,z,x,z+1.5,.04,'#18325a6b');
      bar(g,x,z+.044,x+1.5,z+.044,.026,'#e1faff6a');
      g.save();g.translate(x+.75,z+.75);g.rotate(PI/4);
      g.strokeStyle='#d9faff26';g.lineWidth=.024;g.strokeRect(-.30,-.30,.60,.60);g.restore();
    }
    // Broad inlaid paths remain legible as the camera tilts up.
    for(const s of [-1,1]){
      g.save();g.scale(s,1);
      bar(g,0,4.51,22,4.51,1.58,'#b2d8e995');
      bar(g,0,4.51,22,4.51,.118,'#edfaffcb');
      for(const z of [-8.75,16.75]){
        bar(g,7.36,z,18.3,z,.103,'#b9edff');
        for(let i=0;i<7;i++)bar(g,9+.6*i,z+.04,9.37+.6*i,z+.38,.145,'#1c417a8c');
      }
      bar(g,5.08,-12,5.08,0,.17,'#edffff');
      bar(g,5.38,-12,5.38,0,.046,'#e2ffff');
      g.restore();
    }
    g.save();g.translate(0,4);
    glow(g,0,.23,10.81,10.94,'#132652',.88);
    disk(g,0,.081,10.05,'#142d5c');
    disk(g,0,0,10,'#233d60');
    arc(g,9.87,0,TAU,.066,'#8dc1df');
    for(let i=0;i<48;i++){
      g.rotate(TAU/48);bar(g,9.43,0,9.99,0,.046,'#102748');
      if(i%3===0)disk(g,9.693,.29,.068,'#83adc7');
    }
    disk(g,0,0,9.41,'#233e6a');
    arc(g,9.18,0,TAU,.478,'#fec819');
    arc(g,9.13,0,TAU,.295,'#fff846');
    arc(g,8.969,0,TAU,.061,'#ffffb9');
    g.save();
    g.beginPath();g.arc(0,0,8.887,0,TAU);g.clip();
    g.fillStyle=gradient(g,0,-9,0,9,'#94aec4','#839bb4','#617d9e');
    g.fillRect(-9,-9,18,18);
    g.rotate(.20);
    for(let j=-11;j<=11;j++)for(let i=-12;i<=12;i++){
      const x=i*1.147+(j%2?.574:0),z=j*.969;
      g.fillStyle=rand()<.42?'#4665872b':'#d5e7ff1e';
      g.fillRect(x,z,1.147,.969);
      bar(g,x,z,x+1.147,z,.035,'#2d486597');bar(g,x,z,x,z+.969,.033,'#2d486588');
      bar(g,x,z+.036,x+1.147,z+.036,.025,'#ebf3ff78');
      if(rand()<.13)bar(g,x+.13,z+.16,x+.23,z+.13,.023,'#51709760');
    }
    g.restore();
    arc(g,8.713,0,TAU,.071,'#29447290');
    arc(g,8.496,0,TAU,.031,'#edf8ff70');
    arc(g,3.988,0,TAU,.064,'#395a7f62');
    arc(g,4.105,0,TAU,.037,'#e3f7ff6b');
    for(let i=0;i<8;i++){
      g.rotate(PI/4);
      poly(g,[-.29,-8.512,0,-8.181,.29,-8.512,.13,-8.512,0,-8.374,-.13,-8.512],'#fffab7');
    }
    bolt(g,0,0,3.5,'#3b5f7c4c','#ebf5ff4d');
    g.restore();
    // Directional gilded apron at the gate. The track is a separate mesh.
    for(let i=0;i<2;i++){
      const z=-9.89+i*.804;
      poly(g,[-.879,z+.221,0,z-.245,.879,z+.221,.879,z+.506,0,z+.073,-.879,z+.506],'#ffffcb');
    }
    for(const [x,z,r,d,angle,alpha] of shadows){
      g.save();g.translate(x,z);g.rotate(angle);
      glow(g,.088,.15,r*1.13,d*1.21,'#10214f',alpha*.71);
      glow(g,0,0,r*.845,d*.754,'#111831',alpha*.82);
      g.restore();
    }
    g.setTransform(1,0,0,1,0,0);
    const pat=document.createElement('canvas');pat.width=pat.height=128;
    const px=pat.getContext('2d'),im=px.createImageData(128,128);
    for(let i=0;i<im.data.length;i+=4){
      const v=rand()<.5?0:255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=rand()*12;
    }
    px.putImageData(im,0,0);g.fillStyle=g.createPattern(pat,'repeat');g.fillRect(0,0,w,h);
  });
  tex.anisotropy=4;return tex;
}
