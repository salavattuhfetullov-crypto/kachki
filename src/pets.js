// IDs 1–13 are shared with the renderer and network. A radiant form adds 16.
// Name, species, rarity, power %, money %, precision %, accent, signature.
const PETS = [null,
  ['Искра','Щенок',0,10,0,0,'#ffb34e','Разгоняет первый подъём'],
  ['Медь','Лисёнок',0,0,10,0,'#ff8054','Подбирает монеты'],
  ['Скала','Голем',1,0,0,15,'#85d5ff','Страхует со штангой'],
  ['Фитиль','Дракон',3,0,0,0,'#fd676f','Спасает серию раз в 30 с'],
  ['Блик','Кот',0,6,5,0,'#c89af8','Ловит искры над грифом'],
  ['Жужа','Пчела',0,0,6,6,'#ffd44e','Держит ритм крыльями'],
  ['Луна','Сова',1,0,6,10,'#9bafff','Видит золотую зону'],
  ['Прыг','Заяц',1,12,0,4,'#ffabc9','Даёт толчок в приседе'],
  ['Риф','Акула',2,14,7,0,'#5edaff','Рассекает воздух'],
  ['Панцирь','Черепаха',1,5,0,12,'#72dfad','Выравнивает хват'],
  ['Север','Волк',2,12,0,10,'#a4bfdc','Задаёт темп стае'],
  ['Заря','Феникс',3,14,10,6,'#ff9042','Взлетает на рекорде'],
  ['Знак','Рунный ворон',3,12,8,12,'#c19aff','Метка цели для цепной молнии']
];
const RANKS=['Обычный','Редкий','Эпический','Легендарный'];
const TINT=['#72efd8','#6dc6ff','#d19aff','#ffcf59'];
// All odds are integer percentages, also displayed directly on the pedestal.
const EGGS = [
  {name:'Первый друг',price:0,odds:[[1,100]]},
  {name:'Искровое',price:60,odds:[[1,20],[2,18],[5,15],[6,14],[3,9],[7,7],[8,6],[10,5],[9,2],[11,2],[4,1],[12,1]]},
  {name:'Звёздное',price:240,odds:[[3,15],[7,14],[8,14],[10,13],[9,16],[11,16],[4,6],[12,6]]}
];
const num = n=> Number.isFinite(n) ? Math.min(1e12, Math.max(0, Math.floor(n))) : 0;
const rebirth = p=>num(p.rebirth ?? p.rebirths);
const base = id=>id>16?id-16:id;
const valid = n=>Number.isInteger(n) && n>0 && n<=29 && !!PETS[base(n)];
const slots = Array.from({length:13},(_,i)=>i+1);
const forms = slots.concat(slots.map(i=>i+16));
const ready = new WeakMap();

export function initPets(p) {
  const x=p.pets||{};
  const box=Array(30).fill(0);
  for(const id of forms) box[id]=num(x.box?.[id]);
  const runeStart=Number.isSafeInteger(x.runeStart)&&x.runeStart>=0?Math.min(x.runeStart,num(p.reps)):null;
  const s={box,active:[],locked:[],first:x.first===true,spent:num(x.spent),runeStart};
  if(s.first && !box[1] && !box[17]) box[1]=1;
  for(const id of Array.isArray(x.active)?x.active:[]) {
    if(valid(id)&&box[id]&&!s.active.some(a=>base(a)===base(id))) s.active.push(id);
    if(s.active.length===3) break;
  }
  if(Array.isArray(x.locked)) s.locked=forms.filter(id=>box[id] && x.locked.includes(id));
  p.pets=s;
  ready.set(p,s);
  unlock(p,s);
  return s;
}
function unlock(p,s) {
  if(rebirth(p)<8) {
    s.runeStart=null;
    if(s.box[13] || s.box[29]) {
      s.box[13]=s.box[29]=0;
      s.active=s.active.filter(id=>base(id)!==13);
      s.locked=s.locked.filter(id=>base(id)!==13);
    }
    return;
  }
  // The story stops at eight. Extra ravens require 100 and 200 post-finale reps.
  if(s.runeStart===null) s.runeStart=num(p.reps);
  const due=Math.min(3,1+Math.floor(Math.max(0,num(p.reps)-s.runeStart)/100));
  if(!s.box[29] && s.box[13]<due) {
    if(!s.box[13] && s.active.length<3) s.active.push(13);
    s.box[13]=due;
  }
}
function state(p) {
  if(!p.pets || ready.get(p)!==p.pets) return initPets(p);
  unlock(p,p.pets);
  return p.pets;
}
export function activePets(p) {return state(p).active.slice()}
export function freeEgg(p) {return num(p.reps)>=10 && !state(p).first}

function bonuses(id) {
  const [, , ,power,money,precision]=PETS[base(id)];
  const up=id>16;
  const gain=x=>up?Math.round(x*1.6):x;
  return [gain(power)+(id===20?10:0),gain(money),gain(precision),base(id)===4];
}
function combine(team) {
  const total=[0,0,0,false];
  for(const id of team) {
    const b=bonuses(id);
    for(let i=0;i<3;i++) total[i]+=b[i];
    total[3]=total[3]||b[3];
  }
  return total;
}
export function petBuff(p) {
  const [a,b,c,save]=combine(state(p).active);
  return {power:(100+a)/100,money:(100+b)/100,precision:(100+c)/100,save};
}
function gifts(p,s) {
  return Math.max(0,Math.floor(num(p.reps)/100)+Math.floor(num(p.duels)/3)+rebirth(p)-s.spent);
}
function pick(odds) {
  let n=Math.floor(Math.random()*100);
  for(const [id,pct] of odds) if((n-=pct)<0) return id;
  return odds[odds.length-1][0];
}
function hatch(p,k) {
  const s=state(p), egg=EGGS[k];
  if(!egg || (k===0?!freeEgg(p):!s.first)) return 0;
  if(k===0) s.first=true;
  else if(k===1 && gifts(p,s)>0) s.spent++;
  else if(num(p.coins)>=egg.price) p.coins-=egg.price;
  else return 0;
  const id=pick(egg.odds);
  s.box[id]++;
  if(!s.active.some(a=>base(a)===id)) {
    if(s.active.length<3) s.active.push(id);
    else if(k===0) s.active[2]=id;
  }
  return id;
}
function bestTeam(s) {
  const score=id=>{const [a,b,c,save]=bonuses(id);return a+b+c+(save?24:0)};
  return slots.map(id=>s.box[id+16]?id+16:id).filter(id=>s.box[id])
    .sort((a,b)=>score(b)-score(a)||a-b).slice(0,3);
}
function canMerge(s,id) {
  return valid(id)&&id<=13&&s.box[id]>=3&&!s.locked.includes(id);
}
function merge(s,id) {
  if(!canMerge(s,id)) return false;
  s.box[id]-=3;
  s.box[id+16]++;
  s.active=s.active.map(a=>a===id?id+16:a);
  return true;
}
function replace(team,id,at) {
  const next=team.slice();
  const old=next.findIndex(a=>base(a)===base(id));
  if(old>=0) next[old]=id;
  else if(next.length<3) next.push(id);
  else if(at>=0 && at<3) next[at]=id;
  return next;
}

// Compact original vector portraits. The 3D scene uses the same numerical IDs.
const outlines=[
  '', 'M20 21Q5 16 6 46Q10 55 21 41M44 21Q59 16 58 46Q54 55 43 41M13 30Q13 11 32 13Q51 11 51 30V39Q47 54 32 54Q17 54 13 39Z',
  'M8 8L26 19Q32 17 38 19L56 8L51 31L57 38L32 56L7 38L13 31Z',
  'M7 25L17 12L37 8L51 17L58 34L49 52L24 55L8 43Z',
  'M10 12L24 22L32 6L40 22L54 12L50 29L61 23L56 42L47 41L41 53H23L17 41L8 42L3 23L14 29Z',
  'M9 35L12 9L26 19H38L52 9L55 35Q55 53 32 53Q9 53 9 35Z',
  'M11 30C-2 17 17 5 27 23M53 30C66 17 47 5 37 23M8 35Q8 16 32 16Q56 16 56 35Q56 51 32 55Q8 51 8 35Z',
  'M9 11L23 18Q32 15 41 18L55 11L54 35Q51 53 32 56Q13 53 10 35Z',
  'M21 25C4 -5 26 -6 29 22L35 22C40 -6 61 -5 43 25Q54 31 51 42Q48 55 32 55Q16 55 13 42Q10 31 21 25Z',
  'M26 18L38 4L40 20Q51 24 53 34L62 43L49 42Q45 55 32 55Q19 55 15 42L2 43L11 34Q13 23 26 18Z',
  'M8 39Q-1 35 6 26L12 26Q15 12 32 12Q49 12 52 26L58 26Q65 35 56 39L49 41Q45 53 32 54Q19 53 15 41Z',
  'M9 7L24 19L32 14L40 19L55 7L51 27L58 35L52 36L55 43L45 42L32 57L19 42L9 43L12 36L6 35L13 27Z',
  'M18 28L9 14L23 20L20 6L30 14L40 3L39 18L54 10L47 28L61 23L55 38L48 42L32 56L16 42L9 38L3 23Z',
  'M13 27L21 18L16 12L32 15L44 8L43 17Q55 22 52 39L43 47L32 57L21 47L12 39Z'
];
const marks=[
  '', 'M12 22L16 20L14 37L9 41ZM52 22L48 20L50 37L55 41ZM27 15L37 15L32 30Z',
  'M11 37L25 40L32 45L39 40L53 37L32 54Z',
  'M13 24L20 16L32 14L27 24ZM33 14L47 21L50 28L32 24ZM10 34L17 38L21 50L12 43Z',
  'M17 37L32 31L47 37L42 49L22 49ZM21 22L32 13L43 22L32 27Z',
  'M18 14L23 22L16 26ZM46 14L41 22L48 26ZM26 20L32 30L38 20Z',
  'M12 26Q32 21 52 26L47 20Q32 15 17 20ZM12 43Q32 48 52 43L47 49Q32 56 17 49Z',
  'M32 29C15 9 3 39 22 45L32 40L42 45C61 39 49 9 32 29Z',
  'M17 7Q21 19 26 24L23 11ZM47 7Q43 19 38 24L41 11ZM18 43Q32 37 46 43Q32 62 18 43Z',
  'M15 39Q32 32 49 39Q32 66 15 39Z',
  'M12 27L22 16L31 23L23 31ZM52 27L42 16L33 23L41 31ZM25 15L32 14L39 15L32 21Z',
  'M15 21L30 33L32 43L34 33L49 21L43 41L32 54L21 41Z',
  'M16 28L30 32L32 19L34 32L48 28L32 49ZM18 23L11 15L22 21ZM46 23L53 15L42 21Z',
  'M16 29L27 31L32 37L37 31L48 29L42 41L32 48L22 41Z'
];
function portrait(id) {
  const b=base(id),color=PETS[b][6],bird=[7,12,13].includes(b);
  const snout=bird?'<path fill="#ffd65f" d="M25 39L32 36L39 39L32 49Z"/>':
    b===9?'<path d="M21 42Q32 39 43 42L38 47L35 43L32 47L29 43L26 47Z" fill="#192642"/>':
    b===3||b===10||b===6?'<path d="M26 42Q32 47 38 42" stroke="#132043" fill="none" stroke-width="2.5"/>':
    '<path d="M27 39Q32 37 37 39L32 44Z" fill="#121c39"/>';
  return `<svg class="pk-face pk-id${b}${id>16?' pk-plus':''}" viewBox="0 0 64 64" aria-hidden="true">
    ${id>16?'<path fill="#ffcc47" d="M32 0L42 11L61 7L54 25L64 36L53 48L51 61L32 56L14 61L9 48L0 36L9 25L3 7L23 11Z"/>':''}
    <path d="${outlines[b]}" fill="${b===13?'#413767':color}" stroke="${id>16?'#fff5b4':color}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="${marks[b]}" fill="${b===6?'#803e24':b===13?'#ac83ff':'#fff'}" opacity=".8"/>
    ${b===6?'<path d="M25 18L21 9M39 18L43 9" stroke="#ffda59" stroke-linecap="round" stroke-width="4"/>':''}
    ${b===13?'<path d="M32 15L36 20L32 25L28 20ZM32 25V30" stroke="#ffe29a" stroke-width="2" fill="none"/>':''}
    <g class="pk-eyes">${[22,42].map(x=>`<circle cx="${x}" cy="33" r="${b===7?8:5.2}" fill="#f3ffff"/><ellipse cx="${x}" cy="33" rx="${b===7?5:3.5}" ry="${b===7?6:4.7}" fill="#101832"/><circle cx="${x-1}" cy="31" r="1.5" fill="#fff"/>`).join('')}</g>${snout}
    ${id>16?'<path fill="#ffe478" stroke="#713613" d="M19 11L19 2L27 7L32 1L37 7L45 2L45 11Z"/>':''}
  </svg>`;
}
function sparks(count) {
  return '<span class="pk-sparks" aria-hidden="true">'+Array.from({length:count},(_,i)=>
    `<i style="--ray:${360*i/count}deg;--delay:${(i%4)*36}ms;--reach:${44+(i*19)%57}px"></i>`).join('')+'</span>';
}
function shell(step) {
  return `<svg class="pk-shell" viewBox="0 0 120 132" aria-hidden="true">
    <defs>
      <radialGradient id="pk-porcelain" cx=".28" cy=".21" r=".84">
        <stop stop-color="#fff"/><stop offset=".18" stop-color="#ceffff"/>
        <stop offset=".48" stop-color="currentColor"/><stop offset=".78" stop-color="currentColor"/>
        <stop offset=".96" stop-color="#172b70"/><stop offset="1" stop-color="currentColor"/>
      </radialGradient>
      <linearGradient id="pk-polish" x2=".82" y2="1">
        <stop stop-color="#fff" stop-opacity=".33"/><stop offset=".49" stop-color="#fff" stop-opacity="0"/>
        <stop offset=".91" stop-color="#241351" stop-opacity=".55"/><stop offset="1" stop-color="#ccffff" stop-opacity=".2"/>
      </linearGradient>
      <path id="pk-ovoid" d="M60 6C27 6 5 70 21 99C36 127 84 127 99 99C115 70 93 6 60 6Z"/>
    </defs>
    <use href="#pk-ovoid" fill="url(#pk-porcelain)" stroke="#efffff" stroke-width="2"/>
    <use href="#pk-ovoid" fill="url(#pk-polish)"/>
    <path d="M24 64L43 80L60 66L77 80L96 64L99 80L77 98L60 83L43 98L21 80Z" fill="#101e4c" opacity=".52"/>
    <path d="M34 42Q39 29 52 22" fill="none" stroke="white" opacity=".75" stroke-linecap="round" stroke-width="8"/>
    <path d="M23 70L43 86L60 72L77 86L97 70" fill="none" stroke="#ffda71" stroke-width="2"/>
    <path d="M60 36L74 53L60 70L46 53Z" fill="#ffb323" stroke="#fff4bb" stroke-width="2"/>
    <path d="M60 36V53H46ZM74 53L60 70V53Z" fill="#fff7c0"/>
    <path d="M60 43L67 53L60 63L53 53Z" fill="#fff"/>
    <path id="pk-split" fill="none" stroke="#13245b" stroke-width="4.5" stroke-linejoin="round" d="${step?'M62 7L55 24L68 32L60 43L66 59':''}${step>=2?'L52 74L62 88L41 111M56 70L39 59L20 65M64 59L81 48L99 56':''}"/>
    <path fill="none" stroke="#fff7a4" stroke-width="2" d="${step?'M62 7L55 24L68 32L60 43L66 59':''}${step>=2?'L52 74L62 88L41 111M56 70L39 59L20 65M64 59L81 48L99 56':''}"/>
  </svg>`;
}

const label=id=>PETS[base(id)][0]+(id>16?' ★':'');
const tint=id=>id>16?'#ffdc62':TINT[PETS[base(id)][2]];
const action=(cmd,text,cls='',disabled=false,attr='')=>
  `<button type="button" class="pk-btn ${cls}" data-pk="${cmd}" ${disabled?'disabled':''} ${attr}>${text}</button>`;
function effects(id) {
  const b=bonuses(id);
  return ['к силе','к монетам','к точности'].map((t,i)=>b[i]?`+${b[i]}% ${t}`:'')
    .concat(b[3]?'Спасение серии раз в 30 с':'').filter(Boolean).join(' · ');
}
function compare(prev,next=prev) {
  const a=combine(prev),b=combine(next);
  const data=['Сила','Монеты','Точность'].map((t,i)=>`<span>${t}<b>+${a[i]}%${b[i]!==a[i]?` <em class="${b[i]<a[i]?'pk-down':''}">→ ${b[i]}%</em>`:''}</b></span>`);
  return `<div class="pk-stats">${data.join('')}</div>${a[3]||b[3]?`<p class="pk-hint">Спасение серии раз в 30 с ${a[3]===b[3]?'включено':b[3]?'появится':'исчезнет'}</p>`:''}`;
}

let dismiss=null;
export function openPets(p,onClose,mode='list',options={}) {
  if(dismiss) dismiss();
  const prior=document.activeElement;
  const root=document.createElement('div');
  root.className='pk-root';
  root.innerHTML=`<section class="pk-panel" role="dialog" aria-modal="true" aria-label="Питомцы">
    <header class="pk-head"><h2>Питомцы</h2><strong class="pk-wallet"></strong>${action('close','×','pk-cross',false,'aria-label="Закрыть"')}</header>
    <nav class="pk-nav" aria-label="Разделы питомцев"></nav>
    <div class="pk-scroll"></div><div class="pk-live" role="status" aria-live="polite"></div></section>`;
  const panel=root.querySelector('.pk-scroll'),nav=root.querySelector('nav'),balance=root.querySelector('.pk-wallet');
  let s=state(p),view=mode==='egg'||mode==='free'?'egg':'list',kind=mode==='free'||freeEgg(p)?0:1;
  let focus=0,step=0,swap=0,ended=false,backScroll=0,notice='';
  function close() {
    if(ended) return;
    ended=true;
    dismiss=null;
    window.removeEventListener('pagehide',close);
    root.remove();
    if(prior?.isConnected) prior.focus?.({preventScroll:true});
    onClose?.();
  }
  function card(id) {
    const own=s.box[id], equipped=s.active.includes(id),locked=s.locked.includes(id);
    return action('show-'+id,
      `<span class="pk-count">${own?'×'+own:'—'}</span>${portrait(id)}<b>${label(id)}</b><small>${PETS[base(id)][1]}</small>
       <i>${locked?'♥ ':''}${equipped?'✓':''}</i>`,
      `pk-card ${own?'':'pk-dim'} ${equipped?'pk-on':''}`,false,
      `style="--pk-c:${tint(id)}" aria-label="${PETS[base(id)][1]} ${label(id)}, ${own?'в коллекции '+own:'не получен'}${equipped?', в отряде':''}${locked?', защищён':''}"`);
  }
  function list() {
    const ids=slots.flatMap(i=>s.box[i+16]?[i+16,...(s.box[i]?[i]:[])]:[i]);
    const owned=slots.filter(i=>s.box[i]||s.box[i+16]).length;
    return `${!s.first?action('free',freeEgg(p)?'Первый питомец бесплатно  →':'Щенок за 10 повторов · '+num(p.reps)+'/10','pk-gold pk-full'):''}
      <div class="pk-row"><h3>Отряд · ${s.active.length}/3</h3>${action('best','Экипировать лучших','pk-link',!owned)}</div>
      <div class="pk-team">${[0,1,2].map(i=>s.active[i]?action('show-'+s.active[i],portrait(s.active[i])+label(s.active[i]),'pk-mini'):action('egg','+ Яйцо','pk-mini pk-slot')).join('')}</div>
      ${compare(s.active)}
      <div class="pk-row"><h3>Коллекция · ${owned}/13</h3><span class="pk-hint">3 одинаковых → ★</span></div>
      <div class="pk-grid">${ids.map(card).join('')}</div>
      <p class="pk-hint">Выбери питомца, чтобы сравнить бонусы. В отряде может быть один спутник каждого вида.</p>`;
  }
  function eggs() {
    const gift=gifts(p,s),egg=EGGS[kind];
    const hidden=kind===0&&!freeEgg(p);
    const cost=kind===0?'Бесплатно':kind===1&&gift?'Подарок':`${egg.price} монет`;
    const short=kind>0&&!(kind===1&&gift)?Math.max(0,egg.price-num(p.coins)):0;
    const locked=kind>0&&!s.first;
    const allowed=!hidden&&!locked&&!short;
    const hint=hidden?(s.first?'Уже получено':`${num(p.reps)}/10 повторов`):
      locked?'Сначала открой первое яйцо':short?`Не хватает ${short} монет`:step?`Ещё ${3-step} ${step===1?'удара':'удар'}`:`Ударить · ${cost}`;
    return `<div class="pk-tabs">${EGGS.map((e,i)=>action('egg-'+i,`<b>${e.name}</b><small>${i?`${e.price} монет`:s.first?'Получено':'Бесплатно'}</small>`,kind===i?'pk-chosen':'')).join('')}</div>
      <div class="pk-incubator ${kind===0?'pk-first':''}">
       <div class="pk-pad" style="--pk-c:${['#44ead3','#65b7ff','#e1a1ff'][kind]}">
        ${action('hit',`<span class="pk-stage">${shell(step)}${step?sparks(8+step*4):''}</span><span class="pk-dots">${[0,1,2].map(i=>`<i class="${i<step?'lit':''}"></i>`).join('')}</span>`,'pk-hit '+(step?'pk-crack':''),!allowed,`aria-label="Удар ${step+1} из 3. ${cost}"`)}
        ${action('hit',hint,'pk-gold pk-full',!allowed)}
        <p class="pk-hint">${kind===1&&gift?`Искровых в подарок · ${gift}`:kind===0?'Щенок сразу вступит в отряд.':'Оплата после третьего удара.'}</p>
        ${locked?action('free','К первому яйцу','pk-link'):''}
       </div>
       <div class="pk-odds"><h3>Кто внутри</h3>${egg.odds.map(([id,n])=>action('peek-'+id,`${portrait(id)}<span>${PETS[id][1]}<small>${label(id)}${kind===0?' · +10% к силе':''}</small></span><b>${n}%</b>`,'pk-odd',false,`style="--pk-c:${tint(id)}"`)).join('')}</div>
      </div>
      <p class="pk-hint">Искровое яйцо в подарок за каждые 100 повторов, 3 дуэли или одно перерождение. Осталось подарков · ${gift}.</p>`;
  }
  function detail() {
    const id=focus,b=base(id),[name,type,rarity,,,,,skill]=PETS[b];
    const own=s.box[id],at=s.active.indexOf(id),locked=s.locked.includes(id);
    const ask=at<0&&s.active.length>=3&&!s.active.some(a=>base(a)===b);
    const after=at>=0?s.active.filter(a=>a!==id):replace(s.active,id,swap);
    const returned=view==='peek'?'return':'list';
    const intro=view==='new'?(own>1?'Ещё один спутник!':id>16?'Сияющая форма!':'Новый спутник!'):`${type} · ${RANKS[rarity]}`;
    const stamp=`<div class="pk-hero ${view==='new'?'pk-pop':''}" style="--pk-c:${tint(id)}">${view==='new'?`<span class="pk-emerge">${sparks(20)}${portrait(id)}</span>`:portrait(id)}<div><small>${intro}</small><h2>${name}${id>16?' ★':''}</h2><b>${effects(id)}</b>${b===4?'':`<p>${skill}</p>`}</div></div>`;
    if(view==='fuse') return `${action('return','‹ К питомцу','pk-link')}
      <h3>Объединить трёх питомцев?</h3>
      <div class="pk-pair"><div>${portrait(id)}<b>3 × ${name}</b><p>${effects(id)}</p></div><b>→</b><div>${portrait(id+16)}<b>${name} ★</b><p>${effects(id+16)}</p></div></div>
      <p class="pk-hint">Три обычных питомца станут одним сияющим. Разделить его обратно нельзя.${at>=0?' Он останется в отряде.':''}</p>
      <div class="pk-actions">${action('return','Отмена')}${action('confirm','Объединить','pk-gold',!canMerge(s,id))}</div>`;
    if(view==='peek') return `${action(returned,'‹ К яйцу','pk-link')}${stamp}<p class="pk-hint">В коллекции · ${own}</p>${action('return','Продолжить','pk-gold pk-full')}`;
    if(!own) return `${action('list','‹ К коллекции','pk-link')}${stamp}<p class="pk-hint">${id===13?'Ворон прилетит после восьмого перерождения.':EGGS.filter(e=>e.odds.some(([a])=>a===id)).map(e=>`${e.name} · ${e.odds.find(([a])=>a===id)[1]}%`).join(' / ')}</p>${id===13?'':action('egg','К яйцам','pk-gold pk-full')}`;
    return `${action('list','‹ К коллекции','pk-link')}${stamp}
      <div class="pk-row"><h3>${at>=0?'В отряде':'В запасе'} · ×${own}</h3>
        ${action('lock',locked?'♥ Защищён':'♡ Защитить','pk-link',false,`aria-pressed="${locked}"`)}</div>
      ${ask?`<p>Кого заменить?</p><div class="pk-team">${s.active.map((a,i)=>action('swap-'+i,portrait(a)+label(a),'pk-mini '+(swap===i?'pk-chosen':''))).join('')}</div>`:''}
      <p class="pk-hint">${at>=0?'Если снять':'Если взять в отряд'}</p>${compare(s.active,after)}
      <div class="pk-actions">${action('equip',at>=0?'Снять':ask?'Заменить':'В отряд',at>=0?'':'pk-gold')}${view==='new'?action('close','В зал',at>=0?'pk-gold':''):action('list','Готово')}</div>
      ${id<16?`<p class="pk-hint">${locked?'Все обычные копии защищены от объединения.':id===13&&own<3?'Ещё по ворону за 100 и 200 повторов после финала · '+Math.max(0,num(p.reps)-s.runeStart)+'/200.':'Три обычные копии дают одну сияющую.'}</p>${action('fuse','Объединить · '+Math.min(3,own)+'/3','pk-full',!canMerge(s,id))}`:''}`;
  }
  function draw(target='',scroll=0) {
    balance.textContent='● '+num(p.coins).toLocaleString('ru-RU');
    const onEgg=view==='egg'||view==='peek';
    nav.innerHTML=action('list','Отряд',onEgg?'':'pk-chosen')+action('egg','Яйца'+(freeEgg(p)||gifts(p,s)?' •':''),onEgg?'pk-chosen':'');
    panel.innerHTML=view==='list'?list():view==='egg'?eggs():detail();
    panel.scrollTop=scroll;
    root.querySelector('.pk-live').textContent=notice;
    const focused=target&&root.querySelector('[data-pk="'+target+'"]:not([disabled])');
    (focused||root.querySelector('.pk-cross')).focus({preventScroll:true});
  }
  function click(e) {
    if(ended) return;
    if(e.target===root) return close();
    const el=e.target.closest?.('[data-pk]');
    if(!el||el.disabled||!root.contains(el)) return;
    const [cmd,arg]=el.dataset.pk.split('-'),n=Number(arg);
    const scroll=panel.scrollTop;
    s=state(p);
    notice='';
    if(cmd==='close') return close();
    if(cmd==='list') {
      const wasDetail=view!=='list'&&view!=='egg';
      view='list';step=0;
      return draw('list',wasDetail?backScroll:0);
    }
    if(cmd==='free'||cmd==='egg') {
      const next=cmd==='free'?0:EGGS[n]?n:freeEgg(p)?0:kind||1;
      if(next!==kind||view!=='egg') step=0;
      kind=next;view='egg';
      return draw('egg-'+kind);
    }
    if(cmd==='peek'||cmd==='show') {
      if(!valid(n)) return;
      backScroll=scroll;
      focus=n;swap=0;view=cmd==='peek'?'peek':'detail';
      return draw('return');
    }
    if(cmd==='return') {
      const peek=view==='peek';
      view=peek?'egg':'detail';
      return draw(peek?'peek-'+focus:'fuse',peek?backScroll:0);
    }
    if(cmd==='hit'&&view==='egg') {
      if(kind===0?!freeEgg(p):!s.first||(!(kind===1&&gifts(p,s))&&num(p.coins)<EGGS[kind].price)) {
        step=0;
        return draw();
      }
      if(++step<3) {
        notice=`Удар ${step} из 3`;
        options.hit?.(step);
        return draw('hit',scroll);
      }
      step=0;
      const got=hatch(p,kind);
      if(!got) return draw();
      focus=got;view='new';swap=0;backScroll=0;
      options.save?.();
      options.hit?.(3);
      notice=label(got)+' · '+effects(got);
      kind=1;
      return draw('close');
    }
    if(cmd==='best'&&view==='list') {
      const team=bestTeam(s);
      if(team.join()!==s.active.join()) {s.active=team;options.save?.()}
      notice='Лучшие в отряде. '+s.active.map(label).join(', ');
      return draw('best',scroll);
    }
    if(!s.box[focus]) return;
    if(cmd==='swap'&&s.active[n]) {swap=n;return draw('swap-'+n,scroll)}
    if(cmd==='lock') {
      if(s.locked.includes(focus)) s.locked=s.locked.filter(a=>a!==focus);
      else s.locked.push(focus);
      options.save?.();
      return draw('lock',scroll);
    }
    if(cmd==='equip') {
      s.active=s.active.includes(focus)?s.active.filter(a=>a!==focus):replace(s.active,focus,swap);
      options.save?.();
      view='list';
      return draw('show-'+focus);
    }
    if(cmd==='fuse'&&canMerge(s,focus)) {view='fuse';return draw('return')}
    if(cmd==='confirm'&&view==='fuse') {
      if(merge(s,focus)) {focus+=16;view='new';notice='Сияющая форма · '+label(focus);options.save?.()}
      else view='detail';
      return draw('close');
    }
  }
  function keys(e) {
    e.stopPropagation();
    if(e.repeat && (e.key==='Enter'||e.key===' ')) {e.preventDefault();return}
    if(e.key==='Escape') {
      e.preventDefault();
      if(view==='fuse') {view='detail';return draw('fuse')}
      return close();
    }
    if(e.key==='Tab') {
      const all=root.querySelectorAll('button:not([disabled])');
      const to=e.shiftKey?all.length-1:0;
      if(document.activeElement===all[e.shiftKey?0:all.length-1]) {e.preventDefault();all[to].focus()}
    }
  }
  dismiss=close;
  document.body.appendChild(root);
  root.addEventListener('click',e=>{e.stopPropagation();click(e)});
  root.addEventListener('keydown',keys);
  for(const name of ['keyup','pointerdown','pointerup','pointermove','touchstart','touchend','wheel'])
    root.addEventListener(name,e=>e.stopPropagation(),{passive:true});
  window.addEventListener('pagehide',close);
  draw();
  return close;
}
