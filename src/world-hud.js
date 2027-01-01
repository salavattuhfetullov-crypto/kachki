import {by,text,content,cVal} from './ui.js'
import {ic} from './icons.js'
import {heroIcon,runeIcon} from './hero-icons.js'
import {loot} from './loot.js'
import {cloud} from './cloud.js'
import {petInfo,RANK_COLORS,PET_EGGS} from './pet-data.js'
import {freeEgg} from './pet-state.js'
import {chapter,progression,clamp,gain,fmt,bestZone,goal,zones,names} from './rules.js'
import {threshold,levelFor} from './balance.js'
import {dockSound} from './sound.js'
import {beltAllowed,skillLabels} from './campaign.js'
const tag=(i,k='',n='')=>k?`<button class="placeV3" hidden id="${i}" data-do="${k}" data-n="${n}"></button>`:`<div class="placeV3 petTag3" id="${i}" hidden></div>`
const ring=(id,k,title,icon)=>`<button id="${id}" class="orb miniV3" data-do="${k}">${icon}<span>${title}</span></button>`
const compact=(v)=>String(Math.round(v*100)/100).replace('.',',')
const paws=`<svg viewBox="0 0 42 42" width="38" height="38" fill="#ffdd6c" stroke="#432113" stroke-width="1.5"><ellipse cx="7" cy="18" rx="4.3" ry="6"/><ellipse cx="16" cy="10" rx="4.6" ry="6.4"/><ellipse cx="27" cy="10" rx="4.3" ry="6.5"/><ellipse cx="35" cy="18" rx="4.3" ry="6"/><path d="M7 32Q8 26 16 20Q21 15 26 20Q37 28 35 33C34 41 25 35 21 35C15 35 7 41 7 32Z" fill="#f59032"/></svg>`
const egg=`<svg viewBox="0 0 44 44" width="38" height="38"><path fill="#f8cb49" stroke="#704607" stroke-width="2" d="M22 2C14 2 6 19 6 26a16 15 0 0 0 32 0C38 19 30 2 22 2Z"/><path d="M9 29l6-5 7 6 7-6 7 5" fill="none" stroke="#fffdee" stroke-width="6"/><path d="M16 15l4-5" stroke="white" stroke-width="5" stroke-linecap="round"/></svg>`
const sig=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13L12 5L20 13M12 5V20M4 4H20"/></svg>`
export function mountCampaign(story,g,p){
  const rail=document.querySelector('#gui .rail')
  rail.insertAdjacentHTML('beforeend',ring('petV','pets','Петы',paws)+ring('eggV','egg','Яйца',egg+'<i class="bubble" id="eggBubble" hidden>1</i>')+ring('heroV','heroes','Герои','<i id="face"></i>')+ring('teamV','team','Друзья',ic('users',35)))
  document.querySelector('#gui .teamStats').insertAdjacentHTML('beforeend',`<button class="plate cupsV3" data-do="atlas">${loot('trophy',26)}<b id="cups">0</b></button>`)
  by('gui').insertAdjacentHTML('beforeend',`
  <div id="v3Tools"><button data-do="atlas" aria-label="Карта">${ic('pin',23)}<b>Карта</b></button><button data-do="training" aria-label="Станции">${ic('train',24)}<b>Зал</b></button><button data-do="forge" aria-label="Кузница">${loot('dumbbell',25)}<b>Кузня</b></button></div>
  <div id="saveV3" hidden></div>
  <button id="pathInfo" data-do="path"><b id="levelV3"></b><small id="meterV3"></small><i><u id="fillV3"></u></i><strong id="factorV3"></strong></button>
  <div id="actionsRune"><button id="cast" data-do="cast" aria-label="Применить способность"></button><button data-do="jump" id="hop" aria-label="Прыжок">${sig}</button><button id="sprint" data-do="dash" aria-label="Рывок">»</button></div>
  <div id="effort" hidden><i></i><b></b></div><div id="runeReward" hidden></div>
  <div class="noticeV3" id="noticeV3" hidden></div>
  <div class="trackV3" id="trackV3" hidden><button data-do="atlas" id="trackTitle"></button><span id="trackMove"></span><button id="bossAim" data-do="aim">К метке</button><button id="bankTrack" data-do="lobby">В зал</button><i><b id="hpBar"></b></i></div>
  <div id="arenaKeys" hidden><button data-do="heavy">Заряд</button><button data-do="assist">Помочь</button></div>
  <div id="eggChoice" hidden></div>`)
  by('tags').insertAdjacentHTML('beforeend',[0,1,2].map(i=>tag('belt'+i,'belt',i)+tag('eggPrice'+i,'market',i)+[0,1,2].map(j=>tag('petLabel'+i+j)).join('')).join('')+tag('forgeMark','forge')+tag('recordMark','profile')+tag('secretMark','retro'))
  by('recordMark').textContent='Рекорды'
  by('forgeMark').textContent='Кузница'
  by('secretMark').textContent='Войти на крышу'
  by('gui').classList.add('hudV3');dockSound()
}
function prompt(g){
 const p=g.mine,c=g.campaign,w=c.world,held=g.working&&!p.tread
 let trigger='',caption=''
 if(c.hatch||g.story.busy||g.both||g.fight||c.duel?.active)return ''
 if(p.showcase){caption='Завершить превращение';trigger='resumeScene'}
 else if(freeEgg(p)&&p.z>-10){caption='Открыть здесь';trigger='hatchHere'}
 else if(c.retro){caption='На площадь';trigger='lobby'}
 else if(c.obj?.type==='secret'){caption='Секретная крыша';trigger='retro'}
 else if(c.obj?.type==='forge'){caption='В кузницу';trigger='forge'}
 else if(c.obj?.type==='record'){caption='Рекорды';trigger='profile'}
 else if(c.obj?.type==='egg'){caption='Открыть яйца';trigger='egg'}
 else if(c.roadState?.inRun)return ''
 else if(c.obj){caption=c.obj.name;trigger='atlas'}
 else if(p.rebirth<8&&p.power>=goal(p)&&p.bosses[p.rebirth]===3){caption='Переродиться';trigger='portal'}
 else if(p.tread){caption='Спрыгнуть';trigger='jump'}
 else if(p.reps<1&&g.time>2&&g.time<12){caption='Коснись экрана или зажми «Качать»'}
 else if(p.reps<10&&p.reps>0){caption='Яйцо в подарок · '+p.reps+' / 10'}
 else if(p.reps>=10&&p.reps<18&&p.z>=0&&g.time<95){caption='Под синюю арку';trigger='routeStart'}
 else if(p.rebirth>=8&&p.z>=0){caption='Арена титанов';trigger='titans'}
 if(!caption)return ''
 return trigger?`<button data-do="${trigger}">${trigger==='hatchHere'?egg:''}${caption} ${ic('right',15)}</button>`:'<span>'+caption+'</span>'
}
export function refreshCampaign(g){
 const p=g.mine,c=g.campaign,route=c.roadState,d=c.duel,w=progression(p),scene=c.world
 if(!p||!by('levelV3'))return
 const lv=p.rebirth>=8?10:levelFor(w,p.power),n=Math.min(80,10*w+lv)
 const next=threshold(w,Math.min(10,lv+1)),before=threshold(w,Math.min(9,lv))
 text('levelV3','Ур. '+n)
 text('meterV3',lv>=10?(p.rebirth>=8?'Все руны открыты':p.bosses[w]===3?'Перерождение':'Победи босса'):fmt(p.power)+' / '+fmt(next)+'  •  '+(['Стойка','Хват','След','Плечи','Костюм','Сила','Связка','Навык','Аура','Руна'][lv]))
 text('factorV3','×'+compact(p.buff?.power||1));text('cups',fmt(p.trophies))
 by('fillV3').style.width=(lv===10?100:clamp((p.power-before)/Math.max(1,next-before),0,1)*100)+'%'
 const face=by('face')
 if(face.look!==p.skin){face.look=p.skin;face.innerHTML=heroIcon(p.skin,43)}
 const cast=by('cast'),skill=(d?.active?p.rebirth:p.skin)||0
 if(cast.skin!==skill){cast.skin=skill;cast.innerHTML=runeIcon(Math.max(1,Math.min(8,skill)),26)+'<span>'+skillLabels[skill]+'</span>'}
 by('eggBubble').hidden=!freeEgg(p)
 by('saveV3').hidden=!g.persistent;if(g.persistent)text('saveV3',c.status())
 by('sprint').classList.toggle('cooling',g.time<(p.nextDash||0))
 cast.classList.toggle('cooling',g.time<(p.nextCast||0))
 const online=g.online
 if(online){
   const others=g.players.filter(a=>a!==p&&g.visible(a))
   text('peerPower',others.map(a=>fmt(a.power)).join(' · '))
 }
 const info=prompt(g)
 by('noticeV3').hidden=!info;content('noticeV3',info)
 const choose=by('eggChoice'),h=c.hatch
 choose.hidden=!h?.ready
 if(h?.ready)content('eggChoice',`<div><strong>${h.info.name}</strong> · ${h.info.rarity} · ×1,20</div><button data-do="addFriend">В отряд</button><button data-do="storePet">В коллекцию</button>`)
 const inRun=!c.retro&&!g.story.movie&&(d?.active||route?.inRun||p.explore)
 by('trackV3').hidden=!inRun;by('arenaKeys').hidden=!d?.active||!!d?.done
 by('gui').classList.toggle('racing',!!inRun);by('gui').classList.toggle('battleV3',!!d?.active)
 if(inRun){
   const boss=d?.active
   text('trackTitle',boss?d.name+' · '+Math.min(3,d.phase+1)+'/3':p.explore?'Боковой путь · '+p.quests[scene]+'/3':'Этап '+route.stage+'  ·  '+route.bank+' 🏆'+(route.next?'   +'+route.next:''))
   text('trackMove',boss?(p.pendingFate?'Примени знак судьбы':d.hint+'  '+d.defense+'/'+d.maxDefense):p.explore?'Найди районы и тайник':route.hint)
   by('bossAim').hidden=!boss||!d.target||d.done
   by('hpBar').style.width=100*clamp(boss?d.health:p.explore?1:route.shield/(route.maxShield||1),0,1)+'%'
 }
 const effort=by('effort')
 effort.hidden=!p.duration||p.training==null||g.both||inRun
 if(!effort.hidden){
   effort.firstChild.style.left=clamp(p.phase,0,1)*100+'%'
   effort.lastChild.textContent=p.precise?'Точно!':'Лови ритм'
 }
}
const place=(el,V,w,h,top=46)=>{
 const hide=!V?.show||V.y<top||V.y>h-46||V.x<32||V.x>w-32
 if(el.hidden!==hide)el.hidden=hide
 if(hide)return false
 const x=Math.round(V.x),y=Math.round(V.y)
 if(x!==el.X||y!==el.Y){el.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%)';el.X=x;el.Y=y}
 return true
}
export function placeCampaign(g){
 const p=g.mine,c=g.campaign,world=g.world,w=innerWidth,h=innerHeight,proj=world.project
 if(!p||!proj||!by('eggPrice0')||g.story.movie)return
 const near=(x,z,L)=>Math.hypot(p.x-x,p.z-z)<L
 const close=p.z>=-13&&!c.retro,ratio=p.buff?.power||1
 for(let i=0;i<3;i++){
   const x=[-11.32,-9,-6.68][i],z=i===1?-.08:.68,price=by('eggPrice'+i),idx=3*c.world+i
   const belt=by('belt'+i),tx=(i-1)*4
   if(place(price,close&&near(x,z,15.8)&&proj(x,2.9,z),w,h)){
     const e=PET_EGGS[idx];price.dataset.n=idx
     content(price.id,i===2?'Фазы':fmt(e.price)+loot(i===0?'coin':'trophy',15))
   }
   if(place(belt,close&&near(tx,-5.4,10.05)&&proj(tx,p.tread&&i===p.lane?3.18:1.58,-5.4),w,h)){
     const z=zones[bestZone(p)],seconds=z.duration*[1,.93,.87][i]
     const open=beltAllowed(p,c.world,i)
     content(belt.id,open?'+'+compact(gain(p,z,p.streak,g.together,'tread')*ratio/seconds)+'/с':ic('lock',14)+' '+(i===1?'Флаг':'Страж'))
     belt.classList.toggle('locked',!open)
   }
 }
 place(by('forgeMark'),close&&near(9,0,6)&&proj(9,3.8,0),w,h)
 place(by('recordMark'),close&&near(14.36,3.55,9)&&proj(14.36,3.84,3.55),w,h)
 const secret=c.points[9]
 place(by('secretMark'),c.obj?.type==='secret'&&proj(secret.x,2.8,secret.z),w,h)
 for(const z of zones){
   const el=by('zone'+z.id),i=z.id,r=Math.hypot(p.x-z.x,p.z-z.z)
   const visible=!c.hatch&&r<(c.retro?15:16)&&p.z>-11&&(c.retro||p.z>=8||Math.cos(g.story.angle)<.38||p.training!=null)
   if(place(el,visible&&proj(z.x,i===4?3.5:3.72,z.z),w,h)){
     const ready=p.power>=z.cost
     el.dataset.do=i===4?'pull':'go'
     const caption=i===4?p.rebirth>=7?'Портал':'Пробуди 7 рун':z.short
     const val=i===4?'':ready?'+'+compact(gain(p,z,p.streak,g.together)*ratio)+' за повтор':'от '+fmt(z.cost)
     content(el.id,`<span>${caption}${val?'<small>'+val+'</small>':''}</span><i></i>`)
     el.classList.toggle('closed',!ready&&i!==4)
   }
 }
 // Resolve close groups in projected pixels. Keep the local squad readable before showing distant names.
 const reserved=[],squads=[]
 let hidden=null
 for(let i=0;i<3;i++){
   const a=g.players[i],ok=a&&g.visible(a)&&chapter(a)===c.world&&!!a.retro===c.retro
   const dist=ok?Math.hypot(p.x-a.x,p.z-a.z):Infinity,el=by('label'+i)
   const show=ok&&a!==p&&(g.mode!=='solo'||dist<11)&&dist<24
   const v=show&&proj(a.x,2.9+(a.y||0)+1.4*(a.jump||0),a.z)
   const displayed=place(el,v,w,h,52)
   if(displayed)text(el.id,g.mode==='solo'?'Тренер':names[i]+' · '+fmt(a.power))
   if(!displayed&&a!==p&&ok&&g.online&&(!hidden||hidden.dist>dist))hidden={a,dist}
   if(displayed)reserved.push({x:v.x,y:v.y,rx:38,ry:11})
   if(ok&&dist<13){
     const head=proj(a.x,(a.y||0)+1.85+1.4*(a.jump||0),a.z)
     if(head?.show)reserved.push({x:head.x,y:head.y+5,rx:15,ry:15})
   }
   const labels=ok&&dist<10&&!c.hatch&&(a===p||!c.hideOthers)?world.petLabels?.(i):null
   if(labels?.length)squads.push({i,a,dist,labels})
   else for(let j=0;j<3;j++){const q=by('petLabel'+i+j);if(!q.hidden)q.hidden=true}
 }
 if(squads.length>1)squads.sort((a,b)=>a.dist-b.dist||a.i-b.i)
 for(const {i,a,dist,labels} of squads){
   for(let j=0;j<3;j++){
     const item=labels?.[j],q=by('petLabel'+i+j)
     const v=item&&proj(a.x+item.x,(a.y||0)+item.y+.15+.6468*(a.jump||0)+(a.tread?.22:a.training!=null?.18:0),a.z+item.z)
     if(v?.show){
       if(q.code!==item.code){const info=petInfo(item.code);if(!info){q.hidden=true;continue}
         q.style.setProperty('--pet-rank',RANK_COLORS[info.rank]);q.innerHTML=`<b>${info.name}${info.shiny?' ★':''}</b><small>${info.rarity}</small>`;q.code=item.code}
       const small=!!a.speed||a!==p||!!c.roadState?.inRun
       q.classList.toggle('small',small)
       const em=small?10:clamp(h*.0176,11,18)
       const rx=4+em*Math.max(q.firstElementChild.textContent.length*.36,q.lastElementChild.textContent.length*.287),ry=em*1.08+2
       let found=false
       for(let n=0;n<(a===p?4:2);n++){
         const y=v.y-n*(2*ry+2)
         if(y<48)break
         if(reserved.some(b=>Math.abs(v.x-b.x)<rx+b.rx&&Math.abs(y-b.y)<ry+b.ry))continue
         v.y=y;reserved.push({x:v.x,y,rx,ry});found=true;break
       }
       if(!found)v.show=false
     }
     place(q,v,w,h)
   }
 }
 const pointer=by('direction');pointer.hidden=!hidden
 if(hidden){
   const {a,dist}=hidden,side=Math.cos(g.story.angle)*(a.x-p.x)-Math.sin(g.story.angle)*(a.z-p.z)<0
   pointer.dataset.do='atlas';pointer.style.left=side?'19%':'81%';pointer.style.top='53%'
   text('direction',(side?'‹ ':'')+names[a.id]+' · '+Math.round(dist)+' м · эт. '+(5*c.world+Math.min(5,1+(a.flag||0)))+(side?'':' ›'))
 }
}
