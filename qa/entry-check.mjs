import assert from 'node:assert/strict'
import {normalize,validateProgress} from '../server/progress.mjs'
import {player,clean,alignZones,rep,lengths} from '../src/rules.js'
import {threshold,trainGain} from '../src/balance.js'
import {initPets,petBuff} from '../src/pet-state.js'
import {courseStep} from '../src/course.js'
import {initGear} from '../src/forge.js'
for(let w=0;w<8;w++){
 const prev=normalize({journey:3,stage:w,rebirth:w,skin:w}),p=player(0,'isolated',prev)
 initPets(p);initGear(p);p.buff=petBuff(p);alignZones(w)
 p.z=5;p.x=0;courseStep(w,lengths[w],p,.25,1/30,{})
 p.source='tap';rep(p,0,1,false)
 const raw=JSON.parse(JSON.stringify(clean(p))),data=normalize(raw)
 assert.equal(data.route[w].secret,false)
 validateProgress(prev,data,{last_training:0,training_credit:12},2800,{threshold,trainGain})
 data.route[w].secret=true
 assert.equal(normalize(data).route[w].secret,true)
 for(const invalid of [{...data,secret:true},{route:{0:{secret:'text'}}},{route:{0:{session:'abc'}}},{route:{0:{deep:{secret:true}}}},{other:{0:{secret:true}}},{pets:{secret:false}},{token:'a'}])assert.throws(()=>normalize(invalid))
 assert.equal(normalize({route:{[w]:{active:true,best:3,flag:3,skipped:3}}}).route[w].bank,4*(w+1))
}
console.log("PASS saved first tap across all 8 worlds, fast travel and input limits")
