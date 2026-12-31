// Эффекты броска строятся один раз на арену. В кадре видна одна модель.
// Полная модель в руке и внешний вид героя принадлежат модулю персонажа.
import {WEAPONS} from './boss-gear.js'
import {flat,side,ink,metal,ivory,gold,mint,sigil} from './boss-shapes.js'
const sides=[-1,1]
export function makeThrows(g,root){
 const {node,beam,ring,block,shell,gem,rock,drum}=g
 const models=WEAPONS.map(({id,color:c,name})=>{
  const o=node(root,'Приём · '+name)
  if(id===0){
   shell(o,ink,0,-.04,0,.77,.71,.67)
   for(let j=0;j<4;j++)block(o,c,(j-1.5)*.181,.19,-.13,.16,.39,.61)
   block(o,ivory,0,-.11,.31,.71,.087,.07,null,true)
   shell(o,c,-.4,-.01,.12,.25,.35,.31)
  }else if(id===1){
   ring(o,c,0,.1,0,.37,.075,null,true,13)
   beam(o,metal,[0,-.61,0],[0,-.21,0],.09)
   gem(o,ivory,0,.42,0,.12,.26,.1)
  }else if(id===2){
   drum(o,ink,0,0,0,.62,.22,flat,false,8)
   ring(o,c,0,0,.11,.58,.081,null,true,8)
   gem(o,metal,0,0,.06,.47,.54,.22)
   gem(o,c,0,0,.24,.21,.38,.07,null,true)
  }else if(id===3){
   for(const i of sides){
    ring(o,c,i*.33,0,0,.36,.069,[.71,-i*.38,.37],true,14)
    ring(o,ivory,i*.33,0,0,.26,.051,[.71,-i*.38,.37],false,14)
   }
  }else if(id===4){
   for(let j=-1;j<=1;j++){
    beam(o,c,[.21*j,-.45,0],[.4*j,.66,.23],.113,true,5,.06)
    beam(o,metal,[.21*j,-.42,0],[.31*j,.11,.12],.054)
   }
  }else if(id===5){
   beam(o,metal,[0,-.99,0],[0,.38,0],.07)
   gem(o,c,0,.48,0,.24,.59,.19,null,true)
   for(const i of sides)beam(o,ivory,[0,.36,0],[.25*i,-.05,0],.063)
  }else if(id===6){
   for(const i of sides){
    gem(o,ivory,i*.33,0,0,.181,.18,.59,null,true)
    ring(o,c,i*.33,0,-.09,.29,.061,null,true,11)
   }
  }else if(id===7){
   gem(o,c,0,0,0,.31,.31,.81,null,true)
   for(const i of [-1,0,1])ring(o,ivory,0,0,.31*i,.46+i*.072,.044,null,true,12)
  }else if(id===8){
   rock(o,0x405045,0,0,0,.57,.53,.58)
   for(const i of sides){
    rock(o,c,i*.31,.22,.11,.27,.39,.32)
    beam(o,ivory,[i*.25,-.21,.43],[0,.14,.53],.037,true)
   }
  }else if(id===9){
   for(const i of [-1,0,1]){
    gem(o,c,.31*i,0,0,.16,.57-.18*Math.abs(i),.31,null,true)
    rock(o,0x785643,.31*i,-.22,0,.26,.22,.19)
   }
  }else if(id===10){
   for(const i of sides)ring(o,i>0?c:ivory,0,0,0,.52,.056,[.4,i*.77,.19],true,17)
   gem(o,c,0,0,0,.21,.37,.24,null,true)
  }else if(id===11){
   gem(o,c,0,.21,0,.33,.52,.23,null,true)
   for(const i of sides)beam(o,gold,[0,-.49,0],[i*.47,.11,0],.067)
   beam(o,ivory,[0,-.78,0],[0,-.31,0],.077)
  }else if(id===12||id===14){
   shell(o,id===12?0x2a4763:0x493446,0,.28,0,1.31,.61,.53)
   for(const i of sides){
    block(o,id===12?metal:gold,i*.47,.28,0,.14,.64,.59)
    if(id===14)gem(o,c,i*.67,.38,0,.17,.42,.23,[0,0,-i*.32])
   }
   beam(o,metal,[0,-.74,0],[0,.07,0],.105)
   drum(o,gold,0,-.74,0,.16,.11,null,false,7)
   sigil(g,o,c,0,.28,.29,.24)
  }else if(id===13){
   beam(o,metal,[0,-.81,0],[0,.66,0],.081)
   gem(o,0x4562a5,.21,.36,0,.62,.31,.24)
   gem(o,c,.53,.28,0,.34,.52,.18,[0,0,-.26],true)
   gem(o,c,-.26,.39,0,.37,.109,.13,null,true)
   drum(o,gold,0,.35,0,.13,.41,null,false,6)
  }else{
   for(let j=0;j<5;j++){
    const a=2*Math.PI*j/5
    gem(o,j%2?c:ivory,.43*Math.sin(a),.43*Math.cos(a),0,.085,.26,.11,[0,0,-a],true)
   }
   ring(o,c,0,0,0,.31,.037,null,true,12)
   gem(o,mint,0,0,0,.16,.24,.16,null,true)
  }
  o.visible=false
  return o
 })
 const badges=Array.from({length:3},(_,j)=>{
  const o=node(root,'Мастерство '+(j+1))
  gem(o,j===2?gold:mint,0,0,0,.074,.17,.074,null,true)
  return o
 })
 const lightning=node(root,'Цепной разряд')
 const pos=[[0,0,0],[-.65,.83,.14],[-.54,.22,.27],[-1.54,.65,.31],[-1.25,-.04,.5],[-2.15,.42,.32]]
 for(let j=1;j<pos.length;j++)for(const i of sides){
  const k=([x,y,z])=>[x*i,i*y,z]
  beam(lightning,j%2?ivory:mint,k(pos[j-1]),k(pos[j]),.054,true,5)
 }
 const focus=node(root,'Метка приземления')
 ring(focus,gold,0,0,0,.68,.054,null,true,14)
 for(const i of sides){
   block(focus,ivory,i*.65,0,0,.34,.049,.044,null,true)
   block(focus,ivory,0,i*.65,0,.049,.34,.044,null,true)
 }
 let previous=null
 function hide(){
  if(previous)previous.visible=false
  for(const p of badges)p.visible=false
  lightning.visible=focus.visible=false
 }
 function show(t,fx,calm,u,index,r){
  const {path,id,arc,back,tier,chain,exact,aim}=fx
  const p=models[id],a=path[index],b=path[index+1],wave=Math.sin(Math.PI*r)
  const bend=exact?0:wave*(arc?(path.length>2?1.04:2.31):.27)*(u>.5&&back?-1:1)
  previous=p;p.visible=true
  p.position.set(a[0]+(b[0]-a[0])*r+bend,a[1]+(b[1]-a[1])*r+(exact?0:.45*wave),a[2]+(b[2]-a[2])*r)
  p.scale.setScalar(fx.wide?1.13:1)
  if(calm)p.rotation.set(0,0,0)
  else if([5,12,13,14].includes(id))p.rotation.set(-1.25+u*12.566,.08,u*3.14)
  else if(id===2||id===3||id===10)p.rotation.set(-.37,.11,u*12.566)
  else p.rotation.set(0,0,-.19+.44*Math.sin(u*6.28))
  for(let j=0;j<tier;j++){
   const k=badges[j]
   k.visible=true;k.rotation.z=(j-1)*.23
   k.position.set(p.position.x+(j-(tier-1)/2)*.22,p.position.y+.79,p.position.z)
  }
  if(chain&&u>.24&&u<.91){
    const c=path[1]
    lightning.visible=true;lightning.position.set(c[0],c[1],c[2]+.53)
    lightning.rotation.z=calm?0:Math.sin(t*23)*.53
  }
  if(aim&&u<.63){
    const c=path[1];focus.visible=true;focus.position.set(c[0],c[1],c[2]+.61)
  }
 }
 return {hide,show}
}
