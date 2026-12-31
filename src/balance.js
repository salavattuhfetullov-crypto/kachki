// Public, deterministic thresholds. A player or a pet cannot increase the price of a level.
export const workoutNames=[
 ['Гантели','Груша','Жим штанги','Приседания'],
 ['Канат','Подтягивания','Толкание саней','Ящики'],
 ['Боевые канаты','Прыжки на тумбу','Тяга блока','Спарринг'],
 ['Дорожка','Силовой пресс','Гребля','Магнитные перчатки'],
 ['Шины','Бросок валуна','Становая тяга','Ворота'],
 ['Баланс','Колесо','Подъём плит','Реакция'],
 ['Цепи','Ковка','Колонны','Грозовой заряд'],
 ['Рунные кольца','Возврат молота','Небесный свод','Отражение грозы']
]
export const chapterTimes=[24,36,44,52,60,76,92,120].map((training,w)=>Object.freeze({training,route:[6,9,11,13,15,19,23,30][w]}))
const cadence=[.65,.56,.78,.85],gear=[1,1.5,2,2.5,3],stepFactor=[1,1.46,2.08,2.9]
const cap=(k,n)=>Math.max(0,Math.min(n,Math.floor(+k||0)))
export function tempo(w,i){return cadence[cap(i,3)]+.03*((cap(w,7)+cap(i,3)*2)%3)}
export function trainGain(p,i,mode='station'){
  const w=cap(p.rebirth,7),station=cap(i,3),t=tempo(w,station)
  const speed=stepFactor[station]*(1+w*.50)*(1+w*.26)*gear[cap(p.tier,4)]
  const efficiency=mode==='tap'?.35:mode==='tread'?.70:1
  const chain=(p.reps||0)<30?1:1+.004*cap(p.streak,20)
  return Math.round(1e6*speed*chain*t/(.65*.35)*efficiency)/1e6
}
const segments=[.046,.078,.088,.096,.10,.106,.112,.116,.124,.134]
const prices=chapterTimes.map(({training},w)=>{
  const row=[0]
  for(let n=0;n<10;n++){
    const i=n<2?0:n<5?1:n<8?2:3
    const base=trainGain({rebirth:w,tier:4,streak:14,reps:600},i)/tempo(w,i)
    const gearRamp=w?1:[.46,.55,.72,.81,.9,.98,1,1,1,1][n]
    const segment=Math.round(training*segments[n]*60*base*.817*gearRamp)
    row.push(row[n]+(w===0&&n===0?16:segment))
  }
  return Object.freeze(row)
})
export const BALANCE=Object.freeze(prices)
export const threshold=(w,n)=>prices[cap(w,7)][cap(n,10)]
export function levelFor(w,power){
 const row=prices[cap(w,7)]
 let i=0;while(i<10&&power>=row[i+1])i++
 return i
}
