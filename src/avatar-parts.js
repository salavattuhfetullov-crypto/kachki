// Public colour choices are plain CSS hex values for the wardrobe swatches.
export const colorSets = [
  {name:'Чемпион',head:'#ffd239',torso:'#226afb',legs:'#5fc831'},
  {name:'Лагуна',head:'#ffd898',torso:'#0fc4bc',legs:'#274888'},
  {name:'Мандарин',head:'#ffc36c',torso:'#f25326',legs:'#52378d'},
  {name:'Ежевика',head:'#ffad80',torso:'#9b52ef',legs:'#15959f'},
  {name:'Север',head:'#b6e9ff',torso:'#2a7ed8',legs:'#363467'},
  {name:'Неон',head:'#d68b5f',torso:'#c0ef3d',legs:'#233750'}
];

// Each palette is a complete outfit, independent from the player's team colour.
// Shell, deep fabric, piping, energy core, polished trim and mantle.
export const outfits = [
  null,
  [0xe3212b,0x132154,0x2466cc,0xe9fdff,0xfffbef,0xad111d],
  [0x215199,0x0d2449,0xde2a31,0xb9f9ff,0xfcfaff,0x682b18],
  [0x212737,0x0e1120,0x854ef3,0xe8a0ff,0xd4e1f6,0x303b53],
  [0xc91523,0x510e26,0xf5a01d,0x83f3ff,0xffe495,0x880e23],
  [0x76bd43,0x27562b,0x98e951,0xdfff90,0xcdff80,0x54386f],
  [0x193864,0x13182c,0xff7b1d,0xffd743,0xffda73,0x9f1127],
  [0x222945,0x101525,0x5bbfff,0x9dfaff,0xd6e8ff,0xdb1226],
  [0x114e69,0x102642,0xffb327,0xfff894,0xfff4cd,0xb93119]
];
const { cos, sin, abs, min, max, PI } = Math, TAU=2*PI;


const signs=[
  [[-.18,.44,.28,.44,-.06,.02,.28,.02,-.26,-.46,.01,-.11,-.29,-.11,.03,.44]],
  [[-.46,-.12,-.16,.33,.13,-.31,.46,.12],[-.44,.2,-.25,.44],[.26,-.43,.44,-.18]],
  [[-.41,.33,0,.48,.41,.33,.31,-.17,0,-.48,-.31,-.17,-.41,.33],[-.14,.11,0,-.14,.14,.11]],
  [[-.49,-.02,-.29,-.02,-.17,.23,0,-.41,.18,.43,.27,-.02,.49,-.02]],
  [[-.46,.36,0,-.43,.46,.36],[-.21,.43,0,.06,.21,.43]],
  [[-.42,.15,-.14,.41,.29,.33,.46,-.05,.14,-.43,-.31,-.33,-.42,.15],[-.14,.41,.11,.08,-.13,-.07,.14,-.43]],
  [[-.03,.46,-.39,.14,-.11,-.23,.14,.04],[.03,-.46,.39,-.14,.11,.23,-.14,-.04]],
  [[-.39,.3,-.24,.08,.07,.08,-.11,-.43,.39,.2,.08,.2,.21,.44]],
  [[0,.5,-.4,.02,0,-.5,.4,.02,0,.5],[0,.49,0,-.46],[-.43,.36,-.21,.21],[.43,.36,.21,.21]]
];
export function line(b,x,y,u,v,z,w,c) {
  const l=Math.hypot(u-x,v-y); if(l<1e-5)return;
  b.box(c,(x+u)/2,(y+v)/2,z,l+w*.37,w,max(.004,w*.45),0,0,0,Math.atan2(v-y,u-x));
}
export function sign(b,k,x,y,z,s,c) {
  for(const path of signs[k])for(let i=2;i<path.length;i+=2)
    line(b,x+s*path[i-2],y+s*path[i-1],x+s*path[i],y+s*path[i+1],z,.102*s,c);
}
export function points(n,x,y,r,h=r,a=0) {
  return Array.from({length:n},(_,i)=>[x+r*sin(a+TAU*i/n),y+h*cos(a+TAU*i/n)]);
}
export function circle(b,x,y,z,r,w,c,n=18,span=TAU,start=0) {
  let a=start;
  for(let j=1;j<=n;j++){
    const d=start+span*j/n;
    b.quad([x+sin(a)*(r-w),y+cos(a)*(r-w),z],[x+sin(d)*(r-w),y+cos(d)*(r-w),z],
      [x+sin(d)*r,y+cos(d)*r,z],[x+sin(a)*r,y+cos(a)*r,z],c);
    a=d;
  }
}
export function gem(b,x,y,z,w,h,d,c,lit,n=5) {
  const ring=points(n,x,y,w,h,PI/n);
  for(let i=0;i<n;i++) {
    const a=ring[i],f=ring[(i+1)%n];
    b.quad([f[0],f[1],z],[a[0],a[1],z],[x+(a[0]-x)*.31,y+(a[1]-y)*.39,z+d],
      [x+(f[0]-x)*.31,y+(f[1]-y)*.39,z+d],i%3?c:lit);
  }
  b.emblem(points(n,x,y,w*.312,h*.392,PI/n),z+d,lit);
}
export function mirror(b,start) {
  for(let i=start;i<b.p.length;i+=3) {
    b.p[i]*=-1;b.p[i+2]*=-1;b.n[i]*=-1;b.n[i+2]*=-1;
  }
}

// All ornaments are added to the relevant rigid limb's colour mesh. Rotations
// also transform normals so a bevel catches the key light from either side.
export function turn(b, start, x=0, y=0, z=0, yaw=0, pitch=0, roll=0) {
  const c=cos(yaw), s=sin(yaw), a=cos(pitch), d=sin(pitch), e=cos(roll), f=sin(roll);
  for (const data of [b.p,b.n]) {
    const tx=data===b.p?x:0, ty=data===b.p?y:0, tz=data===b.p?z:0;
    for(let i=start;i<data.length;i+=3){
      const u=e*data[i]-f*data[i+1], v=f*data[i]+e*data[i+1], h=d*v+a*data[i+2];
      data[i]=u*c+s*h+tx; data[i+1]=a*v-d*data[i+2]+ty; data[i+2]=-s*u+c*h+tz;
    }
  }
}
export function plate(b,xy,z,depth,top,edge,back=edge){
  b.emblem(xy,z,top,depth,edge);
  const start=b.p.length;
  b.emblem(xy.map(([x,y])=>[-x,y]),depth-z,back);
  mirror(b,start);
}
export function disk(b,x,y,z,r,depth,front,edge=front,n=12){
  plate(b,points(n,x,y,r,r,PI/n),z,depth,front,edge);
}
export function ring(b,x,y,z,r,w,depth,front,edge=front,n=16,sweep=TAU,start=0) {
  const sample=(i,l,h)=>[x+sin(start+sweep*i/n)*l,y+cos(start+sweep*i/n)*l,h];
  for (let i=0;i<n;i++) {
    const q=sample(i,r,z),u=sample(i+1,r,z),v=sample(i+1,r-w,z),p=sample(i,r-w,z);
    const k=sample(i,r,z-depth),m=sample(i+1,r,z-depth),d=sample(i+1,r-w,z-depth),j=sample(i,r-w,z-depth);
    b.quad(p,v,u,q,front);b.quad(k,m,d,j,front);
    b.quad(q,u,m,k,edge);b.quad(j,d,v,p,edge);
    if(sweep<TAU&&i===0)b.quad(p,q,k,j,edge);
    if(sweep<TAU&&i===n-1)b.quad(m,u,v,d,edge);
  }
}
export function rod(b,from,to,r,c,n=8){
  const [x,y,z]=from,dx=to[0]-x,dy=to[1]-y,dz=to[2]-z;
  const l=Math.hypot(dx,dy,dz);if(l<1e-6)return;
  const i=b.p.length;
  b.profile([[0,r,r,c],[l,r,r,c]],n,1,.48);
  turn(b,i,x,y,z,Math.atan2(dx,dz),Math.acos(min(1,max(-1,dy/l))));
}

export function swatch(k,p,i) {
  const set=colorSets[i]||colorSets[0];
  const skin=parseInt(set.head.slice(1),16), top=parseInt(set.torso.slice(1),16), leg=parseInt(set.legs.slice(1),16);
  return {skin,top,leg,team:p.band,colors:outfits[k]||[top,0x1b2c4d,p.edge,p.neon,p.hi,p.band]};
}
