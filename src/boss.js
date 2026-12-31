import {makeStage} from './boss-arena.js'
import {PLAN,TITLES,ROLES,VERBS,rewardFor} from './boss-plan.js'
import {initGear,integer,weaponAction,clamp,WEAPONS} from './boss-gear.js'
import {newSide,sideUse,stepSide,onPlate,sideHint,isSide,SIDE_STEP} from './boss-explore.js'
export {TITLES as BOSS_NAMES} from './boss-plan.js'

const finite=Number.isFinite,round=n=>Math.round(n*100)/100
const validKind=k=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(VERBS,k)
const maxStage=3
const effects={hit:'punch',miss:'press',win:'rise',coin:'coin'}
const storyGear={hook:1,ward:2,mirror:2,pulse:6,steam:6,portal:10,rings:12,catch:12,hammer:12,loop:14}
function empty(phase){
 return {phase,step:0,wounds:0,defense:3,maxDefense:3,active:false,near:false,hold:0,parry:0,iframe:0,
  impact:0,stun:0,warn:0,aimX:0,aimZ:0,radius:2.08,hand:0,next:4.7,hitfx:null,travel:null,
  px:0,pz:0,look:0,jump:0,dead:phase===3,fall:phase===3?1:0,cool:0,calm:false,local:false,
  practice:false,tries:0,clock:0,health:1,goal:null,flightOwner:null,after:false,headsUp:0,
  timeLeft:0,reversed:0,inbox:[],
  edge:{attack:false,cast:false,jump:false},mates:0,side:newSide()}
}
export function createBoss(scene,world,length){
 if(!Number.isInteger(world)||world<0||world>7||!finite(length)||length<0)throw RangeError('Неверные границы мира')
 const entry=-12-length,plan=PLAN[world],name=TITLES[world]
 const view=scene?.add?makeStage(scene,world,length):null
 const token=Math.random().toString(36).slice(2,10)
 const events=new Set()
 let seq=0,player=null,s=empty(0),callbacks={},disposed=false,lastNote='',lastAt=-10
 let goalPower=1,now=0
 if(view)view.root.visible=false
 const depth=p=>entry-p.z
 const inside=p=>!!p&&finite(p.x)&&finite(p.z)&&(p.stage==null||Number(p.stage)===world)&&Math.abs(p.x)<=15.35&&depth(p)>=-.15&&depth(p)<=32.25
 const distance=p=>{
   if(!s.goal)return Infinity
   const d=depth(p),target=s.goal.choose?clamp(d,s.goal.d,23.5):s.goal.d
   return Math.hypot(p.x-s.goal.x,d-target)
 }
 function call(key,...args){if(typeof callbacks[key]==='function')return callbacks[key](...args)}
 function effect(key){call('sound',effects[key]||key)}
 function say(msg,force=false){
  if(force||lastNote!==msg||s.clock-lastAt>1.3){lastNote=msg;lastAt=s.clock;call('note',msg)}
 }
 const usePower=p=>clamp((finite(p.power)?p.power:0)/goalPower,0,1.3)
 const life=()=>94+world*13
 function mark(){
  s.dead=s.phase===maxStage
  s.goal=s.dead?null:plan[s.phase][s.step]
  if(s.goal?.choose){
   const lane=[7,-7,0][s.mates?0:s.tries%3]
   s.goal={...s.goal,x:lane}
  }
  s.health=s.dead?0:clamp((3-s.phase-(s.step+(s.goal.core?s.wounds/life():0))/plan[s.phase].length)/3,0,1)
 }
 function bind(p){
  initGear(p);player=p
  s=empty(p.bosses[world])
  lastNote='';lastAt=-10
  mark()
 }
 function remember(id){
   if(events.has(id))return false
   events.add(id)
   if(events.size>180)events.delete(events.values().next().value)
   return true
 }
 function finishMove(){
   if(s.flightOwner)s.flightOwner.y=0
   s.travel=null;s.flightOwner=null
 }
 function FX(from,kind,id,tier=0,objective=s.goal,other=false){
   id=storyGear[objective?.prop]??id
   const a=weaponAction({weapon:id,weaponTier:tier},kind)
   let path=[[from.x,1.24+(other?0:s.jump),from.z-entry]]
   const target=objective?.core?[0,3.54,-21.89]:[objective?.x||0,1.52,-(objective?.d||20)-1.0]
   if(objective?.prop==='rings')path.push(...objective.via.map(([x,d])=>[x,1.7,-d]),[0,3.38,-21.88])
   else if(objective?.move)path.push([objective.move[0],4,-objective.move[1]])
   else{
     path.push(target)
     for(const [x,d] of objective?.via||[])path.push([x,1.61,-d])
     if(objective?.via&&path.length<5)path.push([0,3.4,-21.87])
     if(objective?.core&&(a.chain||a.echoes)){
       for(let j=0;j<Math.min(3,a.chain+a.echoes);j++)path.push([(j%2?1:-1)*2.34,3.73-j*.43,-22.6])
     }
   }
   if(a.aim&&objective?.core)path[1][0]=clamp(from.x,-1.7,1.7)
   s.hitfx={id,tier,age:0,path,origin:[s.phase,s.step],prop:objective?.prop,arc:a.arc||id===2||id===3,chain:a.chain>0,
     exact:objective?.prop==='rings',aim:!!(!other&&a.aim&&objective?.core),aimX:from.x,
     wide:[6,8,9,10,15].includes(id)||kind==='charge'||objective?.prop==='pulse',
     duration:objective?.prop==='rings'?1.26:objective?.via?.length?.84:a.arc?.69:.36,
     back:[2,3,12,14].includes(id)||objective?.prop==='rings'||objective?.prop==='mirror'}
 }
 function checkpoint(){
   const completed=s.phase
   s.phase++;s.step=0;s.wounds=0;s.hold=0;s.warn=0;s.next=3.9;s.defense=s.maxDefense
   s.tries=0
   mark()
   if(!s.practice&&s.local&&player.bosses[world]<s.phase){
    // Пропущенные чужие этапы не создают доход. Только новый личный вклад.
    const delta=rewardFor(world,completed)
    player.bosses[world]=s.phase
    player.metal=integer(player.metal+delta)
    if(s.dead)s.fall=0
    call('save')
    effect(s.dead?'win':'coin')
    if(s.dead){
     const reward=world===0?'Приём «Трос»':WEAPONS[2*world].name
     say(name+' повержен · '+reward+' · +'+delta+' металла',true)
     call('win')
    }else say((completed===0?'Броня разбита':'Щит удержан')+' · +'+delta+' металла',true)
   }else if(s.dead){
    s.fall=0
    say(s.practice?'Тренировка окончена':'Помоги в бою, чтобы получить награду',true)
   }else say(s.local?'Фаза пройдена':'Вступи в бой для личного зачёта',true)
 }
 function advance(){
   s.hold=0;s.wounds=0;s.timeLeft=0
   if(++s.step===plan[s.phase].length)checkpoint()
   else{
     mark()
     if(s.goal.prop==='catch'||s.goal.prop==='loop'){
       s.timeLeft=(s.goal.prop==='catch'?6.8:8.5)+Math.min(3,s.tries)*1.45+(s.mates?1:0)
     }
   }
 }
 function rewind(dt,p){
  s.reversed=Math.max(0,s.reversed-dt)
  if(s.dead||s.timeLeft<=0||s.travel||s.hold>0)return
  s.timeLeft=Math.max(0,s.timeLeft-dt)
  if(s.timeLeft>0)return
  // Последняя арена прокручивает заново только незавершённый фрагмент боя.
  s.reversed=1.08;s.step=0;s.wounds=0;s.tries++;s.warn=0;s.next=4.5;s.iframe=1.2
  mark()
  p.x=s.goal.x;p.z=entry-s.goal.d
  effect('miss');say('Петля времени · повтор фазы '+(s.phase+1),true)
 }
 function emit(kind,a,damage,step=s.step){
  const ev={t:'boss',w:world,f:Math.min(2,s.phase),s:step,k:kind,i:token+'.'+(++seq).toString(36),
    x:round(player.x),z:round(player.z),a:a.id,d:damage}
  remember(ev.i)
  call('send',ev)
 }
 function allowed(goal,k){
  if(k==='assist')return true
  if(goal.core)return k==='attack'||k==='charge'||k==='cast'
  if(goal.kind==='attack')return k==='attack'||k==='charge'
  return k===goal.kind
 }
 function reach(goal,a){
   if(goal.core)return Math.min(7.5,Math.max(3.05,a.range-.5))
   if(goal.choose)return 2.45
   return Math.min(3.21,a.radius+.67)
 }
 function count(kind,a,damage,remote){
   const goal=s.goal
   if(!remote){
    s.local=true
    emit(kind,a,damage)
    if(callbacks.contribute&&s.headsUp!==s.phase+1){
      s.headsUp=s.phase+1
      call('contribute',ROLES[s.phase])
    }
   }
   s.stun=1
   effect('hit')
   if(goal.core){
    s.wounds+=damage
    if(s.wounds<life()){mark();return}
    if(world===6||world===7)s.next=100
   }
   if(goal.move&&!remote){
     s.travel={x:player.x,z:player.z-entry,toX:goal.move[0],toZ:-goal.move[1],t:0,duration:1.04}
     s.flightOwner=player;s.iframe=1.43
     say(world===1?'Трос натянут · держись!':'Выброс пара внизу')
   }
   advance()
 }
 function shieldHit(k){
  s.parry=.58;s.iframe=.69
  if(s.warn>0){
    s.warn=0;s.next=3.2;s.stun=1
    effect('hit')
    if(k!=='jump')say('Удар отражён')
  }
 }
 function hit(p,kind='attack'){
  if(disposed||p!==player||!s.active||!inside(p)||!validKind(kind))return false
  if(!s.travel&&s.cool<=0&&s.hold<=0&&sideUse(s,p,entry,kind)){
    emit(kind,s.side,0,SIDE_STEP)
    effect('hit')
    say(WEAPONS[s.side.id].explore,true)
    return true
  }
  if(s.dead){
    if(world===7&&p.rebirth>=8&&!s.after&&(kind==='cast'||kind==='attack'||kind==='charge')){
     s.after=true;s.impact=1;s.aimX=0;s.aimZ=-21
     FX(p,'cast',15,3,{prop:'rings',via:[[0,19],[0,21],[0,23]]})
     say('Власть над судьбой · петля разорвана',true)
     effect('win');return true
    }
    if(kind==='assist'&&s.mates>0)return practice(p)
    return false
  }
  if(s.travel||s.cool>0||s.hold>0)return false
  const obj=s.goal,a=weaponAction(p,kind)
  if(kind==='jump')s.iframe=.51
  const dist=distance(p)
  if(kind==='assist'&&s.mates===0){say('Помощь доступна рядом с напарником');return false}
  if(dist>reach(obj,a)){
   if(obj.choose&&depth(p)>obj.d-2.6&&depth(p)<25.9&&Math.abs(p.x)<9.3&&Math.abs(p.x-Math.round(p.x/7)*7)<2.3){
     s.cool=.41;s.tries++;mark()
     say('Это отражение · ищи тень под ногами');return false
   }
   if(s.warn>0&&(kind==='jump'||kind==='assist'||(kind==='cast'&&a.shelter>.57))){
    shieldHit(kind);return true
   }
   if(kind!=='jump')say('К метке · '+Math.ceil(dist)+' м')
   return false
  }
  if(!allowed(obj,kind)){
    if(s.warn>0&&(kind==='jump'||kind==='assist')){shieldHit(kind);return true}
    if(kind!=='jump')say(obj.title+' · '+VERBS[obj.kind])
    return false
  }
  if(obj.core&&!(usePower(p)>0)){say('Для удара по ядру нужен хотя бы один повтор');return false}
  const damage=obj.core?Math.max(2,Math.round((6+18*usePower(p))*a.strength+(a.pierce?5:0)+a.echoes*2+a.chain*3)):0
  if(s.warn>0&&kind==='jump')shieldHit(kind)
  if(obj.hold){
   s.hold=obj.hold;s.holdKind=kind;s.parry=obj.hold+.29;s.iframe=obj.hold+.31
   say('Стой в круге · держи щит',true);return true
  }
  FX(p,kind,a.id,a.tier)
  s.cool=obj.core?a.cooldown:.28
  count(kind,a,damage,false)
  return true
 }
 function receive(e){
  if(!e||disposed||!player||e.t!=='boss'||e.w!==world||
     typeof e.i!=='string'||e.i.length>40||!e.i.length||events.has(e.i)||!validKind(e.k)||
     !Number.isInteger(e.a)||e.a<0||e.a>15||!inside(e)||!Number.isSafeInteger(e.d)||e.d<0||e.d>104)return false
  if(!Number.isInteger(e.f)||e.f<0||e.f>3||!Number.isInteger(e.s)||e.s<0||e.s>9)return false
  if(!s.active){
    // Игрок ещё добегает к воротам. До фактического входа не зачитываем ни одного попадания.
    const d=depth(player)
    if(!s.near||!finite(d)||d< -18||d>0||player.explore||
       (player.stage!=null&&Number(player.stage)!==world)||s.inbox.some(r=>r.e.i===e.i))return false
    const {t,w,f,s:step,k,i,x,z,a,d:damage}=e
    if(s.inbox.length>=18)s.inbox.shift()
    s.inbox.push({when:now,e:{t,w,f,s:step,k,i,x,z,a,d:damage}})
    return false
  }
  if(isSide(e)){
    if(e.d!==0||!sideUse(s,{x:e.x,z:e.z,weapon:e.a},entry,e.k,true))return false
    remember(e.i);say('Напарник открывает боковой путь');return true
  }
  if(s.dead||e.f!==s.phase||e.s!==s.step||!allowed(s.goal,e.k)||!!e.d!==!!s.goal.core)return false
  if(distance(e)>(s.goal.core?7.54:s.goal.choose?2.49:3.26))return false
  remember(e.i)
  // Присутствие рядом не выдаёт победу. Печать финала требует участия.
  if(!s.local&&!s.practice&&s.phase===2&&s.step===plan[2].length-1&&(!s.goal.core||s.wounds+e.d>=life())){
    say('Сделай свой удар для зачёта');return false
  }
  FX({x:e.x,z:e.z},e.k,e.a,0,s.goal,true)
  count(e.k,{id:e.a},e.d,true)
  return true
 }
 function practice(p){
  if(disposed||!inside(p)||player!==p||p.bosses[world]!==3||!s.dead)return false
  s=empty(0);s.practice=true;s.active=true;s.near=true
  mark();say('Повторный бой · награда уже получена',true)
  return true
 }
 function hazard(dt,p){
  if(s.dead||s.travel||s.hold>0||p.bosses[world]===3&&!s.practice)return
  if(s.warn<=0){
    s.next-=dt
    if(s.next<=0){
     s.aimX=p.x;s.aimZ=p.z-entry;s.radius=2.04+world*.079;s.warn=.001
     s.hand=s.aimX>0?1:0
    }
    return
  }
  s.warn+=dt/(1.85-.061*world)
  if(s.warn<1)return
  s.impact=1;s.warn=0;s.next=3.45-world*.125
  if(Math.hypot(s.aimX-p.x,s.aimZ-p.z+entry)>s.radius||s.jump>.23||s.iframe>0||s.parry>0){
    say('Уклонение');return
  }
  s.defense--;effect('miss')
  if(s.defense>0){say('Попадание · защита '+s.defense+'/'+s.maxDefense,true);return}
  // Только текущая фаза. Кошелёк, личный рекорд и пройденные этапы не меняются.
  s.step=0;s.wounds=0;s.timeLeft=0;s.tries++;s.defense=s.maxDefense;s.next=5;s.iframe=1.8
  mark()
  p.x=s.goal.x;p.z=entry-Math.max(.7,s.goal.d-2.27)
  say('Снова с фазы '+(s.phase+1)+' · всё сохранено',true)
 }
 function suggest(p){
  const extra=sideHint(s,p,entry)
  if(extra&&(s.warn<=.39||s.iframe>0||s.dead))return extra
  if(s.dead){
    if(world===7&&p.rebirth>=8&&!s.after)return 'Приём · разорви петлю'
    return s.practice?'Тренировка завершена':name+' повержен'
  }
  if(s.travel)return world===1?'Перелёт на тросе':'Полёт над паром'
  if(s.hold>0)return 'Не выходи из круга · '+s.hold.toFixed(1).replace('.',',')+' с'
  if(s.warn>.39&&s.iframe<=0&&s.jump<.23&&Math.hypot(s.aimX-p.x,s.aimZ-p.z+entry)<s.radius)return 'Опасность · прыгни или отойди'
  const dist=distance(p),a=weaponAction(p,s.goal.kind)
  if(s.goal.choose)return 'Найди тень под хранителем · Удар'
  const timer=s.timeLeft>0?' · '+Math.ceil(s.timeLeft)+' с':''
  if(dist>reach(s.goal,a))return s.goal.title+' · '+Math.ceil(dist)+' м'+timer
  return s.goal.title+' · '+VERBS[s.goal.kind]+timer
 }
 function result(p){
  const pos=s.goal?{x:s.goal.x,z:entry-s.goal.d}:null
  return {active:s.active,hint:s.active?suggest(p):'',phase:s.phase,health:s.health,name,
   role:ROLES[s.phase]||'done',need:s.goal?.kind||null,target:s.goal?.choose?null:pos,
   shadow:s.goal?.choose?pos:null,timeLeft:s.timeLeft,rewinding:s.reversed>0,
   step:s.step,defense:s.defense,maxDefense:s.maxDefense,warning:s.warn,holding:s.hold,
   travelling:!!s.travel,cooldown:s.cool,
   passage:s.side.open?'open':s.side.started?'moving':'closed',rings:s.side.rings,crystal:s.side.taken,
   extra:!s.side.started&&onPlate(p,entry),protected:s.iframe>0,practice:s.practice,done:s.dead,smash:s.impact}
 }
 function update(t,dt,p,others=[],cb={}){
  if(disposed||!p)return {active:false,hint:'',phase:0,health:1,name}
  callbacks=cb||{};now=finite(t)?t:now
  const elapsed=finite(dt)?clamp(dt,0,.25):0
  if(player!==p){finishMove();bind(p)}
  const here=inside(p),near=finite(p.z)&&depth(p)>-72&&depth(p)<82
  if(!here&&s.active){
    finishMove();bind(p)
  }
  if(here&&!s.active){
   if(!s.practice&&p.bosses[world]!==s.phase)bind(p)
   const gp=call('goal')
   goalPower=finite(gp)&&gp>0?gp:Math.max(1,p.power||1)
   s.defense=s.maxDefense=3+Math.floor(usePower(p)*2)+(p.weaponTier===3?1:0)
   s.active=true
   if(!s.dead)say(name+' · '+s.goal.title,true)
   if(s.inbox.length){
    const waiting=s.inbox.splice(0)
    for(const row of waiting)if(now>=row.when&&now-row.when<=5)receive(row.e)
   }
  }
  s.near=near;s.active=here;s.clock+=elapsed;s.calm=!!(callbacks.calm||p.reduced)
  s.impact=Math.max(0,s.impact-elapsed*2.7);s.stun=Math.max(0,s.stun-elapsed*3.1)
  s.cool=Math.max(0,s.cool-elapsed);s.iframe=Math.max(0,s.iframe-elapsed);s.parry=Math.max(0,s.parry-elapsed)
  if(s.hitfx&&(s.hitfx.age+=elapsed)>s.hitfx.duration)s.hitfx=null
  if(here&&s.hitfx?.aim&&s.hitfx.age/s.hitfx.duration<.5/(s.hitfx.path.length-1)){
    const dx=p.x-s.hitfx.aimX
    s.hitfx.path[1][0]=clamp(finite(p.aimX)?p.aimX:s.hitfx.aimX+dx*2.7,-1.7,1.7)
  }
  if(s.dead)s.fall=Math.min(1,s.fall+elapsed*1.28)
  s.finalLoop=world===7&&s.dead&&p.rebirth>=8&&!s.practice
  s.jump=clamp(Number(p.jump)||0,0,1)
  if(here){
   s.mates=0
   if(Array.isArray(others))for(const other of others)if(other!==p&&inside(other))s.mates++
   if(s.travel){
    const tr=s.travel
    tr.t=clamp(tr.t+elapsed/tr.duration,0,1)
    const v=tr.warp?(tr.t>=.5?1:0):tr.t*tr.t*(3-2*tr.t)
    p.x=tr.x+(tr.toX-tr.x)*v;p.z=entry+tr.z+(tr.toZ-tr.z)*v
    p.y=Math.sin(tr.t*Math.PI)*(tr.height||(world===1?2.45:3.48))
    if(tr.t>=1)finishMove()
   }
   stepSide(s,p,entry,elapsed,say,effect)
   rewind(elapsed,p)
   if(!s.dead&&s.hold>0){
    if(distance(p)>2.94){s.hold=0;s.parry=0;say('Вернись на плиту щита')}
    else if((s.hold-=elapsed)<=0){
      const a=weaponAction(p,s.holdKind)
      FX(p,s.holdKind,a.id,a.tier);s.cool=.24;s.hold=0;s.warn=0
      count(s.holdKind,a,0,false)
    }
   }
   if(!s.dead||s.finalLoop||onPlate(p,entry)){
    const attack=(Number(p.attack)||0)>.015,cast=(Number(p.cast)||0)>.015,jump=s.jump>.18
    if(cast&&!s.edge.cast)hit(p,'cast')
    else if(jump&&!s.edge.jump)hit(p,'jump')
    else if(attack&&!s.edge.attack)hit(p,p.charged?'charge':'attack')
    s.edge.attack=attack;s.edge.cast=cast;s.edge.jump=jump
    hazard(elapsed,p)
   }
  }
  s.px=finite(p.x)?p.x:0;s.pz=finite(p.z)?p.z-entry:0;s.look=s.px
  if(!disposed)view?.update(now,s)
  return result(p)
 }
 return {update,hit,receive,practice,root:view?.root||null,
   dispose(){if(disposed)return;disposed=true;finishMove();view?.dispose();events.clear();player=null;callbacks={}}}
}
