import * as T from '../vendor/three.module.min.js'

// Один набор буферов на подвижную деталь. Примитивы не остаются отдельными Mesh.
function bevel(){
 const g=new T.BufferGeometry(),a=[]
 const shape=(d,z)=>[[-.38+d,-.5+d],[.38-d,-.5+d],[.5-d,-.38+d],[.5-d,.38-d],[.38-d,.5-d],[-.38+d,.5-d],[-.5+d,.38-d],[-.5+d,-.38+d]].map(([x,y])=>[x,y,z])
 const rows=[shape(.075,-.5),shape(0,-.42),shape(0,.42),shape(.075,.5)]
 for(let i=0;i<8;i++){
  const j=(i+1)%8
  for(let k=0;k<3;k++){
   let l=rows[k],r=rows[k+1]
   a.push(...l[i],...l[j],...r[j],...l[i],...r[j],...r[i])
  }
  a.push(0,0,.5,...rows[3][i],...rows[3][j],0,0,-.5,...rows[0][j],...rows[0][i])
 }
 g.setAttribute('position',new T.Float32BufferAttribute(a,3))
 g.computeVertexNormals()
 return g
}
export function geometryKit(){
 const surfaces=[new T.MeshStandardMaterial({vertexColors:true,metalness:.18,roughness:.63,flatShading:false}),
  new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})]
 const primitives=new Map(),buffers=new Map(),owned=new Set()
 const m=new T.Matrix4(),n=new T.Matrix3(),temp=new T.Vector3(),q=new T.Quaternion(),rgb=new T.Color(),up=new T.Vector3(0,1,0)
 const point=new T.Vector3(),scale=new T.Vector3(),angle=new T.Euler()
 const node=(parent,name='',x=0,y=0,z=0)=>{
   const o=new T.Group();o.name=name;o.position.set(x,y,z);parent?.add(o);return o
 }
 function shape(key,build){
  if(!primitives.has(key)){
   const raw=build(),g=raw.index?raw.toNonIndexed():raw
   if(g!==raw)raw.dispose()
   primitives.set(key,g)
  }
  return primitives.get(key)
 }
 function write(parent,g,color,x,y,z,sx,sy,sz,rot,glow=false){
  if(!buffers.has(parent))buffers.set(parent,[null,null])
  const index=glow?1:0,arr=buffers.get(parent)
  const v=arr[index]||(arr[index]={p:[],n:[],c:[]})
  if(rot?.isQuaternion)q.copy(rot)
  else q.setFromEuler(angle.set(rot?.[0]||0,rot?.[1]||0,rot?.[2]||0))
  m.compose(point.set(x,y,z),q,scale.set(sx,sy,sz))
  n.getNormalMatrix(m);rgb.set(color)
  const pos=g.attributes.position,normal=g.attributes.normal
  for(let i=0;i<pos.count;i++){
   temp.fromBufferAttribute(pos,i).applyMatrix4(m)
   v.p.push(temp.x,temp.y,temp.z)
   v.c.push(rgb.r,rgb.g,rgb.b)
   if(!glow){temp.fromBufferAttribute(normal,i).applyMatrix3(n).normalize();v.n.push(temp.x,temp.y,temp.z)}
  }
 }
 function block(o,c,x,y,z,w,h,d,r,glow){write(o,shape('box',()=>new T.BoxGeometry()),c,x,y,z,w,h,d,r,glow)}
 function shell(o,c,x,y,z,w,h,d,r,glow){write(o,shape('shell',bevel),c,x,y,z,w,h,d,r,glow)}
 function drum(o,c,x,y,z,r,h,rot,glow=false,sides=12,top=1){
  write(o,shape('c'+sides+'/'+top,()=>new T.CylinderGeometry(top,1,1,sides)),c,x,y,z,r,h,r,rot,glow)
 }
 function gem(o,c,x,y,z,w,h=w,d=w,r,glow=false){write(o,shape('gem',()=>new T.OctahedronGeometry(1)),c,x,y,z,w,h,d,r,glow)}
 function rock(o,c,x,y,z,w,h=w,d=w,r,glow=false){write(o,shape('rock',()=>new T.IcosahedronGeometry(1)),c,x,y,z,w,h,d,r,glow)}
 function ring(o,c,x,y,z,r,tube,rot,glow=false,segments=22){
  const k=tube/r
  write(o,shape('t'+segments+'/'+k,()=>new T.TorusGeometry(1,k,5,segments)),c,x,y,z,r,r,r,rot,glow)
 }
 function beam(o,c,a,b,r,glow=false,sides=6,top=1){
  const vec=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),length=vec.length()
  if(length<.0001)return
  drum(o,c,(a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5,r,length,new T.Quaternion().setFromUnitVectors(up,vec.normalize()),glow,sides,top)
 }
 function bake(){
  for(const [o,lists] of buffers)lists.forEach((v,i)=>{
    if(!v)return
    const g=new T.BufferGeometry()
    for(const [key,a] of [['position',v.p],['color',v.c],['normal',v.n]])if(a.length)g.setAttribute(key,new T.Float32BufferAttribute(a,3))
    g.computeBoundingSphere();owned.add(g)
    const mesh=new T.Mesh(g,surfaces[i]);mesh.name=o.name+(i?' · свет':' · объём')
    o.add(mesh)
  })
  buffers.clear()
  for(const g of primitives.values())g.dispose()
  primitives.clear()
 }
 function dispose(){
  for(const g of owned)g.dispose()
  for(const g of primitives.values())g.dispose()
  owned.clear();primitives.clear();buffers.clear()
  for(const v of surfaces)v.dispose()
 }
 return {node,block,shell,drum,gem,rock,ring,beam,bake,dispose}
}
export const flat=[Math.PI/2,0,0],side=[0,0,Math.PI/2]
export const ink=0x172540,metal=0xaec6d5,ivory=0xfff1cf,gold=0xffc448,mint=0x50ffd1,red=0xff524b
// Тёмный цвет корпуса, броня, контрастная кромка, цвет энергии, плитка.
export const palette=[
 [0x273b58,0xff9634,0xffcd48,0x68f7ff,0x527ba4],
 [0x1d4058,0x287b89,0xff8d48,0x8cfff3,0x436d86],
 [0x213957,0x167969,0xb6eb6b,0x4ffff3,0x326d74],
 [0x363769,0xe6eefc,0xff684e,0x5ffbff,0x414c87],
 [0x412c44,0x756072,0xff8a30,0xffeb68,0x654661],
 [0x2a2259,0x803abe,0xff8bc4,0x9dffff,0x535698],
 [0x1a335f,0x5684ae,0xffbc47,0x9eeaff,0x416697],
 [0x282242,0x967353,0xffcd7f,0xb2ffe3,0x415376]
]
export function sigil(g,o,color,x,y,z,r=1){
 const B=(a,b,c,d)=>g.beam(o,color,[x+a*r,y+b*r,z],[x+c*r,y+d*r,z],r*.07,true)
 B(0,-.95,0,.95);B(-.64,.27,0,.95);B(0,.95,.64,.27)
 B(-.64,.27,0,-.33);B(0,-.33,.64,.27);B(0,-.71,.56,-.22)
}
