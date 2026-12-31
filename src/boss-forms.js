import {flat,side,ink,metal,ivory,gold,mint,sigil} from './boss-shapes.js'
const sides=[-1,1],pi=Math.PI
const link=(g,o,c,pts,r,glow=false)=>{for(let j=1;j<pts.length;j++)g.beam(o,c,pts[j-1],pts[j],r,glow)}
// Низкая посадка, четыре лапы и длинный противовес. Голова движется отдельно от лопаток.
export function lynx(g,r){
 const {root,body,head,armor,arms,extra,colors:[dark,paint,trim,light]}=r
 const {node,rock,gem,block,shell,beam,ring}=g
 body.position.y=2.72
 head.position.set(0,.63,1.43)
 rock(body,dark,0,.03,-.52,2.1,1.66,2.7)
 rock(body,paint,0,.66,-1.62,1.68,1.19,1.53)
 shell(body,dark,0,.17,.97,2.23,1.83,1.96,[.24,0,0])
 for(let j=0;j<5;j++)gem(body,trim,0,1.41-j*.06,.53-j*.71,.18,.57,.45,[.65,0,0])
 const tail=node(body,'Хвост',0,.19,-2.36)
 let points=[[0,0,0],[1.5,.4,-1.1],[2.7,1.3,-1.9],[3.3,2.64,-1.61],[3.02,3.54,-1.37]]
 link(g,tail,dark,points,.255)
 points.slice(1).forEach(([x,y,z])=>rock(tail,trim,x,y,z,.33,.41,.33))
 gem(tail,light,2.88,3.95,-1.27,.31,.7,.27,[0,0,.36],true)
 for(const i of sides){
  const front=arms[i<0?0:1]
  front.position.set(i*1.52,.23,.47)
  rock(front,paint,0,.19,.04,.89,1.13,1.06,[0,0,i*.16])
  beam(front,dark,[0,-.17,0],[i*.31,-1.47,.38],.49,false,8)
  shell(front,paint,i*.29,-1.81,.61,.96,1.45,.96,[-.14,.13*i,.12*i])
  shell(front,trim,i*.29,-2.23,.69,1.04,.28,.97)
  shell(front,dark,i*.38,-2.51,.94,1.28,.73,1.54)
  for(let j=-1;j<=1;j++){
   gem(front,ivory,i*.34+j*.34,-2.61,1.76,.152,.19,.55,[-.1,0,0])
   gem(front,light,i*.26+j*.24,.17,.97,.072,.44,.08,[.18,0,i*.32],true)
  }
  rock(root,paint,i*1.48,1.69,-1.98,.97,1.43,1.36)
  beam(root,dark,[i*1.4,1.92,-1.92],[i*1.7,.45,-2.12],.55)
  shell(root,dark,i*1.71,.39,-1.57,1.2,.76,1.62)
  shell(head,paint,i*.73,.41,.46,1.05,1.18,1.29,[0,i*.15,i*.12])
  beam(head,dark,[i*.96,.78,.13],[i*1.42,1.96,-.05],.51,false,4,.065)
  gem(head,trim,i*1.16,1.22,.44,.18,.45,.12,[0,0,-i*.25])
  for(let j=0;j<3;j++){
   gem(head,j===1?trim:paint,i*(1.21+j*.14),.52-j*.4,.47,.77,.32,.6,[0,0,i*(.56-j*.23)])
  }
  shell(head,ink,i*.63,.49,1.12,.91,.34,.19,[0,0,i*.32])
  block(head,light,i*.65,.47,1.22,.54,.128,.09,[0,0,i*.32],true)
  rock(head,dark,i*.4,-.17,1.14,.61,.47,.54)
  beam(head,ivory,[i*.57,-.27,1.41],[i*.6,-.99,1.23],.145,false,5,.04)
  gem(armor,trim,i*.87,-.37,1.87,.36,.95,.31,[0,0,-i*.42])
 }
 rock(head,dark,0,.51,.13,1.28,1.09,1.22)
 rock(head,mint,0,.16,1.54,.35,.21,.23,null,true)
 shell(head,paint,0,-.56,.91,1.25,.39,1)
 gem(head,trim,0,.98,1.01,.26,.56,.27)
 ring(armor,trim,0,-.71,1.88,.5,.092,null,true,8)
 gem(armor,light,0,-.71,1.88,.29,.43,.22,null,true)
 extra.push((t,s,rest,lift)=>{
   tail.rotation.y=.3*Math.sin(t*1.64);tail.rotation.z=.14*Math.cos(t*2.15)
   body.position.z=lift*-.36+s.impact*.63
   head.rotation.x+=.17*lift-.13*s.impact
   for(const a of arms)a.rotation.x*=.76
 })
}
// Неподвижная периферия реактора и два независимых привода с парой винтов на каждом.
export function swarm(g,r){
 const {body,head,armor,arms,spin,extra,colors:[dark,paint,trim,light]}=r
 const {node,drum,ring,beam,shell,block,gem}=g
 body.position.y=4.16;head.position.set(0,0,.71)
 shell(body,dark,0,0,0,3.55,2.54,2.42)
 drum(body,paint,0,0,.25,1.66,1.82,flat,false,8,.95)
 drum(head,ink,0,0,.64,1.23,.33,flat,false,16)
 ring(head,light,0,0,.84,1.13,.061,null,true)
 drum(head,trim,0,0,.89,.86,.29,flat,false,10)
 drum(head,light,0,0,1.06,.54,.105,flat,true)
 const iris=node(head,'Объектив',0,0,1.14)
 spin.push([iris,'z',1.33])
 for(let j=0;j<5;j++){
  const a=pi*2*j/5
  shell(iris,dark,Math.sin(a)*.58,Math.cos(a)*.58,0,.25,.49,.14,[0,0,.41-a])
 }
 const collar=node(body,'Спутники')
 spin.push([collar,'y',.64])
 for(let j=0;j<3;j++){
  const a=pi*2*j/3
  const pod=node(collar,'Малый дрон',Math.sin(a)*3.3,-2.29,Math.cos(a)*2.65)
  pod.rotation.y=a
  shell(pod,paint,0,0,0,.92,.44,.61)
  block(pod,trim,0,0,.31,.65,.16,.11,null,true)
  gem(pod,light,0,-.37,0,.15,.25,.15,null,true)
 }
 for(const i of sides){
  const arm=arms[i<0?0:1]
  arm.position.set(i*1.32,.08,0)
  shell(arm,dark,i*1.16,.19,0,2.61,.62,1.23,[0,0,.17*i])
  block(arm,light,i*1.12,.16,.63,2.23,.13,.07,[0,0,.17*i],true)
  for(const z of [-1.12,1.12]){
   const x=i*2.11
   ring(arm,dark,x,.35,z,1.13,.16,flat,false,16)
   ring(arm,trim,x,.47,z,1.09,.075,flat,true,16)
   const rotor=node(arm,'Винт',x,.53,z)
   spin.push([rotor,'y',i*(z>0?5.3:-5.3)])
   for(let j=0;j<4;j++)block(rotor,paint,0,0,0,j%2?.17:1.9,.12,j%2?1.9:.17,[j*.06,j*pi/4,.04])
   drum(arm,ink,x,.3,z,.29,.73)
   gem(arm,light,x,-.32,z,.21,.45,.21,null,true)
  }
  beam(body,ink,[i*.4,1,0],[i*.93,2.13,-.45],.07)
  gem(body,trim,i*.93,2.13,-.45,.15,.26,.15,null,true)
  shell(armor,paint,i*.72,.03,1.97,.78,1.97,.27,[0,0,-i*.25])
  block(armor,trim,i*.72,.03,2.12,.18,1.3,.07,[0,0,-i*.25],true)
  const thr=node(arm,'Сопло')
  drum(thr,dark,i*.92,-.65,0,.41,.74,flat)
  drum(thr,trim,i*.92,-.65,.4,.32,.22,flat,true)
 }
 extra.push((t,s,rest,lift)=>{
  body.position.y+=rest*1.95
  for(let j=0;j<2;j++){
    const a=arms[j],lost=s.phase>1||s.phase===1&&s.step>=2&&j===0
    a.rotation.x=a.rotation.x*.18
    a.rotation.z+=(j?1:-1)*(lost?-.61:rest*2.16)
    a.scale.setScalar(lost?.67:1)
  }
  collar.visible=s.phase<2
 })
}
// Скальные суставы разделены просветами магмы. Слева тяжёлый клин, справа кулак.
export function rift(g,r){
 const {root,body,head,armor,arms,colors:[dark,paint,trim,light],extra}=r
 const {rock,gem,beam,block}=g
 body.position.y=3.63;head.position.set(0,1.47,.56)
 rock(body,trim,0,0,0,2.08,1.96,1.24,null,true)
 rock(body,dark,0,-.51,0,2.18,1.47,1.53)
 rock(body,paint,0,.59,0,2.57,1.29,1.56)
 rock(body,dark,0,.29,1.13,1.22,1.25,.66)
 gem(body,light,0,.18,1.64,.34,.78,.23,null,true)
 for(const i of sides){
   const a=arms[i<0?0:1]
   a.position.set(i*2.07,.75,0)
   rock(root,dark,i*1.26,.55,.3,1.17,.78,1.27)
   rock(root,paint,i*1.14,1.38,0,1.01,.91,1,[.28,0,i*.25])
   rock(root,trim,i*1.11,1.92,0,.85,.66,.83,null,true)
   rock(root,dark,i*.92,2.39,0,1.08,.87,.94,[0,i*.31,0])
   for(let j=0;j<3;j++){
    const x=i*(.44+j*.52),h=1.83-(i===1?.4:0)+j*.17
    gem(body,j===1?trim:dark,x,h,-.64,.42,.9+j*.35,.46,[-.21,0,-i*.29])
   }
   rock(a,dark,.31*i,.05,0,1.27,1.15,1.42,[.38,.2,0])
   rock(a,paint,.53*i,.15,.5,1.1,.9,.98,[0,.15,.38])
   beam(a,trim,[i*.41,-.49,0],[i*.93,-2.03,.32],.53,true,6,.76)
   rock(a,dark,i*.73,-1.16,.28,.88,.95,.92)
   if(i===1){
    rock(a,paint,.86,-2.34,.73,1.31,1.44,1.46)
    for(let j=0;j<4;j++)rock(a,dark,.17+j*.47,-2.55,1.67,.37,.59,.56,[.16,0,.14])
    link(g,a,light,[[.58,-1.31,.91],[1.09,-1.89,1.87],[.73,-2.1,1.93],[1.45,-2.41,1.98]],.069,true)
   }else{
    rock(a,dark,-.92,-2.18,.71,1.32,1.54,1.35)
    for(let j=0;j<3;j++)gem(a,j===1?trim:paint,-1.13+j*.33,-2.65,1.49,.62,1.61,.57,[-.42,0,-.44+j*.2])
   }
   rock(armor,paint,i*.86,.31,1.47,1.05,.82,.59,[.17,0,.27*i])
   link(g,armor,trim,[[i*.11,.69,1.61],[i*.83,.32,2.09],[i*.69,.09,2.01],[i*1.37,-.26,1.71]],.066,true)
 }
 rock(head,dark,0,.11,0,1.1,1.1,.96,[.23,0,0])
 rock(head,paint,0,.56,.09,1.18,.64,1.04)
 for(const i of sides)block(head,light,i*.38,.16,.95,.53,.105,.19,[0,0,i*.2],true)
 for(let j=-1;j<=1;j++)gem(head,trim,j*.29,-.39,.82,.068,.25,.1,null,true)
 extra.push((t,s,rest,lift)=>{body.position.y+=rest*1.7-.41*s.impact;head.rotation.x-=.21*s.stun})
}
export function curator(g,r){
 const {body,head,armor,arms,colors:[dark,paint,trim,light],spin,extra}=r
 const {node,block,drum,beam,gem,ring,shell}=g
 body.position.y=3.26
 drum(body,dark,0,-.87,0,1.84,3.58,null,false,8,.39)
 drum(body,paint,0,.37,0,.69,1.89,null,false,8,1.84)
 ring(body,trim,0,-2.45,0,1.74,.085,flat,true,12)
 const clock=node(body,'Циферблат',0,1.5,-1.56)
 ring(clock,trim,0,0,0,2.53,.125,null,true,28)
 ring(clock,dark,0,0,0,2.79,.16,null,false,28)
 for(let j=0;j<12;j++){
  const a=j*pi/6
  gem(clock,j%3===0?ivory:trim,Math.sin(a)*2.47,Math.cos(a)*2.47,.09,.13,j%3===0?.37:.25,.091,[0,0,-a],true)
 }
 const needles=node(clock,'Стрелки')
 block(needles,light,0,1,.1,.11,2.43,.12,null,true)
 block(needles,trim,.72,0,.1,1.92,.17,.13,null,true)
 spin.push([needles,'z',-.58],[clock,'z',.17])
 for(const i of sides){
  const a=arms[i<0?0:1]
  a.position.set(i*1.28,.81,.11)
  beam(a,paint,[0,0,0],[i*.55,-1.4,.48],.43,false,6,1.52)
  ring(a,trim,i*.55,-1.32,.55,.59,.065,[pi/2,-.18,.26*i],true,10)
  gem(a,ivory,i*.63,-1.74,.66,.35,.52,.33)
  gem(body,paint,i*1.25,.85,.04,.67,1.22,.77,[0,0,-i*.7])
  beam(body,trim,[i*.75,.6,.77],[i*1.32,-2.31,.96],.091,true)
  gem(head,trim,i*.53,.49,.04,.28,.8,.31,[0,0,-i*.46])
  gem(armor,light,i*.55,-.03,.91,.39,1.31,.18,[0,0,-i*.37],true)
 }
 const staff=arms[1]
 beam(staff,trim,[.73,-3.3,.76],[.73,1.27,.76],.087)
 ring(staff,trim,.73,1.44,.76,.48,.085,null,true,8)
 gem(staff,light,.73,1.44,.76,.19,.38,.16,null,true)
 gem(head,dark,0,.32,0,.93,1.29,.87)
 gem(head,ivory,0,.29,.52,.63,1.07,.38)
 gem(head,ink,0,.44,.85,.36,.61,.17)
 gem(head,light,0,.45,1.02,.09,.31,.07,null,true)
 sigil(g,body,gold,0,-.42,1.21,.62)
 for(let i=0;i<3;i++){
  const b=node(body,'Том',-2.22-i*.13,-.56+i*.36,.82)
  shell(b,i===1?trim:paint,0,0,0,1.03,.29,.86)
  block(b,ivory,0,0,.431,.85,.15,.06)
  spin.push([b,'y',i*.43-.53])
 }
 extra.push((t,s,rest)=>{body.position.y+=rest*1.8;arms[1].rotation.x*=.42})
}
export function tempest(g,r){
 const {body,head,armor,arms,colors:[dark,paint,trim,light],spin,extra}=r
 const {node,block,beam,ring,gem,shell,drum}=g
 body.position.y=3.56;head.position.set(0,1.72,.17)
 shell(body,paint,0,.04,0,3.9,2.46,2.26)
 drum(body,dark,0,-1.15,0,1.74,1.16,null,false,8,.73)
 drum(body,trim,0,-.93,0,1.69,.2,null,false,8)
 for(let j=0;j<4;j++){
  const x=(j-1.5)*.67
  gem(body,paint,x,-1.34,1.28,.44,.87,.24,[0,0,x*.18])
 }
 for(const i of sides){
  const a=arms[i<0?0:1]
  a.position.set(i*2.11,.94,.06)
  shell(r.root,dark,i*1,.48,.16,1.64,.91,2.23)
  shell(r.root,paint,i*1,1.42,.15,1.28,1.91,1.56)
  gem(r.root,trim,i*1,1.56,.99,.54,.9,.24)
  gem(r.root,light,i*1,1.56,1.17,.17,.59,.09,null,true)
  beam(a,dark,[0,0,0],[i*.36,-2.54,.86],.51,false,10)
  for(let j=0;j<3;j++){
    shell(a,j===1?trim:paint,i*.17,.32-j*.33,.06,2.15-j*.25,.62,2.26-j*.14,[0,0,i*.19])
    gem(a,j===1?light:ivory,i*(.39+j*.39),.72+j*.15,0,.31,.79,.43,[0,0,-i*.42])
  }
  drum(a,trim,i*.29,-1.63,.65,.71,.97,[.18,0,0],false,8)
  shell(a,dark,i*.34,-2.38,.9,1.27,1.11,1.29)
  for(let j=-1;j<=1;j++)block(a,metal,i*.34+j*.31,-2.31,1.6,.24,.63,.24)
  gem(armor,ivory,i*.84,.47,1.16,.65,1.33,.27,[0,0,-i*.95])
  beam(body,trim,[i*1.64,.87,1.14],[0,-.53,1.14],.13)
  const crest=[[i*.62,.44,0],[i*1.08,.3,-.17],[i*1.47,.85,-.46],[i*1.47,1.5,-.61]]
  link(g,head,trim,crest,.22)
  gem(head,light,i*1.47,1.74,-.61,.23,.62,.22,null,true)
 }
 const fork=arms[0]
 beam(fork,ink,[-.52,-3.78,1.42],[-.52,.83,1.42],.125)
 for(let j=-1;j<=1;j++){
  const x=-.52+.59*j
  beam(fork,trim,[-.52,.06,1.42],[x,.68,1.42],.16)
  gem(fork,light,x,1.14-Math.abs(j)*.25,1.42,.18,.85,.29,null,true)
 }
 const halo=node(body,'Грозовая машина',0,1.11,-1.19)
 for(let i=0;i<10;i++){
  const a=i/5*pi
  gem(halo,i%2?paint:light,Math.sin(a)*2.9,Math.cos(a)*2.9,0,.18,.83,.21,[0,0,-a],i%2===0)
 }
 spin.push([halo,'z',.25])
 shell(head,dark,0,.14,0,1.62,1.82,1.63)
 gem(head,trim,0,.74,.34,1.14,.93,.91)
 gem(head,ink,0,.17,.96,.78,.9,.32)
 gem(head,ivory,0,-.23,1.09,.32,.79,.41,[.25,0,0])
 for(const i of sides)block(head,light,i*.41,.24,1.23,.53,.12,.17,[0,0,i*.33],true)
 sigil(g,body,light,0,.12,1.21,.68)
 extra.push((t,s,rest,lift)=>{arms[0].rotation.x-=lift*.28;halo.visible=s.phase<2})
}
// Незамкнутый змеиный круг, в центре отдельная маска. Три узла гаснут по ходу боя.
export function loopGuardian(g,r){
 const {body,head,armor,arms,spin,colors:[dark,paint,trim,light],extra}=r
 const {node,beam,block,ring,gem,rock}=g
 body.position.y=3.92;head.position.set(0,0,1.12)
 const orbit=node(body,'Кольцо змея',0,0,-.76)
 const thread=node(body,'Нити',0,0,-1.24)
 const main=node(orbit,'Чешуя'),keys=node(orbit,'Ключи петли')
 for(let j=0;j<23;j++){
   const a=.27+j*.258,R=3.24+.19*Math.sin(3*a),x=Math.sin(a),y=Math.cos(a),z=Math.sin(a*2)*.33
   const o=j%3===0?keys:main,c=j%3===0?trim:paint
   rock(o,dark,x*R,y*R,z,.78,.58,.67,[0,0,-a])
   gem(o,c,x*(R+.16),y*(R+.16),z+.39,.61,.6,.41,[0,0,-a-.23])
   gem(o,light,x*(R+.05),y*(R+.05),z+.79,.26,.12,.12,[0,0,-a],true)
   if(j%2===0)gem(o,c,x*(R+.69),y*(R+.69),z,.26,.72,.39,[0,0,.3-a])
 }
 ring(thread,trim,0,0,0,2.04,.072,null,true,28)
 ring(thread,light,0,0,0,2.37,.043,null,true,28)
 for(let j=0;j<7;j++){
  const a=j*pi*2/7,b=(j+3)*pi*2/7
  beam(thread,light,[Math.sin(a)*2.38,Math.cos(a)*2.38,0],[Math.sin(b)*2.38,Math.cos(b)*2.38,0],.024,true)
 }
 spin.push([orbit,'z',-.27],[thread,'z',.32])
 rock(body,dark,0,0,.08,1.88,2.15,1.84)
 gem(head,ivory,0,0,.64,1.66,2.22,.68)
 gem(head,dark,0,.11,.99,1.34,1.71,.5)
 sigil(g,head,light,0,.29,1.51,.82)
 for(const i of sides){
  const a=arms[i<0?0:1]
  a.position.set(i*2.13,-.36,1.42)
  for(let j=0;j<4;j++){
   const x=.26*(j-1.5)
   beam(a,trim,[x,-.55,.18],[x*1.47,.33-j*.04,.32],.116)
   gem(a,light,x*1.47,.36-j*.04,.32,.105,.18,.083,null,true)
  }
  gem(a,paint,0,-.72,.11,.74,.83,.38)
  gem(a,light,0,-.67,.49,.27,.39,.15,null,true)
  beam(a,trim,[-i*.43,-.65,.09],[-i*.91,-.21,.31],.17)
  for(let j=0;j<3;j++)gem(head,trim,i*(.86+.25*j),.94+j*.28,.42,.36,1.12,.37,[0,0,-i*(.43+.16*j)])
  gem(armor,paint,i*.68,-.06,2.51,.61,1.73,.32,[0,0,-i*.23])
  block(armor,trim,i*.71,-.06,2.81,.12,1.45,.1,[0,0,-i*.23],true)
 }
 extra.push((t,s,rest)=>{
   const broken=s.phase===2&&s.step>0
   orbit.scale.setScalar((broken?1.06:1)+rest*.42)
   keys.visible=!broken
   head.rotation.z=rest*.78
   body.position.y+=rest*1.35
 })
}
