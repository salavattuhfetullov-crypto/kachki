// КАЧКИ · автономные испытания. Результат и сохранение принадлежат игре.
const places=['','Крыша','Воздушный мост','Ночная арена','Мастерская','Карьер','Парящий храм','Обсерватория','Мировое древо'];
const names=['','Золотая зона','Трос над городом','Стена щита','Одна волна','Воздушная трасса','Каменные печати','Путь луча','Последний разряд'];
const colors=['','#44ffe0','#59b4ff','#c9a1ff','#ff9958','#78ffad','#ff83de','#76e5ff','#fff1ad'];
const GOLD='#ffdc60',INK='#071835',WHITE='#f6fbff',PI=Math.PI;
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
const lanes=['Слева','Центр','Справа'];
let current=null;

export function openTrial(index, options={}) {
  const id=Number(index);
  if(!Number.isInteger(id)||id<1||id>8)throw new RangeError('Номер испытания от 1 до 8');
  if(current)current();
  const o=options||{}, color=colors[id], total=[0,3,4,4,3,4,3,3,4][id];
  const calm=!!o.calm||!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const precision=clamp(Number(o.precision)||1,1,2.4);
  const old=document.activeElement,root=document.createElement('div');
  root.className='kt-layer'+(calm?' kt-calm':'');
  root.style.setProperty('--kt-accent',color);
  root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');
  root.setAttribute('aria-labelledby','kt-title');root.setAttribute('aria-describedby','kt-help');
  root.innerHTML='<div class="kt-panel"><header class="kt-head"><div class="kt-label"></div><button type="button" class="kt-close" aria-label="Выйти из испытания">×</button><h2 id="kt-title"></h2><div class="kt-track"></div></header><div class="kt-view"><canvas width="640" height="390" aria-hidden="true"></canvas></div><div class="kt-bottom"><div class="kt-status" role="status" aria-live="polite"></div><p id="kt-help"></p><div class="kt-actions"></div><div class="kt-keys"></div></div></div>';
  const get=s=>root.querySelector(s), canvas=get('canvas'),ctx=canvas.getContext('2d'),
        close=get('.kt-close'),actions=get('.kt-actions'),status=get('.kt-status');
  get('.kt-label').textContent='0'+id+' / 08   •   '+places[id];
  get('#kt-title').textContent=names[id];
  let step=id===8?clamp(Math.trunc(Number(o.progress)||0),0,total):0;
  let flight=1,charge=0,charging=false,hold=null,pressAt=0,spin=[3,0,2],target=[0,2,1];
  let t=0,phase=0,locked=0,bad=0,good=-10,flash='',ended=false,raf=0,prev=0;
  let buttons=[],boxes=[],lastHit=[320,200],lastStep=step,focus=0;
  const lineTime=()=>0.5-0.5*Math.cos(phase*PI/1.82);
  const zone=()=>id===1?[.55,.29,.71][step]:id===5?.58:id===8?[0,.55,.49,.63][step]:.54;
  const size=()=>Math.min(.31,(.135+bad*.026)*precision);
  const inside=()=>Math.abs(lineTime()-zone())<=size()+.00001;
  const disc=()=>[0,2,1,0][step];
  const hook=()=>[1,0,2,1][step];
  const lane=()=>[0,2,1][step];
  const order=[2,0,1];
  function invoke(k,...args){try{if(typeof o[k]==='function')o[k](...args)}catch(e){console.error('Качки · '+k,e)}}
  const off=[];
  function listen(el,key,fn,opt){
    const config=opt===true?{capture:true}:opt;
    el.addEventListener(key,fn,config);off.push(()=>el.removeEventListener(key,fn,config));
  }
  function cleanup(){
    if(ended)return;
    ended=true;cancelAnimationFrame(raf);off.forEach(fn=>fn());root.remove();
    if(current===cleanup)current=null;
    if(old?.isConnected&&typeof old.focus==='function')old.focus({preventScroll:true});
  }
  function finish(ok){
    if(ended)return;
    cleanup();
    if(ok){invoke('sound','win');invoke('onWin')}else invoke('onClose');
  }
  function say(s){if(status.textContent!==s)status.textContent=s}
  function hint(){
    if(id===1)return 'Останови белую стрелку в золотой зоне три раза.';
    if(id===2)return 'Коснись золотого зацепа или выбери его снизу. Трос сам перенесёт тебя дальше.';
    if(id===3)return 'Выбери дорожку диска, когда он войдёт в золотую полосу. Щит отбросит диск.';
    if(id===4)return 'Удерживай кнопку до золотой отметки и отпусти. Можно нажать дважды — начать и выпустить волну.';
    if(id===5)return step<3?'Стрелками совмести ранец с кольцом по высоте. Нажми «Пролететь».':'Поймай дрон в золотом прицеле и выстрели.';
    if(id===6)return 'Разбей печати от I до III. Нажимай на камни или выбирай их кнопками.';
    if(id===7)return 'Поверни каждый портал так, чтобы белый луч совпал с золотой меткой. Попавший луч закрепится.';
    return ['Найди знак, совпадающий с руной на стволе.','Дождись, когда три кольца выстроятся в ряд с молотом. Бросай в золотой зоне.','Когда молот окажется напротив центральной руны, отзови его.','Поймай молот, когда молния войдёт в золотой сектор.'][step];
  }
  function labels(){
    if(id===1)return ['Попасть'];
    if(id===2||id===3||id===6)return lanes;
    if(id===4)return [charging?'Выпустить волну':'Накопить волну'];
    if(id===5)return step===3?['Сбить дрон']:['Выше','Пролететь','Ниже'];
    if(id===7)return ['Портал I','Портал II','Портал III'];
    return step===0?['Ромб','Вилка','Стрела']:[['','Бросить молот','Отозвать','Поймать'][step]];
  }
  function brief(){
    if(id===1)return 'Попадания  '+step+' / 3';
    if(id===2)return 'Зацеп  '+(step+1)+' / 4   ·   '+lanes[hook()];
    if(id===3)return 'Диск  '+(step+1)+' / 4   ·   '+lanes[disc()];
    if(id===4)return charging?'Заряд  '+Math.round(charge*100)+'%':'Три генератора • один импульс';
    if(id===5)return step<3?'Кольцо '+(step+1)+' / 3   ·   '+['Верх','Середина','Низ'][lane()]:'Цель • грузовой дрон';
    if(id===6)return 'Следующая печать  '+['I','II','III'][step];
    if(id===7)return 'Совпало  '+step+' / 3';
    return ['Скрытая руна','Три кольца','Возврат через руну','Разряд'][step]+'   ·   '+(step+1)+' / 4';
  }
  function refresh(){
    if(ended||step===total)return;
    get('#kt-help').textContent=hint();
    const track=get('.kt-track');track.replaceChildren();
    for(let i=0;i<total;i++){let p=document.createElement('i');if(i<step)p.className='kt-full';track.append(p)}
    track.setAttribute('aria-label','Выполнено '+step+' из '+total);
    let list=labels(),hasFocus=actions.contains(document.activeElement);
    if(buttons.length!==list.length){
      actions.replaceChildren();
      buttons=list.map((_,i)=>{let b=document.createElement('button');b.type='button';b.dataset.kt=String(i);actions.append(b);return b});
      focus=list.length===3&&id===5?1:0;
    }
    buttons.forEach((b,i)=>{
      b.textContent=list[i];
      const done=(id===6&&order.indexOf(i)<step)||(id===7&&spin[i]===target[i]);
      b.disabled=done;
      b.className=done?'kt-done':list.length===1||id===5&&i===1?'kt-main':'';
      if(done)b.textContent+=' ✓';
    });
    if(buttons[focus]?.disabled)focus=Math.max(0,buttons.findIndex(b=>!b.disabled));
    if(hasFocus)buttons[focus]?.focus({preventScroll:true});
    get('.kt-keys').textContent=(list.length===1?'Пробел':id===5?'↑ ↓ и пробел':'Клавиши 1, 2, 3')+'   ·   Esc — выйти';
    say(brief());
  }
  function miss(note){bad++;flash=note;locked=t+.36;phase=0;invoke('sound','miss');say(note)}
  function pass(x=320,y=183){
    lastHit=[x,y];good=t;lastStep=step;step++;bad=0;phase=0;locked=t+(calm?.12:.29);
    if(id===8)invoke('onProgress',step);
    if(ended)return;
    if(step===total){finish(true);return}
    invoke('sound','hit');refresh();
  }
  function fire(){
    if(!charging||ended)return;
      charging=false;hold=null;
    if(charge>=Math.max(.32,.68/precision-bad*.06)){
      step=2;pass();
    }else{charge=0;refresh();miss('Ещё немного заряда!')}
  }
  function act(i){
    if(ended||document.hidden||t<locked||i<0||i>=buttons.length||buttons[i].disabled)return;
    focus=i;
    if(id===2){if(i===hook())pass(140+180*i,107);else miss('Выбери сияющий зацеп');return}
    if(id===3){
      if(i!==disc())miss('Смотри на дорожку диска');
      else if(lineTime()<Math.max(.22,.62/precision-bad*.08))miss('Чуть позже — дождись полосы');
      else pass(140+i*180,296);
      return;
    }
    if(id===4){if(charging)fire();else{charging=true;charge=0;pressAt=t;refresh()}return}
    if(id===5&&step<3){
      if(i!==1){flight=clamp(flight+i-1,0,2);say(brief());return}
      if(flight===lane())pass(450,90+flight*99);else miss(flight>lane()?'Поднимись выше':'Опустись ниже');
      return;
    }
    if(id===6){if(i===order[step])pass(140+i*180,201);else miss('Сначала печать '+['I','II','III'][step]);return}
    if(id===7){
      spin[i]=(spin[i]+1)%4;
      if(spin[i]===target[i])pass(140+180*i,185);
      else{say('Ещё поворот • портал '+['I','II','III'][i]);invoke('sound','hit')}
      return;
    }
    if(id===8&&step===0){if(i===1)pass();else miss('Сравни ветви знака на дереве');return}
    if(inside())pass();else miss('Попробуй ещё • цель стала шире');
  }

  // Canvas uses a fixed logical coordinate space. Its backing store is bounded on mobile.
  function resize(){
    const w=clamp(Math.round((canvas.clientWidth||340)*Math.min(2,window.devicePixelRatio||1)),480,1120);
    if(canvas.width!==w){canvas.width=w;canvas.height=Math.round(w*390/640)}
  }
  function path(points,c,w=3,fill=false){
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    if(fill){ctx.closePath();ctx.fillStyle=c;ctx.fill()}else{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
  }
  const dot=(x,y,r,c,width=0,sy=1)=>{ctx.beginPath();ctx.ellipse(x,y,r,r*sy,0,0,PI*2);if(width){ctx.strokeStyle=c;ctx.lineWidth=width;ctx.stroke()}else{ctx.fillStyle=c;ctx.fill()}};
  function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
  function label(x,y,s,c=WHITE,size=24){
    ctx.font=size+'px Russo, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=c;ctx.fillText(s,x,y)
  }
  function halo(x,y,r,c){
    let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c+'65');g.addColorStop(1,c+'00');rect(x-r,y-r,r*2,r*2,g);
  }
  function burst(x,y,r,c){
    for(let a=0;a<8;a++){let d=a*PI/4;path([[x+r*Math.cos(d),y+r*Math.sin(d)],[x+(r+10)*Math.cos(d),y+(r+10)*Math.sin(d)]],c,3)}
  }
  function rune(x,y,i,c,r=1){
    const shapes=[[[0,21],[-16,0],[0,-21],[16,0],[0,21]],[[-19,-18],[0,1],[19,-18],[0,1],[0,23]],[[0,21],[0,-21],[-18,-2],[0,-21],[18,-2]]];
    path(shapes[i].map(([a,b])=>[x+a*r,y+b*r]),c,5*r);
    if(i===1)path([[x,y],[x,y-24*r]],c,5*r);
  }
  function hammer(x,y,s=1,rot=0){
    ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
    path([[-7,-1],[-5,58],[5,58],[7,-1]],'#9c682e',0,true);rect(-3,4,6,56,GOLD);
    path([[-43,-17],[-31,-29],[27,-29],[43,-17],[43,9],[26,19],[-31,19],[-43,9]],GOLD,0,true);
    path([[-34,-14],[-22,-22],[23,-22],[34,-13],[34,6],[24,12],[-24,12],[-34,5]],'#224269',0,true);
    rune(0,-5,1,WHITE,.6);ctx.restore();
  }
  // Paint distant details once. A single small transparent plate stays behind all targets.
  let scenery=null;
  function horizon(){
    if(!scenery){
      scenery=document.createElement('canvas');scenery.width=640;scenery.height=390;
      const b=scenery.getContext('2d');
      const poly=(ps,c)=>{b.beginPath();ps.forEach(([x,y],j)=>j?b.lineTo(x,y):b.moveTo(x,y));b.closePath();b.fillStyle=c;b.fill()};
      const tile=(x,y,w,h,c)=>{b.fillStyle=c;b.fillRect(x,y,w,h)};
      const glint=(x,y,r,c)=>{b.beginPath();b.arc(x,y,r,0,PI*2);b.fillStyle=c;b.fill()};
      const fog=b.createLinearGradient(0,40,0,315);
      fog.addColorStop(0,'#2fbaff00');fog.addColorStop(.68,color+'35');fog.addColorStop(1,'#10275300');
      tile(0,32,640,302,fog);
      if(id<3||id>4){
        const mx=id===5?84:550;
        const moon=b.createRadialGradient(mx,66,8,mx,66,84);
        moon.addColorStop(0,'#b3faff55');moon.addColorStop(1,'#cfffff00');
        tile(mx-84,-18,168,168,moon);
        glint(mx,66,24,'#c9fcff99');glint(mx-9,59,23,'#31598e');
        for(let i=0;i<8;i++){
          const x=(i*167)%690-70,y=48+((i*37)%120);
          poly([[x,y],[x+65,y-4],[x+82,y-10],[x+162,y-10],[x+110,y-5],[x+88,y]],'#a7dcff15');
        }
      }
      // Three planes of faceted ridges, with a warm rim on the lit face.
      for(let k=0;k<3;k++)for(let j=-1;j<7;j++){
        const x=132*j+36*k,y=103+k*54+((j+7)*37+id*15+k*31)%64;
        poly([[x-115,y+125],[x,y],[x+37,y+33],[x+120,y+125]],['#325997','#1c407a','#10295a'][k]);
        poly([[x-115,y+125],[x,y],[x-8,y+39],[x-46,y+67],[x-36,y+72]],color+'22');
        poly([[x,y],[x+37,y+33],[x+13,y+20],[x+27,y+49],[x-3,y+26]],'#9cc9fa35');
      }
      if(id===1||id===2){
        for(let j=0;j<20;j++){
          const x=j*34-2,y=170+((j*67+11)%80);
          tile(x,y,30,146,'#102c58');tile(x+4,y-8,20,8,'#143663');
          tile(x,y,30,2,color+'80');tile(x+22,y+2,8,90,'#0e2243');
          for(let w=0;w<12;w++)if((j+w)%4)tile(x+4+(w%3)*7,y+6+Math.floor(w/3)*11,4,5,(w+j)%3?'#7fbde45c':'#ffce808e');
          if(j%4===0){tile(x+12,y-43,2,36,'#173562');glint(x+13,y-43,2,'#ffb79b')}
        }
      }else if(id===3||id===4){
        for(let side of [0,1]){
          b.save();if(side){b.translate(640,0);b.scale(-1,1)}
          poly([[0,0],[114,0],[44,27],[0,157]],'#051537');
          poly([[0,2],[112,2],[30,20],[0,110]],'#234783');
          for(let i=0;i<4;i++){let x=26+i*32;
            poly([[x,16],[x+15,13],[x+134,255],[x+19,217]],'#9ddcff0b');
            tile(x,14,15,4,'#98e2ff99');
          }
          for(let j=0;j<5;j++){tile(0,155+29*j,60+j*15,23,'#0b214e');tile(0,155+29*j,60+j*15,3,color+'8c')}
          b.restore();
        }
      }else if(id===6){
        for(let x of [12,512]){
          poly([[x,94],[x+58,62],[x+116,94]],'#253c77');
          tile(x,94,116,7,'#88b6d086');
          for(let j=0;j<4;j++)tile(x+10+29*j,102,9,65,'#304d83');
          poly([[x,164],[x+116,164],[x+45,215]],'#182e5d');
        }
      }else if(id===7||id===8){
        for(let r of [132,141,230,242]){
          b.beginPath();b.arc(320,209,r,0,PI*2);b.lineWidth=1.5;b.strokeStyle=color+'3a';b.stroke();
        }
        for(let i=0;i<32;i++){const a=i*PI/16;glint(320+Math.cos(a)*230,209+Math.sin(a)*230,i%4?1.7:4,color+'77')}
      }
    }
    ctx.drawImage(scenery,0,0);
    for(let i=0;i<(calm?7:15);i++){
      const a=i*2.39+(calm?0:t*.61),x=(57+137*i)%617+10+Math.sin(a)*6,y=40+(83*i)%225+Math.cos(a*.75)*9;
      dot(x,y,3.8,color+'25');dot(x,y,1.35+.37*Math.sin(a),i%3?color+'cb':'#fff1c8cc');
    }
  }
  function climber(x,y,s,lean){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(lean);
    const limb=(p,c,w)=>{path(p,'#06122e',w+4);path(p,c,w)};
    limb([[-2,9],[-14,21],[-25,15]],'#275086',8);
    limb([[4,8],[14,20],[11,35]],'#5182af',8);
    limb([[-8,-5],[-18,2],[-29,-3]],color,6);
    limb([[6,-6],[13,-16],[7,-30]],color,7);
    path([[-12,-11],[-2,-16],[11,-8],[6,11],[-7,12],[-14,2]],INK,1,true);
    path([[-10,-9],[0,-12],[10,-7],[6,-1],[-4,3]],color,1,true);
    path([[-8,9],[7,7]],GOLD,4);
    dot(-3,-20,10,INK);dot(-2,-21,8,'#567299');
    path([[-8,-21],[4,-23],[5,-19],[-5,-17]],color,1,true);
    ctx.restore();
  }
  function skyline(){
    let g=ctx.createLinearGradient(0,0,0,390);
    g.addColorStop(0,'#08133b');g.addColorStop(.64,'#174589');g.addColorStop(1,'#071630');rect(0,0,640,390,g);
    halo(470,98,244,color);horizon();
    for(let i=0;i<33;i++)dot((17+i*89)%632,16+(i*137)%223,i%4===0?1.9:1,'#d9faff90');
    if([1,2,3,4].includes(id)){
      for(let j=0;j<13;j++){
        let y=215+(j*73)%85;rect(j*52,y,50,390-y,'#0a1c42');
        for(let i=0;i<5;i++)rect(j*52+9+(i%2)*18,y+11+Math.floor(i/2)*15,8,4,i%2?color+'77':'#a7cfff50');
      }
    }else if(id===8){
      for(let i=0;i<9;i++){
        const s=i%2?1:-1,h=330-i*23,x=320+s*(90+12*i);
        path([[320,400],[320,h],[x,h-66],[x+s*48,h-132]],'#62dfff44',11);
        path([[320,h],[x,h-66],[x+s*76,h-76]],GOLD+'66',3);
        dot(x,h-66,6,GOLD);
      }
    }else{
      for(let i=0;i<6;i++)path([[i*138-130,390],[i*138-15,146+i%3*49],[i*138+54,225],[i*138+122,390]],i%2?'#112656':'#0a2046',0,true);
    }
    path([[0,350],[640,350]],'#79e4ff33',2);
    for(let i=0;i<10;i++)path([[320+(i-5)*42,350],[(i-1)*90,390]],'#79e4ff23',2);
  }
  function meter(){
    let x=65+510*lineTime(),z=65+510*zone(),r=size()*510;
    rect(60,313,520,26,INK);
    rect(Math.max(60,z-r),315,Math.min(580,z+r)-Math.max(60,z-r),22,GOLD);
    for(let j=0;j<=20;j++)rect(65+j*25.5,320,2,12,'#00112855');
    rect(x-4,309,8,36,WHITE);path([[x-11,292],[x+11,292],[x,307]],WHITE,0,true);
    if(inside())label(320,368,'СЕЙЧАС',GOLD,20);
  }
  function draw(){
    const w=canvas.width,h=canvas.height;
    ctx.setTransform(w/640,0,0,h/390,0,0);ctx.lineJoin='round';ctx.lineCap='round';
    skyline();boxes=[];
    const swing=calm?0:Math.sin(t*2.7)*5;
    const box=(i,x,y,r=76)=>boxes.push({i,x,y,r});
    if(id===1){
      const x=65+510*lineTime(),z=65+510*zone();
      halo(z,130,124,GOLD);dot(z,130,64,INK);dot(z,130,62,GOLD,6);dot(z,130,40,GOLD,3);
      dot(z,130,16,GOLD);burst(z,130,68,GOLD);
      path([[x,259],[x,140]],color,6);dot(x,138,15,WHITE,6);path([[x-15,252],[x,225],[x+15,252]],WHITE,5);
      climber(x-3,198,.78,-.18);
      meter();
    }else if(id===2){
      const h=hook(),u=clamp((t-good)/.46,0,1),p=step?140+180*[1,0,2][step-1]:60;
      const from=step>1?140+180*[1,0][step-2]:60;
      const x=from+(p-from)*u,y=275-Math.sin(u*PI)*102;
      path([[30,320],[604,320]],'#86c2e9',6);
      for(let i=0;i<3;i++){
        const a=140+i*180,b=i===1?80:122,c=i===h?GOLD:color;
        box(i,a,b);halo(a,b,85,c);dot(a,b,45,INK);dot(a,b,45,c,i===h?8:3);
        if(h===i)burst(a,b,51,c);label(a,b+1,String(i+1),c,30);
      }
      path([[x,y],[140+h*180,h===1?125:167]],GOLD,4);
      halo(x,y,47,color);climber(x-5,y,1.04,-.24);
      for(let i=0;i<4;i++)dot(85+155*i,320,9,i<step?GOLD:WHITE);
    }else if(id===3){
      const threshold=Math.max(.22,.62/precision-bad*.08),y=56+242*lineTime(),x=140+180*disc();
      for(let i=0;i<3;i++){
        const a=140+i*180;box(i,a,188,86);
        rect(a-69,29,138,324,'#051636b0');rect(a-69,56+242*threshold,138,299-242*threshold,GOLD+'31');
        rect(a-69,56+242*threshold,138,5,GOLD);label(a,331,String(i+1),GOLD);
      }
      halo(x,y,87,color);dot(x,y,47,color,8,.42);dot(x,y,30,WHITE,5,.37);
      path([[x-44,284],[x,293],[x+44,284],[x+31,333],[x,358],[x-31,333],[x-44,284]],'#67ddff',5);
    }else if(id===4){
      const needed=Math.max(.32,.68/precision-bad*.06),points=[[137,199],[320,72],[503,199]];
      for(let i=0;i<3;i++){
        let [x,y]=points[i],c=charge>=needed?GOLD:'#73beff';
        path([[320,213],[x,y]],c,4);halo(x,y,68,c);
        dot(x,y,41,INK);dot(x,y,41,c,6);rune(x,y,i,c,.93);
      }
      halo(320,211,125,color);dot(320,211,45+charge*132,color,4);dot(320,211,53,INK);
      label(320,213,Math.round(charge*100)+'%',charge>=needed?GOLD:WHITE,27);
      rect(65,326,510,23,INK);rect(65,326,510*charge,23,color);rect(65+510*needed,320,5,35,GOLD);
      label(320,373,charge>=needed?'ВЫПУСКАЙ':'ЗАРЯД',GOLD,17);
    }else if(id===5){
      if(step<3){
        for(let j=0;j<3;j++){path([[62,90+j*99],[581,90+j*99]],'#74fff958',2);box(j,452,90+j*99,49)}
        const x=450,y=90+99*lane(),v=90+flight*99;
        halo(x,y,90,GOLD);dot(x,y,27,GOLD,9,1.58);dot(x,y,18,WHITE,2,1.95);
        path([[35,v],[150,v]],color,8);path([[96,v-26],[185,v],[96,v+26],[117,v]],WHITE,0,true);
        path([[114,v-12],[160,v],[114,v+12]],color,0,true);
        path([[40,v-9],[88,v-14],[115,v-5]],GOLD,4);
        path([[58,v+11],[104,v+7]],color,4);
        climber(136,v,.68,1.39);
        label(320,356,flight===lane()?'КУРС ВЕРНЫЙ':'СМЕНИ ВЫСОТУ',flight===lane()?GOLD:WHITE,20);
      }else{
        const x=65+510*lineTime(),y=129+swing;
        dot(65+510*zone(),133,70,GOLD,4);burst(65+510*zone(),133,77,GOLD);
        rect(x-42,y-16,84,38,INK);rect(x-25,y+27,50,36,'#ffa45c');
        for(let a of [-1,1]){path([[x+a*26,y],[x+a*56,y-21]],color,10);dot(x+a*56,y-26,33,WHITE,4,.19)}
        dot(x,y,8,color);meter();
      }
    }else if(id===6){
      for(let i=0;i<3;i++){
        const x=140+180*i,y=192+(i===1?-31:16)+swing,rank=order.indexOf(i),done=rank<step;
        box(i,x,y,81);
        path([[x-76,y+81],[x+76,y+81],[x+31,y+111],[x-39,y+111]],'#324878',0,true);
        if(done){dot(x,y,44,color,4);path([[x-23,y],[x-6,y+18],[x+26,y-19]],color,7);continue}
        halo(x,y,84,color);
        const rock=[[-51,-58],[24,-70],[58,-32],[58,39],[25,70],[-37,61],[-60,20],[-51,-58]].map(([a,b])=>[a+x,b+y]);
        path(rock,'#394876',0,true);path(rock,rank===step?GOLD:'#9dadd6',5);
        path([[x+19,y-67],[x-1,y-43],[x+9,y-29]],'#152547',6);
        label(x,y+5,['I','II','III'][rank],WHITE,39);
      }
    }else if(id===7){
      for(let j=0;j<3;j++){
        const x=140+180*j,y=182,ok=spin[j]===target[j],c=ok?GOLD:color;
        box(j,x,y,85);halo(x,y,91,c);dot(x,y,63,INK);dot(x,y,63,c,4);
        for(let k=0;k<4;k++){
          let a=k*PI/2-PI/2;
          dot(x+Math.cos(a)*63,y+Math.sin(a)*63,k===target[j]?12:4,k===target[j]?GOLD:'#607da8');
        }
        let a=spin[j]*PI/2-PI/2;
        path([[x,y],[x+Math.cos(a)*56,y+Math.sin(a)*56]],ok?GOLD:WHITE,9);
        dot(x,y,13,c);label(x,290,['I','II','III'][j],c,25);
        if(j<2)path([[x+67,y],[x+112,y]],ok?GOLD:'#54739e',5);
      }
      label(320,46,'РУНА  VII',GOLD,24);
    }else if(!step){
      halo(320,89,99,GOLD);dot(320,89,61,INK);dot(320,89,61,GOLD,4);rune(320,89,1,GOLD,1.45);
      for(let i=0;i<3;i++){let x=140+180*i;box(i,x,262);dot(x,262,56,INK);dot(x,262,56,color,4);rune(x,262,i,color,1.38);label(x,349,String(i+1),WHITE,22)}
    }else{
      const diff=lineTime()-zone(),y=145;
      if(step===1){
        path([[54,y],[587,y]],'#ffffff66',2);hammer(78,y,.7,-.3);
        for(let j=0;j<3;j++){
          let x=219+136*j,v=y+diff*(j===1?-180:170)/precision;
          halo(x,v,72,GOLD);dot(x,v,26,GOLD,7,1.9);dot(x,v,17,WHITE,2,2);
        }
      }else if(step===2){
        let v=y+diff*206/precision;
        path([[85,v],[531,v]],color,3);dot(320,y,51,INK);dot(320,y,51,GOLD,6);rune(320,y,1,GOLD,1.27);
        hammer(508,v,.95,.51);path([[93,v-13],[75,v],[93,v+13]],WHITE,6);
      }else{
        const x=65+510*lineTime();
        halo(x,126,104,'#62dcff');path([[x+9,24],[x-21,75],[x+11,80],[x-27,142],[x+21,124],[x-9,206]],'#90f7ff',9);
        hammer(65+510*zone(),147,1.34,.23);burst(65+510*zone(),147,89,GOLD);
      }
      meter();
    }
    if(t-good<.49&&!calm){ctx.globalAlpha=clamp(1-(t-good)*2,0,1);burst(...lastHit,30+(t-good)*120,GOLD);ctx.globalAlpha=1}
  }
  function loop(now){
    if(ended)return;
    if(!document.hidden&&(!prev||now-prev>=30)){
      const dt=prev?Math.min(.08,(now-prev)/1000):0;prev=now;t+=dt;phase+=dt;
      if(charging)charge=clamp(charge+dt*.74,0,1);
      if(flash&&t>=locked+.62){flash='';say(brief())}
      draw();
    }
    raf=requestAnimationFrame(loop);
  }
  function displayChoice(x,y){
    if(buttons.length===1){act(0);return}
    if(id===3){act(clamp(Math.floor((x-50)/180),0,2));return}
    if(id===5&&step<3){flight=clamp(Math.round((y-90)/99),0,2);say(brief());return}
    const part=boxes.find(b=>Math.hypot(x-b.x,y-b.y)<b.r);
    if(part)act(part.i);
  }
  function down(key){
    if(charging){fire();return}
    act(0);if(charging)hold=key;
  }
  function up(key){
    if(hold!==key)return;
    hold=null;
    if(t-pressAt>.29)fire();
  }
  function pause(){
    prev=0;hold=null;
    if(charging){charging=false;charge=0;refresh()}
  }
  function key(e){
    if(ended||e.altKey||e.metaKey||e.ctrlKey)return;
    let code=e.code;
    const keys=['Escape','Tab','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','Enter','Digit1','Digit2','Digit3','Numpad1','Numpad2','Numpad3','KeyA','KeyD','KeyW','KeyS'];
    if(!keys.includes(code))return;
    e.preventDefault();e.stopImmediatePropagation();
    if(e.type==='keyup'){if(code==='Space'||code==='Enter')up(code);return}
    if(e.repeat)return;
    if(code==='Escape'){finish(false);return}
    if(code==='Tab'){
      const seq=[close,...buttons.filter(b=>!b.disabled)],i=seq.indexOf(document.activeElement);
      seq[(i+(e.shiftKey?-1:1)+seq.length)%seq.length].focus({preventScroll:true});return;
    }
    if(document.activeElement===close&&(code==='Enter'||code==='Space')){finish(false);return}
    if(/^(Digit|Numpad)/.test(code)){act(Number(code.slice(-1))-1);return}
    if(id===5&&step<3){
      if(code==='ArrowUp'||code==='KeyW')return act(0);
      if(code==='ArrowDown'||code==='KeyS')return act(2);
      if(code==='Space')return act(1);
    }
    if(code==='Enter'||code==='Space'){
      if(id===4)return down(code);
      const n=buttons.indexOf(document.activeElement);
      return act(n<0?focus:n);
    }
    if(buttons.length===3){
      let dir=['ArrowLeft','ArrowUp','KeyA','KeyW'].includes(code)?-1:1;
      do{focus=(focus+dir+3)%3}while(buttons[focus].disabled);
      buttons[focus].focus({preventScroll:true});
    }
  }
  current=cleanup;
  document.body.append(root);
  if(step===total){queueMicrotask(()=>finish(true));return cleanup}
  listen(close,'click',()=>finish(false));
  listen(actions,'click',e=>{
    const b=e.target.closest('button');
    if(!b||b.disabled||(id===4&&e.detail>0))return;
    act(Number(b.dataset.kt));
  });
  listen(actions,'pointerdown',e=>{
    if(id!==4||!e.isPrimary||e.button!==0||!e.target.closest('button'))return;
    e.preventDefault();actions.setPointerCapture?.(e.pointerId);down(e.pointerId);
  });
  listen(actions,'pointerup',e=>up(e.pointerId));
  listen(actions,'pointercancel',pause);
  listen(canvas,'click',e=>{
    const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;
    displayChoice((e.clientX-r.left)*640/r.width,(e.clientY-r.top)*390/r.height);
  });
  listen(window,'keydown',key,true);listen(window,'keyup',key,true);
  listen(window,'resize',resize);listen(window,'blur',pause);listen(document,'visibilitychange',pause);
  for(const name of ['pointerdown','pointerup','pointermove','touchstart','touchend','click'])listen(root,name,e=>e.stopPropagation());
  refresh();resize();draw();buttons[focus].focus({preventScroll:true});
  raf=requestAnimationFrame(loop);
  return cleanup;
}

