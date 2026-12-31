import {petInfo,petCode,PET_EGGS,PET_WORLDS,RANK_COLORS,EGG_AT} from './pet-data.js';
import {freeEgg,getEgg,petBuff,teamBuff,petPreview,teamWith,bestPets,inUse} from './pet-state.js';
import {portrait,icon,shell,sparks,eggTint} from './pet-art.js';
const tag=(i,size)=>icon(i,size);
const moneyKey={coins:'монет',trophies:'кубков',trial:'исп.',free:'подарок'};
const groupLabels=['Все','Мои','Любимые','Слияние'];
const fmt=x=>Math.round(x).toLocaleString('ru-RU');
const decimal=x=>String(Math.round(x*100)/100).replace('.',',');
const mult=x=>'×'+x.toFixed(2).replace('.',',');
const abbrev=x=>x>=1e9?decimal(x/1e9)+' млрд':x>=1e6?decimal(x/1e6)+' млн':x>=10000?decimal(x/1000)+' тыс.':fmt(x);
const text=x=>String(x).replace(/[&"<>']/g,c=>({'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;',"'":'&#39;'})[c]);
const btn=(key,content,cls='',disabled=false,extra='')=>
  `<button type="button" class="pk-btn ${cls}" data-pk="${key}" ${disabled?'disabled ':''}${extra}>${content}</button>`;
const aria=t=>`aria-label="${text(t)}"`;
const back=(where='list',caption='К отряду')=>btn(where,tag('back',17)+caption,'pk-back');
const style=d=>`style="--rank:${RANK_COLORS[d.rank]};--coat:${d.color}"`;
const title=d=>d.name+(d.shiny?' ★':'');
const price=(e,n=1)=>e.currency==='free'?'Бесплатно':`${tag(e.currency,17)} ${fmt(e.price*n)} <span class="pk-sr">${moneyKey[e.currency]}</span>`;
const special=d=>[d.money?`+${d.money}% к монетам`:'',d.precision?`+${d.precision}% к точности`:'',d.save?'Спасение серии раз в 30 с':''].filter(Boolean).join(' · ');
const petTitle=(d)=>`${d.type} ${title(d)}, ${d.rarity}, ${mult(d.bonus)}`;
const find=(s,id)=>s.list.find(o=>o.id===id);
const codeOf=petCode;
function bySlot(c) {
  return c.s.active.map(id=>find(c.s,id)).filter(o=>o&&!inUse(o,c.options));
}
function compare(c,ids,prefix='Отряд') {
  const x=petPreview(c.p,ids,c.unit,c.options);
  const same=x.before===x.after;
  return `<div class="pk-compare ${x.after<x.before?'pk-decrease':''}">
    <span>${prefix}<b>${mult(x.before)}${same?'':` <em>→ ${mult(x.after)}</em>`}</b></span>
    <span>${decimal(x.base)} → <strong>${decimal(x.to)}</strong> за повтор
    <small>${same?`За 10 повторов · ${decimal(x.base*x.after*10)}`:`Было ${decimal(x.from)} · станет ${decimal(x.to)}`}</small></span>
  </div>`;
}
function stats(c) {
  const b=petBuff(c.p,c.options);
  const extra=[];
  if(b.money>1) extra.push('Монеты '+mult(b.money));
  if(b.precision>1) extra.push('Точность '+mult(b.precision));
  if(b.save) extra.push('Спасение серии');
  return `<div class="pk-stat"><div><small>Сила отряда</small><strong>${mult(b.power)}</strong></div>
    <div><b>${decimal(c.unit)} → ${decimal(c.unit*b.power)}</b><small>за повтор</small></div>
    <div><b>${decimal(c.unit*10*b.power)}</b><small>за 10 повторов</small></div></div>
    ${extra.length?`<div class="pk-extras">${extra.join(' · ')}</div>`:''}`;
}
function lineup(c,choosing=false) {
  const items=bySlot(c);
  return `<div class="pk-team">${[0,1,2].map(i=>{
    const o=items[i],d=petInfo(o);
    return o?btn(choosing?'swap-'+i:'copy-'+o.id,
      portrait(d)+`<span><b>${title(d)}</b><small>${mult(d.bonus)}</small></span>`,
      'pk-mini'+(choosing&&i===c.swap?' pk-selected':''),false,style(d)+' '+aria((choosing?'Заменить ':'')+petTitle(d))):
      btn('egg',tag('plus')+'<span>Яйцо</span>','pk-mini pk-slot');
  }).join('')}</div>`;
}
function listCard(c,code,copies) {
  const d=petInfo(code),n=copies.length;
  const active=copies.some(o=>c.s.active.includes(o.id)&&!inUse(o,c.options));
  const protectedCount=copies.filter(o=>o.locked).length;
  const reserved=copies.some(o=>inUse(o,c.options));
  const seen=c.s.seen.includes(code);
  const can=!d.shiny&&copies.filter(o=>!o.locked&&!inUse(o,c.options)).length>=3;
  const mini=active?tag('check',16):can?tag('spark',16):'';
  return btn('show-'+code,
    `<span class="pk-corner">${protectedCount?tag('heart',14):reserved?tag('lock',13):n>1?'×'+n:''}</span>
    <span class="pk-tick">${mini}</span>${portrait(code)}
    <b>${title(d)}</b><small>${n?mult(d.bonus):seen?'Был в коллекции':d.type}</small>`,
    'pk-card'+(!n?' pk-dim':'')+(active?' pk-on':'')+(can?' pk-can':''),
    false,style(d)+' '+aria(`${petTitle(d)}, ${n?'копий '+n:'нет в коллекции'}${active?', в отряде':''}`));
}
function collection(c) {
  const {p,s}=c,groups=new Map();
  for(const item of s.list) {
    const code=codeOf(item);
    if (!groups.has(code)) groups.set(code,[]);
    groups.get(code).push(item);
  }
  const found=new Set(s.seen.map(n=>n>64?n-64:n)).size;
  const codes=[];
  for(let i=1;i<=48;i++) {
    if(groups.has(i+64)) codes.push(i+64);
    if(groups.has(i)||!groups.has(i+64)) codes.push(i);
  }
  const rows=codes.filter(k=>{
    const a=groups.get(k)||[];
    return c.filter===1?a.length:c.filter===2?a.some(o=>o.locked):c.filter===3?
      k<64&&a.filter(o=>!o.locked&&!inUse(o,c.options)).length>=3:true;
  }).sort((a,b)=>Number(groups.has(b))-Number(groups.has(a))||petInfo(b).points-petInfo(a).points||a-b);
  const best=bestPets(p,c.options),different=best.length!==s.active.length||best.some(id=>!s.active.includes(id));
  const more=rows.length-c.limit;
  const hint=['','Открой первое яйцо, чтобы собрать отряд.','Нажми на сердечко в карточке питомца.','Нужны три свободные обычные копии одного вида.'][c.filter];
  return `${!s.first?btn('free',tag('free')+(freeEgg(p)?'Открыть первое яйцо':`Щенок за 10 повторов · ${Math.min(10,Math.floor(p.reps||0))}/10`),'pk-free pk-full'):''}
    <div class="pk-row"><h3>Отряд · ${bySlot(c).length}/3</h3>${btn('plan',tag('bolt',15)+'Экипировать лучших','pk-link',!different||!best.length||c.offline)}</div>
    ${lineup(c)}${stats(c)}
    <div class="pk-row"><h3>Коллекция · ${found}/48</h3><span class="pk-mute">Копий · ${fmt(s.list.length)}</span></div>
    <div class="pk-filters">${groupLabels.map((t,i)=>btn('filter-'+i,t,c.filter===i?'pk-selected':'',false,`aria-pressed="${c.filter===i}"`)).join('')}</div>
    <div class="pk-grid">${rows.slice(0,c.limit).map(code=>listCard(c,code,groups.get(code)||[])).join('')}</div>
    ${!rows.length?`<p class="pk-empty">${hint}</p>`:''}
    ${more>0?btn('more','Показать ещё · '+more,'pk-full'):''}
    <p class="pk-tip">В отряде до трёх разных видов. Бонусы складываются до ×4,00. Три одинаковые копии объединяются в сияющую форму.</p>`;
}
function plan(c) {
  const best=bestPets(c.p,c.options);
  const example={...c,s:{...c.s,active:best}};
  return `${back()}<h3>Лучший отряд по силе</h3>
    <p class="pk-tip">Сначала выбирается сила, затем особые умения. Зарезервированные питомцы остаются у владельца до ответа.</p>
    ${lineup(example)}${compare(c,best,'После замены')}
    <div class="pk-actions">${btn('list','Отмена')}${btn('best','Экипировать','pk-gold',c.offline||!best.length)}</div>`;
}
function mergeView(c,item) {
  const {s}=c;
  const ids=c.mergeIds;
  const source=ids.map(id=>find(s,id));
  if(!item||source.some(o=>!o)) return back()+'<p>Состав коллекции изменился.</p>';
  const before=petInfo(item),after=petInfo(before.species+64);
  const replaces=ids.some(id=>s.active.includes(id));
  const newTeam=s.active.map(id=>ids.includes(id)?after:find(s,id)).filter(Boolean);
  return `${back('detail','К питомцу')}<h3>Сияющая форма</h3>
    <div class="pk-pair"><div ${style(before)}>${portrait(before)}<b>3 × ${before.name}</b><small>${mult(before.bonus)} у каждого</small></div>
    ${tag('right',28)}<div ${style(after)}>${portrait(after)}<b>${title(after)}</b><small>${mult(after.bonus)} · Ур. ${Math.max(...source.map(o=>o.level))}</small></div></div>
    <p class="pk-tip">Объединятся только эти три копии. Вернуть их по отдельности нельзя.</p>
    <div class="pk-parts">${source.map(o=>`<div>${title(before)} · Ур. ${o.level}<b>№ ${text(o.id.slice(-7))}</b></div>`).join('')}</div>
    ${replaces?`<p class="pk-tip">Сияющий питомец займёт прежнее место в отряде. Сила ${mult(petBuff(c.p,c.options).power)} → ${mult(teamBuff(newTeam).power)}.</p>`:''}
    <div class="pk-actions">${btn('detail','Отмена')}${btn('confirm','Объединить','pk-gold',c.offline||source.some(o=>inUse(o,c.options)||o.locked))}</div>`;
}
function petStamp(d,sub='',born=false,animate=true) {
  const extras=special(d);
  return `<div class="pk-hero${born?' pk-born':''}${born&&animate?' pk-pop':''}" ${style(d)}>
    <div class="pk-emerge">${born&&animate?sparks(18):''}${portrait(d)}</div>
    <div>${sub?`<small>${sub}</small>`:''}<h2>${title(d)}</h2>
    <b>${d.rarity} · ${mult(d.bonus)}</b><p>${d.type}${d.shiny?' · Сияющая форма':''}</p>
    ${extras?`<p class="pk-passive">${extras}</p>`:''}</div></div>`;
}
function buttonsFor(c,item,finished=false) {
  const team=bySlot(c);
  const active=team.some(o=>o.id===item.id),same=team.some(o=>o.species===item.species);
  const replace=!same&&team.length===3;
  const target=active?team.map(o=>o.id).filter(id=>id!==item.id):teamWith(c.p,item.id,c.swap,c.options);
  if (!target||inUse(item,c.options)) return `<p class="pk-empty">Передача ожидает ответа. Эту копию нельзя изменить.</p>`;
  const tagText=active?'Снять':replace||same?'Заменить':'В отряд';
  const base=c.unit,projection=petPreview(c.p,target,base,c.options);
  return `${replace?`<h3>Кого заменить?</h3>${lineup(c,true)}`:''}
    ${compare(c,target,active?'Если снять':'Если взять')}
    ${base<5?`<p class="pk-tip pk-ten">За 10 повторов · ${decimal(base*projection.before*10)} → ${decimal(base*projection.after*10)} силы</p>`:''}
    <div class="pk-actions">${btn('equip',tagText,active?'':'pk-gold',c.offline)}
    ${btn(finished?'keep':'list',finished?'В коллекцию':'Готово',active?'pk-gold':'')}</div>`;
}
function detail(c) {
  const {s,options}=c;
  const item=find(s,c.id);
  if (!item) return back()+'<p class="pk-empty">Этой копии больше нет в коллекции.</p>';
  const d=petInfo(item);
  const copies=s.list.filter(o=>codeOf(o)===d.code);
  const busy=inUse(item,options);
  const eligible=copies.filter(o=>!o.locked&&!inUse(o,options));
  const selected=copies.length>1?
    `<label class="pk-pick"><span>Копия</span><select data-pk-copy aria-label="Выбери копию">
      ${copies.map((o,i)=>`<option value="${text(o.id)}"${o.id===item.id?' selected':''}>${i+1} · ${text(o.id.slice(-7))} · Ур. ${o.level}${o.locked?' · Любимец':''}${s.active.includes(o.id)?' · В отряде':''}${inUse(o,options)?' · Резерв':''}</option>`).join('')}
    </select>${tag('chevron',16)}</label>`:
    `<span class="pk-mute">Копия № ${text(item.id.slice(-7))} · Ур. ${item.level}</span>`;
  return `${back(c.from||'list',c.from==='history'?'К истории':'К коллекции')}${petStamp(d)}
    <div class="pk-row">${selected}${btn('lock',tag('heart',21),'pk-like',c.offline||busy,`aria-pressed="${item.locked}" `+aria(item.locked?'Снять защиту':'Защитить любимца'))}</div>
    ${item.locked?'<p class="pk-tip">Любимец защищён от объединения и передачи.</p>':''}
    ${buttonsFor(c,item)}
    <div class="pk-actions">${!item.shiny?btn('fuse',tag('spark',16)+`Слияние ${Math.min(3,eligible.length)}/3`,'',busy||item.locked||eligible.length<3||c.offline):''}
    ${btn('gift',tag('send',16)+'Передать','',busy||c.offline||typeof options.gift!=='function')}</div>
    ${!options.gift?'<p class="pk-tip">Передача доступна в общем мире с друзьями.</p>':''}`;
}
function gifting(c) {
  const o=find(c.s,c.id);
  if (!o) return back();
  const active=c.s.active.includes(o.id);
  const what=active&&o.locked?'Снять защиту и убрать из отряда':active?'Убрать из отряда':'Снять защиту';
  return `${back('detail','Назад')}<h3>Подготовить подарок?</h3>${petStamp(petInfo(o),'Ур. '+o.level)}
    <p>${what}, чтобы передать эту копию. Дальше ты сможешь выбрать друга и подтвердить отправку.</p>
    ${compare(c,c.s.active.filter(id=>id!==o.id),'После снятия')}
    <div class="pk-actions">${btn('detail','Отмена')}${btn('release',what,'pk-gold',c.offline||inUse(o,c.options))}</div>`;
}
function discover(c) {
  const d=petInfo(c.peek);
  if (!d) return back();
  const sources=PET_EGGS.filter(e=>e.odds.some(([id])=>id===d.species));
  return `${back(c.from||'list',c.from==='egg'?'К яйцу':'Назад')}${petStamp(d)}
    <div class="pk-row"><h3>Где найти</h3></div>
    ${d.species===1&&!c.s.first?btn('free','Первый подарок · 10 повторов','pk-full'):''}
    ${d.species===13?'<p class="pk-tip">Знак прилетает после восьмого перерождения. За повторный просмотр финала награда не дублируется.</p>':''}
    ${sources.map(e=>{
      const chance=getEgg(c.p,e.index,c.options).odds.find(([id])=>id===d.species)?.[1]||0;
      return btn('choose-'+e.index,`${shell(e.index,0,true)}<span>${e.name}<small>${PET_WORLDS[e.world]} · ${chance}%</small></span>${tag('right')}`,'pk-source');
    }).join('')}`;
}
function oddsCard(c,e) {
  const dry=e.pity;
  const chance=Object.fromEntries(e.odds);
  const guaranteed=e.guaranteed;
  const special=e.index>=0,seeGuarantee=special&&dry+c.qty>=20;
  const rare=e.odds.reduce((n,[id,o])=>petInfo(id).rank>=3?n+o:n,0);
  // The only path without a high-rank result is a run of ordinary misses.
  // If such a run would hit the guarantee, that path has probability zero.
  const atLeastOne=seeGuarantee?100:(1-(1-rare/100)**c.qty)*100;
  const chances=EGG_AT(e.index).odds.map(([id])=>[id,chance[id]||0]).sort((a,b)=>b[1]-a[1]);
  return `<div class="pk-odds">
    <div class="pk-row"><h3>Кто внутри</h3><span class="pk-mute">Всего 100%</span></div>
    ${special?`<div class="pk-pity${guaranteed?' pk-guaranteed':''}">
      <div><b>${guaranteed?'Гарантия сейчас':'Эпический или выше'}</b><strong>${rare}%</strong></div>
      <div class="pk-track" role="progressbar" aria-valuenow="${dry}" aria-valuemin="0" aria-valuemax="19" aria-label="Серия без эпического"><i style="width:${dry/19*100}%"></i></div>
      <p>${guaranteed?'19 промахов. Следующий — эпический или лучше.':`${dry}/19 без эпического · гарантия через ${20-dry}`}</p></div>`:''}
    ${c.qty===3?`<p class="pk-tip"><b>Хотя бы один эпический или лучше из трёх · ${decimal(atLeastOne)}%</b><br>Ниже шансы первого яйца. ${seeGuarantee&&!guaranteed?'Без ранней удачи гарантия сработает на '+(20-dry)+'-м яйце. ':''}Эпический или лучше сбрасывает серию.</p>`:''}
    ${chances.map(([id,n])=>{
      const info=petInfo(id),seen=c.s.seen.includes(id)||c.s.seen.includes(id+64);
      return btn('peek-'+id,`${portrait(info)}
        <span class="pk-label"><b>${title(info)} ${seen?tag('check',13):''}</b>
        <small>${info.rarity} · ${mult(info.bonus)}</small></span><strong>${n}%</strong>`,
        'pk-odd'+(n===0?' pk-ineligible':''),false,style(info)+' '+aria(`${petTitle(info)}, ${n}%, ${seen?'найден':'ещё не найден'}`));
    }).join('')}
  </div>`;
}
function eggs(c) {
  const e=getEgg(c.p,c.index,c.options),first=e.index===-1;
  const w=e.world,start=3*w;
  const known=e.opens>0&&!first,fast=known&&c.s.skip;
  const count=c.qty,disabled=!e.ready||count>e.available;
  const label=disabled?(e.reason||'Не хватает на три яйца'):
    fast?'Открыть':c.step===0?'Ударить':c.step===1?'Ещё два удара':'Вылупить';
  const gift=freeEgg(c.p);
  return `${first?'':`<div class="pk-worlds">
    ${btn('world-'+(w-1),tag('left'),'',w===0,aria('Предыдущий мир'))}
    <label class="pk-pick"><select data-pk-world aria-label="Мир яиц">
      ${PET_WORLDS.map((name,i)=>`<option value="${i}" ${i===w?'selected':''}>${i+1} · ${name}</option>`).join('')}
    </select>${tag('chevron',16)}</label>
    ${btn('world-'+(w+1),tag('right'),'',w===7,aria('Следующий мир'))}
    </div>
    <div class="pk-tabs">${PET_EGGS.slice(start,start+3).map(egg=>{
      const i=egg.index;
      return btn('choose-'+i,`${shell(i,0,true)}<span><b>${egg.name}</b><small>${egg.currency==='trial'?'Испытание':price(egg)}</small></span>`,i===e.index?'pk-selected':'',false,'aria-pressed="'+(i===e.index)+'"');
    }).join('')}</div>
    ${gift?btn('free',tag('free')+'Забрать первого питомца','pk-free pk-full'):''}`}
    <div class="pk-incubator${first?' pk-first':''}">
    <div class="pk-pad" style="--pk-c:${eggTint(e.index)}">
      ${first?'<div class="pk-kicker">Первый подарок</div>':''}
      ${btn('hit',`<span class="pk-stage">${shell(e.index,c.step)}${c.step?sparks(8+c.step*4):''}</span>
        ${!fast?`<span class="pk-dots">${[0,1,2].map(i=>`<i class="${i<c.step?'lit':''}"></i>`).join('')}</span>`:''}`,
        'pk-hit '+(c.step?'pk-crack':''),disabled,aria(`${e.name}, ${fast?'открыть':'удар '+(c.step+1)+' из 3'}`))}
      ${!first?`<div class="pk-qty">${[1,3].map(n=>btn('qty-'+n,'×'+n,n===count?'pk-selected':'',!!c.step,'aria-pressed="'+(n===count)+'"')).join('')}</div>`:''}
      ${btn('hit',label+(disabled?'':first?' · бесплатно':` <i>·</i> ${price(e,count)}`),'pk-gold pk-full',disabled)}
      ${c.step?btn('reset','Отменить без списания','pk-link'):''}
      ${first?`<p class="pk-tip">Три удара по скорлупе. ${c.unit===1?'Со щенком за 10 повторов получится 12 силы вместо 10.':'Щенка можно взять в отряд сразу.'}</p>`:
       `<p class="pk-tip">${e.currency==='trial'?`Нужно · ${count}. Доступно · ${e.balance}. За фазы босса, мини-босса и цепочку заданий.`:
         `Цена · ${fmt(e.price*count)} ${moneyKey[e.currency]}${fast?'':' · оплата в конце'}`}</p>`}
      ${known?btn('skip',tag('fast',15)+(c.s.skip?'Быстрое открытие ✓':'Пропускать анимацию'),'pk-link',!!c.step,'aria-pressed="'+c.s.skip+'"'):''}
    </div>
    ${oddsCard(c,e)}
    </div>
    ${first?btn('choose-'+(3*Math.min(7,Math.max(0,Number(c.p.stage)||0))),tag('egg')+'Другие яйца','pk-link pk-full'):
      '<p class="pk-tip">Галочка отмечает найденные виды. У каждого яйца своя серия открытий. На 20-м подряд без эпического срабатывает гарантия.</p>'}`;
}
function reveal(c) {
  const current=find(c.s,c.id);
  if(!current) return back()+'<p>Питомец уже не в коллекции.</p>';
  const all=c.batch.map(id=>find(c.s,id)).filter(Boolean);
  const selected=petInfo(current);
  const receipt=c.s.history.find(x=>x.id===c.id);
  const heading=c.fused?'Сияющая форма':receipt?.guaranteed?'Гарантия сработала':c.unseen?.includes(c.id)?'Новый вид':'В коллекции';
  return `${all.length>1?`<div class="pk-team pk-batch">${all.map(o=>btn('result-'+o.id,portrait(o)+title(petInfo(o)),'pk-mini'+(o.id===c.id?' pk-selected':''))).join('')}</div>`:''}
    ${petStamp(selected,heading,true,c.animate)}
    ${buttonsFor(c,current,true)}
    ${all.length>1?'<p class="pk-tip">Все три питомца уже в коллекции. Выбери любого сверху, чтобы сравнить силу.</p>':''}
    ${!c.fused&&c.index>=0?btn('again',tag('egg')+'К яйцам','pk-link pk-full'):''}`;
}
function history(c) {
  const items=c.s.history;
  const count=c.s.opens.reduce((n,x)=>n+x,Number(c.s.first));
  const owned=new Set(c.s.list.map(o=>o.id));
  const when=ms=>{
    if(!ms) return '';
    const d=new Date(ms),two=n=>String(n).padStart(2,'0');
    return `${two(d.getDate())}.${two(d.getMonth()+1)} · ${two(d.getHours())}:${two(d.getMinutes())}`;
  };
  return `<div class="pk-row"><h3>Открытия · ${count}</h3>${btn('egg','К яйцам '+tag('right',14),'pk-link')}</div>
    ${!items.length?`<div class="pk-empty">${tag('egg',48)}<p>Здесь появятся открытия новых яиц.</p>${btn('egg','К яйцам','pk-gold')}</div>`:''}
    <div class="pk-log">${items.slice(0,c.limit).map(record=>{
      const d=petInfo(record.species),e=EGG_AT(record.egg);
      if(!d||!e) return '';
      return btn(owned.has(record.id)?'copy-'+record.id:'peek-'+d.species,
        `${portrait(d)}<span class="pk-label"><b>${title(d)} · ${mult(d.bonus)}</b><small>${e.name}${record.guaranteed?' · Гарантия':''}</small></span><small>${when(record.at)}</small>`,
        'pk-record',false,style(d));
    }).join('')}</div>
    ${items.length>c.limit?btn('more','Показать ещё · '+(items.length-c.limit),'pk-full'):''}`;
}
export function body(c) {
  switch(c.view) {
    case 'list':return collection(c);
    case 'plan':return plan(c);
    case 'detail':return detail(c);
    case 'discover':return discover(c);
    case 'merge':return mergeView(c,find(c.s,c.id));
    case 'gift':return gifting(c);
    case 'egg':return eggs(c);
    case 'reveal':return reveal(c);
    case 'history':return history(c);
  }
  return '';
}
export function header(c) {
  const tab=['egg','history'].includes(c.view)?c.view:c.view==='discover'?c.from:'list';
  const coin=Number.isFinite(c.p.coins)?c.p.coins:0,trophy=Number.isFinite(c.p.trophies)?c.p.trophies:0;
  return `<div class="pk-head"><h2 id="pk-heading">Питомцы</h2>
    <div class="pk-wallet"><b title="${fmt(coin)} монет">${tag('coins',15)}${abbrev(coin)}</b><b title="${fmt(trophy)} кубков">${tag('trophies',15)}${abbrev(trophy)}</b></div>
    ${btn('close',tag('close',23),'pk-cross',c.busy,aria('Закрыть питомцев'))}</div>
    <nav class="pk-nav" aria-label="Разделы питомцев">${[['list','Отряд','team'],['egg','Яйца','egg'],['history','История','history']].map(([id,name,g])=>
      btn(id,tag(g,16)+name+(id==='egg'&&freeEgg(c.p)?'<i></i>':''),tab===id?'pk-selected':'',false,`aria-pressed="${tab===id}"`)).join('')}</nav>`;
}
