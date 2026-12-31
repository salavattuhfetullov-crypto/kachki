// Необязательный проход у левого края. Для сюжетного боя он не требуется.
// Координаты в системе арены. Удалённое событие только открывает путь.
import {exploreWeapon,clamp,integer,WEAPONS} from './boss-gear.js'
import {flat,ink,mint,gold,metal,ivory,red,sigil,palette} from './boss-shapes.js'

const X=-10.5,landing=13.45,slot=9
const time=[.48,1.1,.65,.79,1,1.03,1.24,.52,.52,.69,.65,.72,1.51,.85,.85,.33]
const motion=[0,3.3,0,0,3.72,2.52,4.1,0,0,0,.24,0,0,0,0,0]
export function newSide(){
 return {id:0,tier:0,age:0,duration:1,started:false,open:false,received:false,taken:false,rings:0}
}
export const onPlate=(p,entry)=>Math.abs(p.x-X)<1.44&&entry-p.z>=4.81&&entry-p.z<=7.92
export const isSide=e=>e.s===slot
export const SIDE_STEP=slot
export function sideHint(s,p,entry){
 const a=s.side
 if(s.travel?.cross)return WEAPONS[a.id].explore
 if(!a.started&&onPlate(p,entry))return 'Удар · '+WEAPONS[integer(p.weapon,15)].explore.toLowerCase()
 if(a.started&&!a.taken&&Math.abs(p.x-X)<1.8&&entry-p.z<14.9){
  if(!a.open)return a.id===12?'Кольца · '+a.rings+'/3':'Открываю проход…'
  return 'К бирюзовому кристаллу · защита'
 }
 return ''
}
export function sideUse(s,p,entry,kind,remote=false){
 if(s.side.started||!onPlate(p,entry)||!['attack','cast','charge'].includes(kind))return false
 const a=exploreWeapon(p),id=a.id,duration=time[id],y=motion[id]
 Object.assign(s.side,{id,tier:a.tier,duration,age:0,started:true,received:remote})
 const from=[p.x,1.3,p.z-entry],target=[X,1.46,-12.56]
 const paths=[
  [[X,1.24,-7.95]],[[X,4.95,-11.8]],[[X-1,1.82,-8.6],[X+1,1.48,-10.65],target],
  [[X-.86,1.44,-8.6],[X+.86,1.44,-10.65]],[[X-1,3.07,-9.6]],[[X,.06,-8.3]],
  [[X,.38,-9.4],target],[[X,1.42,-12.4]],[[X,1.04,-7.95]],
  [[X,.19,-8],[X,.48,-10]],[[X,1.35,-7],target],[target],
  [[X,1.37,-8.4],[X,1.37,-10],[X,1.37,-11.6],[X,1.37,-13.6]],
  [[X,.49,-8],[X,.53,-12.25]],[target],[[X,.44,-10]]
 ]
 s.hitfx={id,tier:a.tier,path:[from,...paths[id]],age:0,duration,
  wide:[0,6,8,9,13,15].includes(id),chain:a.chain>0,arc:id===12?false:a.arc,back:[2,3,12,14].includes(id),exact:id===12}
 if(remote)return true
 s.cool=duration+.08
 s.iframe=Math.max(s.iframe,duration+.55)
 if(y>0){
   s.travel={x:p.x,z:p.z-entry,toX:X,toZ:-landing,t:0,duration,height:y,cross:true,warp:id===10}
   s.flightOwner=p
 }
 return true
}
export function stepSide(s,p,entry,dt,note,sound){
 const a=s.side,d=entry-p.z,diff=Math.abs(p.x-X)
 if(!a.started)a.id=integer(p.weapon,15)
 if(a.started&&!a.open){
   a.age=Math.min(a.duration,a.age+dt)
   const u=a.age/a.duration
   if(a.id===12){
    const hits=Number(u>=.625)+Number(u>=.75)+Number(u>=.875)
    if(a.rings!==hits){a.rings=hits;if(!a.received)sound('hit')}
   }
   if(u>=1){a.open=true;if(!a.received)note(a.id===12?'Три кольца · путь открыт':'Путь открыт · возьми защиту')}
 }
 // Соскальзывание с края не сбрасывает контрольную точку и ресурсы.
 if(!a.open&&!s.travel&&diff<1.46&&d>8.03&&d<11.98&&s.jump<.23){
   p.z=entry-(d<10?7.53:12.41);p.y=0;s.iframe=Math.max(s.iframe,.58)
   if(!a.started)note('Разрыв · ударь на бирюзовой плите')
 }
 if(a.open&&!a.taken&&diff<1.44&&Math.abs(d-landing)<1.09){
   a.taken=true;s.iframe=Math.max(s.iframe,3.35+.7*a.tier)
   s.defense=Math.min(s.maxDefense,s.defense+1)
   s.warn=0;s.next=Math.max(s.next,4)
   sound('coin');note('Защита восстановлена · на время ты неуязвим')
 }
}
// Пять типов интерактивных опор. В любой момент виден только нужный тип.
export function makeSide(g,root,w){
 const {node,block,beam,ring,drum,gem,shell}=g
 const [,paint,edge,light]=palette[w]
 const station=node(root,'Боковой проход',X,0,0)
 const base=node(station,'Кромка')
 block(base,ink,0,-1.62,-10,3.03,.22,4.03)
 for(let j=0;j<3;j++)block(base,j===1?light:mint,0,-1.45,-8.55-j*1.41,2.42,.09,.19,null,true)
 for(const i of [-1,1]){
  block(base,ink,i*1.53,-.42,-10,.13,1.45,4.01)
  block(base,gold,i*1.52,.04,-10,.14,.12,4.14,null,true)
  for(const d of [6.36,landing]){
   block(base,mint,i*.32,.14,-d,.79,.068,.18,[0,-.55*i,0],true)
  }
 }
 for(const d of [6.36,landing]){
  drum(base,ink,0,.043,-d,1.28,.074,null,false,8)
  ring(base,mint,0,.099,-d,1.22,.066,flat,true,12)
 }
 const span=node(station,'Подъёмный настил',0,0,-8)
 for(let j=0;j<5;j++){
   block(span,ink,0,-.08,-.42-j*.8,2.96,.21,.76)
   block(span,light,0,.041,-.42-j*.8,2.4,.046,.09,null,true)
   for(const i of [-1,1])block(span,mint,1.29*i,.047,-.42-j*.8,.17,.052,.77,null,true)
 }
 const ice=node(station,'Мост секиры',0,0,-8)
 for(let j=0;j<5;j++){
  const z=-.43-j*.79
  shell(ice,0x68cde6,0,-.091,z,2.98,.24,.8)
  for(const i of [-1,1])gem(ice,ivory,i*1.44,.14,z,.11,.25+j*.048,.24,null,true)
 }
 const wall=node(station,'Решётка',0,0,-8.07)
 for(const i of [-1,0,1])block(wall,paint,i*.83,.84,0,.22,1.65,.23)
 for(const i of [0,1])block(wall,metal,0,.33+i*1.09,0,2.44,.17,.16)
 drum(wall,gold,0,.88,.17,.37,.11,flat,true,8)
 const hook=node(station,'Зацеп')
 beam(hook,ink,[-1.28,0,-11.8],[-1.28,5.35,-11.8],.098)
 beam(hook,metal,[-1.28,5.34,-11.8],[.13,5.34,-11.8],.14)
 ring(hook,gold,0,4.95,-11.8,.34,.087,null,true,13)
 const switches=node(station,'Переключатели')
 for(let j=0;j<2;j++){
  const x=j?.86:-.86,z=-8.6-j*2.05
  beam(switches,metal,[x,0,z],[x,1.56,z],.081)
  drum(switches,ink,x,1.44,z,.48,.21,flat,false,8)
  ring(switches,gold,x,1.44,z+.12,.36,.069,null,true,12)
 }
 const runes=node(station,'Печать пути',0,1.43,-12.47)
 ring(runes,edge,0,0,0,.95,.087,null,true,16)
 sigil(g,runes,light,0,0,0,.73)
 const gate=node(station,'Ход сквозь стену')
 for(const d of [7.28,12.31]){
  ring(gate,0xff85f1,0,1.33,-d,1.11,.116,null,true,18)
  ring(gate,ivory,0,1.33,-d,1.3,.037,null,true,18)
 }
 const coil=node(station,'Ловушка',0,.56,-10)
 for(let j=0;j<3;j++){
  const a=j*Math.PI/3
  block(coil,red,0,0,0,2.71,.075,.16,[0,a,0],true)
 }
 const hoops=Array.from({length:3},(_,j)=>{
   const o=node(station,'Кольцо возврата '+(j+1),0,1.37,-8.4-j*1.6)
   ring(o,gold,0,0,0,.89,.078,null,true,15)
   const on=node(o,'Замкнуто')
   ring(on,mint,0,0,.055,1.06,.089,null,true,15)
   gem(on,ivory,0,.9,.09,.13,.28,.14,null,true)
   return {o,on}
 })
 const bonus=node(station,'Кристалл защиты',0,1.41,-landing)
 gem(bonus,mint,0,0,0,.38,.64,.38,null,true)
 ring(bonus,ivory,0,0,0,.58,.033,flat,true,11)
 return (t,s)=>{
  const a=s.side,{id,started,open,taken}=a
  const u=clamp(a.age/a.duration,0,1),h=u*u*(3-2*u)
  span.visible=started&&id!==13
  ice.visible=started&&id===13
  span.position.y=id===9?-1.42*(1-h):0
  span.scale.z=id===9?1:Math.max(.001,h)
  ice.scale.z=Math.max(.001,h)
  wall.visible=!open&&[0,4,8].includes(id)
  wall.position.y=-1.87*h
  hook.visible=!open&&[1,4,6].includes(id)
  switches.visible=!open&&[2,3].includes(id)
  runes.visible=!open&&[7,11,14].includes(id)
  gate.visible=!open&&id===10
  coil.visible=!open&&id===15
  if(coil.visible&&!s.calm&&!started)coil.rotation.y=t*1.88
  hoops.forEach(({o,on},j)=>{
   o.visible=id===12&&!taken
   on.visible=a.rings>=3-j
   o.scale.setScalar(on.visible?1.13:1)
  })
  bonus.visible=!taken
  bonus.position.y=(open?1.4:.8)+(s.calm?0:Math.sin(t*2.23)*.13)
  bonus.rotation.y=s.calm?0:t*1.3
  bonus.scale.setScalar(open?1:.52)
 }
}
