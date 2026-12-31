import {receive,clamp,num} from './rules.js'
const int=(v,max)=>Number.isSafeInteger(v)&&v>=0&&v<=max
const pet=v=>int(v,112)&&(v>0&&v<=48||v>64)
const phase=v=>Number.isFinite(v)?Math.round(clamp(v,0,1)*1000):0
export function pack(p,base){
  const pets=(p.orbit||[]).filter(pet).slice(0,3)
  while(pets.length<3)pets.push(0)
  return base.concat([num(p.skin,8),num(p.stage,8),phase(p.jump),phase(p.ascend),phase(p.cast),...pets,
    num(p.palette,5),num(p.weapon,15),num(p.weaponTier,3),phase(p.attack),p.charged?1:0,
    Math.round(clamp(p.y||0,-20,40)*100),p.tread?1:0,p.training==null?4:num(p.training,4),
    num(p.route?.[Math.min(7,p.stage)]?.flag,5),num(p.step,10),p.retro?1:0,num(p.trophies,1e9)])
}
export function unpack(a,p){
  if(!Array.isArray(a)||!(a.length===12||a.length>=17&&a.length<=20||a.length===32)||!a.every(Number.isSafeInteger))return null
  const base=a.slice(0,12)
  if(!receive({},base))return null
  const [skin=0,stage=0,jump=0,ascend=0,cast=0]=a.slice(12)
  if(!int(skin,8)||!int(stage,8)||![jump,ascend,cast].every(x=>int(x,1000)))return null
  const legacy=a.length<32
  const orbit=a.slice(17,20).filter(v=>v!==0).map(v=>legacy&&v>=17&&v<=29?v+48:v)
  if(!orbit.every(pet))return null
  const [palette=0,weapon=0,weaponTier=0,attack=0,charged=0,y=0,tread=0,tr=4,flag=0,step=0,retro=0,trophies=0]=a.slice(20)
  if(!int(palette,5)||!int(weapon,15)||!int(weaponTier,3)||!int(attack,1000)||!int(charged,1)||y< -2000||y>4000||!int(tread,1)||!int(tr,4)||!int(flag,5)||!int(step,10)||!int(retro,1)||!int(trophies,1e9))return null
  if(p)Object.assign(p,{skin,stage,jump:jump/1000,ascend:ascend/1000,cast:cast/1000,orbit,palette,weapon,weaponTier,attack:attack/1000,charged:!!charged,y:y/100,tread:!!tread,training:tr===4?null:tr,flag,step,retro:!!retro,trophies})
  return base
}
export const titanEvent=n=>int(n,999999)?{t:'titan',v:n}:null
export const titanValue=m=>m?.t==='titan'&&int(m.v,999999)?m.v:null
export function bossEvent(m){
  if(m?.t!=='boss'||!int(m.w,7)||!int(m.f,3)||!['attack','charge','cast','jump','assist'].includes(m.k)||typeof m.i!=='string'||m.i.length>100||!Number.isFinite(m.x)||!Number.isFinite(m.z)||Math.abs(m.x)>25||m.z< -760||m.z>25||!int(m.a,15))return null
  const {w,f,s,k,i,x,z,a,d}=m;if(!int(s,9)||!int(d,104))return null;return {t:'boss',w,f,s,k,i,x,z,a,d}
}
