import { check, isInt, isObject } from './store.mjs'
import { medals } from '../src/medals.js'
import { petBuff } from '../src/pet-state.js'
import { hasWeapon, upgradeCost } from '../src/boss-gear.js'
import { rewardFor } from '../src/boss-plan.js'

const MAX = 1e12
const groups = {
  counts:[4,MAX], bosses:[8,3], quests:[8,3], found:[8,1], weaponMastery:[16,3]
}
const fields = {
  power:MAX,best:MAX,earned:MAX,coins:MAX,reps:MAX,wins:MAX,duels:MAX,
  tier:4,combo:20,rebirth:8,stage:8,skin:8,palette:5,showcase:8,
  cleared:9,finalStep:4,metal:MAX,trophies:MAX,weapon:15,weaponTier:3,
  perks:255,earnedTime:MAX
}
const safe = (test) => check(test,'PROFILE','Проверь данные сохранения')
const trial = (test, reason) => check(test,'REWARD','Проверь результат. ' + reason,409)
const natural = n => isInt(n,MAX)
const bounded = (x,lo,hi) => Number.isFinite(x) && x>=lo && x<=hi

// A profile is a small JSON tree, never arbitrary browser storage or a session.
export function screen(x,depth=0,area='') {
  safe(depth<12)
  if (typeof x==='string') safe(x.length<=160)
  if (typeof x==='number') safe(Number.isFinite(x))
  if (!x || typeof x!=='object') return
  if (Array.isArray(x)) safe(x.length<=4096)
  else safe(Object.keys(x).length<=256)
  for (const [k,v] of Object.entries(x)) {
    // Only the route's boolean marker for a discovered secret passage is game data.
    if(area==='course' && k==='secret' && typeof v==='boolean')continue
    safe(k.length<=80 && !/^(?:__proto__|constructor|prototype|password|token|secret|authorization|cookie|session|bearer|email|address|phone)$/i.test(k))
    const next=depth===0 && k==='route'?'routes':area==='routes' && /^[0-7]$/.test(k)?'course':''
    screen(v,depth+1,next)
  }
}
function normalizeRoute(r,w) {
  safe(isObject(r))
  const q = {...r}
  for(const [k,max] of Object.entries({run:MAX,best:5,flag:5,bonus:w})) {
    q[k] ??= 0
    safe(isInt(q[k],max))
  }
  safe(q.best>=q.flag && (!q.flag || q.active === true))
  safe(q.skipped==null || isInt(q.skipped,31))
  q.skipped = (q.skipped||0)&((1<<q.flag)-1)
  q.bank=q.bonus
  for(let n=0;n<q.flag;n++)if(!(q.skipped & (1<<n)))q.bank+=[1,2,4,8,15][n]*(w+1)
  safe(!q.bonus || (q.flag >= 2 && q.secret===true))
  return q
}
export function normalize(raw, imported=false) {
  safe(isObject(raw))
  screen(raw)
  const p = structuredClone(raw)
  for (const k of ['id','name','uid','key','settings','controls','graphics','volume','offline','buff','network','slot','version']) delete p[k]
  const legacy = imported && p.journey !== 3
  if (legacy && natural(p.rebirth)) p.rebirth = Math.min(8,p.rebirth)
  for(const [k,max] of Object.entries(fields)) {
    if (p[k] == null) p[k] = (k==='skin'||k==='stage') ? p.rebirth : 0
    safe(isInt(p[k],max))
  }
  safe(p.stage<=p.rebirth && p.skin<=p.rebirth && p.showcase<=p.rebirth && p.wins<=p.duels)
  p.best = Math.max(p.best,p.power)
  for (const k of ['spareGold','sparePower']) {
    p[k] ??= 0
    safe(bounded(p[k],0,1))
  }
  for(const [k,[n,max]] of Object.entries(groups)) {
    safe(p[k]==null || Array.isArray(p[k]))
    p[k] = Array.from({length:n},(_,i)=>{
      const x=p[k]?.[i]??0
      safe(isInt(x,max))
      return x
    })
  }
  for(const k of ['visits','claims','missions','claimed']) {
    const ids = p[k] ?? []
    safe(Array.isArray(ids) && ids.length<=500 && ids.every(v=>{
      if(k==='claimed' && natural(v)) return true
      return typeof v==='string' && v.length>0 && v.length<=80
    }))
    p[k]=[...new Set(ids)]
  }
  if (legacy) {
    for(let i=0;i<p.rebirth;i++) p.bosses[i]=3
    if(p.rebirth<8 && p.cleared===p.rebirth+1) p.bosses[p.rebirth]=3
  }
  p.journey=3
  p.intro=!!(p.intro || p.reps || p.power || p.rebirth)
  p.legacy=false
  p.seal=!!p.seal || p.rebirth===8
  p.route ??= {}
  safe(isObject(p.route)||Array.isArray(p.route))
  p.route = Object.fromEntries(Object.entries(p.route).filter(([,v])=>v!=null).map(([k,v])=>{
    safe(/^[0-7]$/.test(k))
    return [k,normalizeRoute(v,+k)]
  }))
  p.titans ??= {}
  safe(isObject(p.titans) && natural(p.titans.runs??0))
  p.safe=Array.from({length:8},(_,w)=>{
    const point=p.safe?.[w]
    if (point==null) return null
    safe(bounded(point.x,-24,24) && bounded(point.z,-750,23))
    return {x:point.x,z:point.z}
  })
  p.trails=Array.from({length:8},(_,w)=>{
    const points=p.trails?.[w]??[]
    safe(Array.isArray(points) && points.length<=110 &&
      points.every(q=>Array.isArray(q) && q.length===2 && bounded(q[0],-24,24) && bounded(q[1],-750,23)))
    return points
  })
  p.pets ??= {}
  safe(isObject(p.pets))
  return p
}

function routeCaps(prev,p,seconds) {
  let total=0,runs=0
  for(let w=0;w<8;w++) {
    const a=prev.route[w]||{}, b=p.route[w]||{}
    const n=(b.run||0)-(a.run||0)
    trial(n>=0 && n<=2+seconds/3 && (b.best||0)>=(a.best||0),'Неверный номер забега')
    if((b.best||0)>(a.best||0))
      trial(n>0 || a.active,'Сначала начни забег')
    runs+=n
    if(!n) {
      trial(!b.active || (a.active && b.flag>=a.flag),'Пройденный флаг уже учтён')
      if(a.active && !b.active)
        total+=a.flag>=5 ? a.bank : Math.max(a.bank||0,[0,1,3,7,15,30][b.best||0]*(w+1)+w)
    } else {
      trial(w<=p.rebirth,'Маршрут пока закрыт')
      const completed=n+Number(!!a.active)-Number(!!b.active)
      total+=completed*([0,1,3,7,15,30][b.best||0]*(w+1)+w)
    }
    trial(!b.mini||a.mini||w<=p.rebirth,'Сначала открой мир со стражем')
    trial(!a.mini||b.mini,'Победа над стражем уже сохранена')
  }
  return {total,runs}
}

// A checked batch rather than a database write for every frame. This bounds
// the number of reps by elapsed server time, verifies unlocked chapters,
// cumulative counters, one-shot rewards and spending. It is not a replay of
// the 3D simulation. Inventory ownership and payouts are separately atomic.
export function validateProgress(prev,p,row,now,rules) {
  const elapsed=Math.max(0,(now-row.last_training)/1000)
  const credit=Math.min(1800,row.training_credit+elapsed*18)
  const reps=p.reps-prev.reps, duels=p.duels-prev.duels
  for (const k of ['best','earned','reps','wins','duels','tier','rebirth','earnedTime'])
    trial(p[k]>=prev[k],'Нельзя сбросить подтверждённый прогресс')
  for (const k of Object.keys(groups)) {
    trial(prev[k].every((v,i)=>p[k][i]>=v),'Нельзя сбросить выполненные задания')
  }
  trial(reps<=credit && p.counts.reduce((n,x,i)=>n+x-prev.counts[i],0)===reps,'Несовпадение числа повторов')
  trial(p.wins-prev.wins<=duels && duels<=1+elapsed/3,'Проверь результаты дуэлей')
  trial(p.rebirth<=prev.rebirth+1,'Главы проходят по порядку')
  const chapter=Math.min(prev.rebirth,7)
  const gain=(i)=>{
    const query={...p,rebirth:prev.rebirth,stage:chapter,streak:20}
    const base=rules.trainGain(query,i,'station')
    return Math.max(1,Math.ceil(base*1.5*4))
  }
  const cap=reps?Math.max(...[0,1,2,3].map(gain))*reps:0
  const peak=Math.min(MAX,prev.power+cap)
  trial(p.power<=peak && p.best<=Math.max(peak,prev.best),'Сила не соответствует тренировке')
  if (prev.rebirth!==p.rebirth) {
    trial(p.bosses[chapter]===3 && peak>=rules.threshold(chapter,10),'Сначала выполни условия перерождения')
  } else trial(p.power>=prev.power,'Сила сбрасывается только при перерождении')
  let phaseMetal=0, upgradeMetal=0
  const visited=new Set(p.visits)
  trial(prev.visits.every(k=>visited.has(k)),'Посещённые районы уже подтверждены')
  for(const entry of p.visits) {
    if(prev.visits.includes(entry))continue
    const visit=/^([0-7]):([0-9]{1,2})$/.exec(entry)
    trial(!!visit && +visit[1]<=p.rebirth,'Неверный номер посещённой точки')
  }
  for (let w=0;w<8;w++) {
    if(w>Math.min(7,p.rebirth)) {
      for (const k of ['quests','found','bosses']) trial(p[k][w]===prev[k][w],'Эта глава пока закрыта')
    }
    if(p.quests[w]>prev.quests[w])
      trial([3,5,7].filter(i=>visited.has(w+':'+i)).length>=p.quests[w],'Загляни в нужные районы')
    if(p.found[w]>prev.found[w])
      trial(visited.has(w+':9'),'Сначала найди тайник')
    if (p.bosses[w]>prev.bosses[w])
      trial(w<=prev.rebirth && (w<prev.rebirth || p.route[w]?.best===5),
        'Сначала дойди до ворот босса')
    for(let i=prev.bosses[w];i<p.bosses[w];i++) phaseMetal+=rewardFor(w,i)
  }
  trial(hasWeapon(p,p.weapon) && p.weaponTier===p.weaponMastery[p.weapon],'Сначала открой это оружие')
  for(let id=0;id<16;id++) {
    for(let level=prev.weaponMastery[id];level<p.weaponMastery[id];level++) {
      trial(hasWeapon(p,id),'Сначала открой это оружие')
      upgradeMetal+=upgradeCost(id,level)
    }
  }
  const gainMoney=p.earned-prev.earned
  const money=Math.max(petBuff(prev).money,petBuff(p).money,1)
  const stationBonus=peak>=rules.threshold(chapter,5) ? 2 : 0
  const coinCap=p.counts.reduce((sum,c,i)=>sum+(c-prev.counts[i])*Math.ceil(([1,2,3,5][i]+1+stationBonus)*money),0)
  trial(gainMoney<=coinCap,'Монеты не соответствуют повторениям')
  for(const list of ['claimed','claims','missions'])
    trial(prev[list].every(k=>p[list].includes(k)),'Список наград изменён')
  const earned=[]
  const table=medals(p)
  for(const id of p.claimed.filter(x=>!prev.claimed.includes(x))) {
    const m=table.find(x=>x.id===id)
    trial(m && m.current>=m.goal,'Задание ещё не выполнено')
    earned.push({source:'medal:'+id,value:m.reward})
  }
  const missions=p.missions.filter(id=>!prev.missions.includes(id))
  for(const id of missions) {
    const match=/^practice\.([1-9]\d{0,11})$/.exec(id)
    trial(!!match && +match[1]%240===0 && +match[1]<=p.reps && +match[1]>prev.reps,'Сначала выполни 240 повторов')
    earned.push({source:id,value:4})
  }
  const rises=k=>p[k].reduce((n,x,i)=>n+x-prev[k][i],0)
  const found=rises('found'), quests=rises('quests'), phases=rises('bosses')
  const titan=(p.titans.runs||0)-(prev.titans.runs||0)
  trial(titan>=0 && (!titan || p.rebirth===8 && titan<=1+elapsed/5),'Арена титанов пока закрыта')
  const oneShot=found*50+quests*30
  const bonus=earned.filter(x=>x.source.startsWith('medal:')).reduce((s,x)=>s+x.value,0)+duels*40+titan*180+oneShot
  const tierCost=[0,30,100,250,500].slice(prev.tier+1,p.tier+1).reduce((a,b)=>a+b,0)
  trial(p.coins<=prev.coins+gainMoney+bonus-tierCost+reps*stationBonus,'Баланс монет изменён без источника')
  trial(p.metal<=prev.metal+found*8+phaseMetal+missions.length*4+quests*5-upgradeMetal,'Металл изменён без источника')
  const {total,runs}=routeCaps(prev,p,elapsed)
  // The boss saves its last checkpoint before the campaign pays the trophy.
  // Both callbacks may land in one batch or in adjacent requests.
  for(let w=0;w<8;w++)if(p.bosses[w]===3 && prev.bosses[w]<3 && prev.rebirth===w)
    earned.push({source:'personal-boss:'+w,value:0})
  const trophiesDue=Math.max(0,p.trophies-prev.trophies-total)
  const cost=reps+runs*5+duels*12+titan*12+phases*2
  trial(cost<=credit,'Недостаточно времени на столько действий')
  for(let i=0;i<8;i++) if(p.found[i]&&!prev.found[i]) earned.push({source:'cache:'+i,value:50})
  return {credit:credit-cost,earned,trophiesDue}
}
