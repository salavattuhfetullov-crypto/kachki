import {mkdirSync,writeFileSync,readFileSync} from "node:fs"
import {resolve,join} from "node:path"
import {strict as assert} from "node:assert"
import {player,clean,rep,alignZones} from "../src/rules.js"
import {initPets,activePets,petBuff} from "../src/pet-state.js"
import {petInfo} from "../src/pet-data.js"
// Only local profile fixtures. They never sign in or touch a user's storage.
const target=process.argv.find(v=>v.startsWith("--out="))?.slice(6)
const dir=target?resolve(target):null
if(dir)mkdirSync(dir,{recursive:true})
const cases=[]
alignZones(0)
for (const [label,codes] of [["beginner",[]],["squad",[1,3,12]]]){
 const p=player(0,null,{journey:3,stage:0,rebirth:0})
 const list=codes.map(i=>({id:'63b583ea-0210-43dc-81b4-'+String(i).padStart(12,'0'),species:i,shiny:false,level:1,locked:false,reserved:false}))
 p.pets={v:3,list,active:list.map(e=>e.id),first:!!codes.length,seen:codes}
 initPets(p)
 const data=clean(p)
 let source=JSON.stringify(data,null,2)
 if(dir){
   const file=join(dir,label+'.json');writeFileSync(file,source+'\n');source=readFileSync(file,'utf8')
 }
 const q=player(0,null,JSON.parse(source));initPets(q)
 assert.deepEqual(activePets(q),codes)
 q.buff=petBuff(q)
 assert.equal(q.buff.power,codes.length?2.55:1)
 const runs=[]
 for(const mode of ['tap','tread']){
    const t=player(0,null,JSON.parse(source));initPets(t);t.source=mode;t.buff=petBuff(t)
    for(let i=0;i<10;i++)assert(rep(t,0,.76*i,false))
    runs.push({mode,power:t.power,coins:t.coins,reps:t.reps})
 }
 cases.push({label,squad:codes.map(i=>petInfo(i).name),multiplier:q.buff.power,runs})
}
assert(cases[0].runs.every((r,i)=>r.reps===10&&cases[1].runs[i].power>=Math.floor(r.power*2.55)))
if(dir)writeFileSync(join(dir,'results.json'),JSON.stringify(cases,null,2)+'\n')
console.log(JSON.stringify(cases))
