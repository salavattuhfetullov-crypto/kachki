import {flat,side,palette,ink,metal,ivory,gold,mint,sigil} from './boss-shapes.js'

import {lynx,swarm,rift,curator,tempest,loopGuardian} from './boss-forms.js'
const pi=Math.PI,sides=[-1,1]
function bolts(g,o,x,y,z,r,n=6,col=metal){
 for(let j=0;j<n;j++){
  const a=j*pi*2/n
  g.drum(o,col,x+r*Math.cos(a),y+r*Math.sin(a),z,.072,.10,flat,false,6)
 }
}
function joints(g,r){
 const {block,shell,drum,beam}=g,{root,body,armor,colors:[dark,paint,trim,light]}=r
 shell(body,dark,0,-.96,0,2.4,.74,1.43)
 drum(body,ink,0,-1.23,0,1.06,.38,null,false,8)
 drum(body,trim,0,-1.12,0,1.1,.12,null,false,8)
 for(const i of sides){
  const x=i*.99
  shell(root,ink,x,.30,.15,1.49,.6,2.0)
  shell(root,paint,x,.56,.47,1.34,.53,1.42)
  for(const k of [-.35,0,.35])block(root,trim,x+k,.39,1.17,.16,.34,.07)
  beam(root,metal,[x,.57,-.27],[x*.75,2.25,0],.42,false,8)
  shell(root,dark,x,1.27,0,1.13,1.22,1.31,[0,0,-i*.08])
  shell(root,paint,x,1.53,.50,1.02,1.04,.63,[0,0,-i*.08])
  drum(root,ink,x,1.56,.86,.29,.12,flat,false,8)
  drum(root,trim,x,1.56,.94,.17,.10,flat,false,6)
  block(armor,trim,i*1.1,.34,1.09,.21,1.02,.16,[0,0,-i*.32])
  beam(body,ink,[i*.62,-1.09,.6],[i*1.65,.42,.3],.17)
  const arm=r.arms[i===-1?0:1]
  drum(arm,dark,0,0,0,.65,.95,side,false,10)
  shell(arm,paint,i*.18,-.02,0,1.58,1.24,1.9,[0,0,-i*.15])
  shell(arm,trim,i*.37,.15,.86,.87,.34,.31,[0,0,-i*.15])
  beam(arm,ink,[0,-.42,0],[i*.33,-1.6,.41],.4)
  beam(arm,metal,[i*.33,-.36,.3],[i*.62,-1.56,.66],.145)
  drum(arm,ink,i*.3,-1.17,.12,.43,1.32,side,false,10)
  drum(arm,light,i*.99,-1.17,.12,.21,.08,side,true,10)
  shell(arm,dark,i*.38,-1.86,.58,1.31,1.38,1.32,[0,0,i*.16])
 }
}
function engine(g,r){
 const {body,armor,head,arms,colors:[dark,paint,trim,light]}=r
 const {shell,drum,ring,beam,block}=g
 joints(g,r)
 shell(body,dark,0,.08,0,3.54,2.18,2.04)
 shell(body,paint,0,.31,.53,3.50,1.47,1.22)
 shell(body,ink,0,-.62,.65,2.13,.53,.88)
 for(let i=-3;i<=3;i++)block(body,metal,i*.23,-.64,1.11,.115,.29,.045,[0,0,-.31])
 for(const i of sides){
  drum(body,ink,i*1.35,1.15,-.82,.38,2.61,null,false,8)
  drum(body,metal,i*1.35,2.14,-.82,.43,.21,null,false,8)
  drum(body,trim,i*1.35,2.39,-.82,.38,.16,null,false,8)
  beam(body,trim,[i*1.36,2.19,-.82],[i*1.7,2.44,-.91],.24)
  for(let k=0;k<3;k++)block(armor,ink,i*(.96+k*.21),.55,1.18,.12,.57,.07,[0,0,-.41])
  const arm=arms[i<0?0:1]
  shell(arm,paint,i*.38,-2.16,.83,1.56,1.17,1.32,[0,0,i*.04])
  for(let j=-1;j<3;j++){
    shell(arm,ink,i*.38+(j-.5)*.33,-2.29,1.47,.31,.91,.36,[-.14,0,0])
    block(arm,trim,i*.38+(j-.5)*.33,-2.39,1.679,.22,.11,.08)
  }
  shell(arm,dark,-i*.35,-2.07,1.16,.49,.79,.78,[0,0,-i*.32])
  block(arm,light,i*.39,-1.55,1.29,1.12,.11,.13,null,true)
  for(let k=0;k<3;k++)block(arm,ink,i*.31+(k-1)*.25,.25,1.05,.11,.25,.06,[0,0,.35])
 }
 shell(head,dark,0,.02,0,1.9,1.35,1.4)
 shell(head,paint,0,.51,0,2.06,.57,1.61)
 block(head,ink,0,.14,.71,1.63,.43,.15)
 block(head,light,0,.14,.799,1.26,.19,.09,null,true)
 for(const i of sides)block(head,trim,i*.49,.38,.84,1.02,.16,.17,[0,0,i*.19])
 shell(head,metal,0,-.32,.56,1.12,.47,.56)
 for(let k=-2;k<=2;k++)block(head,ink,k*.18,-.31,.86,.09,.26,.05)
 drum(body,ink,0,.22,1.22,.69,.27,flat,false,12)
 ring(body,light,0,.22,1.38,.49,.075,null,true)
 drum(armor,trim,0,.22,1.45,.65,.16,flat,false,8)
 bolts(g,armor,0,.22,1.57,.54)
 block(armor,dark,0,.22,1.58,.65,.20,.09,[0,0,.68])
}
function dock(g,r){
 const {body,head,armor,arms,colors:[dark,paint,trim,light]}=r
 const {shell,block,drum,ring,beam,gem}=g
 joints(g,r)
 drum(body,paint,0,.05,0,1.73,2.14,null,false,10,.89)
 drum(body,trim,0,.84,0,1.66,.25,null,false,10)
 drum(body,dark,0,-.77,0,1.8,.24,null,false,10)
 shell(body,ink,0,.01,1.36,1.51,1.52,.62)
 for(let i=-2;i<=2;i++)block(body,light,i*.23,.01,1.68,.105,.63,.03,null,true)
 shell(armor,paint,0,0,1.82,2.26,1.71,.36)
 beam(armor,ivory,[0,-.45,2.07],[0,.44,2.07],.09)
 beam(armor,ivory,[-.34,.23,2.07],[.34,.23,2.07],.08)
 ring(armor,ivory,0,.48,2.07,.15,.05)
 for(const i of sides){
  beam(armor,ivory,[0,-.52,2.07],[i*.48,-.17,2.07],.10)
  gem(armor,ivory,i*.48,-.15,2.07,.18,.2,.08)
  const a=arms[i<0?0:1]
  drum(a,metal,i*.38,-2.12,.69,.88,1.43,flat,false,12,.83)
  drum(a,ink,i*.38,-2.12,1.44,.72,.24,flat,false,12)
  ring(a,trim,i*.38,-2.12,1.59,.66,.08)
  drum(a,light,i*.38,-2.12,1.61,.39,.09,flat,true,8)
  bolts(g,a,i*.38,-2.12,1.68,.54,8)
  const anchor=g.node(a,'Якорный захват',i*.36,-2.34,1.15)
  beam(anchor,dark,[0,0,0],[0,-.68,0],.13)
  beam(anchor,trim,[-.6,-.54,0],[.6,-.54,0],.15)
  for(const k of sides)beam(anchor,dark,[k*.58,-.54,0],[k*.82,.05,0],.21,false,4,.02)
  drum(body,metal,i*1.06,1.31,-.7,.32,2.02,null,false,10)
  drum(body,trim,i*1.06,1.95,-.7,.37,.31)
  beam(head,dark,[i*.7,.59,0],[i*1.3,1.05,-.21],.12)
  gem(head,light,i*1.29,1.06,-.21,.14,.16,.14,null,true)
 }
 drum(head,dark,0,.06,0,1.05,1.26,flat,false,12)
 drum(head,trim,0,.06,.65,.99,.23,flat,false,16)
 drum(head,ink,0,.06,.83,.76,.14,flat)
 drum(head,light,0,.06,.92,.62,.06,flat,true)
 bolts(g,head,0,.06,.82,.863,10)
 for(let i=-1;i<=1;i++)block(head,dark,i*.36,.06,1,.08,i===0?1.39:1.13,.09)
 block(head,dark,0,.06,1.01,1.33,.07,.07)
}
function createRig(g,parent,world){
 const {node}=g,colors=palette[world]
 const root=node(parent,'Тело стража',0,0,-23.5)
 const body=node(root,'Корпус',0,3.35,0),head=node(body,'Голова',0,1.58,.19)
 const arms=sides.map(i=>node(body,'Плечо '+i,i*2.09,.68,0))
 const armor=node(body,'Съёмная броня')
 const shield=node(root,'Защитная дуга',0,3.11,2.15)
 for(const i of sides){
  for(let j=0;j<3;j++){
   const x=i*(2.55+j*.33),y=1.48-j*.51
   g.beam(shield,colors[3],[x,-y,-j*.07],[x,y,-j*.07],.065,true)
  }
  for(const k of sides)g.beam(shield,colors[2],[i*2.55,k*1.5,0],[i*1.43,k*2.33,-.2],.094,true)
 }
 return {world,root,body,head,arms,armor,shield,colors,spin:[],extra:[]}
}
// Отдельная кинематическая цепь на корпус, шлем, каждую руку, броню и вращающиеся детали.
export function makeFigure(g,parent,world){
 const rig=createRig(g,parent,world)
 const {root,body,arms,head,armor,shield,spin,extra}=rig
 const build=[engine,dock,lynx,swarm,rift,curator,tempest,loopGuardian][world]
 build(g,rig)
 const base=body.position.y,initial=head.position.y
 const baseAngles=arms.map(a=>[a.rotation.x,a.rotation.z])
 function pose(t,state){
  const {phase,warn,impact,stun,dead,fall,calm}=state
  const rest=calm?0:Math.sin(t*1.95)*.055
  const lift=warn?Math.sin(warn*pi*.58):0
  if(dead&&fall>=1){root.visible=false;return}
  root.visible=true
  root.rotation.y=Math.max(-.35,Math.min(.35,state.look*.04))
  const drop=dead?fall:0
  root.scale.setScalar(1-.88*drop)
  body.position.y=base+rest-.19*impact-.08*stun+lift*.15
  body.rotation.x=.025+impact*.21-lift*.10-.15*stun
  body.rotation.z=.055*stun*Math.sin(t*17)+drop*.56
  head.position.y=initial+rest*.45
  head.rotation.x=(calm?0:.044*Math.sin(t*2.2))+.12*lift
  head.rotation.y=(calm?0:Math.sin(t*.84)*.09)
  for(let j=0;j<2;j++){
   const a=arms[j],dir=j?1:-1
   a.rotation.x=baseAngles[j][0]-.08+dir*rest*1.6-lift*(state.hand===j?1.63:.45)+impact*.21-stun*.28
   a.rotation.z=baseAngles[j][1]+dir*(lift*.24+.09+rest*.6)
  }
  armor.visible=phase===0;shield.visible=phase===1
  shield.position.y=3.11+rest*2
  for(const [part,axis,speed] of spin)part.rotation[axis]=t*speed*(calm?.15:1)
  for(const update of extra)update(t,state,rest,lift)
 }
 return {...rig,pose}
}
