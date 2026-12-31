import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {Cloud} from '../src/cloud.js'
import {CloudParty} from '../src/cloud-party.js'

const base='http://127.0.0.1:8894'
const health=base+'/api/v3/health'
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))
let count=0
function ok(x){assert.ok(x);++count}
function eq(a,b){assert.deepEqual(a,b);++count}
async function wait(f,ms=12000,pause=150) {
  const end=Date.now()+ms
  do {
    if(await f()){count++;return}
    await sleep(pause)
  }while(Date.now()<end)
  assert.fail('Timed out waiting for local Worker')
}
async function fails(code,fn) {
  await assert.rejects(fn,e=>e.code===code)
  ++count
}
const init=()=>new Cloud({base,session:null,cache:null})
const tag=randomBytes(5).toString('hex')
const pw=randomBytes(20).toString('hex')
const names=['А','Б','В','Г'].map(x=>x+'-'+tag)
const a=init(), b=init(), c=init(), d=init()
const peers=[a,b,c]
const statuses=[],messages=[[],[],[]],seats=[]
const parties=peers.map((client,n)=>new CloudParty({
  client,onSeat:id=>seats[n]=id,
  onStatus:(s,detail)=>statuses.push([n,s,detail]),
  onMessage:(m,seat)=>messages[n].push([m,seat])
}))

async function run(){
  const req=await fetch(health,{redirect:'error',signal:AbortSignal.timeout(10000)})
  if(!req.ok) {
    console.error('Worker status',req.status,(await req.text()).slice(0,480))
    throw new Error('Local Worker could not start')
  }
  eq(await req.json(),{ok:true,api:3,sockets:true})
  const config=readFileSync(new URL('../wrangler.toml',import.meta.url),'utf8')
  const allowed=config.match(/^KACHKI_ORIGIN\s*=\s*"([^"]+)"/m)?.[1]?.split(',')[0].trim()
  assert.ok(allowed,'Set KACHKI_ORIGIN in wrangler.toml')
  const headers={Origin:allowed,'Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'authorization,content-type'}
  const pre=await fetch(base+'/api/v3/login',{method:'OPTIONS',headers})
  eq(pre.status,204)
  eq(pre.headers.get('access-control-allow-origin'),allowed)
  eq((await fetch(health,{headers:{Origin:'https://denied.invalid'}})).status,403)
  console.log('HTTP and allowed origin',count)
  for(const [i,client] of [...peers,d].entries()) {
    await client.register(names[i],pw)
    ok(client.authenticated && client.sockets)
  }
  console.log('scrypt and four identities',count)
  const fresh=init()
  await fails('BAD_LOGIN',()=>fresh.login(names[0],pw+'x'))
  eq(await fresh.login(names[0],pw),a.user)
  const owner=a.user.id
  const w=await a.create('Зал '+tag)
  const old={journey:2,rebirth:8,power:7800,counts:[70,10,10,10],reps:100,
    coins:90,metal:8,stage:8,skin:8,trophies:30,pets:{
      box:Object.assign(Array(30).fill(0),{1:4,3:1,12:1,13:1,18:1}),
      levels:{18:7},active:[1,3,12]}}
  await b.importProfile(old)
  eq((await b._request('profile')).buff.power,2.55)
  eq(await b.backup(),old)
  const changed=structuredClone(b.profile)
  changed.pets.active.pop()
  await b.save(changed)
  eq((await b._request('profile')).buff.power,1.75)
  const login=init()
  await login.login(names[1],pw)
  eq((await login._request('profile')).buff.power,1.75)
  eq((await b.enter(w.code)).seat,1)
  eq((await c.enter(w.code)).seat,2)
  await fails('FULL',()=>d.enter(w.code))
  await fails('NOT_MEMBER',()=>d.world(w.id))
  await fails('OWNER_ONLY',()=>b.kick(owner))
  const p=structuredClone(a.profile)
  p.power=p.reps=p.counts[0]=p.coins=p.earned=10
  await a.save(p)
  await fails('CONFLICT',()=>fresh.save(fresh.profile))
  const starter=await a.hatch(-1)
  eq(starter[0].species,1)
  await fails('EGG',()=>a.hatch(-1))
  const triple=b.profile.pets.list.filter(x=>x.species===1 && !b.profile.pets.active.includes(x.id))
  const merged=await b.merge(triple.map(x=>x.id))
  ok(merged.shiny)
  console.log('DO SQL, legacy import, 2.55 to 1.75, slots, authoritative hatching',count)
  const op=randomBytes(12).toString('hex')
  const target=b.profile.pets.list.find(x=>x.species===2 && x.shiny)
  const offer=await b.gift(target.id,owner,op)
  eq((await b.gift(target.id,owner,op)).receipt,offer.receipt)
  await fails('RESERVED',()=>b.gift(target.id,c.user.id))
  await fails('GIFT_UNAVAILABLE',()=>c.accept(offer.id))
  eq((await a.inbox())[0].id,offer.id)
  const [yes,yesAgain]=await Promise.all([a.accept(offer.id),fresh.accept(offer.id)])
  eq(yes.receipt,yesAgain.receipt)
  eq(a.profile.pets.list.find(x=>x.id===target.id).level,7)
  await b.loadProfile()
  eq(b.profile.pets.list.filter(x=>x.id===target.id).length,0)
  const duel=await b.gift(merged.id,owner)
  const race=await Promise.allSettled([b.cancel(duel.id),a.accept(duel.id)])
  eq(race.filter(x=>x.status==='fulfilled').length,1)
  await b.loadProfile()
  await a.loadProfile()
  eq([...a.profile.pets.list,...b.profile.pets.list].filter(x=>x.id===merged.id).length,1)
  await a.contribute('armor')
  await b.contribute('shield')
  await c.contribute('strike')
  await a.loadProfile()
  eq(a.profile.metal,15)
  await a.contribute('metal')
  eq((await a.contribute('forge')).hall.forge,1)
  console.log('DO transactions, concurrent replies, offline updates',count)
  try {
    await Promise.all(parties.map(p=>p.start(w.id)))
    await wait(()=>parties.every(p=>p.players.length===3))
    ok(parties.every(p=>p.channel?.authorized && p.channel.ws?.readyState===1))
    eq(seats,[0,1,2])
    const pose={t:'s',v:[10,24,1,2,43,35,10,0,0,0,1,1]}
    parties[0].send(pose)
    parties[1].send({t:'ask',id:'duel42'})
    await wait(()=>messages[0].some(([m])=>m.t==='ask') && messages[2].some(([m])=>m.t==='s'))
    ok(!messages[2].some(([m])=>m.t==='ask'))
    await parties[0].close()
    await a.logout()
    await wait(()=>parties.slice(1).every(p=>p.players.join()==='1,2'))
    ok(parties[2].send({t:'titan',v:7}))
    await wait(()=>messages[1].some(([m])=>m.t==='titan'&&m.v===7))
    parties[2].channel.ws.close()
    await sleep(150)
    parties[2].send({t:'titan',v:8})
    await wait(()=>messages[1].some(([m])=>m.t==='titan'&&m.v===8))
    // Deliberately disable socket support for this client to exercise the
    // real HTTP fallback without starting another process or public request.
    b.sockets=false
    parties[1].channel?.close()
    parties[1].send({t:'titan',v:9})
    await wait(()=>messages[2].some(([m])=>m.t==='titan'&&m.v===9))
    eq(messages[2].filter(([m])=>m.t==='titan'&&m.v===9).length,1)
    ok(statuses.every(x=>x[1]!=='error'))
    console.log('three real WebSockets, owner exit, reconnection, HTTP fallback',count)
  }finally{await Promise.all(parties.map(p=>p.close()))}
  await a.login(names[0],pw)
  eq(a.user.id,owner)
  eq((await a.worlds())[0].hall.forge,1)
  eq(a.profile.pets.list.find(x=>x.id===target.id).level,7)
  if (process.argv.includes('--restart')) {
    console.log('READY for local restart')
    await wait(async()=>{
      try{await fetch(health,{signal:AbortSignal.timeout(1200)});return false}catch{return true}
    },150000,1000)
    await wait(async()=>{
      try{return (await fetch(health,{signal:AbortSignal.timeout(1000)})).ok}catch{return false}
    },150000,1000)
    const recovered=init()
    await recovered.login(names[0],pw)
    eq(recovered.user.id,owner)
    eq((await recovered.worlds())[0].hall.forge,1)
    eq(recovered.profile.pets.list.find(x=>x.id===target.id).level,7)
    eq((await recovered.inbox()).find(x=>x.petId===target.id).receipt,offer.receipt)
    await recovered.logout()
  }
  for(const user of [...peers,d,login,fresh])await user.logout()
  console.log('PASS',count,'local workerd checks')
}
await run()
