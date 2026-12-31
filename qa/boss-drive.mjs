// Только ввод для демонстрации. Профиль, состояние арены и часы не меняются.
// Оси мировые, скорость передвижения задаёт игра. На каждом кадре вызывайте ДО шага движения.
// t в секундах передаётся для единого интерфейса драйверов. Решения зависят от видимой цели.
export function nextBossInput(p,duel,t){
 const stop=action=>({x:0,z:0,action:action||null})
 if(!p||!duel||duel.done||duel.travelling||duel.holding>0)return stop()
 if(!Number.isFinite(p.x)||!Number.isFinite(p.z))return stop()
 if(!duel.active)return {x:0,z:-1,action:null}
 // В зале зеркал ориентиром служит единственная тень на полу, иных стрелок нет.
 const point=duel.target||duel.shadow
 if(!point)return stop()
 const dx=point.x-p.x,dz=point.z-p.z,dist=Math.hypot(dx,dz)
 if(!Number.isFinite(dist))return stop()
 const avoid=duel.warning>.68&&!duel.protected&&!(p.jump>.08)
 // Порог больше двух шагов даже на 20 Гц при скорости 4,65 м/с.
 if(dist>.51)return {x:dx/dist,z:dz/dist,action:avoid?'jump':null}
 if(duel.cooldown>0)return stop(avoid?'jump':null)
 if(!['attack','charge','cast','jump'].includes(duel.need))return stop()
 if(duel.need==='jump')return stop(p.jump>.08?null:'jump')
 if(avoid)return stop('jump')
 return stop(duel.need)
}
