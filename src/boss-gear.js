// Весь предметный прогресс числовой. Индексы стабильны в профиле и сетевом кадре.
export const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n))
export const integer=(n,max=1e12)=>Number.isFinite(n)?clamp(Math.trunc(n),0,max):0
const rows=[
 ['Перчатки','Серия прямых','Удар с шагом','Разбить решётку','Сдвоенный удар','Выбить засов','Ударная волна','punch',0xffb640,4.0,1.04],
 ['Трос','Хлёсткий взмах','Захват и рывок','Перелететь к крюку','Длинная петля','Двойной захват','Рывок с разворотом','rope',0x36e1c5,7.2,.92],
 ['Щит','Удар кромкой','Возвратный бросок','Отразить луч','Парирование','Второй отскок','Защитный купол','shield',0x5494ff,5.7,1],
 ['Диски','Бросок ребром','Парный рикошет','Включить две мишени','Острые кромки','Тройной отскок','Веер дисков','disk',0x89d7ff,7.6,.91],
 ['Когти','Скрещённый рез','Выплеск энергии','Зацепиться за стену','Глубокая борозда','Перехват удара','Поглощение волны','claw',0xcd91ff,4.1,1.09],
 ['Копьё','Точный выпад','Сквозной бросок','Перепрыгнуть ров','Упор','Пронзающий бросок','Прыжок с ударом','spear',0xffb7e5,6.6,1.01],
 ['Репульсоры','Залп из ладони','Кольцевая волна','Подняться на потоке','Два луча','Магнитный захват','Усиленная тяга','pulse',0xff963e,7.5,.93],
 ['Импульсная пушка','Импульс','Пробой брони','Зарядить генератор','Стабилизатор','Пробой экрана','Перегрузка узла','cannon',0x5ce8ff,8.8,.89],
 ['Каменные кулаки','Удар глыбой','Раскол плиты','Обрушить стену','Тяжёлый захват','Удар по площади','Обвал','rock',0x9fe953,4.1,1.12],
 ['Сейсмическая дубина','Замах','Волна по земле','Поднять уступ','Толчок','Каменная гряда','Повторный толчок','club',0xe8c06a,5.4,1.07],
 ['Магические кольца','Дуга света','Портальная ловушка','Открыть короткий путь','Орбита','Двойной портал','Зеркальный щит','portal',0xff75dc,7.2,.97],
 ['Посох','Искра','Луч сквозь грань','Снять печать','Вторая грань','Широкий луч','Призма','staff',0xb3a7ff,8.5,.94],
 ['Грозовой молот','Прямой бросок','Разряд при возврате','Активировать кольца','Возврат по дуге','Цепной разряд','Точка приземления','storm',0x68ddff,7.8,1.03],
 ['Грозовая секира','Рубящий удар','Вихрь молний','Вызвать мост','Раскат','Ледяной настил','Дальний мост','axe',0x99a6ff,5.9,1.08],
 ['Рунный молот','Знак удара','Обратный ход','Разорвать петлю','След руны','Нить молнии','Печать судьбы','rune',0xffe6a8,8,1.06],
 ['Перчатка судьбы','Нить','Власть над судьбой','Остановить ловушку','Узел','Остановка волны','Разрыв времени','fate',0xffc767,6.8,1.10]
]
export const WEAPONS=Object.freeze(rows.map(([name,attack,charge,explore,u,v,w,effect,color,range,factor],id)=>Object.freeze({
 id,world:id>>1,name,attack,charge,explore,mastery:Object.freeze([u,v,w]),effect,color,range,factor
})))
const list=(raw,n,max,base)=>Array.from({length:n},(_,i)=>raw?.[i]===undefined?(base?.(i)||0):integer(raw[i],max))
export function hasWeapon(p,id){
 if(!Number.isInteger(id)||id<0||id>=16)return false
 const w=id>>1
 return id%2===0 ? (!id||integer(p.bosses?.[w],3)===3||integer(p.rebirth,8)>w) :
  integer(p.quests?.[w],3)===3 && integer(p.rebirth,8)>=w
}
export function initGear(p){
 const past=integer(p.rebirth,8)
 p.bosses=list(p.bosses,8,3,i=>i<past?3:0)
 for(let i=0;i<past;i++)p.bosses[i]=3
 p.quests=list(p.quests,8,3)
 p.metal=integer(p.metal)
 const fallback=past?Math.max(0,2*(past-1)):0
 const selected=hasWeapon(p,p.weapon)?p.weapon:fallback
 const levels=list(p.weaponMastery,16,3)
 if(p.weapon===selected&&p.weaponMastery?.[selected]===undefined)levels[selected]=integer(p.weaponTier,3)
 p.weaponMastery=levels
 p.weapon=selected
 p.weaponTier=levels[selected]
 return p
}
export function upgradeCost(id,tier){
 return Number.isInteger(id) && WEAPONS[id] && Number.isInteger(tier)&&tier>=0&&tier<3 ? [3,6,9][tier]+(id>>1) : 0
}
export function equipWeapon(p,id){
 if(!hasWeapon(p,id))return false
 p.weapon=id
 p.weaponTier=integer(p.weaponMastery?.[id],3)
 return true
}
export function improveWeapon(p,id,expected){
 if(!hasWeapon(p,id)||!Array.isArray(p.weaponMastery))return false
 const tier=integer(p.weaponMastery[id],3),cost=upgradeCost(id,tier)
 if(!cost||tier!==expected||integer(p.metal)<cost)return false
 p.metal-=cost;p.weaponMastery[id]=tier+1
 if(p.weapon===id)p.weaponTier=tier+1
 return true
}
// Короткий дескриптор для управления и VFX. Без изменения силы или правил дуэлей.
export function weaponAction(p,kind='attack'){
 const w=WEAPONS[integer(p.weapon,15)],tier=integer(p.weaponTier,3),id=w.id
 const heavy=kind==='charge',skill=kind==='cast',thunder=id===12||id===14
 const bounce=[2,3,6,10,12,14].includes(id),pierce=[4,5,7,9,11,13,15].includes(id)
 return {
  id,tier,label:skill?w.explore:heavy?w.charge:w.attack,kind,effect:w.effect,color:w.color,
  range:w.range+(heavy?1.4:0)+tier*.68,
  radius:1.55+tier*.16+(heavy?.54:0)+(id===8||id===9?.42:0),
  strength:w.factor*(heavy?1.68:skill?1.15:1)*(1+tier*.115),
  cooldown:Math.max(.18,(heavy?.53:.31)-tier*.03),
  shelter:([2,4,10,15].includes(id)?.65:.18)+.08*tier,
  arc:thunder&&tier>=1,chain:bounce&&tier>=2?1+(tier===3?1:0):0,
  aim:thunder&&tier===3,pierce:pierce&&tier>=2,
  echoes:(tier>=1&&[0,1,3,6,8,9,11,15].includes(id))?1+(tier===3?1:0):0
 }
}
export function exploreWeapon(p){
 const a=weaponAction(p,'cast')
 return {...a,ability:['break','swing','reflect','switch','climb','vault','fly','power','smash','lift','gate','unseal','rings','bridge','loop','freeze'][a.id],
  distance:Math.round((a.range*1.35+(a.id===13?3:0))*10)/10,
  seconds:2.4+.7*a.tier,targets:a.id===12?3+a.chain:1+a.chain}
}
