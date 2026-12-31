// «КАЧКИ» · Арена титанов. Автономный модуль, разметка и ввод живут внутри диалога.
// Парная серия — только подтверждённые связки, а не сумма двух независимых раундов.
// 100000 + id*10 + lane — подброс, 200000 + id*10 + lane — разбита. lane 0..2.
const limit=(n,a,b)=>Math.max(a,Math.min(n,b))
const whole=(v,max=9999999)=>Number.isFinite(+v)?limit(Math.trunc(+v),0,max):0
const relics=['Рунный шлем','Наплечники','Плащ созвездий']
const marks=[350,900,1650]
const upgrades=['Дальность','Возврат','Цепная молния']
const prices=[60,130,240,400]
const gold='#ffda78', ice='#62f4e3', white='#f4fbff'
const tau=Math.PI*2
const laneNames=['Слева','По центру','Справа']
const active=new WeakMap()

export function openTitans(p,options={}){
  if(active.has(p))return active.get(p)
  const paired=!!options.paired && typeof options.send==='function', calm=!!options.calm
  const old=p.titans && typeof p.titans==='object' ? p.titans : {}
  const state=p.titans={
    ...old,best:whole(old.best??old.solo),pairBest:whole(old.pairBest??old.duo),
    range:whole(old.range,4),return:whole(old.return,4),chain:whole(old.chain,4),
    runs:whole(old.runs),set:whole(old.set,3),cape:old.cape===true
  }
  const was=state.set
  function award(){
    state.set=Math.max(state.set,state.cape?3:0,marks.filter(n=>Math.max(state.best,state.pairBest)>=n).length)
    state.helmet=state.set>=1
    state.shoulders=state.set>=2
    state.cape=state.set>=3
  }
  award()
  const call=(k,...args)=>{try{return options[k]?.(...args)}catch{return false}}
  const coins=()=>whole(p.coins,Number.MAX_SAFE_INTEGER)
  const reach=()=>.73+.065*state.range
  const back=()=>.62-.09*state.return
  const stormTime=()=>state.cape?7:5
  const previous=document.activeElement, root=document.createElement('section')
  root.className='ktArena'
  root.setAttribute('role','dialog')
  root.setAttribute('aria-modal','true')
  root.setAttribute('aria-label','Арена титанов')
  root.innerHTML='<div class="ktBox">'+
    '<header><div><small>ВЛАДЫКА РУН</small><h2>Арена титанов</h2></div><button data-a="close" aria-label="Закрыть арену">×</button></header>'+
    '<div class="ktStats"><span>Очки<b data-k="score">0</b></span><span>Время<b data-k="time">30 с</b></span><span data-k="label">Рекорд<b data-k="best"></b></span></div>'+
    '<div class="ktField"><canvas role="img" aria-label="Коснись титана в одном из трёх рядов для броска"></canvas>'+
    '<div class="ktHint" data-k="hint" aria-live="polite"></div><div class="ktModal" data-k="menu" hidden></div></div>'+
    '<footer><div class="ktAim" data-k="aim">'+laneNames.map((x,i)=>'<button data-a="'+i+'">'+x+'</button>').join('')+'</div>'+
    '<div class="ktActions"><button class="ktGold" data-a="play">Бросить молот</button>'+
    '<button data-a="storm">Буря</button><button data-a="toss">Подбросить</button><button data-a="shop">Кузница</button></div></footer></div>'
  document.body.appendChild(root)
  const q=s=>root.querySelector(s), get=k=>q('[data-k="'+k+'"]'), btn=a=>q('[data-a="'+a+'"]')
  const canvas=q('canvas'), ctx=canvas.getContext('2d'), menu=get('menu'), hint=get('hint')
  menu.hidden=true
  const play=btn('play'), surge=btn('storm'), toss=btn('toss'), shop=btn('shop')
  let mode='ready',beforeShop='ready',closed=false,frame=0,last=0,now=0,t=0,w=1,h=1,dpr=1
  let score=0,team=0,record=0,pairRecord=0,startSet=state.set,earned=0,charge=0,storm=0,nextBolt=0
  let lane=1,flight=null,targets=[],sparks=[],bolts=[],texts=[],gate=1,serial=0
  let arc=null,slam=0
  let note='',noteUntil=0,passAt=0,pending=null,incoming=null,seed=Math.floor(Math.random()*10000)
  let endedAt=-100,round=0,quality=calm?0:1,slow=0
  const seen=new Set(), sent=new Map(), listeners=[]
  function listen(el,key,fn,opt){el.addEventListener(key,fn,opt);listeners.push(()=>el.removeEventListener(key,fn,opt))}
  function line(el,s){if(el.textContent!==s)el.textContent=s}
  function say(s,duration=1.65){note=s;noteUntil=now+duration}
  function persist(){call('save')}
  function sound(k){call('sound',k)}
  function showMenu(title,body){
    menu.innerHTML='<div class="ktSheet"><h3>'+title+'</h3>'+body+'</div>'
    menu.hidden=false
    menu.scrollTop=0
  }
  function lootList(){
    return '<div class="ktLoot">'+relics.map((x,i)=>'<span class="'+(state.set>i?'ktWon':'')+'">'+x+' <b>'+(state.set>i?'✓':marks[i]+' очк.')+'</b></span>').join('')+'</div>'
  }
  function summary(fresh=false){
    const isBest=score>record||team>pairRecord
    showMenu(fresh?(isBest?'Новый рекорд!':'Время вышло'):'Власть над бурей',
      '<p>'+(fresh?score+' очков · +'+earned+' монет'+(paired?' · В паре '+team:''):'')+'</p>'+
      (fresh&&state.set>startSet?'<strong>Получено · '+relics.slice(startSet,state.set).join(', ')+'</strong>':'')+
      '<p>Личный рекорд '+state.best+' · Парный '+state.pairBest+'</p>'+lootList()+
      '<p>'+(state.cape?'Полный комплект · Буря 7 с':'Собери комплект, чтобы продлить бурю с 5 до 7 с')+'</p>')
  }
  function forge(message=''){
    const vals=[Math.round(reach()*100)+'%',Math.round(back()*1000)+' мс',2+state.chain+' цел.']
    showMenu('Кузница · '+coins()+' монет',upgrades.map((name,i)=>{
      const level=state[['range','return','chain'][i]]
      return '<div class="ktRow"><span>'+name+' · '+level+'/4<small>'+vals[i]+'</small></span><button data-a="up'+i+'" '+(level===4||coins()<prices[level]?'disabled':'')+'>'+(level===4?'Макс.':prices[level]+' мон.')+'</button></div>'
    }).join('')+lootList()+'<p>'+(message||'Весь комплект даёт ещё 2 секунды бури.')+'</p>')
    shop.focus({preventScroll:true})
  }
  function buy(i){
    const key=['range','return','chain'][i],price=prices[state[key]]
    if(mode!=='shop'||!price||coins()<price)return
    p.coins-=price
    ++state[key]
    persist()
    sound('hit')
    forge(upgrades[i]+' · уровень '+state[key])
  }
  function spawn(l,z){
    targets.push({l,z,id:++serial,alive:true,rate:.035+.012*(serial%4),delay:0})
  }
  function reset(){
    targets=[];sparks=[];bolts=[];texts=[];flight=null;gate=1;lane=1;serial=0;arc=null;slam=0
    for(let i=0;i<3;i++){spawn(i,.21+.06*Math.abs(1-i));spawn(i,.49+.06*Math.abs(1-i));spawn(i,.77+.06*Math.abs(1-i))}
    targets.find(x=>x.l===1&&x.z>.7).z=.7
  }
  function begin(){
    mode='run';menu.hidden=true;round++;reset()
    record=state.best;pairRecord=state.pairBest;startSet=state.set
    score=0;team=0;t=0;charge=0;storm=0;earned=0;passAt=0
    incoming=null;sent.clear()
    if(pending&&pending.until>now)accept(pending)
    pending=null
    say(incoming?'Бирюзовая цель в воздухе!':'Бей по титанам · заряжай бурю',2)
    launch(1)
    play.focus({preventScroll:true})
  }
  function finish(){
    if(mode!=='run')return
    mode='over';endedAt=now;flight=null;storm=0;incoming=null
    state.runs=whole(state.runs+1)
    earned=Math.min(180,Math.floor(score/25),Math.max(0,1e12-coins()))
    p.coins=coins()+earned
    state.best=Math.max(score,state.best)
    state.pairBest=Math.max(team,state.pairBest)
    award();persist();sound('win');summary(true)
  }
  function credit(){
    team+=150
    if(mode==='over'){
      state.pairBest=Math.max(state.pairBest,team);award();persist();summary(true)
    }
    say('Связка! +150 к парному рекорду',1.8)
  }
  function accept(msg){
    incoming={...msg,air:true,alive:true,z:.48,at:now,until:now+4}
    lane=msg.l
    say('Подброс! '+laneNames[lane]+' · ударь в воздухе',2.2)
  }
  function receive(n){
    if(!paired||closed||!Number.isInteger(n)||n<100000||n>=300000||n%10>2)return false
    const code=n%100000
    if(n>=200000){
      const req=sent.get(code)
      if(!req||req.round!==round||req.until<now||!(mode==='run'||(mode==='over'&&now-endedAt<6)))return false
      sent.delete(code);credit();sound('hit');ui();return true
    }
    if(seen.has(code)||incoming||pending)return false
    seen.add(code);if(seen.size>256)seen.delete(seen.values().next().value)
    const msg={code,l:code%10,until:now+5}
    if(mode==='run')accept(msg)
    else pending=msg
    ui();return true
  }
  function give(){
    if(!paired||mode!=='run'||passAt>t)return
    seed=(seed+1)%10000
    const code=seed*10+lane
    sent.set(code,{until:now+11,round})
    passAt=t+5
    say('Цель у напарника · '+laneNames[lane].toLowerCase())
    if(call('send',100000+code)===false){sent.delete(code);passAt=t;say('Связь прервалась')}
  }
  function point(l,z){
    return {x:w*(.5+(l-1)*(.329-.125*z)),y:h*(.83-.59*z)}
  }
  function pos(o){
    const a=point(o.l,o.z)
    a.s=Math.min(w*.108,h*.12)*(1.23-o.z*.46)
    a.y-=a.s*.65
    if(o.air)a.y-=h*(.06+.19*Math.sin(Math.PI*limit((now-o.at)/4,0,1)))
    return a
  }
  function sparkle(x,y,c){
    const count=quality?9:2
    for(let i=0;i<count&&sparks.length<65;i++){
      const a=i*tau/count
      sparks.push({x,y,vx:Math.cos(a)*72,vy:Math.sin(a)*86-27,c,life:.45})
    }
  }
  function beam(a,b,c=ice){bolts.push({a,b,c,life:.25})}
  function floating(x,y,s,c){texts.push({x,y,s,c,life:.7})}
  function kill(o,chain=false){
    if(!o?.alive)return
    const a=pos(o)
    o.alive=false
    const pts=o.air?70:chain?15:25
    score+=pts
    if(!storm)charge=Math.min(100,charge+(chain?4:8))
    sparkle(a.x,a.y,o.air?ice:gold)
    floating(a.x,a.y,'+'+pts,o.air?ice:white)
    if(o.air){
      incoming=null;credit();call('send',200000+o.code)
    }else o.delay=.95+((o.id*7)%9)*.13
  }
  function strike(o){
    if(!o?.alive)return
    let a=pos(o)
    kill(o)
    const used=new Set([o.l])
    for(let i=1;i<2+state.chain;i++){
      let nearest=null,dist=Infinity
      for(const x of targets){
        if(!x.alive||x.l===flight.l||x.z>reach())continue
        const b=pos(x),d=Math.hypot(b.x-a.x,b.y-a.y)+(used.has(x.l)?w*.25:0)
        if(d<dist){dist=d;nearest=x}
      }
      if(!nearest)break
      const b=pos(nearest)
      beam(a,b);kill(nearest,true);used.add(nearest.l);a=b
    }
    sound('hit')
  }
  function launch(l){
    if(mode!=='run'||flight||storm)return
    lane=l
    flight={l,age:0,hit:false,gate:false,first:gate===1&&l===1}
  }
  function startStorm(){
    if(mode!=='run'||charge<100||storm||flight)return
    storm=stormTime();nextBolt=0;charge=0;arc=null
    say('Власть над бурей · '+storm+' с',1.25)
    sound('win')
  }
  function stormPulse(){
    const a=arc?arc.end:{x:w*.5,y:h*.84}
    let best=incoming||targets.filter(o=>o.alive).sort((a,b)=>a.z-b.z)[0]
    if(!best)return
    const b=pos(best)
    arc={from:a,bend:b,end:b,at:t}
    slam=1
    beam(a,b,gold);kill(best);sound('hit')
    const next=targets.find(o=>o.alive&&o.l!==best.l)
    if(next){arc.end=pos(next);beam(b,arc.end);kill(next,true)}
  }
  function step(dt){
    now+=dt
    if(pending&&pending.until<now)pending=null
    for(const [key,r] of sent)if(r.until<now)sent.delete(key)
    for(const a of sparks){a.life-=dt;a.x+=dt*a.vx;a.y+=a.vy*dt;a.vy+=dt*180}
    for(const a of texts){a.life-=dt;a.y-=dt*37}
    for(const a of bolts)a.life-=dt
    sparks=sparks.filter(a=>a.life>0);texts=texts.filter(a=>a.life>0);bolts=bolts.filter(a=>a.life>0)
    if(mode!=='run')return
    t+=dt
    if(t>=30){finish();return}
    if(incoming&&incoming.until<now){incoming=null;say('Цель опустилась · попробуй ещё',1)}
    for(const o of targets){
      if(!o.alive){
        if((o.delay-=dt)<=0){
          let high=0
          for(const x of targets)if(x.alive&&x.l===o.l)high=Math.max(high,x.z)
          o.z=limit(high+.265,.29,.99);o.alive=true
        }
      }else{
        let min=.12
        for(const x of targets)if(x.alive&&x.l===o.l&&(x.z<o.z||(x.z===o.z&&x.id<o.id)))min=Math.max(min,x.z+.21)
        o.z=limit(Math.max(min,o.z-dt*o.rate*(1+t/20)),.1,1)
      }
    }
    slam=Math.max(0,slam-dt*3)
    if(storm){
      storm=Math.max(0,storm-dt);nextBolt-=dt
      if(!storm)arc=null
      else if(nextBolt<=0){stormPulse();nextBolt=.39}
    }
    if(!flight)return
    const f=flight
    f.age+=dt
    const z=reach()*Math.min(1,f.age/.44)
    if(incoming&&incoming.l===f.l&&z>=.42){strike(incoming);f.hit=true}
    for(const o of targets)if(o.alive&&o.l===f.l&&o.z<=z&&f.age<=.49){strike(o);f.hit=true}
    if(f.age>=.44&&f.first&&!f.gate){
      gate=2;f.gate=true
      beam(point(1,reach()),point(1,.95),gold)
      sparkle(w*.5,h*.215,gold)
      score+=100;floating(w*.5,h*.225,'Ворота +100',gold)
    }
    if(f.age>=.44+back()){
      if(!f.hit){sound('miss');say('Пустой ряд · выбери другой',1)}
      flight=null
    }
  }
  let lastUI=''
  function ui(){
    const running=mode==='run',store=mode==='shop'
    const view=[mode,score,team,Math.ceil(t),charge,Math.ceil(storm),!!flight,lane,Math.ceil(passAt-t),incoming?.l,!!pending,now<noteUntil?note:''].join('|')
    if(view===lastUI)return
    lastUI=view
    line(get('score'),String(score));line(get('time'),Math.max(0,Math.ceil(30-t))+' с')
    line(get('best'),String(paired?team:Math.max(state.best,score)))
    get('aim').hidden=!running
    surge.hidden=!running;toss.hidden=!paired||!running;shop.hidden=running
    play.hidden=store
    play.disabled=running&&!!(flight||storm)
    line(shop,store?'Назад':'Кузница')
    if(!running){
      line(play,mode==='over'?'Ещё раунд':'Бросить молот')
    }else{
      line(play,storm?'Буря '+Math.ceil(storm)+' с':flight?'В полёте':'Бросок')
      line(surge,'Буря '+(storm?Math.ceil(storm)+' с':charge+'%'))
      surge.disabled=charge<100||!!(storm||flight)
      if(paired){
        toss.disabled=t<passAt
        line(toss,toss.disabled?'Пас '+Math.ceil(passAt-t)+' с':'Подбросить')
      }
      for(let i=0;i<3;i++){
        const b=btn(i);b.disabled=!!(flight||storm)
        b.setAttribute('aria-pressed',String(lane===i))
        line(b,(incoming?.l===i?'↑ ':'')+laneNames[i])
      }
    }
    const s=pending?'Напарник подбросил цель · начни раунд':store?'':mode==='over'?'':mode==='ready'?
      (paired?'Подбрось цель другу · за связку +150 обоим':'30 секунд · коснись титана для броска'):
      now<noteUntil?note:incoming?'Цель в воздухе · '+laneNames[incoming.l]:charge===100?'Буря готова · нажми «Буря»':paired?'Вместе '+team+' · рекорд '+state.pairBest:'Выбери ряд · молот вернётся сам'
    line(hint,s);hint.hidden=!s
  }

  // Кадр строится в CSS-пикселях, без внешних изображений и дорогих теней.
  function path(points,c,stroke,width=1){
    ctx.beginPath();ctx.moveTo(points[0],points[1])
    for(let i=2;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1])
    if(c){ctx.closePath();ctx.fillStyle=c;ctx.fill()}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
  }
  function ellipse(x,y,rx,ry,c,stroke,width=1){
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,tau)
    if(c){ctx.fillStyle=c;ctx.fill()}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
  }
  function stage(){
    const grad=ctx.createLinearGradient(0,0,0,h)
    grad.addColorStop(0,'#07122d');grad.addColorStop(.31,storm?'#28577a':'#215076');grad.addColorStop(.32,'#142d4b');grad.addColorStop(1,'#060e21')
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
    for(let i=0;i<36;i++) {
      ctx.fillStyle=i%4?'#84cde093':'#ffde87'
      ctx.fillRect((i*71.97%100)*w/100,(i*53%29)*h/100,1.55,1.55)
    }
    ellipse(w*.5,h*.19,h*.094,h*.094,'#72ddf011','#ffdf9370',2)
    ellipse(w*.5,h*.19,h*.079,h*.079,null,'#88fdf957')
    for(let i=-1;i<=1;i+=2){
      for(let k=0;k<4;k++){
        const x=w*(.5+i*(.19+k*.097)),y=h*(.12+(k*13%9)*.014)
        path([x-w*.033,h*.34,x-w*.022,y,x,y-h*.043,x+w*.023,y,x+w*.038,h*.34],'#0a1a33','#245673')
        path([x,y,x,h*.31],null,k%2?'#42759a':'#e6b964',1.6)
      }
    }
    for(let i=0;i<3;i++){
      const a=point(i,0),b=point(i,1)
      path([a.x-w*.148,h,b.x-w*.084,b.y,b.x+w*.084,b.y,a.x+w*.148,h],i===lane?'#dfb15d16':'#62dffa09',i===lane?'#dbb66a8f':'#47809c65',1.4)
      for(let j=1;j<=4;j++){
        const m=point(i,j*.19)
        ellipse(m.x,m.y,w*(.12-j*.008),h*.021,null,'#78bbcf43')
      }
    }
    if(gate===1){
      const x=w*.5,y=h*.23,r=Math.min(w*.088,h*.105)
      path([x-r,y,x-r,y-r,x,y-r*1.35,x+r,y-r,x+r,y],'#14273c',gold,2.1)
      path([x,y-r*1.2,x-r*.36,y-r*.64,x,y-r*.12,x+r*.36,y-r*.64,x,y-r*1.2],null,gold,2)
    }
  }
  function titan(o){
    const {x,y,s}=pos(o),c=o.air?ice:o.l===lane?gold:'#a9c8ee'
    ctx.save();ctx.translate(x,y);ctx.scale(s,s)
    if(!o.air)ellipse(0,.68,.78,.135,'#02091aa8',o.l===lane?'#ffc65377':null,.033)
    if(o.air||o.l===lane||storm)ellipse(0,0,.91,.91,o.air?'#3ce5cc30':null,c,.03)
    for(const side of [-1,1]){
      ctx.save();ctx.scale(side,1)
      path([.05,.14,.4,.05,.52,.65,.16,.65],'#14233e','#6d87aa',.042)
      path([.31,-.42,.66,-.32,.81,.21,.53,.42,.4,.17],'#1a3457','#5c8cb1',.04)
      path([.16,-.51,.59,-.62,.8,-.25,.4,-.14],'#365984',c,.04)
      path([.23,-.52,.6,-.61,.68,-.46,.39,-.35],'#6084ac')
      ctx.restore()
    }
    path([-.48,-.4,0,-.55,.48,-.4,.33,.15,0,.29,-.33,.15],'#273d62',c,.035)
    path([-.28,-.45,-.27,-.78,0,-.91,.28,-.78,.28,-.45,0,-.29],'#162642','#9ab0d2',.036)
    path([-.21,-.66,0,-.61,.21,-.66,0,-.5],c)
    path([0,-.25,.155,-.06,0,.12,-.155,-.06],c)
    if(o.air)path([-.35,-1,0,-1.34,.35,-1],null,ice,.095)
    ctx.restore()
  }
  function hammer(x,y,r,angle){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(r,r)
    path([-.09,.66,-.11,-.5,.11,-.5,.09,.66],'#794e38',gold,.06)
    path([-.73,-.69,-.55,-.84,.55,-.84,.73,-.69,.67,-.23,-.66,-.23],'#24456a',gold,.085)
    path([-.64,-.65,-.5,-.77,.5,-.77,.62,-.65],'#fcf1d0')
    path([0,-.78,.23,-.53,0,-.3,-.23,-.53],ice)
    ctx.restore()
  }
  function hero(){
    const s=Math.min(w*.097,h*.1)
    ctx.save();ctx.translate(w*.5,h*.886);ctx.scale(s,s)
    ellipse(0,.63,1.49,.31,'#031125',storm?gold:'#53dfd1bd',.055)
    if(storm&&slam){
      ellipse(0,.63,1.5+(1-slam)*1.8,.33+(1-slam)*.38,null,'#7bf8df95',.05)
      if(!calm){ctx.translate(0,.15*slam);ctx.scale(1,1-.21*slam)}
    }
    if(state.cape){
      path([-.51,-.47,.5,-.47,1.11,.47,.54,.5,.21,.68,-.66,.47,-1.03,.59],'#2d4376',gold,.045)
      path([-.75,.31,-.46,.15,.11,.44,.51,.19,.81,.32],null,ice,.035)
      for(let i=0;i<5;i++)ellipse(-.75+i*.38,.3+.11*Math.cos(i*3),.06,.06,white)
    }
    for(const side of [-1,1]){
      ctx.save();ctx.scale(side,1)
      path([.03,.02,.4,.07,.53,.59,.19,.59],'#1c3559',gold,.045)
      path([.19,-.59,.66,-.63,.93,-.33,.71,-.09,.38,-.16],'#415a7c',state.shoulders?gold:'#9baac0',state.shoulders?.1:.04)
      if(storm){
        const fist=calm?.35:-.2+.67*slam
        path([.68,-.3,1.03,fist],null,'#bcdde5',.25)
        ellipse(1.03,fist,.21,.2,'#315675',gold,.062)
      }
      ctx.restore()
    }
    path([-.59,-.49,0,-.66,.59,-.49,.35,.17,0,.3,-.35,.17],'#10334d',gold,.06)
    path([-.32,-.54,-.27,-.98,0,-1.07,.27,-.98,.32,-.54,0,-.38],state.helmet?gold:'#8d7562',white,.035)
    path([0,-.4,.18,-.17,0,.04,-.18,-.17],ice)
    ctx.restore()
    if(!flight&&!storm)hammer(w*.5+s*.97,h*.874,s*.88,.34)
  }
  function draw(){
    if(!ctx||w<2||h<2)return
    ctx.setTransform(dpr,0,0,dpr,0,0)
    stage()
    for(const o of targets.filter(x=>x.alive).sort((a,b)=>b.z-a.z))titan(o)
    if(incoming)titan(incoming)
    hero()
    if(storm&&arc){
      const u=limit((t-arc.at)/.35,0,1),v=u<.5?2*u:2*u-1
      const p1=u<.5?arc.from:arc.bend,p2=u<.5?arc.bend:arc.end
      const x=p1.x+(p2.x-p1.x)*v,y=p1.y+(p2.y-p1.y)*v
      hammer(x,y-(calm?0:h*.05*Math.sin(Math.PI*v)),Math.min(w,h)*.085,calm?.35:u*tau)
    }
    if(flight){
      const a=flight.age,b=a<.44?a/.44:1-(a-.44)/back(),z=limit(b,0,1)
      const end=point(flight.l,reach()),cx=w*.5,cy=h*.85
      const x=cx+(end.x-cx)*z,y=cy+(end.y-h*.079-cy)*z-Math.sin(z*Math.PI)*h*.04
      path([cx,cy,x,y],null,'#62f4e38c',3)
      hammer(x,y,Math.min(w,h)*.081,calm?.35:a*16)
    }
    for(const b of bolts){
      const points=[]
      for(let i=0;i<=8;i++){
        const f=i/8,k=i===0||i===8?0:(i%2?1:-1)*Math.min(6,w*.012)
        points.push(b.a.x+(b.b.x-b.a.x)*f+k,b.a.y+(b.b.y-b.a.y)*f+k)
      }
      path(points,null,b.c,calm?2:5);if(!calm)path(points,null,white,1.6)
    }
    for(const a of sparks){ctx.fillStyle=a.c;ctx.fillRect(a.x,a.y,3,3)}
    ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.font='900 '+limit(Math.floor(w*.041),13,19)+'px system-ui,sans-serif'
    for(const a of texts){
      ctx.strokeStyle='#071128';ctx.lineWidth=4;ctx.strokeText(a.s,a.x,a.y)
      ctx.fillStyle=a.c;ctx.fillText(a.s,a.x,a.y)
    }
  }
  function resize(){
    const r=canvas.getBoundingClientRect()
    w=r.width;h=r.height;dpr=Math.max(1,Math.min(1.65,window.devicePixelRatio||1,Math.sqrt(1000000/(w*h||1))))
    canvas.width=Math.max(1,Math.round(w*dpr));canvas.height=Math.max(1,Math.round(h*dpr))
    draw()
  }
  function loop(ms){
    if(closed)return
    const delta=last?(ms-last)/1000:0
    if(delta>=.031||!last){
      last=ms
      if(!document.hidden){
        if(delta>.052&&++slow>12)quality=0
        let rem=limit(delta,0,.45)
        while(rem>.000001){const dt=Math.min(.04,rem);step(dt);rem-=dt}
        if(mode==='run'||delta===0||sparks.length||bolts.length||texts.length)draw()
        ui()
      }
    }
    frame=requestAnimationFrame(loop)
  }
  function action(a){
    if(closed)return
    if(a==='close'){close();return}
    if(a==='play'){
      if(mode==='run')launch(lane)
      else if(mode!=='shop')begin()
    }else if(a==='shop'&&mode!=='run'){
      if(mode==='shop'){
        mode=beforeShop
        if(mode==='over')summary(true)
        else menu.hidden=true
      }else{beforeShop=mode;mode='shop';forge()}
    }else if(/^up[0-2]$/.test(a))buy(+a[2])
    else if(a==='toss')give()
    else if(a==='storm')startStorm()
    else if(/^[012]$/.test(a))launch(+a)
    ui();draw()
  }
  function close(){
    if(closed)return
    closed=true;cancelAnimationFrame(frame);watch?.disconnect()
    for(const off of listeners)off()
    root.remove();active.delete(p)
    if(previous?.isConnected)previous.focus?.({preventScroll:true})
    call('onClose')
  }
  function key(e){
    if(closed)return
    if(e.key==='Tab'){
      const buttons=[...root.querySelectorAll('button')].filter(b=>!b.disabled&&b.getClientRects().length)
      const i=buttons.indexOf(document.activeElement)
      e.preventDefault();buttons[(i+(e.shiftKey?-1:1)+buttons.length)%buttons.length]?.focus()
      return
    }
    e.stopPropagation()
    if(e.repeat)return
    const a=({Escape:'close',ArrowLeft:'0',ArrowDown:'1',ArrowUp:'1',ArrowRight:'2',Digit1:'0',Digit2:'1',Digit3:'2',KeyB:'storm',KeyP:'toss',Space:'play'})[e.code]
    if(a){e.preventDefault();action(a==='close'&&mode==='shop'?'shop':a)}
  }
  if(paired)get('label').firstChild.nodeValue='В паре'
  listen(root,'click',e=>{
    e.stopPropagation()
    const b=e.target.closest('button[data-a]')
    if(b&&!b.disabled)action(b.dataset.a)
  })
  listen(canvas,'click',e=>{
    if(mode==='ready'){action('play');return}
    if(mode!=='run')return
    const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
    let aim=limit(Math.floor(x/w*3),0,2),nearest=Infinity
    for(const o of incoming?[incoming,...targets]:targets){
      if(!o.alive)continue
      const a=pos(o),d=Math.hypot(x-a.x,y-a.y)
      if(d<a.s*1.15&&d<nearest){nearest=d;aim=o.l}
    }
    action(String(aim))
  })
  for(const name of ['pointerdown','pointerup','touchstart','touchend','keyup'])listen(root,name,e=>e.stopPropagation())
  listen(window,'keydown',key,true)
  listen(window,'resize',resize)
  listen(document,'visibilitychange',()=>{last=0})
  const watch=typeof ResizeObserver==='function'?new ResizeObserver(resize):null
  watch?.observe(canvas)
  const api={receive,close}
  active.set(p,api)
  reset();ui();resize();play.focus({preventScroll:true})
  if(was!==state.set)persist()
  frame=requestAnimationFrame(loop)
  return api
}
