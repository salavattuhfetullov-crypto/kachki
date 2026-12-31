import {createAvatarViewer,avatarPalettes} from './avatar-view.js'
import {heroIcon} from './hero-icons.js'
import {ic} from './icons.js'
import {pref,sfx} from './sound.js'
export const heroNames=['Новичок','Человек-паук','Капитан Америка','Чёрная Пантера','Железный человек','Халк','Доктор Стрэндж','Тор','Король Рун Тор']
const moves=['Разгон','Паутина','Возврат щита','Волна энергии','Полёт','Сейсмический удар','Разлом','Гроза','Власть над судьбой']
const css=v=>typeof v==='number'?'#'+v.toString(16).padStart(6,'0'):v
export function openWardrobe(p,o){
  const el=document.createElement('section'),top=Math.min(p.rebirth,8)
  const prior=document.activeElement
  el.className='wardV3';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Гардероб')
  let current=p.skin,shade=p.palette,compare=false,closed=false,viewer
  el.innerHTML=`<div class="wardPanel"><aside>
    <div class="wardTitle">Герои <span>${top+1} / 9</span></div>
    <div class="wardGrid">${heroNames.map((x,i)=>`<button data-look="${i}" aria-label="${x}">${heroIcon(i,82)}<small>${i>top?ic('lock',13):''}${i*10}</small></button>`).join('')}</div>
    <div class="wardFoot"><button data-w="compare">Было / стало</button><button data-w="replay">${ic('rotate',18)} Сцена</button></div>
    </aside>
    <main><button aria-label="Закрыть" class="wardExit" data-w="exit">×</button>
    <h2></h2><p></p><div class="wardStage"><canvas></canvas><div class="wardFallback"></div><button data-w="left" aria-label="Повернуть влево">‹</button><button data-w="right" aria-label="Повернуть вправо">›</button></div>
    <div class="paintSet">${avatarPalettes.map(({head,torso,legs,name},i)=>`<button data-paint="${i}" title="${name}" aria-label="${name}" style="background:linear-gradient(140deg,${css(head)} 33%,${css(torso)} 33% 66%,${css(legs)} 66%)"></button>`).join('')}</div>
    <button class="btn gold" data-w="use"></button></main></div>`
  document.body.append(el)
  const $=s=>el.querySelector(s),qa=s=>el.querySelectorAll(s)
  try{viewer=createAvatarViewer($('canvas'),{reduced:pref.reduced})}catch{$('canvas').hidden=true}
  function show(){
    const allowed=current<=top,prev=current>0?current-1:0
    const actor=id=>({id:0,skin:id,palette:shade,step:id===7?4:id?9:0,growth:id?.65:.05,weapon:-1,aura:false})
    viewer?.set(actor(current),compare&&current?actor(prev):null)
    if(!viewer)$('.wardFallback').innerHTML=(compare&&current?heroIcon(prev,115):'')+heroIcon(current,130)
    $('h2').textContent=heroNames[current]
    $('p').textContent=compare&&current?heroNames[prev]+'  →  '+heroNames[current]:moves[current]+'  ·  '+(current?'Ур. '+current*10:'Выбери цвета')
    $('[data-w="compare"]').disabled=!current
    $('[data-w="compare"]').classList.toggle('on',!!(current&&compare))
    $('[data-w="replay"]').disabled=!allowed||!current
    const use=$('[data-w="use"]');use.disabled=!allowed
    use.textContent=allowed?current===p.skin?'Готово':'Надеть':'Откроется на уровне '+current*10
    $('.paintSet').hidden=current!==0
    qa('[data-paint]').forEach((el,i)=>el.setAttribute('aria-pressed',String(shade===i)))
    qa('[data-look]').forEach((el,i)=>el.setAttribute('aria-pressed',String(current===i)))
    requestAnimationFrame(()=>{if(!closed)viewer?.render()})
  }
  function cleanup(){
    if(closed)return;closed=true;viewer?.dispose();el.remove()
    window.removeEventListener('keydown',key,true);prior?.focus?.({preventScroll:true})
  }
  function finish(){cleanup();o.close()}
  function key(e){if(e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();finish()}}
  el.onclick=e=>{
    const b=e.target.closest('button')
    if(!b||b.disabled)return
    if(b.hasAttribute('data-look')){current=+b.dataset.look;show();return}
    if(b.hasAttribute('data-paint')){shade=+b.dataset.paint;show();return}
    switch(b.dataset.w){
      case 'exit':finish();break
      case 'use':if(current<=top){p.skin=current;p.palette=shade;o.save();sfx('coin');finish()}break
      case 'compare':compare=!compare;show();break
      case 'left':case 'right':viewer?.rotate(b.dataset.w==='left'?-.65:.65);break
      case 'replay':if(current&&current<=top){finish();o.replay(current)}break
    }
  }
  window.addEventListener('keydown',key,true);show();$('[data-w="exit"]').focus({preventScroll:true})
  return cleanup
}
