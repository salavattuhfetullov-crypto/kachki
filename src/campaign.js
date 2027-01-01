import {Progress,copy} from './progress.js'
import {cloud} from './cloud.js'
import {alignZones,goal,gain,chapter,progression,worlds,clamp,angular,zones,unlock,lengths,nearZone,bestZone,fmt,names,write,read} from './rules.js'
import {threshold,levelFor,tempo} from './balance.js'
import {createBoss} from './boss.js'
import {createHatch} from './companions.js'
import {plazaMap} from './plaza.js'
import {createCourse,courseStep,routeBest,returnToPlaza,travelToFlag} from './course.js'
import {openAtlas} from './atlas.js'
import {openForge,initGear,weaponAction,exploreWeapon} from './forge.js'
import {openPets} from './pets.js'
import {hatchPet,equipPet,freeEgg,initPets} from './pet-state.js'
import {petInfo} from './pet-data.js'
import {by,button} from './ui.js'
import {sfx,foley,audioWorld,pref} from './sound.js'
import {openWardrobe} from './wardrobe.js'

const distance=(p,x,z)=>Math.hypot(p.x-x,p.z-z)
const eggX=[-11.32,-9,-6.68]
const beltX=[-4,0,4]
const u=(v)=>Math.max(0,v)
const copyPoint=(p,x,z)=>Object.assign(p,{x,z,y:0,yaw:Math.PI,target:null,speed:0,action:'idle',elapsed:0,duration:0,phase:0,auto:0,training:null,jump:0,jumpTime:0,tread:false,cast:0,attack:0,dashClock:0,source:'tap',step:p.rebirth>=8?10:levelFor(progression(p),p.power)})
export const beltAt=p=>beltX.findIndex(x=>Math.abs(p.x-x)<1.07&&Math.abs(p.z+5.4)<1.6)
export const eggAt=p=>eggX.findIndex((x,i)=>distance(p,x,i===1?-.08:.68)<1.65)
export const beltAllowed=(p,w,i)=>i===0||(i===1?routeBest(p,w)>0:!!p.route?.[w]?.mini)
export const skillLabels=['Замах','Паутина','Щит','Волна','Полёт','Прыжок','Портал','Вернуть','Судьба']
export class Campaign extends Progress{
  constructor(g){
    super(g);this.zoom=1;this.world=0;this.length=lengths[0];this.points=[]
    this.retro=false;this.hideAura=!!read('muteAura');this.hideOthers=!!read('muteGuests')
  }
  start(){
    this.setup()
    const g=this.g,p=g.mine
    this.duel=null;this.zoom=1;this.roadState=null;this.retro=false;this.hatch=null;this.bank=null;this.freeOff=false
    this.now=0;this.bonusAt=0;this.trace=[];this.due=0;this.lastBell=-20;this.nextLabel=0;this.obj=null
    this.speech='';this.stateHint='';this.returnScene=null;this.autoCam=0
    for(const a of g.players){
      let place=a.key&&!g.both&&!g.online&&a.safe?.[chapter(a)]
      if(place&&place.z<-10)place=null
      copyPoint(a,place?.x??a.x,place?.z??a.z)
      a.intro=true;a.earnedStart=a.earnedTime||0;a.clock=0;a.jumpTime=0;a.explore=false
      if(a.key){initPets(a);initGear(a);g.story.petSync(a)}
      else {a.stage=p.stage;a.skin=a.rebirth=p.rebirth}
    }
    if(p.pendingFate&&p.rebirth>=8&&!p.showcase){
      p.stage=7;copyPoint(p,0,-12-lengths[7]-2)
      this.note('Власть над судьбой · примени восьмую руну',4200)
    }
    this.bind(chapter(p))
    if(p.showcase&&!g.both)setTimeout(()=>{if(g.mine===p&&!g.story.busy&&!g.ui.page)g.story.scene(p,p.showcase,false)},600)
  }
  bind(w,retro=false){
    this.victory=false;this.victoryWait=0;this.world=w;this.length=lengths[w];this.retro=retro
    const map=plazaMap(w,this.length);this.points=map.points;this.barriers=map.barriers
    alignZones(w,retro)
    this.g.mine.retro=retro;this.g.story.angle=this.g.story.elevation=0;this.zoom=1
    this.g.mine.explore=false;this.roadState=null;this.duel=null;this.trace=[];this.ghost=null
    this.rebind();audioWorld(this.g.mine.rebirth)
    this.g.requestSync();this.g.lastHUD=0
  }
  rebind(){
    this.boss?.dispose();this.g.world?.zone?.(this.world,this.length,this.retro);this.boss=this.retro?null:createBoss(this.g.world?.scene||null,this.world,this.length)
  }
  stop(){
    this.end();this.clearHatch();this.boss?.dispose();this.boss=null;this.g.world?.unzone?.();this.bank=null
    this.g.story.modal=false
  }
  commit(p=this.g.mine){
    this.g.save(p);this.g.requestSync()
    return this.g.persistent?this.flush():Promise.resolve(true)
  }
  note(t,d=2150){if(t)this.g.ui.toast(String(t),d)}
  safeTravel(p,x,z){
    this.victoryWait=0;this.g.clearInput();copyPoint(p,x,z);p.safe[this.world]={x,z}
    this.g.story.angle=this.g.story.elevation=0;this.g.world?.reset();this.commit(p)
  }
  back(bank=false){
    const p=this.g.mine
    if(this.retro)this.bind(this.world)
    returnToPlaza(p,bank);p.explore=false;this.roadState=null;this.duel=null
    this.safeTravel(p,0,4);this.g.ui.close()
  }
  to(w){
    const g=this.g,p=g.mine
    if(w<0||w>Math.min(p.rebirth,7))return
    g.ui.close();returnToPlaza(p,true);p.stage=w;this.bind(w);this.safeTravel(p,0,5)
    this.note(worlds[w]+' · Этап '+(w*5+1))
  }
  enterRetro(){
    this.g.ui.close();const p=this.g.mine
    if(this.retro){this.back();return}
    if(!p.found.some(Boolean))return this.note('Найди тайник на боковой улице')
    returnToPlaza(p,true);this.bind(this.world,true);this.safeTravel(p,0,2.4);this.note('Секретная крыша · ретрозал')
  }
  actors(){
    const g=this.g
    return g.players.filter(a=>a&&g.visible(a)&&chapter(a)===this.world&&!!a.retro===this.retro)
  }
  atlas(){
    const g=this.g,p=g.mine,w=this.world,L=this.length
    if(!p||g.story.busy||g.fight)return
    if(this.retro){this.back();return}
    g.story.lock()
    const players=this.actors().map(a=>({id:a.id,x:a.x,z:a.z,name:a===p?'Ты':g.mode==='solo'?'Тренер':names[a.id],stage:a===p?routeBest(a,w):a.flag||0}))
    g.story.cleanup=openAtlas({p,world:w,length:L,points:this.points,players,stage:routeBest(p,w),
      requirements:[1,2,3,4,5].map(i=>threshold(w,2*i)),
      close:()=>g.story.unlock(),
      travel:(x,z)=>{
        if(g.mine!==p)return
        const local=Math.round((-z-12)*5/L)
        if(Math.abs(x)<.2&&local>0&&local<=5&&Math.abs(z+12+local*L/5)<6){
          p.explore=false;copyPoint(p,0,2.5)
          if(!travelToFlag(w,L,p,local,this.callbacks(p)))this.note('Сначала дойди до флага')
          g.world.reset();g.story.angle=0;this.commit(p)
        }else{
          returnToPlaza(p,false);p.explore=z< -11&&Math.abs(x)>7
          this.safeTravel(p,x,z)
        }
      }})
  }
  forge(p){
    const g=this.g
    if(g.story.busy||!p?.key)return
    g.story.lock()
    g.story.cleanup=openForge(p,{close:()=>g.story.unlock(p),save:()=>this.commit(p),
      note:t=>this.note(t),canSpend:()=>!this.offline()})
  }
  wardrobe(p){
    const g=this.g;if(g.story.busy||!p?.key)return;g.story.lock()
    g.story.cleanup=openWardrobe(p,{save:()=>this.commit(p),close:()=>g.story.unlock(p),replay:i=>g.story.scene(p,i,true)})
  }
  pets(p,mode='list',egg=this.world*3){
    const g=this.g,s=g.story;if(s.busy||!p?.key||this.hatch)return
    if(freeEgg(p)&&mode!=='list'&&!this.freeOff&&p===g.mine)return this.giftEgg(p)
    s.lock()
    const net=g.persistent?{hatch:(i,n)=>this.change('hatch',i,n),merge:ids=>this.change('merge',ids)}:{}
    s.cleanup=openPets(p,()=>s.unlock(p),mode||'list',{...net,egg,base:()=>gain(p,zones[bestZone(p)],p.streak),
      offline:()=>this.offline(),isReserved:id=>g.persistent&&cloud.isReserved(id),
      hit:i=>{foley(i===3?4:0,.99+i*.09,.5);if(i===3)sfx('coin')},
      save:()=>{s.petSync(p);return this.commit(p)},
      gift:!g.persistent?undefined:pet=>{
        if(!g.persistent){this.note('Войди в постоянный мир и перенеси свой профиль, чтобы дарить питомцев',4200);return}
        const quit=s.cleanup;s.cleanup=null;quit?.();if(s.modal)s.unlock()
        this.social('gift',pet)
      }})
  }
  async giftEgg(p){
    const g=this.g;if(!freeEgg(p)||this.hatch||this.hatching||this.offline())return
    this.hatching=true;g.clearInput();p.tread=false;p.duration=p.speed=0;p.action='idle';p.training=null
    try{
      const pet=g.persistent?(await this.change('hatch',-1,1))[0]:hatchPet(p,-1)
      if(!pet||g.mine!==p)return
      const info=petInfo(pet)
      this.hatch={time:0,x:p.x+1.54,z:p.z-1.6,model:g.world.scene?createHatch(g.world.scene):null,pet,info}
      g.story.angle=0;g.story.elevation=0;this.commit(p);sfx('coin')
    }catch(e){this.note(e.message)}
    finally{this.hatching=false}
  }
  clearHatch(){this.hatch?.model?.dispose();this.hatch=null;this.hatching=false}
  finishEgg(team){
    const p=this.g.mine
    if(!this.hatch)return
    if(team&&equipPet(p,this.hatch.pet.id)){this.g.story.petSync(p);this.note('Искра в отряде · 10 касаний дают 12 силы вместо 10',3200)}
    this.clearHatch();this.commit(p);this.g.clearInput()
  }
  go(p,i,auto=true){
    const g=this.g;if(!p||g.fight||this.hatch||!zones[i])return
    const zone=zones[i]
    if(i===4){if(p.key)g.ui.open('portal');return}
    if(p.power<zone.cost){if(p.key)this.note('Нужно ещё '+fmt(zone.cost-p.power)+' силы');return}
    if(p.z< -11&&!this.retro){if(p.key)this.note('Вернись на площадь через карту');return}
    p.target={x:zone.x,z:zone.z,id:i,train:auto};p.auto=0;p.duration=0;p.tread=false;p.training=null
    if(p===g.mine&&!this.retro){g.story.angle=Math.PI;g.story.elevation=.55}
  }
  tap(pt){
    const g=this.g,p=g.mine
    if(this.hatch||this.hatching||!p||g.story.busy)return
    if(this.duel?.active){this.attack(p,false);return}
    if(pt&&p.z>=-11&&Math.hypot(pt.x-p.x,pt.z-p.z)<22){
      const zone=nearZone(pt)
      if(zone===4)return g.story.begin(p,false)
      if(zone>=0)return this.go(p,zone,true)
      if(!this.retro){
        const i=beltAt(pt)
        if(i>=0)return this.treadTarget(i)
        const e=eggAt(pt);if(e>=0)return this.pets(p,'egg',this.world*3+e)
        if(distance(pt,9,0)<2.06)return this.forge(p)
        if(distance(pt,14.4,3.55)<2.1)return g.ui.open('stats')
      }
    }
    this.press(p)
  }
  treadTarget(i){
    const p=this.g.mine
    if(!beltAllowed(p,this.world,i))return this.note(i===1?'Дойди до первого флага':'Победи мини-босса')
    if(p.z< -11||this.retro)return
    p.target={x:beltX[i],z:-5.4,belt:i};this.g.story.angle=0
  }
  press(p){
    const g=this.g
    if(this.hatch||this.hatching||g.story.busy)return
    if(this.duel?.active&&p===g.mine){p.heldAt=g.time;p.primed=true;return}
    if(p.target?.train){p.auto=1;return}
    if(p.duration){
      if(Math.abs(p.phase-.36)<.12*(p.buff?.precision||1))p.precise=true
      // A touch after the score appears queues exactly one following rep.
      if(p.phase>=.46&&!p.tread)p.auto=1
      return
    }
    const i=nearZone(p)
    if(i===4){g.ui.open('portal');return}
    if(i>=0&&p.power>=zones[i].cost)return this.beginRep(p,'station',i)
    if(!p.tread)this.beginRep(p,'tap',bestZone(p))
  }
  beginRep(p,source,i){
    if(p.duration||this.hatch||this.hatching||p.target?.train&&source==='tap')return
    const z=zones[i];p.source=source;p.zone=i;p.phase=0;p.elapsed=0;p.auto=0
    p.training=source==='station'?i:null
    p.duration=source==='station'?z.duration:Math.max(.26,z.duration*(source==='tread'?[1,.93,.87][p.lane]||1:1))
    if(source==='station'){p.yaw=this.retro?0:Math.PI;p.action=z.action;p.speed=0}
    else if(source==='tread'){p.yaw=Math.PI;p.action='run';p.speed=1}
    else{p.attack=.025;p.charged=false;if(!p.speed)p.action='punch'}
  }
  reward(p,r){
    const w=progression(p)
    if(p.source==='station'){
      if(p.prevStation!=null&&p.prevStation!==p.zone&&p.step>=5&&this.g.time-(p.prevStationTime||0)<23){
        p.coins+=2;this.note('Связка упражнений · +2 монеты',1400)
      }
      p.prevStation=p.zone;p.prevStationTime=this.g.time
    }
    if(p.reps===10&&freeEgg(p))sfx('rise',1.22)
    if(p.reps%240===0&&p.reps){
      const token='practice.'+p.reps
      if(!p.missions.includes(token)){
        p.missions.push(token);p.metal+=4
        this.note('Серия тренировок · +4 металла. Загляни в кузницу')
      }
    }
    if(p.bosses[w]===3&&p.power>=goal(p)&&p.rebirth<8)p.cleared=p.rebirth+1
  }
  jump(p){
    if(!p||p.jumpTime>0||this.hatch||this.hatching||this.g.story.busy)return
    if(p.tread||p.training!=null){p.duration=p.auto=0;p.training=null;p.tread=false;p.landOff=1.6;p.action='idle'}
    p.jumpTime=.0001;p.jump=.001;p.target=null;foley(3,1,.29)
    if(this.duel?.active)this.boss.hit(p,'jump')
  }
  dash(p){
    if(!p||this.g.time<(p.nextDash||0)||this.hatch||this.g.story.busy)return
    const [x,z]=this.g.axis(p),run=Math.hypot(x,z)>.12
    p.dashX=run?x:Math.sin(p.yaw);p.dashZ=run?z:Math.cos(p.yaw);p.dashClock=.23
    p.nextDash=this.g.time+1.62;p.target=null;p.tread=false;p.duration=0;p.training=null;foley(0,1.3,.44)
  }
  attack(p,heavy=false){
    if(!p||this.g.time<(p.nextAttack||0)||this.hatch)return
    const kind=heavy?'charge':'attack',a=weaponAction(p,kind)
    p.primed=false;p.attack=.03;p.charged=heavy;p.nextAttack=this.g.time+a.cooldown;p.toolFX=a
    this.boss?.hit(p,kind);sfx('punch',heavy?.7:1,.5);this.g.requestSync()
  }
  skill(p){
    if(!p||this.hatch||this.g.time<(p.nextCast||0))return
    p.nextCast=this.g.time+1.13;p.cast=.035;p.toolFX=exploreWeapon(p);p.precise=true
    if(this.duel?.active){this.boss.hit(p,'cast');sfx('rise');return}
    if(p.rebirth>=8&&p.pendingFate&&this.world===7&&p.z<=-12-this.length&&!this.duel?.active){p.pendingFate=false;this.g.burst('win');this.note('Власть над судьбой · петля разорвана');this.back(true);return}
    if(p.tread||p.training!=null){this.note('Точный повтор · +25%');return}
    const a=p.toolFX;this.note(a.label,1350)
    if(['fly','swing','bridge','vault','lift','gate','climb'].includes(a.ability)){
      this.jump(p);this.dash(p);p.air=a.ability==='bridge'?a.seconds:.74
    }else if(['reflect','freeze','power','loop'].includes(a.ability)){
      const q=p.route[this.world]
      if(q?.active&&this.roadState)q.shield=Math.min(this.roadState.maxShield||100,(q.shield||0)+4+a.tier*2)
      p.guard=a.seconds
    }else{this.attack(p,true);p.findUntil=this.g.time+a.seconds}
    sfx('rise',1.15,.42);this.g.requestSync()
  }
  tick(dt){
    const g=this.g,p=g.mine;if(!p||g.story.busy||g.fight||g.ui.page)return
    this.now+=dt
    if(this.victoryWait>0){
      this.victoryWait=Math.max(0,this.victoryWait-dt)
      if(!this.victoryWait){
        const w=this.world
        if(w!==7||p.rebirth!==7||p.power<goal(p))this.back(true)
        if(p.cleared===p.rebirth+1&&p.rebirth===w)g.ui.open('portal')
      }
    }
    if(this.hatch){
      const h=this.hatch,old=h.time
      h.time+=dt;const progress=Math.min(1,h.time/(pref.reduced?.55:2.4))
      h.model?.update(progress,h.x,h.z,h.info.code)
      if(!h.ready&&progress>=1){h.ready=true;g.burst('buy');sfx('coin',1.22)}
    }
    const shown=chapter(p)
    if(this.world!==shown)this.bind(shown)
    if(g.persistent&&cloud.currentWorld&&this.now>=this.nextLabel){
      this.nextLabel=this.now+1
      if(cloud.currentWorld.code)g.code=cloud.currentWorld.code
    }
    this.autoCam+=(((p.tread?.45:0))-this.autoCam)*(1-Math.exp(-dt*3))
  }
  callbacks(p){
    return {note:t=>this.note(t),sound:k=>sfx(k),save:()=>this.commit(p),
      askBank:(yes,no)=>{this.bank={yes,no};this.g.ui.open('bank')},
      boss:()=>{p.speed=0;p.target=null;p.tread=false;p.action='idle';p.duration=0;p.training=null;this.g.story.angle=0;this.note('Арена · найди светящуюся плиту')},
      recommend:local=>threshold(this.world,Math.min(10,local*2))}
  }
  visit(p){
    const w=this.world
    this.obj=null
    for(let i=0;i<this.points.length;i++){
      const pt=this.points[i],d=distance(p,pt.x,pt.z)
      if(d>(pt.type==='district'?4.15:pt.type==='egg'?3.95:2.95))continue
      this.obj=pt
      const tag=w+':'+i
      if(p.visits.includes(tag))continue
      p.visits.push(tag)
      if(pt.type==='district'){
        p.quests[w]=Math.min(3,p.quests[w]+1);p.coins+=30;p.metal+=5
        this.note(pt.name+' · '+p.quests[w]+'/3  +5 металла'+(p.quests[w]===3?' · Оружие в кузнице':''),3900)
      }else if(pt.type==='secret'&&!p.found[w]){
        p.found[w]=1;p.metal+=8;p.coins+=50;this.note('Тайник! +8 металла · открыт ретрозал',4200)
      }else if(pt.type==='side')this.note('На карте открыта точка «'+pt.name+'»')
      p.safe[w]={x:pt.x,z:pt.z};sfx('coin',1.24);this.commit(p)
    }
  }
  rewardBoss(p){
    if(p!==this.g.mine||this.victory)return
    this.victory=true
    const w=this.world
    if(p.bosses[w]===3&&p.rebirth===w){
      p.trophies++;if(p.power>=goal(p))p.cleared=p.rebirth+1
    }
    this.g.burst('win')
    this.victoryWait=1.38
    this.commit(p)
  }
  route(p,dt){
    const g=this.g,w=this.world,L=this.length
    if(p.explore){
      p.y=0;this.roadState=null;this.duel=null
      this.visit(p)
      return
    }
    const begin=p.route?.[w]?.run||0
    const last=p.route?.[w]?.flag||0
    if((!p.pendingFate||w!==7||p.z> -12-L)&&(!this.duel?.active||p.z> -12-L)){
      this.roadState=courseStep(w,L,p,g.time,dt,this.callbacks(p))
      if(p.jump===0&&p.y<0)p.jumpTime=0
    }
    const q=p.route?.[w]
    if(q?.active&&q.run!==begin){this.trace=[];this.started=g.time;this.traceAt=0;this.ghost=p.trails[w]}
    if(q?.active&&this.roadState?.inRun&&g.time>=(this.traceAt||0)&&!this.duel?.active){
      this.traceAt=g.time+L/430
      const pr=this.trace.at(-1)
      if(!pr||Math.abs(pr[1]-p.z)>.6)this.trace.push([Math.round(p.x*10)/10,Math.round(p.z*10)/10])
      if(this.trace.length>110)this.trace.splice(1,1)
    }
    if(q?.flag===5&&last<5&&this.trace.length>=5){
      const time=Math.max(1,Math.round(g.time-this.started))
      p.trails[w]=this.trace.slice()
      if(g.persistent&&!this.offline())this.flush().then(ok=>{if(ok&&g.mine===p)cloud.record(p.trails[w],time).catch(()=>{})})
    }
    if(p.z> -12)this.visit(p)
    else this.obj=null
    if(!this.boss)return
    if(!this.bossHook||this.bossHook.p!==p)this.bossHook={p,goal:()=>goal(p),save:()=>this.commit(p),note:t=>this.note(t),
      sound:k=>sfx(k),send:e=>g.net?.send(e),win:()=>this.rewardBoss(p),calm:pref.reduced}
    if(p.z>-L+55&&!this.duel?.active){if(this.boss.root)this.boss.root.visible=false;this.duel=null;return}
    if(this.boss.root)this.boss.root.visible=true
    const others=g.mode==='solo'?[]:this.actors().filter(a=>a!==p)
    this.duel=this.boss.update(g.time,dt,p,others,this.bossHook)
    if(this.duel.active&&p.primed){
      const ready=g.time-p.heldAt>=.43
      if(ready||!g.pressed(p.id))this.attack(p,ready)
    }else p.primed=false
    if(w===7&&this.duel.active&&this.duel.done&&p.pendingFate&&p.cast>.04){
      p.pendingFate=false;this.commit(p);g.burst('win');this.note('Власть над судьбой · петля разорвана')
      setTimeout(()=>{if(g.mine===p&&p.rebirth>=8&&this.world===7&&p.z<=-12-L&&!g.story.busy)this.back(true)},1700)
    }
  }
  move(p,dx,dz,dt){
    const retro=this.retro,L=this.length
    const dash=p.dashClock>0,fromX=p.x,fromZ=p.z
    let x=fromX+(dash?p.dashX:dx)*(dash?16:4.65)*dt,z=fromZ+(dash?p.dashZ:dz)*(dash?16:4.65)*dt
    if(retro){x=clamp(x,-7.55,7.55);z=clamp(z,-5.4,5.4)}
    else{
      if(fromZ>=-12&&z< -12&&Math.abs(x)>8.35)p.explore=true
      if(z> -10.35)p.explore=false
      if(p.explore&&z<=-10.35){x=(fromX<0?-1:1)*clamp(Math.abs(x),8.35,23.1);z=Math.max(-L-8,z)}
      if(!p.explore&&fromZ<=-12&&fromZ> -12-L)x=clamp(x,-7.3,7.3)
      if(z<=-12-L){x=clamp(x,-14.8,14.8);if(p.route?.[this.world]?.flag!==5&&!(p.pendingFate&&this.world===7))z=-12-L+.2}
      x=clamp(x,-23.16,23.16);z=clamp(z,-43.5-L,22.2)
      if(z>=-13||p.explore){
        for(const a of this.barriers){
          const X=a.w*.5+.35,Z=a.d*.5+.35
          if(Math.abs(x-a.x)>=X||Math.abs(z-a.z)>=Z)continue
          if(Math.abs(fromX-a.x)>=X)x=fromX
          else if(Math.abs(fromZ-a.z)>=Z)z=fromZ
          else if(X-Math.abs(x-a.x)<Z-Math.abs(z-a.z))x=a.x+(x<a.x?-X:X)
          else z=a.z+(z<a.z?-Z:Z)
        }
      }
    }
    p.x=x;p.z=z
    p.speed=clamp(Math.hypot(x-fromX,z-fromZ)/Math.max(.0001,dt*4.65),0,1)
    if(p.speed>.04){
      p.yaw+=angular(p.yaw,Math.atan2(x-fromX,z-fromZ))*(1-Math.exp(-dt*16))
      p.yaw=angular(0,p.yaw)
    }
  }
  step(p,dt){
    const g=this.g,bot=g.mode==='solo'&&p.id===1
    if(bot){p.stage=g.mine.stage;p.retro=this.retro;if(g.mine.z< -24||g.story.movie)return;g.bot(p)}
    else if(g.story.busy||g.ui.page||this.hatch||this.hatching||p.pull>0)return
    if(!p.key&&!bot)return
    if(p.key){p.clock+=dt;p.earnedTime=p.earnedStart+Math.floor(p.clock)}
    if(p.attack>0){p.attack+=dt/(p.charged?.68:.39);if(p.attack>=1)p.attack=0}
    if(p.cast){p.cast+=dt/1.1;if(p.cast>=1)p.cast=0}
    if(p.jumpTime>0){
      p.jumpTime+=dt;p.jump=Math.sin(Math.PI*Math.min(1,p.jumpTime/.7))
      if(p.jumpTime>=.7){p.jumpTime=p.jump=0;p.pulse=g.time;foley(3,.91,.2)}
    }
    if(p.air>0){p.air-=dt;p.jump=Math.max(p.jump,.6);if(p.air<=0&&!p.jumpTime)p.jump=0}
    if(p.guard>0)p.guard=u(p.guard-dt)
    if(p.landOff>0)p.landOff=u(p.landOff-dt)
    const [ix,iz]=g.axis(p),manual=Math.hypot(ix,iz)>.11
    const held=bot?g.time<p.botUntil:g.pressed(p.id)
    if(manual||p.dashClock>0){
      p.target=null;p.auto=0
      if(p.tread||p.training!=null){p.duration=p.phase=p.elapsed=0;p.training=null;if(p.tread)p.landOff=.85;p.tread=false}
    }
    let dx=ix,dz=iz
    if(!manual&&p.target){
      const t=p.target,dist=distance(p,t.x,t.z)
      if(dist<Math.max(.12,dt*4.8)){
        p.x=t.x;p.z=t.z;p.target=null;p.speed=0
        if(t.pull)g.story.begin(p,false);if(t.train)this.beginRep(p,'station',t.id)
      }else{dx=(t.x-p.x)/dist;dz=(t.z-p.z)/dist}
    }
    if((p.dashClock>0||Math.hypot(dx,dz)>.1)&&!(p===g.mine&&this.duel?.travelling))this.move(p,dx,dz,dt)
    else p.speed=0
    p.dashClock=u((p.dashClock||0)-dt)
    if(!this.retro&&!bot&&!manual&&!p.target&&!p.jump&&!p.landOff&&p.training==null&&p.z>=-8&&p.z< -3){
      const lane=beltAt(p)
      if(lane>=0&&beltAllowed(p,this.world,lane)){
        p.tread=true;p.lane=lane;p.x=beltX[lane];p.z=-5.4
        if(p.source==='tap'&&p.duration){p.duration=p.elapsed=p.phase=0}
      }
    }
    if(p.streak&&g.time-p.lastRep>1.6){
      if(p.buff?.save&&g.time>=(p.saveAt||0)){p.lastRep=g.time;p.saveAt=g.time+30;this.note('Питомец сохранил серию')}
      else p.streak=0
    }
    if(!p.duration&&!p.target&&!p.jump&&!p.explore&&!this.duel?.active&&!this.hatch){
      const here=nearZone(p)
      if(p.tread)this.beginRep(p,'tread',bestZone(p))
      else if(held||p.auto){
        if(!manual&&here>=0&&here<4&&p.power>=zones[here].cost)this.beginRep(p,'station',here)
        else if(!bot)this.beginRep(p,'tap',bestZone(p))
      }
    }
    if(p.duration){
      const from=p.phase;p.elapsed+=dt;p.phase=Math.min(p.elapsed/p.duration,1)
      if(from<.46&&p.phase>=.46)g.earn(p)
      if(p.phase>=1){p.duration=p.elapsed=p.phase=0;p.training=null}
    }
    if(p.tread){p.speed=1;p.action='run'}
    else if(p.speed>.045)p.action=p.speed>.78?'run':'walk'
    else if(!p.duration)p.action='idle'
    if(!this.retro&&p===g.mine)this.route(p,dt)
  }
}
