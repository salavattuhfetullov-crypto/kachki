import * as T from '../vendor/three.module.min.js';

// All motion is sampled from the caller's timeline, including seeks and replays.
export function createRelic() {
  const root = new T.Group();
  root.name = 'Кузня семи печатей';
  const {sin,cos,PI,max,min,pow} = Math, tau=2*PI;
  const sat=x=>min(1,max(0,Number(x)||0)), mix=(a,b,u)=>a+(b-a)*u;
  function smooth(a,b,x){const k=sat((x-a)/(b-a));return k*k*(3-2*k)}
  let seed=18713;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const gold=0xffbd3f, white=0xfff5bf, dark=0x171731, steel=0x546189;
  const colors=[0x4fffe3,0x538fff,0xbe7cff,0xff8847,0x85ff69,0xff56ce,0x5ceaff];
  const geometry=new Set(), materials=new Set();
  function material(glow=false,params={}) {
    const m=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,
      ...(glow?{transparent:true,blending:T.AdditiveBlending,depthWrite:false,forceSinglePass:true}:{}),...params});
    materials.add(m);return m;
  }
  const solid=material(), magic=material(true), flash=material(true), corona=material(true);
  function group(parent){const g=new T.Group();parent.add(g);return g}
  const batch=()=>({p:[],c:[]});
  const col=new T.Color();
  function tri(b,a,d,e,h,k=1){
    b.p.push(...a,...d,...e);col.setHex(h).multiplyScalar(k);
    for(let i=0;i<3;i++)b.c.push(col.r,col.g,col.b)
  }
  function quad(b,a,d,e,f,h,k=1){tri(b,a,d,e,h,k);tri(b,a,e,f,h,k)}
  function mesh(b,parent=root,mat=solid){
    const g=new T.BufferGeometry();geometry.add(g);
    g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));
    g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));
    const obj=new T.Mesh(g,mat);parent.add(obj);return obj
  }
  // Polygon sweeps with painted facets. Cross sections can flare at each shoulder.
  function turn(b,rows,n=10){
    const point=([y,x,z],i)=>[sin((i+.5)*tau/n)*x,y,cos((i+.5)*tau/n)*(z??x)];
    for(let j=1;j<rows.length;j++)for(let i=0;i<n;i++){
      const lo=rows[j-1],hi=rows[j],t=(i+1)*tau/n;
      quad(b,point(lo,i),point(lo,i+1),point(hi,i+1),point(hi,i),hi[3],.65+.35*cos(t+.69))
    }
  }
  // Bevelled outline extruded along local Z.
  function plate(b,xy,z,depth,edge,face,bevel=.82){
    for(let j=0;j<xy.length;j++){
      const a=xy[j],d=xy[(j+1)%xy.length],u=z+depth;
      const A=[a[0],a[1],z],D=[d[0],d[1],z],P=[a[0]*bevel,a[1]*bevel,u],Q=[d[0]*bevel,d[1]*bevel,u];
      quad(b,A,D,Q,P,edge,d[0]<a[0]?1:.54);
      tri(b,P,Q,[0,0,u],face)
    }
  }
  function stroke(b,path,width,h,z=0){
    for(let j=1;j<path.length;j++){
      const [x,y,v=z]=path[j-1],[u,w,f=z]=path[j],dx=u-x,dy=w-y;
      const scale=width*.5/(Math.hypot(dx,dy)||1),p=dy*scale,q=-dx*scale;
      quad(b,[x+p,y+q,v],[u+p,w+q,f],[u-p,w-q,f],[x-p,y-q,v],h)
    }
  }
  const glyphs=[
    [[-.55,.74],[.45,.29],[-.44,-.23],[.5,-.75]],
    [[0,-.8],[-.6,-.2],[-.6,.64],[0,.24],[.6,.64],[.6,-.2],[0,-.8],[0,.24]],
    [[-.74,-.1],[-.45,.28],[-.2,-.55],[.23,.7],[.44,-.07],[.72,.24]],
    [[-.61,-.58],[0,.76],[.61,-.58],[0,-.18],[-.61,-.58]],
    [[0,.77],[-.6,.16],[-.31,-.58],[.45,-.58],[.58,.26],[-.56,.16],[.45,-.58]],
    [[.2,.71],[-.42,.71],[-.6,-.2],[.16,-.25],[.16,.22],[-.18,.22],[-.18,-.72],[.58,-.72],[.58,.16]],
    [[.1,.82],[-.54,.02],[.36,.1],[-.18,-.79]],
    [[0,-.85],[0,.76],[.47,.24],[0,-.08],[-.47,.24],[0,.76],[0,-.27],[.71,.19],[0,-.27],[-.71,.19]]
  ];
  const diamond=[[0,.177],[-.142,0],[0,-.177],[.142,0]];
  const hammer=group(root),head=batch();
  hammer.name='Грозовой ключ';
  // Split anvil jaws flanking a suspended core, crowned by a wrapped grip.
  const contour=[[-.33,-.184],[.33,-.184],[.452,-.089],[.452,.092],[.291,.195],[-.291,.195],[-.452,.092],[-.452,-.089]];
  for(const s of [-1,1]){
    const face=batch();
    plate(face,contour,0,.136,steel,0x26314f,.95);
    plate(face,contour,.136,.04,0xaed5ff,0x344068,.82);
    for(const k of [-1,1]){
      const jaw=[[.26,-.161],[.382,-.224],[.489,-.147],[.489,.149],[.379,.224],[.26,.158],[.316,0]].map(([x,y])=>[x*k,y]);
      const origin=.396*k;
      const block=batch();
      plate(block,jaw.map(([x,y])=>[x-origin,y]),0,.186,0x56628e,0x9caee0,.926);
      plate(block,jaw.map(([x,y])=>[x-origin,y]),.186,.027,0xffd669,0x37436c,.737);
      stroke(block,[[-.024*k,.101],[.031*k,0],[-.024*k,-.101]],.024,white,.216);
      for(let j=0;j<block.p.length;j+=3)block.p[j]+=origin;
      face.p.push(...block.p);face.c.push(...block.c);
      stroke(face,[[k*.115,.041],[k*.201,.086],[k*.25,.072]],.021,gold,.179);
      stroke(face,[[k*.115,-.041],[k*.201,-.086],[k*.25,-.072]],.018,0x73edff,.179)
    }
    plate(face,diamond,.178,.035,gold,dark,.78);
    for(let j=0;j<face.p.length;j+=3){face.p[j]*=s;face.p[j+2]*=s}
    head.p.push(...face.p);head.c.push(...face.c)
  }
  turn(head,[[.15,.072],[.212,.13,.13,steel],[.25,.126,.126,gold],[.29,.072,.072,0x9c6736],[.326,.056,.056,white],[.837,.056,.056,0x372744],[.85,.074,.074,gold],[.89,.085,.085,steel],[.947,.054,.054,0xffd969],[.979,0,0,white]],12);
  for(let i=0;i<9;i++){
    const y=.326+i*.055;
    turn(head,[[y,.055],[y+.009,.062,.062,i%3===0?gold:0x9a5771],[y+.045,.061,.061,0x623b5b],[y+.054,.055,.055,0x251d3d]],10)
  }
  mesh(head,hammer);
  const heart=batch();
  stroke(heart,glyphs[6].map(([x,y])=>[x*.103,y*.128]),.027,0x9ffaff,.218);
  mesh(heart,hammer,magic);
  const shards=[],N=7,points=[];
  for(let j=0;j<N;j++){
    const a=(j-.5)*tau/N+.15*(rand()-.5),r=.95+rand()*.1;
    points.push([[sin(a)*.69*r,.015,cos(a)*.51*r],[sin(a)*.83*r,.22+rand()*.09,cos(a)*.61*r],[sin(a)*.61*r,.54+rand()*.104,cos(a)*.446*r],[sin(a)*.32,.69+rand()*.06,cos(a)*.268]])
  }
  const shadow=batch(),cracks=batch();
  for(let j=0;j<N;j++){
    const a=j*tau/N,l=points[j],r=points[(j+1)%N],b=batch(),m=[sin(a)*.79,.402,cos(a)*.597],o=[0,.708,0],p=[0,.014,0];
    const tone=[0x586483,0x394263,0x576986,0x464d73,0x506286,0x525678,0x3e527b][j];
    const side=.74+.25*cos(a+.72);
    for(let k=0;k<3;k++){
      tri(b,l[k],l[k+1],o,0x24253e,.8);
      tri(b,r[k],r[k+1],o,0x2d3353,.75)
    }
    tri(b,p,l[0],o,0x29233e);tri(b,p,r[0],o,0x252641);
    quad(b,l[0],r[0],r[1],l[1],0x262b48,side);
    tri(b,l[1],r[1],m,tone,side*.73);tri(b,l[1],l[2],m,tone,side);
    tri(b,r[1],r[2],m,0x404963,side);tri(b,l[2],r[2],m,tone,side*1.08);
    tri(b,l[2],l[3],r[3],0x757fa1,side);
    tri(b,l[2],r[2],r[3],0x8c99bb,side*.95);
    tri(b,l[3],r[3],o,0xb0bde0,side);
    tri(b,p,l[0],r[0],0x171b35);
    const line=[o,...l.slice().reverse()],dx=.009*cos(a-.45),dz=-.009*sin(a-.45);
    for(let k=1;k<line.length;k++){
      const edge=(u,h)=>[u[0]*1.01+dx*h,u[1]+.006,u[2]*1.01+dz*h];
      quad(cracks,edge(line[k-1],-1),edge(line[k-1],1),edge(line[k],1),edge(line[k],-1),0x6ab9ff)
    }
    const piece=mesh(b);piece.name='Скол '+(j+1);
    shards.push(piece)
  }
  const split=mesh(cracks,root,magic);
  // The light inside the geode is exposed as the facets move apart.
  const rays=batch();
  for(let i=0;i<15;i++){
    const a=tau*i/15,x=sin(a),z=cos(a),len=.53+.42*sin(i*7.9)**2;
    const rim=[x*.18,.38,z*.18];
    tri(rays,rim,[x*.69-z*.16,len+.17,z*.69+x*.16],[x*.69+z*.16,len+.17,z*.69-x*.16],i%3?0xffbe41:0x79eaff);
    rays.c.fill(0,rays.c.length-6);
    tri(rays,[0,.09,0],[x*.41-z*.12,.7,z*.41+x*.12],[x*.41+z*.12,.7,z*.41-x*.12],0xffe083);
    rays.c.fill(0,rays.c.length-6);
  }
  const core=mesh(rays,root,material(true));
  for(let j=0;j<32;j++){
    const u=j*tau/32,v=(j+1)*tau/32;
    tri(shadow,[0,.005,0],[.935*sin(u),.005,.68*cos(u)],[.935*sin(v),.005,.68*cos(v)],0x101023)
  }
  mesh(shadow,root,material(false,{transparent:true,opacity:.49,depthWrite:false,forceSinglePass:true}));
  const sigils=[];
  const shape=Array.from({length:6},(_,i)=>[sin(i*tau/6),cos(i*tau/6)]);
  for(let i=0;i<8;i++){
    const ring=batch(),ink=batch(),halo=batch(),g=group(root),h=colors[i]??gold;
    g.name='Печать '+(i+1);
    plate(ring,shape,-.096,.18,i===7?gold:0x7986a9,0x151d38,.875);
    stroke(ring,glyphs[i],.14,0x374b69,.09);
    stroke(ink,glyphs[i],.157,i===7?white:h,.107);
    for(let k=0;k<6;k++){
      const A=shape[k],B=shape[(k+1)%6];
      stroke(ink,[A,B],.079,h,.105);
      tri(halo,[0,0,.113],[A[0]*1.65,A[1]*1.65,.113],[B[0]*1.65,B[1]*1.65,.113],h);
      halo.c.fill(0,halo.c.length-6)
    }
    mesh(ring,g);mesh(ink,g,magic);mesh(halo,g,corona);
    sigils.push(g)
  }
  // Light tree with forks tapering toward the crown. Reveal travels up the trunk.
  const tree=batch();
  function branch(x,y,angle,n,len,w){
    const u=x+len*sin(angle),v=y+len*cos(angle);
    const d=w*sin(angle),c=w*cos(angle);
    quad(tree,[x-c,y+d,0],[x+c,y-d,0],[u+c*.6,v-d*.6,0],[u-c*.6,v+d*.6,0],n<3?0xffcd5a:0xfff0a2);
    if(n>0){
      branch(u,v,angle*.69+rand()*.45-.225,n-1,len*.79,w*.72);
      branch(u,v,angle*.76+(rand()<.5?1:-1)*(.51+rand()*.44),n-1,len*.69,w*.58)
    }else{
      quad(tree,[u-.032,v,0],[u,v+.096,0],[u+.032,v,0],[u,v-.052,0],white)
    }
  }
  for(const a of [-1.23,-.76,-.28,.19,.66,1.15])branch(0,0,a,5,.79,.048);
  const canopy=mesh(tree,root,corona);
  canopy.position.set(0,1.11,-1.34);
  const arcs=[];
  for(let k=0;k<3;k++){
    const b=batch();
    for(let j=0;j<4;j++){
      const seg=[],x=(j-1.5)*.51;
      for(let v=0;v<=15;v++)seg.push([(x*1.72+(rand()-.5)*.87)*v/15,v*.31,-.02-v*.043]);
      stroke(b,seg,.067,0x196cfd);stroke(b,seg,.021,0xd4faff);
      for(let v=4;v<15;v+=5){
        const [u,y,z]=seg[v],h=j<2?-1:1;
        stroke(b,[[u,y,z],[u+h*.31,y+.16,z],[u+h*.28,y+.29,z],[u+h*.63,y+.5,z]],.014,0x75eeff)
      }
    }
    arcs.push(mesh(b,root,flash))
  }
  const waves=batch();
  function band(r,w,h,y){
    const at=(k,d)=>[sin(tau*k/56)*d,y,cos(tau*k/56)*d];
    for(let i=0;i<56;i++)quad(waves,at(i,r),at(i+1,r),at(i+1,r+w),at(i,r+w),h)
  }
  band(.99,.016,white,.056);band(.93,.05,0x486ccf,.04);band(.82,.006,gold,.045);
  const shock=mesh(waves,root,flash);
  const debris=[],chips=batch();
  for(let i=0;i<22;i++){
    const a=rand()*tau;
    debris.push([sin(a),cos(a),.68+rand()*2.75,.247+rand()*1.054,.031+rand()*.065,rand()*8]);
    const v=[[0,1,0],[1,-.46,.7],[-.8,-.4,.74],[.15,-.72,-.78]];
    for(let j=0;j<3;j++)tri(chips,v[0],v[1+j],v[1+(j+1)%3],[0x7491c4,0x40406a,0xffcb53][j]);
    tri(chips,v[1],v[2],v[3],dark);
    stroke(chips,[[0,.54,.36],[-.28,-.16,.65],[.27,-.11,.65]],.13,white)
  }
  const bits=mesh(chips),positions=bits.geometry.attributes.position;
  positions.setUsage(T.DynamicDrawUsage);bits.frustumCulled=false;
  const sparks=batch(),dust=[];
  for(let i=0;i<27;i++){
    const k=rand()*.011+.004;
    dust.push([rand()*tau,.29+rand()*.72,rand(),rand()*.24+.21]);
    quad(sparks,[-k,0,0],[0,k*2,0],[k,0,0],[0,-k*2,0],i%3?0xffb636:0x9deaff)
  }
  const motes=mesh(sparks,root,magic),mp=motes.geometry.attributes.position;
  mp.setUsage(T.DynamicDrawUsage);motes.frustumCulled=false;
  let disposed=false;
  function update(s={},t=0,dt=0){
    if(disposed)return;
    const runes=min(8,max(0,Math.floor(+s.runes||0))),lift=sat(s.lift),rise=sat(s.rise),hit=sat(s.impact),fail=sin(PI*sat(s.try));
    const fall=1-hit,energy=smooth(.03,.85,rise),opening=smooth(.055,.66,lift);
    const raised=smooth(.07,1,lift);
    hammer.position.set(-.42*raised*(1-hit),.82+raised*1.12-.06*opening,0);
    hammer.position.y=mix(hammer.position.y,.236,smooth(0,.32,hit));
    hammer.rotation.set(.04*raised, .125+.43*lift+.085*energy*sin(1.7*t),-.088+raised*.51*(1-hit));
    const splitAmount=opening*.52+.13*hit;
    core.visible=opening>.005;
    core.scale.setScalar(opening*(1+.11*sin(t*4.4)+.41*hit));
    core.rotation.y=t*.84;
    core.material.opacity=opening*(.32+.68*(1-raised)+.46*hit);
    for(let j=0;j<N;j++){
      const a=j*tau/N,g=shards[j],q=splitAmount*(.84+.19*sin(7*j+.8));
      g.position.set(sin(a)*q,.013+q*.17,cos(a)*q);
      g.rotation.set(cos(a)*q*.47,q*.16,-sin(a)*q*.47)
    }
    split.visible=opening<.57;magic.opacity=.76+.095*sin(t*2.9)+fail*.35+hit*.5;
    corona.opacity=.32+.057*sin(t*2.15)+hit*.46;
    for(let j=0;j<7;j++){
      const g=sigils[j],a=(j-3)*tau/7;
      const travel=smooth(.015+j*.05,.48+j*.055,rise),u=a+.57*sin(PI*travel);
      const idle=sin(t*1.6+j*2.33),k=j<runes;
      const px=sin(a)*.903,pz=cos(a)*.572,py=.765-.392*cos(a)+.025*idle;
      g.position.set(mix(px,1.365*sin(u),travel),mix(py,1.64+1.23*cos(u),travel)+.215*sin(PI*travel),mix(pz,-.93,travel));
      g.rotation.set(-.146*(1-travel),-.19*sin(a)*(1-travel)+tau*travel,.066*idle);
      g.scale.setScalar((k?.126:.106)+.055*travel+.009*fail);
      g.children[1].visible=k;g.children[2].visible=k
    }
    const last=sigils[7],fly=smooth(.27,.93,rise);
    last.visible=runes>=8||lift>.42||rise>.01;
    const reveal=runes===8?1:max(smooth(.42,.89,lift),fly);
    last.position.set(mix(.22,.67,fly),mix(.48+.09*opening,1.82+.045*sin(t*2),fly),mix(.495+.31*opening,.37,fly));
    last.scale.setScalar(reveal*(.119+.107*fly)*(1-hit));
    last.rotation.set(-.12*(1-fly),.25*sin(t*1.7),.045*sin(t*2.4));
    canopy.visible=rise>.27;
    const bloom=smooth(.27,.93,rise);
    canopy.scale.set(bloom*(1+.012*sin(t*1.46)),bloom,1);
    const electric=rise>.77&&sin(4.62*t+sin(t*1.1))>.972;
    const frame=Math.floor(15*t)%3;
    for(let j=0;j<arcs.length;j++)arcs[j].visible=(hit>.08||electric)&&j===frame;
    flash.opacity=hit>0?smooth(.04,.77,hit):.43;
    shock.visible=hit>0;shock.scale.setScalar(.23+6.6*pow(fall,.72));
    // The stone sheds chips once on release and again at ground impact.
    const crack=sat((lift-.14)/.64), burst=hit||(crack>0?1-crack:0), age=1-burst;
    bits.visible=burst>0;
    if(bits.visible)for(let j=0;j<debris.length;j++){
      const [x,z,r,h,size,f]=debris[j],radius=.4+r*age*(hit?1:.57),angle=f+age*8;
      const spin=sin(angle),c=cos(angle),height=.045+(hit?0:.53*burst)+4*h*age*burst;
      for(let n=0;n<18;n++){
        const i=j*18+n,k=3*i,l=size*smooth(0,.21,burst),u=chips.p[k]*l,v=chips.p[k+1]*l;
        positions.setXYZ(i,x*radius+u*c-v*spin,height+v*c+u*spin,z*radius+chips.p[k+2]*l)
      }
    }
    if(bits.visible)positions.needsUpdate=true;
    for(let j=0;j<dust.length;j++){
      const [a,r,b,speed]=dust[j],p=(t*speed+b)%1,d=a+t*.32+p*.68,fade=sin(p*PI);
      const x=sin(d)*r,y=.24+p*(1.16+rise),z=cos(d)*r;
      for(let i=j*6;i<j*6+6;i++)mp.setXYZ(i,x+sparks.p[3*i]*fade,y+sparks.p[3*i+1]*fade,z)
    }
    mp.needsUpdate=true
  }
  // Both the arena and the replay place the same hammer in the hero's fist.
  // The hero stays to the left of the fracture when the camera swings to +Z.
  const palm=new T.Vector3(),offset=new T.Vector3();
  let owner,grip;
  function pose(model,actor,lift,t,dt){
    if(owner!==model){
      owner=model;
      model.root.traverse(o=>{if(o.name==='Grip')grip=o});
    }
    const u=smooth(.26,.86,lift),turn=smooth(.24,.96,lift);
    const strike=actor.strike||0;
    const down=smooth(0,.327,strike)*(1-smooth(.39,.91,strike));
    model.root.position.set(-.596-.39*u+.29*down,0,-.076-.374*u-.06*down);
    model.root.rotation.y=1.36-1.10*u+.12*down;
    // Keep the built-in weapon stowed until the cinematic hands control back.
    const pull=max(.00001,.39+.47*smooth(0,.17,lift)-.72*smooth(.17,.285,lift)-.14*smooth(.285,.7,lift));
    model.update({...actor,pull,ascend:.001+.497*smooth(.12,.89,lift)},t,dt);
    grip.getWorldPosition(palm);
    root.worldToLocal(palm);
    hammer.rotation.set(.05*turn,.125+.14*turn,.041+2.761*turn-2.85*down);
    offset.set(0,.39+.092*turn,0).applyQuaternion(hammer.quaternion);
    hammer.position.set(0,.82,0).lerp(palm.sub(offset),smooth(0,.29,lift));
    hammer.position.y=max(.23,hammer.position.y);
  }
  function dispose(){
    if(disposed)return;
    disposed=true;root.removeFromParent();root.clear();
    geometry.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());
    geometry.clear();materials.clear()
  }
  update();return {root,update,pose,dispose}
}
