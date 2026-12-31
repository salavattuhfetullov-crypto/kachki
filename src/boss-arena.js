import * as T from '../vendor/three.module.min.js'
import {geometryKit,flat,side,palette,ink,metal,ivory,gold,mint,red,sigil} from './boss-shapes.js'
import {makeFigure} from './boss-figures.js'
import {PLAN} from './boss-plan.js'
import {makeSide} from './boss-explore.js'
import {makeGates} from './boss-gates.js'
import {makeThrows} from './boss-throws.js'

const pi=Math.PI,sides=[-1,1]
const up=new T.Vector3(0,1,0),v=new T.Vector3()
function align(o,a,b){
 v.set(b[0]-a[0],b[1]-a[1],b[2]-a[2])
 const len=v.length()
 o.visible=len>.02
 if(!o.visible)return
 o.position.set((a[0]+b[0])*.5,(a[1]+b[1])*.5,(a[2]+b[2])*.5)
 o.scale.y=len
 o.quaternion.setFromUnitVectors(up,v.normalize())
}
function floor(g,o,w){
 const [dark,paint,edge,light,tile]=palette[w]
 const {block,beam,ring,drum,shell,rock,gem}=g
 // Открытый фрагмент 3 × 4 метра под выдвижным мостом.
 block(o,dark,-13.55,-.55,-16,3.1,1.01,32.2)
 block(o,dark,3.05,-.55,-16,24.1,1.01,32.2)
 block(o,dark,-10.5,-.55,-3.95,3,1.01,8.1)
 block(o,dark,-10.5,-.55,-22.05,3,1.01,20.1)
 // Плиты на высоте трассы без щели вдоль стыка. Стрелки остаются видны на телефоне.
 for(let i=0;i<10;i++)for(let j=0;j<8;j++){
   if(i===1&&j===2)continue
   const col=(i+j)%2===0?tile:(tile-0x050405)
   block(o,col,(i-4.5)*3,-.068,-2-j*4,2.966,.136,3.966)
 }
 for(const i of sides){
  block(o,edge,i*14.75,.035,-16,.34,.075,32,null,true)
  block(o,dark,i*13.85,.024,-16,1.18,.081,32)
  for(let j=0;j<15;j++)block(o,j%2?edge:metal,i*13.86,.079,-1-j*2,.35,.042,1.43,[0,.38*i,0])
  for(let j=0;j<5;j++){
   const z=-2.8-j*6.2
   shell(o,dark,i*14.39,.60,z,1.15,1.5,1.67)
   block(o,light,i*14.4,1.15,z,1.17,.23,1.75,null,true)
   shell(o,paint,i*14.39,1.57,z,1.02,.52,1.44)
  }
  for(let j=0;j<4;j++)beam(o,dark,[i*14.4,.85,-2.8-6.2*j],[i*14.4,.85,-9-6.2*j],.081)
  for(let j=0;j<3;j++)block(o,j===1?ivory:gold,i*.63,.027,-.7-j*1.03,1.62,.043,.31,[0,-i*.58,0],true)
  for(let j=0;j<3;j++){
   const z=-9-8.5*j,x=i*((i===-1&&j===0)?13.31:12.23)
   drum(o,dark,x,.35,z,1.43,.68,null,false,8)
   drum(o,edge,x,.73,z,1.15,.12,null,false,8)
   if(w===0||w===1){
    const high=4.8+(j%2)*2.1
    for(const k of sides)block(o,paint,x+k*.6,high*.5,z,.23,high,.44)
    for(let k=0;k<4;k++)beam(o,edge,[x-.6,.65+k*.92,z],[x+.6,1.55+k*.92,z],.085)
    shell(o,dark,x,high,z,2.14,.86,1.25)
    for(let k=-1;k<=1;k++)block(o,light,x+k*.52,high,z+.67,.36,.38,.15,null,true)
    if(w===1){
      block(o,edge,x-i*2.35,high+.61,z,6.6,.38,.58)
      beam(o,metal,[x,high+1.5,z],[x-i*4.85,high+.7,z],.077)
      beam(o,ink,[x-i*5.1,high+.62,z],[x-i*5.1,3.8,z],.061)
      ring(o,gold,x-i*5.1,3.5,z,.37,.11)
    }
   }else if(w===2||w===4||w===7){
    const h=(j%2?3.7:2.55)
    rock(o,dark,x,.56+h*.55,z,1.4,h*.71,1.02,[0,.31*j,i*.18])
    gem(o,paint,x+i*.32,h,z,.91,h*.69,.92,[0,.7,-i*.28])
    gem(o,light,x-i*.72,h*.88,z,.29,1.23,.25,[0,0,i*.24],true)
    if(w===7&&(i!==-1||j!==0))for(let k=0;k<3;k++){
      beam(o,paint,[x,.42,z],[x-i*(2.87+k*.66),.11,z+k-1],.19,false,6,.12)
      beam(o,edge,[x,.52,z-.27],[x-i*2.9,.2,z+k-1],.037,true)
    }
   }else{
    block(o,dark,x,2.5,z,1.15,4,1.23)
    for(const k of sides)block(o,edge,x+.51*k,2.5,z+.63,.13,3.62,.13)
    gem(o,light,x,3.2,z+.71,.33,1.27,.14,null,true)
    drum(o,paint,x,4.58,z,1.04,.4,null,false,8,.75)
    if(w===5)ring(o,edge,x,5.43,z,.7,.095,null,true)
    else gem(o,edge,x,5.37,z,.6,.87,.61)
   }
  }
 }
 for(const radius of [3.62,4.1,6.82,7.23]){
  ring(o,radius>6?dark:edge,0,.03,-23.5,radius,.045,flat,radius<6,40)
 }
 for(let j=0;j<16;j++){
  const a=pi*j/8
  block(o,j%2?dark:light,Math.sin(a)*7,.047,-23.5+Math.cos(a)*7,.17,.041,.65,[0,a,0],j%2===0)
 }

}
function makeProp(g,parent,kind,x,d,w){
 const {node,block,beam,ring,drum,gem,shell,rock}=g
 const o=node(parent,'Цель · '+kind,x,0,-d)
 const [dark,paint,edge,light]=palette[w]
 if(kind!=='core'&&kind!=='real'){
  drum(o,dark,0,.085,0,1.12,.15,null,false,8)
  drum(o,edge,0,.18,0,.96,.06,null,false,8)
  drum(o,ink,0,.222,0,.84,.042,null,false,8)
 }
 const front=node(o,'Механизм',0,0,-1.02)
 if(kind==='bolt'||kind==='clamp'||kind==='lock'){
  shell(front,dark,0,.67,0,1.58,1.43,.81)
  for(const i of sides)block(front,paint,i*.64,.71,.2,.29,1.25,.62)
  drum(front,metal,0,.86,.46,.54,.27,flat,false,6)
  drum(front,ink,0,.86,.64,.34,.17,flat,false,6)
  block(front,edge,0,.86,.76,.53,.12,.07,[0,0,.66],true)
  if(kind==='lock')ring(front,edge,0,1.33,0,.47,.12)
 }else if(kind==='hook'){
  beam(front,edge,[0,.2,0],[0,2.4,0],.083)
  ring(front,light,0,2.65,0,.41,.095,null,true)
 }else if(kind==='ward'){
  shell(front,paint,0,1,0,1.85,1.82,.33)
  gem(front,paint,0,.4,0,1.04,.5,.18)
  sigil(g,front,mint,0,1.03,.22,.71)
 }else if(kind==='shock'){
  for(const j of [0,1,2])for(const i of sides)block(front,light,i*.28,.69+j*.39,0,.71,.13,.11,[0,0,-i*.47],true)
 }else if(kind==='mirror'){
  shell(front,dark,0,1.47,0,1.93,2.7,.39,[0,0,.09])
  shell(front,light,0,1.46,.21,1.63,2.35,.15,[0,0,.09],true)
  for(const i of sides)block(front,ivory,.27*i,1.43,.32,.14,1.54,.06,[0,0,-.42],true)
 }else if(kind==='pulse'||kind==='node'){
  drum(front,dark,0,.51,0,.67,.91)
  ring(front,light,0,.86,0,.64,.081,flat,true)
  gem(front,edge,0,1.38,0,.47,.81,.47,null,true)
  for(const i of sides)shell(front,paint,.63*i,.81,0,.37,1.4,.6,[0,0,-i*.23])
 }else if(kind==='steam'){
  for(let j=0;j<3;j++)ring(front,j%2?light:ivory,0,.59+j*.45,0,.56-j*.13,.065,flat,true,12)
 }else if(kind==='hammer'){
  rock(front,dark,0,.29,0,1.07,.69,.97)
  shell(front,metal,0,.94,0,1.32,.68,.67)
  for(const i of sides)block(front,gold,i*.51,.94,.06,.12,.73,.68)
  sigil(g,front,ink,0,.94,.351,.31)
  beam(front,paint,[0,1.16,0],[0,2.37,0],.115)
  drum(front,gold,0,2.4,0,.18,.16)
 }else if(kind==='rings'||kind==='catch'||kind==='seal'||kind==='portal'||kind==='loop'){
  ring(front,dark,0,1.48,0,1.08,.16)
  ring(front,light,0,1.48,.11,1.04,.066,null,true)
  for(let j=0;j<6;j++){
   const a=j*pi/3
   gem(front,edge,Math.sin(a)*1.13,1.48+Math.cos(a)*1.13,.14,.12,.24,.1,[0,0,-a],true)
  }
  if(kind!=='portal'&&kind!=='rings')sigil(g,front,edge,0,1.48,.08,.72)
 }
 return o
}
function linePart(g,parent,col,width,name='Луч'){
 const l=g.node(parent,name)
 g.drum(l,col,0,0,0,width,1,null,true,5)
 l.visible=false;return l
}
export function makeStage(scene,w,length){
 const g=geometryKit(),{node,block,drum,beam,ring,gem,shell}=g
 const root=node(scene,'Испытание · '+(w+1),0,0,-12-length)
 const [dark,paint,edge,light]=palette[w]
 floor(g,root,w)
 const drawSide=makeSide(g,root,w)
 const rig=makeFigure(g,root,w)
 const doors=makeGates(g,root,w)
 const plans=PLAN[w],objects=plans.map(f=>f.map(a=>makeProp(g,root,a.prop,a.x,a.d,w)))
 const hoops=[]
 if(w===7)for(let j=0;j<3;j++){
  const o=node(root,'Печать '+j,0,1.7,-8-j*3.6)
  ring(o,gold,0,0,0,1.39,.116,null,true)
  ring(o,dark,0,0,0,1.58,.13)
  for(const i of sides)gem(o,mint,1.39*i,0,0,.26,.42,.21,null,true)
  const glow=node(o,'Печать зажжена')
  ring(glow,mint,0,0,.13,1.66,.089,null,true,17)
  for(const k of sides)gem(glow,mint,0,1.55*k,0,.18,.42,.19,null,true)
  hoops.push({o,glow})
 }
 const pad=node(root,'Точка приёма')
 ring(pad,gold,0,.24,0,1.61,.083,flat,true,26)
 ring(pad,ivory,0,.24,0,1.38,.032,flat,true,26)
 for(let j=0;j<4;j++){
  const a=j*pi/2
  gem(pad,gold,Math.sin(a)*1.57,.26,Math.cos(a)*1.57,.13,.12,.33,[0,a,0],true)
 }
 const arrow=node(root,'Указатель')
 for(const i of sides)block(arrow,gold,.31*i,0,0,.91,.21,.23,[0,0,.68*i],true)
 block(arrow,gold,0,.58,0,.29,1,.29,null,true)
 const danger=node(root,'Опасная зона')
 ring(danger,red,0,.31,0,1,.044,flat,true,28)
 for(let j=0;j<8;j++){
   const a=pi*j/4
   block(danger,red,Math.sin(a)*.78,.31,Math.cos(a)*.78,.092,.032,.25,[0,a,0],true)
 }
 const timer=node(root,'До попадания')
 ring(timer,ivory,0,.33,0,1,.028,flat,true,28)
 const blockTime=node(root,'Готовность щита')
 // Полукольца заполняются, пока герой удерживает плиту.
 const ticks=Array.from({length:6},(_,j)=>{
   const a=(j-2.5)*.49,o=node(blockTime,'Деление щита '+(j+1))
   block(o,mint,Math.sin(a)*1.44,.36,Math.cos(a)*1.44,.51,.069,.17,[0,a,0],true)
   return o
 })
 const shock=node(root,'Ударная волна')
 ring(shock,edge,0,.37,0,1,.06,flat,true,24)
 const shield=node(root,'Блок')
 ring(shield,mint,0,1.01,0,1.09,.064,null,true)
 sigil(g,shield,mint,0,1.05,0,.78)
 const gauge=node(root,'Здоровье стража',0,[6.96,7.05,5.86,7.32,7.78,8.35,8.72,8.88][w],0)
 gauge.position.z=-23.5
 shell(gauge,ink,0,0,0,6.35,.65,.18)
 const bar=node(gauge,'Остаток',-3,0,.14)
 block(bar,edge,3,0,0,6,.34,.09,null,true)
 for(const i of sides)block(gauge,dark,i,.0,.22,.091,.52,.11)
 const tokens=Array.from({length:3},(_,j)=>{
  const o=node(gauge,'Фаза '+(j+1),(j-1)*2,.65,.08)
  gem(o,mint,0,0,0,.24,.32,.15,null,true);return o
 })
 const trail=Array.from({length:11},(_,i)=>{
  const p=node(root,'Метка пути')
  for(const k of sides)block(p,light,k*.18,.145,0,.5,.055,.13,[0,-k*.52,0],true)
  return p
 })
 const pulses=Array.from({length:4},()=>linePart(g,root,light,.045))
 const sparks=Array.from({length:6},(_,i)=>{
  const o=node(root,'Осколок')
  gem(o,i%2===0?edge:light,0,0,0,.09,.24,.075,null,true)
  return o
 })
 const tether=linePart(g,root,gold,.055,'Трос')
 const gear=makeThrows(g,root)
 const sig=node(root,'Отклик удара')
 ring(sig,light,0,0,0,1,.034,flat,true)
 const flank=node(root,'Энергия кроны')
 for(const i of sides){
  for(let j=0;j<3;j++)gem(flank,j===0?gold:light,i*(.34+j*.4),.15+j*.18,0,.09,.27,.08,[0,0,-i*.27],true)
 }
 const shadow=node(root,'Настоящая тень',0,.085,-23.5)
 drum(shadow,0x11233d,0,0,0,2.52,.022,null,true,20)
 ring(shadow,edge,0,.02,0,2.4,.039,flat,true)
 const shards=[]
 if(w===7)for(let j=0;j<12;j++){
  const a=j*pi/6,o=node(root,'Осколок петли',0,3.8,-23)
  const c=j%2?edge:mint
  beam(o,c,[Math.sin(a)*3.3,Math.cos(a)*3.3,0],[Math.sin(a+.47)*3.3,Math.cos(a+.47)*3.3,0],.15,true,6)
  gem(o,light,Math.sin(a)*3.3,Math.cos(a)*3.3,0,.31,.52,.21,[0,0,-a],true)
  shards.push(o)
 }
 g.bake()
 const decoys=w===5?sides.map(i=>{
   const copy=rig.root.clone(true);copy.name='Отражение '+i;copy.visible=false;root.add(copy)
   const pairs=[]
   copy.traverse(c=>{if(c.isGroup&&c!==copy){const match=rig.root.getObjectByName(c.name);if(match)pairs.push([c,match])}})
   return {copy,pairs}
 }):[]
 let previous=-1,previousStep=-1,residual=null
 function update(t,s){
  root.visible=s.near
  if(!root.visible)return
  const {active,phase,step,health,goal,calm,dead,fall,hitfx}=s
  const choose=!!goal?.choose
  drawSide(t,s)
  rig.pose(t,s)
  const column=choose?goal.x:0
  rig.root.position.x=column
  shadow.visible=!dead;shadow.position.x=column
  if(decoys.length){
    const falseSpots=[-7,0,7].filter(n=>n!==column)
    decoys.forEach(({copy,pairs},j)=>{
     copy.visible=choose
     if(!choose)return
     copy.position.x=falseSpots[j];copy.rotation.y=-rig.root.rotation.y
     for(const [obj,model] of pairs){
       obj.visible=model.visible;obj.quaternion.copy(model.quaternion);obj.scale.copy(model.scale)
       obj.position.y=model.position.y
     }
    })
  }
  for(let j=0;j<shards.length;j++){
    const o=shards[j],u=s.after?1-s.impact:0
    o.visible=!!(s.finalLoop&&u<1)
    if(o.visible){
      const theta=j*pi/6+(calm?0:t*.18)
      o.rotation.z=-(calm?0:t*.18)+u*.48
      o.position.set(Math.sin(theta)*u*3.1,3.8+Math.cos(theta)*u*3.1,-23+u*.44)
      o.scale.setScalar(1-.8*u)
    }
  }
  for(let i=0;i<doors.length;i++)doors[i].position.x=sides[i]*(3.1+6.27*fall)
  if(residual){residual.visible=false;residual=null}
  if(phase!==previous||step!==previousStep){
   previous=phase;previousStep=step
   objects.forEach((ls,i)=>ls.forEach((o,j)=>{o.visible=i===phase&&j===step}))
  }
  if(!dead&&goal?.choose)objects[phase][step].position.x=goal.x
  if(!dead&&hitfx?.origin&&hitfx.age<hitfx.duration*(hitfx.back?.48:.76)){
    const [f,j]=hitfx.origin
    if((f!==phase||j!==step)&&objects[f]?.[j]){
      residual=objects[f][j];residual.visible=true
    }
  }
  const pulse=calm?0:Math.sin(4*t)
  gauge.visible=!dead;bar.scale.x=Math.max(.001,health)
  tokens.forEach((o,i)=>{o.visible=i<phase})
  hoops.forEach(({o,glow},i)=>{
   const u=hitfx?.prop==='rings'?hitfx.age/hitfx.duration:0
   o.visible=phase===0&&(step===0||u>0)||s.reversed>0
   if(!o.visible)return
   glow.visible=u>=(i+1)/8
   const k=s.reversed>0?1+.45*Math.sin(pi*s.reversed/1.08):1
   const scale=glow.visible?1+.11*Math.sin(pi*u):1
   o.scale.setScalar(k*scale+(calm?0:.025*Math.sin(t*2+i)))
   o.rotation.z=s.reversed>0?s.reversed*3:0
  })
  const x=goal?.x||0,z=-(goal?.d||0)
  pad.visible=arrow.visible=!dead&&!choose
  pad.position.set(x,0,z);pad.rotation.y=calm?0:.65*t
  arrow.position.set(x,goal?.core?3.16:3.08+pulse*.16,z-.93)
  shield.visible=s.hold>0||s.parry>0
  shield.position.set(s.px,.15,s.pz-.91)
  const dist=Math.hypot(s.px-x,s.pz-z)
  const angle=Math.atan2(s.px-x,s.pz-z)
  for(let i=0;i<trail.length;i++){
    const o=trail[i],k=1.10+i*1.17
    o.visible=active&&!dead&&!choose&&k<dist-1.45&&!s.travel
    if(o.visible){o.position.set(s.px+(x-s.px)*k/dist,0,s.pz+(z-s.pz)*k/dist);o.rotation.y=angle}
  }
  danger.visible=active&&s.warn>0
  timer.visible=danger.visible
  if(danger.visible){
    danger.position.set(s.aimX,0,s.aimZ);danger.scale.set(s.radius,1,s.radius)
    timer.position.copy(danger.position)
    const r=s.radius*(.15+.85*s.warn)
    timer.scale.set(r,1,r)
  }
  blockTime.visible=s.hold>0
  if(blockTime.visible){
    blockTime.position.set(x,0,z)
    const amt=1-s.hold/(goal?.hold||1.15)
    for(let i=0;i<ticks.length;i++)ticks[i].visible=i<=amt*6
  }
  shock.visible=active&&s.impact>0
  if(shock.visible){shock.position.set(s.aimX,0,s.aimZ);shock.scale.set(1+(1-s.impact)*3,1,1+(1-s.impact)*3)}
  const tr=s.travel
  tether.visible=!!(tr&&(tr.cross?s.side.id===1:w===1))
  if(tether.visible)align(tether,[s.px,1.54+(s.flightOwner?.y||0),s.pz],tr.cross?[-10.5,4.95,-11.8]:[tr.toX,5.55,tr.toZ])
  for(const p of pulses)p.visible=false
  gear.hide()
  for(const m of sparks)m.visible=false
  sig.visible=false;flank.visible=false
  if(hitfx){
    const {path,duration,age,back}=hitfx
    const u=Math.min(.9999,age/duration),run=back?1-Math.abs(2*u-1):u
    const span=path.length-1,ix=Math.min(span-1,Math.floor(run*span)),r=run*span-ix
    const start=path[ix]
    gear.show(t,hitfx,calm,u,ix,r)
    for(let j=0;j<Math.min(pulses.length,span);j++){
      if(j>ix&&!back)continue
      align(pulses[j],path[j],path[j+1])
    }
    const last=path[path.length-1]
    sig.visible=hitfx.wide;sig.position.set(start[0],.24,start[2])
    if(sig.visible)sig.scale.setScalar(1+u*5)
    flank.visible=hitfx.chain;flank.position.set(last[0],last[1]+.3,last[2])
    if(!calm)for(let i=0;i<sparks.length;i++){
      const a=i*2*pi/6,part=sparks[i]
      part.visible=u>.35
      part.position.set(last[0]+Math.cos(a)*u*1.63,last[1]+Math.sin((u-.35)*pi*1.5)*(1+i%3)*.65,last[2]+Math.sin(a)*u*1.43)
      part.rotation.z=a+t*2
    }
  }
 }
 return {root,update,dispose(){root.removeFromParent();g.dispose();root.clear()}}
}
