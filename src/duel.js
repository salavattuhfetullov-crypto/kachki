import {by,text,square,button} from './ui.js';
import {ic} from './icons.js';
import {loot} from './loot.js';
import {pref,sfx} from './sound.js';
import {altColor,steps,stepTime,points,timing,names,clamp,pay} from './rules.js';

export function initDuel(g){
  g.invite=()=>{
    if(g.fight)return;
    if(g.online&&!g.seen){g.ui.open('room');return}
    if(g.pending?.role==='got'){g.answer(true);return}
    if(g.pending)return;
    const id=Math.random().toString(36).slice(2,10)+'-'+g.me;
    if(!g.online){g.fight=new Duel(g,id);return}
    g.pending={id,role:'sent',expires:Date.now()+24000};
    g.net.send({t:'ask',id});g.ui.open('pending');
  };
  g.cancelInvite=(inform=true)=>{
    if(!g.pending)return;
    if(inform)g.net?.send({t:'cancel',id:g.pending.id});
    g.ui.onlinePrompt(false);g.pending=null;
    if(g.ui.page==='pending')g.ui.close();
  };
  g.answer=ok=>{
    if(g.pending?.role!=='got')return;
    if(!ok){g.cancelInvite();return}
    g.pending.role='accept';g.pending.expires=Date.now()+14000;
    g.net.send({t:'yes',id:g.pending.id});
    g.ui.onlinePrompt(false);g.ui.open('pending');
  };
  g.onDuel=m=>{
    if(!g.online||!g.seen||typeof m.id!=='string'||!/^[a-z0-9-]{3,19}$/.test(m.id))return;
    if(m.t==='ask'){
      if(g.fight?.finished){g.dismissResult();if(g.ui.page==='duelResult')g.ui.close()}
      if(g.fight||g.pending&&g.pending.role!=='sent'){
        g.net.send({t:'cancel',id:m.id});return
      }
      const cross=g.pending?.role==='sent';
      if(cross&&g.me===0)return;
      if(cross)g.cancelInvite(false);
      g.pending={role:'got',id:m.id,expires:Date.now()+22000};
      if(cross)g.answer(true);
      else{g.ui.onlinePrompt(true);sfx('coin')}
    }else if(m.t==='cancel'){
      if(g.fight?.id===m.id&&!g.fight.finished){g.stopDuel(false);return}
      if(g.pending?.id===m.id){g.cancelInvite(false);g.ui.toast('Вызов снят')}
    }else if(m.t==='yes'&&g.pending?.id===m.id&&g.pending.role==='sent'){
      g.net.send({t:'start',id:m.id});
      g.cancelInvite(false);g.fight=new Duel(g,m.id);
    }else if(m.t==='start'&&g.pending?.id===m.id&&g.pending.role==='accept'){
      g.cancelInvite(false);g.fight=new Duel(g,m.id);
    }else if(m.t==='score'&&g.fight?.id===m.id){
      g.fight.peerScore(m)
    }
  };
  g.stopDuel=(inform=true)=>{
    if(!g.fight)return;
    if(inform&&g.online&&!g.fight.finished)g.net.send({t:'cancel',id:g.fight.id});
    g.dismissResult();if(g.ui.page==='duelResult')g.ui.close();g.ui.toast('Дуэль остановлена');
  };
  g.dismissResult=()=>{g.fight?.clean();g.fight=null};
}
function teamName(g,i){return g.both?names[i]:i===g.me?'Ты':g.online?'Друг':'Бот'}
function card(g,i){
  return `<div class="scorecard team${i}"><span>${teamName(g,i)}</span><b id="score${i}">0</b><i id="points${i}"></i></div>`;
}
const duelControl=(g,i)=>`<button class="hitBtn team${i} ${g.both?'':'gold'}" data-hit="${i}" id="hit${i}">${ic('train',30)}<b>${g.both?i===0?'Пробел':'Enter':'ЖМИ!'}</b></button>`;
export class Duel{
  constructor(g,id){
    this.g=g;this.id=id;this.current=-1;this.scores=[0,0];this.taken=[-1,-1];this.lastUpdate=[-1,-1];this.remoteDone=false;this.localDone=false;
    this.real=0;this.finished=false;
    this.before=g.players.map(p=>({x:p.x,z:p.z,yaw:p.yaw,rx:p.rx}));
    g.ui.close();g.clearInput();g.fx.reset();g.ui.hideToast();
    g.players.slice(0,2).forEach(p=>{
      p.target=null;p.auto=0;p.speed=0;p.streak=0;p.x=p.id?1.31:-1.31;p.z=2.4;p.yaw=p.id?-.16:.16;
      p.action='idle';p.duration=0;p.phase=0;p.vx=p.vz=0;
    });
    by('gui').hidden=true;by('tags').hidden=true;by('float').innerHTML='';
    const vs=by('versus');vs.hidden=false;
    vs.innerHTML=`<div class="battleStatus">${card(g,0)}<div class="rounds"><b id="roundNow"></b><small>из ${steps}</small></div>${card(g,1)}</div>
      ${square('quitDuel','close','Покинуть дуэль','leaveBattle')}
      <div id="countdown"></div>
      <div class="testZone" id="testZone">
        <b id="testHint">Жми в золотой зоне</b>
        <div class="aimBar" id="aimBar"><i id="amber"><b></b></i><div id="cursor"></div></div>
        <div class="duelControls">${g.both?duelControl(g,0)+duelControl(g,1):duelControl(g,g.me)}</div>
      </div>`;
    for(const el of vs.querySelectorAll('[data-hit]')){
      el.addEventListener('pointerdown',e=>{e.preventDefault();this.hit(Number(el.dataset.hit))});
      el.onclick=e=>{if(e.detail===0)this.hit(Number(el.dataset.hit))};
    }
    by('roundNow').textContent='1';
    this.playhead=-2.7;this.displayed=null;this.autoHit=0;this.botAim=0;
    this.timerLabel='';
    this.fresh=true;
    sfx('press');
  }
  clock(){return this.playhead}
  resend(){
    if(!this.g.online)return;
    const i=this.g.me;
    if(this.localDone||this.taken[i]>=0)this.g.net.send({t:'score',i:this.localDone?steps:this.taken[i],n:this.scores[i],id:this.id});
  }
  feedback(i,n){
    const tag=by('points'+i);
    if(!tag)return;
    tag.textContent=n?'+'+n:'Мимо';
    tag.classList.remove('pop');void tag.offsetWidth;tag.classList.add('pop');
    if(i===this.g.me||this.g.both){
      sfx(n>=10?'coin':n>0?'up':'press',n>=10?1.23:.86,n===0?.6:.9);
      if(!pref.reduced){
        const q=this.g.players[i],v=this.g.world.project(q.x,1.52,q.z);
        this.g.fx.burst(n>=10?'combo':'rep',v.x,v.y,altColor[i]);
      }
    }
    const p=this.g.players[i];p.elapsed=0;p.duration=.65;p.action='duel';p.phase=0;
  }
  hit(i,bot=false){
    if(this.finished||this.localDone||(!this.g.both&&i!==this.g.me&&!bot))return;
    const t=this.clock();if(t<0||t>=steps*stepTime)return;
    // Use the last displayed marker. A delayed input callback must never score an unseen frame.
    const timingNow=this.displayed;if(!timingNow)return;
    const turn=timingNow.turn;
    if(this.taken[i]>=turn||turn!==this.current)return;
    const n=points(bot?this.botAim:timingNow.delta,this.g.players[i]);
    this.taken[i]=turn;
    this.scores[i]+=n;
    if(this.g.online)this.resend();
    this.feedback(i,n);
    const btn=by('hit'+i);if(btn)btn.classList.add('done');
    if(!this.g.both){
      text('testHint',n>=10?'Идеально!':n>=6?'Хорошо!':'Целься в центр');
      by('testHint').classList.toggle('great',n>=10)
    }
    text('score'+i,this.scores[i]);
  }
  peerScore(msg){
    const i=1-this.g.me,n=msg.n;
    if(this.finished||!Number.isInteger(n)||n<0||n>steps*12||!Number.isInteger(msg.i)||msg.i<0||msg.i>steps||msg.i<=this.taken[i])return;
    const added=n-this.scores[i];
    if(added<0||n>Math.min(steps,msg.i+1)*12)return;
    this.taken[i]=msg.i;this.scores[i]=n;text('score'+i,n);
    if(msg.i===steps)this.remoteDone=true;
    else this.feedback(i,added);
  }
  tick(dt){
    if(this.finished)return;
    this.playhead+=Math.min(.11,dt);
    const t=this.clock();
    for(const p of this.g.players.slice(0,2)){
      if(p.action==='duel'){p.elapsed+=dt;p.phase=clamp(p.elapsed/p.duration,0,1);if(p.phase>=1){p.phase=0;p.action='idle'}}
    }
    if(t<0){
      const seconds=Math.ceil(-t/.9);
      if(seconds!==this.timerLabel){text('countdown',seconds);sfx('press',seconds===1?1.44:1.04);this.timerLabel=seconds}
      return;
    }
    if(this.fresh){by('countdown').hidden=true;sfx('coin',1.14);this.fresh=false}
    if(t>=steps*stepTime){
      if(!this.localDone){
        this.localDone=true;this.waitAt=Date.now();
        this.resend();
        by('testZone').hidden=true;
        if(this.g.online&&!this.remoteDone){by('countdown').hidden=false;text('countdown','Ждём друга…');by('countdown').classList.add('waiting')}
      }
      if(!this.g.online||this.remoteDone)this.finish();
      else if(Date.now()-this.waitAt>48000)this.g.stopDuel(true);
      return;
    }
    const a=this.displayed=timing(t);
    if(this.current!==a.turn){
      this.current=a.turn;
      this.autoHit=(.4+Math.random()*.42)*stepTime;
      this.botAim=.032+Math.random()*.27;
      text('roundNow',a.turn+1);text('testHint','Жми в золотой зоне');by('testHint').classList.remove('great');
      by('amber').style.left=((a.aim-.087)*100).toFixed(2)+'%';
      for(const b of by('versus').querySelectorAll('[data-hit]'))b.classList.remove('done');
    }
    by('cursor').style.left=(a.cursor*100).toFixed(1)+'%';
    if(this.g.mode==='solo'&&t-a.turn*stepTime>this.autoHit)this.hit(1,true);
  }
  finish(){
    if(this.finished)return;
    this.finished=true;
    const g=this.g,s=this.scores;
    const winner=s[0]===s[1]?-1:Number(s[1]>s[0]);
    const tie=winner<0,won=winner===g.me||g.both&&!tie;
    const reward=i=>tie?20:winner===i?40:10;
    for(const p of g.players.slice(0,2)){
      p.action=tie?'idle':winner===p.id?'win':'lose';p.phase=0;p.elapsed=0;
      if(g.both||p.id===g.me){p.duels++;if(p.id===winner)p.wins++;pay(p,reward(p.id));g.save(p)}
    }
    if(won){g.burst('win');sfx('rise',1.1)}else sfx('coin',.8);
    by('testZone').hidden=true;by('countdown').hidden=true;
    this.showAt=performance.now()+890;
    const title=tie?'Ничья!':g.both?names[winner]+' победил!':won?'Победа!':'Реванш?';
    this.result=()=>{
      if(g.fight!==this)return;
      g.ui.show('duelResult',title,`<div class="resultIcon">${loot(won?'trophy':tie?'swords':'boxing',90)}</div>
        <div class="results">${[0,1].map(i=>`<div class="team${i}"><small>${teamName(g,i)}</small><b>${s[i]}</b><span>+${reward(i)} ${loot('coin',19)}</span></div>`).join('')}</div>
        <p>${tie?'Одинаковый счёт! Обоим достаётся по 20 монет.':won?'Точный удар решает. Награда уже на счету.':'Лови метку на обратном ходе. За участие даём 10 монет.'}</p>
        <div class="actions">${button('again','Реванш','gold','rotate')}${button('returnDuel','Вернуться в зал','azure','train')}</div>`,'resultSheet');
    };
  }
  pose(dt){
    if(!this.finished)return;
    for(const p of this.g.players.slice(0,2)){p.elapsed+=dt;p.phase=Math.min(p.elapsed,1)}
    if(this.result&&performance.now()>this.showAt){this.result();this.result=null}
  }
  clean(){
    const g=this.g;
    for(const p of g.players.slice(0,2))Object.assign(p,this.before[p.id],{duration:0,action:'idle',elapsed:0,speed:0,phase:0});
    by('gui').hidden=false;by('tags').hidden=false;by('versus').innerHTML='';by('versus').hidden=true;
    g.clearInput();g.requestSync();
  }
}
