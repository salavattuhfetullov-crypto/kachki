import assert from 'node:assert/strict'
import {createBoss} from '../src/boss.js'
import {nextBossInput} from './boss-drive.mjs'
let total=0
for(const fps of [20,30,60]){
 const times=[]
 for(let w=0;w<8;w++){
  const length=320+w*50,entry=-12-length
  const p={stage:w,rebirth:w,x:0,z:entry+1.5,power:1200,jump:0}
  const api=createBoss(null,w,length)
  const cb={goal:()=>1200},dt=1/fps
  let r,t=0,jump=0,commands=0
  for(let i=0;i<60*fps;i++){
   t+=dt
   jump=Math.max(0,jump-dt)
   p.jump=Math.sin(Math.PI*jump/.7)
   r=api.update(t,dt,p,[],cb)
   if(r.done)break
   const cmd=nextBossInput(Object.freeze({...p}),Object.freeze({...r}),t)
   assert.ok(Math.hypot(cmd.x,cmd.z)<=1.00001)
   p.x+=cmd.x*4.65*dt;p.z+=cmd.z*4.65*dt
   if(cmd.action){
    if(cmd.action==='jump'&&!jump)jump=.7
    api.hit(p,cmd.action);commands++
   }
  }
  assert.ok(r.done,'застрял в мире '+w+' '+JSON.stringify(r))
  assert.equal(p.bosses[w],3);assert.ok(commands<=26)
  times.push(+t.toFixed(2));total++
  api.dispose()
 }
 console.log(fps+' Гц, идеальное управление · секунды',times.join(', '))
}
console.log('PASS',total,'прохождений со скоростью 4,65 м/с')
