import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
import {Cloud} from '../src/cloud.js'
import {startLocal} from '../server/local.mjs'
import {rewardFor} from '../src/boss-plan.js'
import {improveWeapon} from '../src/boss-gear.js'
import {normalize,validateProgress} from '../server/progress.mjs'
import {medals} from '../src/medals.js'
import {petBuff} from '../src/pet-state.js'
import {petInfo} from '../src/pet-data.js'
const rules=process.argv.includes('--preflight') ? {trainGain:()=>9,threshold:(w,l)=>300*(w+1)*l} : await import('../src/balance.js')
let game
if(!process.argv.includes('--preflight'))game=await import('../src/rules.js')
let n=0,now=Date.now()
const advance=(ms=1500)=>now+=ms
const app=await startLocal({file:':memory:',port:0,clock:()=>now,rules})
const client=()=>new Cloud({base:app.base,cache:null,session:null})
const eq=(a,b)=>{assert.deepEqual(a,b);++n}
const fails=async(fn,code='REWARD')=>{await assert.rejects(fn,e=>e.code===code);++n}
const clone=structuredClone, pw=randomBytes(16).toString('hex')
const register=async name=>{const c=client();await c.register(name,pw);return c}
const save=(c,x)=>c.save(game?game.clean(x):x)
const pet=(id,species)=>({id,species,level:1,shiny:false,locked:false,reserved:false})

async function route(){
 const a=await register('Первый')
 const b=await register('Второй')
 const old={
   journey:3,power:rules.threshold(0,10)-1,reps:239,counts:[239],coins:0,metal:0,visits:[],
   pets:{v:3,list:[pet('a1',1),pet('a3',3),pet('a12',12),pet('c1',1),pet('c2',1),pet('c3',1)],
     active:['a1','a3','a12'],pity:[],opens:[],history:[],first:true,raven:false}
 }
 await a.importProfile(old)
 eq((await a._request('profile')).buff.power,2.55)
 eq(petBuff(a.profile).power,2.55)
 const team=clone(a.profile)
 team.pets.active.pop()
 await save(a,team)
 eq((await a._request('profile')).buff.power,1.75)
 const p=clone(a.profile)
 p.missions.push('practice.240')
 p.metal+=4
 await fails(()=>save(a,p))
 p.reps++;p.counts[0]++;p.power++;p.earned++;p.coins++
 await save(a,p)
 eq(a.profile.metal,4)
 await fails(()=>save(a,{...p,metal:8}))
 await fails(()=>save(a,{...p,missions:[]}))
 const extra=clone(a.profile)
 extra.missions.push('practice.240000')
 await fails(()=>save(a,extra))
 const future=clone(a.profile)
 future.found[0]=1;future.coins+=50
 await fails(()=>save(a,future))
 for(const i of [3,5,7]){
   const q=clone(a.profile)
   q.visits.push('0:'+i)
   q.quests[0]++;q.coins+=30;q.metal+=5
   await save(a,q)
 }
 const hidden=clone(a.profile)
 hidden.visits.push('0:9')
 hidden.found[0]=1
 hidden.coins+=50;hidden.metal+=8
 await save(a,hidden)
 eq(a.profile.metal,27);eq(a.profile.coins,141)
 const forged=clone(a.profile)
 eq(improveWeapon(forged,1,0),true)
 await fails(()=>save(a,{...forged,metal:27}))
 await save(a,forged)
 eq(a.profile.metal,24);eq(a.profile.weaponMastery[1],1)
 const locked=clone(a.profile)
 locked.weaponMastery[15]=1;locked.metal-=10
 await fails(()=>save(a,locked))
 const route=clone(a.profile)
 route.route[0]={flag:5,best:5,active:true,run:1,mini:true,bank:30,bonus:0,shield:8}
 route.trails[0]=[[0,0],[1,-10],[2,-321]]
 route.safe[0]={x:0.5,z:-327}
 await save(a,route)
 const paid=clone(a.profile)
 paid.route[0].active=false;paid.route[0].bank=0;paid.route[0].flag=0
 paid.trophies+=30
 await save(a,paid)
 await fails(()=>save(a,{...paid,trophies:60}))
 // clean() backfills previous boss phases when upgrading legacy saves.
 // Send the invalid assertion of a chapter with zero cleared phases as-is.
 await fails(()=>a.save({...paid,rebirth:1,power:0}))
 advance()
 for(let f=0;f<3;f++){
   const h=clone(a.profile)
   h.bosses[0]++
   h.metal+=rewardFor(0,f)
   await save(a,h)
 }
 // Boss calls save() before win(), then the campaign saves one extra trophy.
 eq(a.profile.trophies,30)
 await save(a,{...a.profile,trophies:31})
 await fails(()=>save(a,{...a.profile,trophies:32}))
 eq(a.profile.metal,60);eq(a.profile.trophies,31)
 const ascent=clone(a.profile)
 if(game)eq(game.ascend(ascent),true)
 else Object.assign(ascent,{power:0,stage:1,rebirth:1,skin:1})
 await save(a,ascent)
 eq(a.profile.power,0);eq(a.profile.rebirth,1)
 eq(a.profile.trails[0],route.trails[0]);eq(a.profile.safe[0],route.safe[0])
 const fifth=await a.hatch(2,3)
 eq(fifth.length,3)
 eq((await a.hatch(2,1)).length,1)
 eq((await a.hatch(2,1)).length,1)
 await fails(()=>a.hatch(2,1),'EGG')
 advance()
 const world=await a.create('Зал тестов')
 await b.enter(world.code)
 const offer=await a.gift('c1',b.user.id)
 await save(a,clone(a.profile))
 await fails(()=>a.merge(['c1','c2','c3']),'MERGE')
 await a.cancel(offer.id)
 const merged=await a.merge(['c1','c2','c3'])
 eq(merged.shiny,true)
 const ticket=await a.gift(merged.id,b.user.id)
 await b.useSlot(1)
 await fails(()=>b.accept(ticket.id),'WRONG_SLOT')
 await b.useSlot(0)
 await b.accept(ticket.id)
 eq(b.profile.pets.list[0].id,merged.id)
 eq(b.profile.pets.first,false)
 await a.loadProfile()
 const before=a.profile
 const fresh=client()
 await fresh.login('Первый',pw)
 eq(fresh.profile,before)
 eq(fresh.profile.missions,['practice.240'])
 eq(fresh.profile.pets.opens[2],5)
 eq((await fresh._request('profile')).buff.power,1.75)
 eq((await fresh.backup()).reps,239)
 console.log('rate, quests, cache, forge, checkpoint, ascension, cancelled reservation, slot',n)
}

async function endgame(){
 const c=await register('Финал')
 const init={
   journey:3,rebirth:7,power:rules.threshold(7,10),stage:7,skin:7,
   bosses:Array(8).fill(3), route:{7:{flag:5,best:5,run:1,active:true}},
   reps:1000,counts:[1000],coins:55000,trophies:2000,visits:[],
   quests:Array(8).fill(3),pets:{v:3,list:[],active:[],pity:Array(24).fill(19),opens:[],first:true}
 }
 await c.importProfile(init)
 const win=clone(c.profile)
 if(game)eq(game.ascend(win),true)
 else win.rebirth=win.stage=win.skin=8
 await save(c,win)
 eq(c.profile.rebirth,8)
 eq(c.profile.power,init.power)
 eq(c.profile.pets.list.filter(x=>x.species===13).length,1)
 const win2=clone(c.profile)
 win2.titans.runs=1;win2.coins+=180
 await save(c,win2)
 eq(c.profile.coins,55180)
 for(let i=0;i<24;i++){
   const [pet]=await c.hatch(i)
   eq(petInfo(pet).rank>=3,true)
   eq(c.profile.pets.history[0].guaranteed,true)
   eq(c.profile.pets.opens[i],1)
   if(i%8===7)advance()
 }
 const original=clone(c.profile)
 const reload=client()
 await reload.login('Финал',pw)
 eq(reload.profile,original)
 eq(reload.profile.pets.list.length,25)
 eq(reload.profile.pets.history.length,24)
 console.log('endgame, 24 guaranteed rolls and retained forms',n)
}

async function limits(){
 const user=await register('Девятый')
 const auth=client()
 for(let i=0;i<8;i++)await fails(()=>auth.login('Девятый',pw+i),'BAD_LOGIN')
 await fails(()=>auth.login('Девятый',pw),'RATE')
 advance(300001)
 eq(await auth.login('Девятый',pw),user.user)
 await fails(()=>user.importProfile({pets:{box:Array(30).fill(1000)}}),'INVENTORY')
 eq(await user.backup(),null)
 eq(user.version,0)
 console.log('login throttling, recovery and rejected import',n)
}
function validateGame(){
 if(!game)return
 for(let w=0;w<8;w++){
   game.alignZones(w)
   for(const source of ['station','tap','tread']) {
     const p=game.player(0,'isolated',{
       journey:3,rebirth:w,stage:w,tier:4,bosses:Array.from({length:8},(_,i)=>i<w?3:0),
       reps:220,counts:[55,55,55,55],power:rules.threshold(w,9),
       pets:{v:3,list:[pet('a1',1),pet('a3',3),pet('a12',12)],active:['a1','a3','a12']}
     })
     p.buff=petBuff(p)
     p.source=source
     eq(p.buff.power,2.55)
     const prev=normalize(game.clean(p))
     for(let i=0;i<24;i++) {
       p.precise=i%2===0
       const zone=source==='station'?i%4:3
       assert.ok(game.rep(p,zone,10+i*.81,true))
       if(source==='station' && i>0)p.coins+=2
       if(p.reps===240){p.missions.push('practice.240');p.metal+=4}
     }
     for(const m of medals(p))if(m.current>=m.goal) {
       p.claimed.push(m.id)
       p.coins+=m.reward
     }
     const next=normalize(game.clean(p))
     const result=validateProgress(prev,next,{training_credit:30,last_training:now-22000},now,rules)
     eq(result.earned.some(x=>x.source==='practice.240'),true)
     eq(next.reps,244)
   }
 }
 console.log('8 chapters × 3 real training modes × 24 game reps',n)
}
try{
 validateGame()
 await route()
 advance()
 await endgame()
 advance()
 await limits()
 console.log('PASS',n,'progress checks',game?'game rules':'preflight')
}finally{await app.stop()}
