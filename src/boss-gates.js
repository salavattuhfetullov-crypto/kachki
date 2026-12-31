import {flat,ink,mint,gold,metal,ivory,palette,sigil} from './boss-shapes.js'

// Две створки расходятся после победы. Декорации запечены в общие буферы пола.
const sides=[-1,1]
export function makeGates(g,root,w){
 const {node,beam,ring,rock,block,gem,drum,shell}=g
 const [dark,paint,edge,light]=palette[w]
 const bg=root
 if(w===0){
   // Панорама района с крыш. Ближний слой темнее дальних башен.
   for(let j=0;j<13;j++){
     const x=(j-6)*2.21,H=[7,4.2,6,3.8,5.6,8.4,6.4,4.5,7.2,4.5,3.1,5.6,8.4][j]
     block(bg,j%3===0?0x3c617f:0x345273,x,H/2-1,-31.49,2.1,H+2,.84)
     block(bg,0x405e7a,x,H+.22,-31.51,1.3,.51,.73)
     if(j===0||j===5||j===12){
       beam(bg,dark,[x,H,-31.56],[x,H+2.32,-31.56],.061)
       gem(bg,0xff784d,x,H+2.37,-31.56,.11,.17,.12,null,true)
     }
     for(let k=0;k<4;k++){
       if(j%3===1&&k===1)continue
       block(bg,((j+3*k)%5===0)?0xfce58a:0x86c8eb,x,H-.56-k*.77,-31.04,(j+k)%2?1.13:1.55,.18,.07,null,true)
     }
   }
 }else if(w===1){
  for(const i of sides){
    for(let j=0;j<3;j++){
     const x=i*(12.42-j*4.85),H=[3,2,1][j]
     for(let h=0;h<H;h++){
      const c=[0x213d65,0x9c5b43,0x22626f][(j+h+(i<0?1:0))%3]
      block(bg,c,x,1.13+h*2.35,-31.13,4.73,2.26,1.51)
      for(let k=-2;k<=2;k++)block(bg,dark,x+.74*k,1.13+h*2.35,-30.31,.11,1.98,.11)
      block(bg,metal,x+1.67,.53+h*2.35,-30.26,.68,.39,.07)
     }
    }
    const a=10.62*i
    for(const k of sides)beam(bg,0xaf7541,[a+k*1.35,0,-29.85],[a+.41*k,8.55,-29.85],.17)
    for(let h=0;h<5;h++)beam(bg,0xdd9143,[a-.73,h*1.66,-29.85],[a+.73,h*1.66+1.24,-29.85],.084)
    block(bg,edge,a-i*2.85,8.61,-29.85,10.22,.44,.51)
    beam(bg,ink,[a,10.37,-29.86],[a-i*7.7,8.86,-29.86],.05)
    beam(bg,edge,[a,8.61,-29.85],[a,10.41,-29.85],.15)
    beam(bg,metal,[a-i*7.19,8.5,-29.88],[a-i*7.19,6.52,-29.88],.055)
    ring(bg,metal,a-i*7.19,6.26,-29.88,.27,.078,null,false,9)
   }
 }else if(w===2){
  // Лесной обрыв, каскады воды и подсвеченная пена.
  for(let j=-5;j<=5;j++){
   const x=j*2.52,H=3.65+Math.abs(j)*.91+(j%3===0?.65:0)
   rock(bg,j%2?0x294a60:0x204158,x,H*.44,-30.74,2.18,H*.62,1.13,[0,.02,j*.015])
   if(Math.abs(j)>1){
    rock(bg,j%2?0x207761:0x156550,x,H*.96,-30.64,2.39,1.17,1.1)
    rock(bg,0x37824e,x+.36,H+.64,-30.46,1.25,1.36,.96)
    for(let k=-1;k<=1;k++)gem(bg,k===0?0x57b958:0x359958,x+k*.54,H-.07,-29.7,.32,1.74,.19,[0,0,k*.46])
   }else{
    block(bg,0x247fa7,x,2.16,-29.58,2.56,4.42,.34)
    for(let k=-1;k<=1;k++)block(bg,k===0?0x50c5d5:0x79e8ec,x+k*.69,1.82,-29.36,.21,3.22+k*.37,.12)
   }
   rock(bg,0x9ce8e7,x,.28,-29.43,1.84,.46,.58)
  }
 }else if(w===3){
   for(const i of sides)for(let j=0;j<4;j++){
    const x=i*(12.91-j*3.48),h=[6.51,9.43,4.87,3.22][j]
    block(bg,dark,x,h*.5,-30.89,3.19,h,1.65)
    block(bg,0x87a5c7,x,h,-30.92,2.37,.78,1.35)
    for(let k=0;k<5;k++)block(bg,j%2?0x777dbe:0x648ec1,x,h-.55-k*.78,-29.98,2.52,.38,.18)
    block(bg,light,x+i*.96,h*.39,-29.84,.11,h*.61,.1,null,true)
   }
 }else if(w===4){
  for(let j=-5;j<=5;j++){
   const x=j*2.38,h=3.81+Math.abs(j)*.74+Math.cos(j*2.1)*1.45
   rock(bg,Math.abs(j)%2?0x573747:dark,x,.64,-30.73,2.73,h,1.13,[0,0,j*.06])
   gem(bg,0x8a4c46,x,h*.71,-29.86,1.21,h*.62,.85,[0,0,-j*.07])
   beam(bg,0xff7034,[x-.75,0,-29.11],[x+.26,h*.71,-29.11],.074,true,5)
   beam(bg,0xffbc53,[x+.26,h*.71,-29.11],[x-.58,h*.93,-29.14],.081,true,5)
  }
 }else if(w===5){
  for(const i of sides)for(let j=0;j<5;j++){
   const x=i*(13.07-2.86*j),h=1.94+(4-j)*1.31
   block(bg,dark,x,h*.5,-30.38,2.53,h,1.31)
   block(bg,0x573795,x,h*.54,-29.61,1.97,h*.83,.19)
   gem(bg,0x885ec8,x,h+1.28,-30.34,1.42,1.97,.78)
   gem(bg,0x77cfe7,x,h*.62,-29.39,.49,h*.32,.19)
   gem(bg,edge,x,12.91-h*.53,-30.41,.7,h*.46,.68)
   block(bg,0x534997,x,14-h*.1,-30.47,2.47,h*.28,1.52)
  }
 }else if(w===6){
  for(const i of sides){
   for(let j=0;j<4;j++){
    const x=i*(13.44-j*2.82),h=7.15+(j%2)*1.54
    drum(bg,0x2b4972,x,h*.5,-30.49,.86,h,null,false,8,.69)
    for(const y of [.5,h-.72,h-.35])drum(bg,0xd3a65c,x,y,-30.49,.91,.26,null,false,8)
    block(bg,0x79acbf,x,h*.54,-29.67,.24,h*.65,.16)
    gem(bg,gold,x,h+.29,-30.49,.43,1.37,.5)
   }
   beam(bg,0x386789,[0,10.7,-30.5],[i*12.92,6.1,-30.5],.47)
   beam(bg,0xe7bd66,[0,11.06,-30.5],[i*12.92,6.46,-30.5],.17)
  }
  sigil(g,bg,0xffd989,0,9.75,-29.75,.97)
 }else{
  // Ветви и нити обрамляют окно в небо.
  for(const i of sides)for(let j=0;j<6;j++){
   const x=i*(12.72-j*1.18),h=6.32+j*.96
   beam(bg,j%2?0x5c4954:0x674945,[x,0,-30.57],[x-i*1.52,h*.6,-30.71],.68,false,7,.59)
   beam(bg,0x826145,[x-i*1.52,h*.6,-30.71],[x+2*i,h,-30.57],.45,false,7,.41)
   beam(bg,0x93806a,[x-i*1.52,h*.6,-30.71],[x-i*5.41,h*.83,-30.57],.32,false,7,.34)
   gem(bg,0x8fdabd,x-i*5.41,h*.83,-30.46,.32,.61,.41,[0,0,-i*.73])
   beam(bg,0xe8c475,[x-i*1.52,h*.6,-30.11],[x-i*5.41,h*.83,-30.11],.043,true)
   if(j%2===0)gem(bg,light,x-i*4.43,h*.73,-30.11,.14,.29,.19,null,true)
   const tip=x+i*1.72
   for(const k of [-1,0,1]){
    gem(bg,k===0?0x458c81:0x29626d,tip+k*.62,h+.15-k*.14,-30.37,.74,1.31,.53,[.08,0,-.8*k+i*.36])
   }
   if(j>2){
    beam(bg,0x93654b,[tip,h-.33,-30.32],[tip-i*3.82,h+.95,-30.19],.26,false,6,.34)
    gem(bg,0x74c693,tip-i*3.87,h+1.04,-30.16,.52,.86,.27,[0,0,i*.81])
   }
  }
 }
 const doors=sides.map(i=>{
   const d=node(root,'Створка',i*3.1,0,-28.48)
   if(w===0||w===1){
    for(let j=-2;j<=2;j++)block(d,dark,j*1.2,3.25,0,1.1,6.55,.37)
    for(const k of [-1,0,1])block(d,paint,0,3.2+k*2.71,.19,6.1,.42,.33)
    for(const k of sides)block(d,edge,k*2.89,3.3,.27,.11,6.51,.19,null,true)
    if(w===0)for(const k of sides)block(d,edge,0,3.05+k*1.25,.33,3.55,.28,.17,[0,0,i*k*.64])
    else{
     for(let j=-2;j<=2;j++)block(d,0x29536c,j*.99,3.23,.33,.31,5.47,.12)
     for(const k of sides)block(d,metal,k*2.34,3.21,.42,.11,5.36,.11)
     shell(d,ink,-i*.93,3.94,.39,1.6,.89,.26)
     for(let j=-1;j<=1;j++)block(d,edge,-i*.93+j*.41,3.96,.56,.19,.61,.12,[0,0,-.27])
    }
   }else if(w===2){
    for(let j=-3;j<=3;j++){
     const h=4.07+(i*j+3)*.51
     block(d,j%2?0x368dac:0x3dabc0,j*.87,h*.5,0,.91,h,.32)
     block(d,0x99ecf0,j*.87,h*.58,.22,(j%3===0?.21:.078),h*.71,.11)
     rock(d,0xc0eff2,j*.87,.24,.31,.76,.57,.53)
     rock(d,0x348056,j*.87,h,.04,.68,.59,.79)
    }
   }else if(w===3){
    for(let j=0;j<8;j++){
     block(d,j%2?0x343b67:0x545881,0,.41+j*.73,0,6.05,.68,.33)
     for(const k of sides)block(d,0x819ac9,i*.53+k*1.35,.41+j*.73,.22,1.71,.16,.12)
    }
    for(const k of sides)beam(d,light,[1.31*i,2.83,.24],[-1.28*i,2.83+1.87*k,.24],.087,true)
   }else if(w===4){
    for(let j=-2;j<=2;j++){
      const x=1.17*j,h=3.14+(2+i*j)*.72
      gem(d,j%2?0x583548:0x664751,x,h*.42,0,1.25,h*.83,.71,[0,0,-i*.17])
      beam(d,0xff863c,[x-i*.22,0,.69],[x+i*.67,h*.97,.69],.094,true,5,.31)
    }
   }else if(w===5){
    for(let j=-1;j<=1;j++){
      const x=j*2.01,h=5.1+j*i*.91
      shell(d,0x452a6e,x,h*.5,0,1.94,h,.36)
      gem(d,0x765499,x,h*.51,.21,.9,h*.44,.2)
      block(d,0x8fdcff,x,h*.58,.43,.091,h*.59,.06,[0,0,-.25])
      gem(d,edge,x,h+.36,.18,.22,.52,.12)
    }
   }else if(w===6){
    block(d,0x263e62,0,3.25,0,6.09,6.41,.33)
    for(let j=-2;j<=2;j++)block(d,0x42658b,1.12*j,3.43,.31,.82,5.71,.31)
    for(const k of sides)beam(d,0xc5934a,[k*2.81,.06,.58],[k*2.81,6.32,.58],.11)
    sigil(g,d,edge,i*.36,3.13,.53,1.42)
   }else{
    for(let j=0;j<5;j++){
      const x=i*(j-2)*1.21
      beam(d,0x583e44,[x,.04,0],[x-.82*i,5.24+j*.52,.06],.38,false,6,.47)
      beam(d,0xa98c6c,[x-i*.21,.04,.37],[x-i*1.04,5.24+j*.52,.42],.11,false,6,.47)
      gem(d,light,x-i*.82,5.24+j*.52,.18,.18,.34,.19,null,true)
    }
   }
   return d
 })
 return doors
}
