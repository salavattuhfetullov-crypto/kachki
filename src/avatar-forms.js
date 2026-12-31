import {sign,points,line,circle,plate,disk,ring,turn,mirror,rod,swatch} from './avatar-parts.js';

// The eight designs are modelled from the eight references supplied with V3.
// The renderer only receives these small coloured meshes, never a bitmap.
const {PI,sin,cos,abs,min,max}=Math, TAU=2*PI;
const white=0xfffeef,coal=0x17253b,ink=0x191320,gold=0xffb52b,brass=0xb65a12;
const iron=0x41516b,steel=0x92a6be,silver=0xd4e5f5,night=0x0d1020;
const capRed=0xc21d2f,leather=0x6a3829,walnut=0x45231a,red=0xe4212a,redDark=0x8e121f;
const navy=0x102856,blue=0x1558b6,green=0x79bf46,forest=0x31582f;

export function star(b,x,y,z,r,c){
  b.emblem(Array.from({length:10},(_,i)=>[x+sin(i*PI/5)*r*(i%2?.436:1),y+cos(i*PI/5)*r*(i%2?.436:1)]),z,c);
}
function ribbon(b,pts,z,w,col) {
  // Flat printed line, no extra intersections or material groups.
  for(let i=1;i<pts.length;i++){
    const [x,y]=pts[i-1],[u,v]=pts[i],l=Math.hypot(u-x,v-y)||1;
    const dx=(v-y)*w*.5/l,dy=(x-u)*w*.5/l;
    b.quad([x+dx,y+dy,z],[u+dx,v+dy,z],[u-dx,v-dy,z],[x-dx,y-dy,z],col);
  }
}
function bodiceWeb(b) {
  const c=0x67142a;
  for(let j=-2;j<=2;j++){
    ribbon(b,[[.064*j,.081],[.06*j,.19],[.067*j,.352],[.071*j,.476]],.217,.007,c);
  }
  for(let j=0;j<6;j++){
    const h=.116+.065*j;
    for(let i=-2;i<2;i++){
      const x=.065*i;
      ribbon(b,[[x,h+.007*abs(i)],[x+.0325,h-.013+.007*abs(i+.5)],
        [x+.065,h+.007*abs(i+1)]],.217,.007,c);
    }
  }
}
function webSleeve(b,y,h,rx,rz,r,rows=3) {
  // Follow the extruded sleeve round the seam, tapering at each cuff.
  const grid=[],steps=8,scale=h*.5;
  const section=(v,w,bow)=>{
    const row=[];
    for(let i=0;i<steps;i++){
      for(const f of [-.041,.041,.5]){
        const a=TAU*(i+f)/steps,dx=sin(a),dz=cos(a);
        const square=(dx**4+dz**4)**(-.25);
        row.push([rx*w*dx*square,y+v*scale-(f===.5?bow:0),rz*w*dz*square]);
      }
    }
    grid.push(row);
  };
  section(-1,.739,0);section(-1+r,.992,0);
  for(let j=1;j<rows;j++){
    const z=(j/rows*2-1)*(1-r);
    section(z-.032,1,.011);section(z+.032,1,.011);
  }
  section(1-r,.992,0);section(1,.739,0);
  b.sheet(grid,(i,j)=>j%3===0||i>0&&i<grid.length-2&&i%2===0?0x761528:red,.7,true);
  b.box(red,0,y,0,rx*1.336,h*1.003,rz*1.336,.016);
}
// A single curved mask with the thread pattern cut directly into its grid.
// The web turns over the crown and around both cheeks continuously. There is
// no projected decal to slip at the silhouette or flicker at shallow angles.
function spiderHood(b) {
  const rows=[.003],rays=12;
  for(let i=1;i<12;i++){
    const theta=i*PI/12;
    rows.push(theta-.014,theta+.014);
  }
  rows.push(PI-.003);
  const grid=rows.map(t=>Array.from({length:3*rays},(_,j)=>{
    const k=j%3,a=TAU*(j-k)/(3*rays)+(k===0?-.017:k===1?.017:PI/rays);
    const h=t-(k===2?.046*sin(t*2):0),x=sin(a)*sin(h),y=cos(a)*sin(h),z=cos(h);
    const d=(x**4+y**4+z**4)**(-.25);
    return [.281*x*d,.011+.289*y*d,.262*z*d];
  }));
  b.sheet(grid,(i,j)=>i%2===1||j%3===0?0x51132a:0xe52127,.867,true);
}
function spider(b,x,y,z,w,col){
  b.emblem(points(6,x,y-.043*w,.038*w,.073*w),z,col);
  b.emblem(points(7,x,y+.034*w,.033*w,.035*w),z,col);
  for(const s of [-1,1]){
    for(const d of [-1,1]){
      ribbon(b,[[x,y+.015*w],[x+s*w*.078,y+d*w*.096],[x+s*w*.053,y+d*.152*w]],z,.018*w,col);
      ribbon(b,[[x,y+.009*w],[x+s*w*.112,y+d*w*.044],[x+s*w*.147,y+d*.107*w]],z,.019*w,col);
    }
  }
}
// Layered, tapered locks from root to tip. Cross-sections are joined and
// darkened on one side, allowing hair to read at 60–80 screen pixels.
function lock(b,path,colour,lit=colour,shade=colour){
  const n=7,rows=path.map(([x,y,z,rx,rz],j)=>
    Array.from({length:n},(_,i)=>{
      const a=TAU*(i+.33)/n;
      return [x+sin(a)*rx,y,z+cos(a)*rz];
    }));
  const ascending=path[0][1]<path[path.length-1][1];
  if(!ascending)rows.reverse();
  b.sheet(rows,(_,j)=>j===2||j===6?lit:j===4?shade:colour,.493,true);
}
function darkHair(b,k) {
  const hulk=k===5,c=hulk?0x132b2a:0x301f24,lit=hulk?0x263e2b:0x553535;
  const w=hulk?.631:.566;
  b.box(c,0,.104,-.098,w,.396,.351,.078,.112);
  b.box(c,0,.187,-.014,w+.023,.209,.536,.071,.016,-.026,-.036);
  for(let j=-2;j<=2;j++){
    const x=j*.106,h=hulk?[.272,.321,.344,.289,.315][j+2]:[.292,.337,.359,.337,.299][j+2];
    lock(b,[[x-.031,h,.02,.013,.021],[x-.048,h-.049,.11,.112,.129],
      [x,.19,.179,.113,.126],[x+.038,hulk?.105-.038*(j%2):.126+.018*abs(j),.264,.009,.021]],c,lit);
    lock(b,[[x,.236,-.125,.091,.119],[x,.043,-.196,.08,.096],[x-.032,-.114+.02*(j%2),-.19,.051,.056]],c,lit);
  }
  for(const s of [-1,1]){
    b.box(c,(w*.44)*s,.079,.062,.092,.225,.258,.025,.146,0,.127*s);
    if(k===6){
      for(let j=0;j<3;j++)
        b.box(j===1?silver:steel,s*(.259+.017*j),.051+.029*j,.129-.043*j,.034,.166,.134,.009,-.349,0,-.116*s);
    }
  }
}
function goldenHair(b,king) {
  const deep=king?0x9b4916:0x8a4724,c=king?0xffaf25:0xe6a24f,shine=king?0xffe267:0xffdb83;
  b.box(c,0,.048,-.124,.594,.431,.378,.111);
  b.box(c,0,.183,-.054,.592,.243,.432,.091,0,0,0,true);
  for(let j=-3;j<=3;j++){
    const u=j/3,d=abs(u),h=king?.681-.239*d:.261-.049*d;
    lock(b,[[.169*u,.265,-.07,.091,.133],[.243*u,.217,-.159,.111,.142],
      [.287*u,-.011,-.265+.116*d*d,.097,.124],[.306*u,-.172,-.279+.124*d,.088,.112],
      [(.311+.037*cos(j*3))*u,-h-.048*cos(j*4),(king?-.492:-.318)+.131*d,.023,.042]],c,j%2?shine:c,deep);
  }
  if(king)for(const d of [-1,1]) {
    lock(b,[[d*.068,.249,-.166,.055,.064],[d*.091,.163,-.272,.089,.079],
      [d*.116,-.143,-.338,.093,.083],[d*.064,-.454,-.459,.056,.078],
      [d*.021,-.782,-.552,.01,.015]],0xffbb29,shine,deep);
    b.box(brass,d*.072,-.428,-.456,.121,.049,.153,.015,.339,0,-d*.219);
  }
  for(const s of [-1,1]) {
    const l=s<0?.021:-.026;
    lock(b,[[l,.317,.085,.029,.067],[s*.072+l,.28,.138,.125,.116],
      [s*.172+l,.193,.172,.121,.121],[s*.246,.097,.192,.053,.08],
      [s*.27,.013,.183,.017,.041]],c,shine,deep);
    lock(b,[[s*.179,.224,.103,.071,.084],[s*.262,.14,.133,.079,.084],
      [s*.274,-.11,.093,.069,.092],[s*.306,-.242,.076,.084,.085],
      [s*(king?.373:.349),king?-.366:-.298,.122,.01,.03]],c,shine,deep);
    if(king)lock(b,[[s*.228,.219,.164,.051,.076],[s*.245,.079,.225,.052,.064],
      [s*.219,-.153,.219,.056,.084],[s*.247,-.319,.246,.059,.069],
      [s*.306,-.449,.229,.013,.026]],c,shine,deep);
  }
}
function beard(b,k){
  if(k===8){
    const c=0xffae22,deep=0x923c10,shine=0xffdd59;
    b.box(deep,0,-.167,.167,.432,.218,.204,.063);
    for(let j=-2;j<=2;j++){
      const u=j/2,d=abs(u);
      lock(b,[[.116*u,-.067,.203,.033,.061],[.141*u,-.178,.243,.095,.073],
        [.166*u,-.293,.283,.089,.082],[.157*u-.013,-.421+.095*d,.306,.062,.085],
        [.139*u-.032,-.588+.186*d,.369-.099*d,.014,.017]],c,j%2?shine:0xffc040,deep);
    }
    for(const s of [-1,1]){
      lock(b,[[s*.021,-.085,.281,.021,.022],[s*.073,-.112,.302,.084,.051],
        [s*.146,-.161,.322,.036,.047],[s*.211,-.183,.302,.014,.014]],0xe28814,0xffdb59,deep);
    }
    return;
  }
  const short=k===7,col=short?0xa66939:0x322027;
  if(short){
    const outline=[[-.225,-.084],[-.168,-.128],[0,-.172],[.168,-.128],[.225,-.084],
      [.198,-.181],[.127,-.244],[0,-.263],[-.127,-.244],[-.198,-.181]];
    plate(b,outline,.259,.095,col,0x85482a);
  }else{
    plate(b,[[-.114,-.142],[0,-.207],[.114,-.142],[.097,-.233],[0,-.295],[-.097,-.233]],.268,.091,col,col);
    b.box(col,0,-.184,.259,.053,.045,.02,.007);
  }
  for(const s of [-1,1]){
    const path=[[.003,-.101],[.077,-.088],[.143,-.126],[.114,-.155],[.064,-.127],[.012,-.13]].map(([x,y])=>[x*s,y]);
    plate(b,path,.272,.025,col,col);
  }
}
function head(b,k,f) {
  const [base,dark,edge,core,trim]=f.colors;
  if(!k){b.box(f.skin,0,0,0,.605,.593,.55,.09,0,0,0,true);return}
  if(k===1){
    spiderHood(b);
  }else if(k===2){
    b.box(f.skin,0,-.064,.006,.492,.403,.481,.084,0,0,0,true);
    b.box(base,0,.098,-.018,.561,.398,.526,.082,0,0,0,true);
    b.box(dark,0,.037,.203,.538,.143,.112,.036);
    b.box(base,0,.085,.213,.548,.101,.121,.023);
    b.box(base,0,.012,.245,.079,.137,.064,.019);
    b.box(leather,0,-.239,.121,.308,.065,.201,.023);
    for(const s of [-1,1]){
      b.box(base,s*.22,-.045,.172,.078,.19,.182,.027,.059,.13*s,-.218*s);
      b.box(leather,s*.223,-.159,.126,.055,.199,.072,.013,-.31,0,-.52*s);
      b.box(silver,s*.244,-.125,.187,.041,.039,.025,.005);
      b.box(base,s*.242,-.021,-.051,.105,.198,.202,.036);
      const i=b.p.length;
      plate(b,[[-.091,.119],[.132,.178],[.099,.121],[.037,.091],[.094,.088],[.027,.058],[-.062,.062]],.303,.042,white,steel);
      turn(b,i,0,0,0,s*PI/2);
    }
    line(b,-.072,.125,0,.253,.276,.037,white);line(b,0,.253,.072,.125,.276,.037,white);
    line(b,-.046,.164,.046,.164,.277,.033,white);
    const i=b.p.length;
    b.box(dark,0,-.046,.281,.406,.073,.042,.016);
    for(let j=-1;j<=1;j++)b.box(steel,j*.078,-.041,.304,.044,.024,.021);
    mirror(b,i);
  }else if(k===3){
    b.box(dark,0,.002,0,.564,.509,.495,.096);
    const panel=[[-.281,.096],[-.15,.248],[0,.267],[.15,.248],[.281,.096],[.231,-.124],[.1,-.25],[0,-.28],[-.1,-.25],[-.231,-.124]];
    plate(b,panel,.239,.131,base,dark);
    for(const s of [-1,1]){
      const ear=[[.115,.193],[.258,.369],[.308,.308],[.279,.104]].map(([x,y])=>[x*s,y]);
      plate(b,ear,.134,.26,base,dark,base);
      b.emblem([[.173*s,.202],[.255*s,.319],[.266*s,.185]],.137,dark);
      ribbon(b,[[.156*s,.221],[.258*s,.365],[.289*s,.292]],.139,.013,steel);
      const flank=[[.04,.014],[.247,.104],[.216,-.137],[.097,-.248],[.093,-.126]].map(([x,y])=>[x*s,y]);
      plate(b,flank,.267,.048,night,iron);
      ribbon(b,[[s*.064,.069],[s*.194,.11],[s*.254,.174]],.245,.013,steel);
      ribbon(b,[[s*.217,-.031],[s*.148,-.093],[s*.124,-.18],[s*.059,-.23]],.271,.013,steel);
      ribbon(b,[[s*.215,-.07],[s*.18,-.116],[s*.148,-.173]],.271,.009,iron);
      const i=b.p.length;
      ribbon(b,[[-.159,.083],[.012,.013],[.069,-.143]],.283,.017,steel);
      ribbon(b,[[-.128,.126],[.056,.058],[.141,-.056]],.283,.013,iron);
      turn(b,i,0,0,0,s*PI/2);
    }
    plate(b,[[0,.013],[.106,-.079],[.072,-.213],[0,-.257],[-.072,-.213],[-.106,-.079]],.284,.073,dark,iron);
    b.emblem([[-.064,-.09],[.064,-.09],[0,-.146]],.286,iron);
    const i=b.p.length;
    for(const s of [-1,1]){
      ribbon(b,[[0,.061],[.09*s,.117],[.183*s,.137]],.25,.017,steel);
      ribbon(b,[[0,-.007],[.123*s,.082],[.187*s,.073]],.25,.013,iron);
    }
    mirror(b,i);
  }else if(k===4){
    b.box(base,0,.013,.002,.574,.551,.504,.129,0,0,0,true);
    b.box(dark,0,-.099,.146,.489,.309,.225,.089);
    b.box(0xffb17f,0,-.062,.146,.396,.363,.222,.081);
    for(const s of [-1,1]){
      const i=b.p.length;
      disk(b,0,0,.069,.117,.086,dark,dark);
      disk(b,0,0,.079,.097,.023,red,base);circle(b,0,0,.081,.078,.014,edge);
      turn(b,i,.232*s,.018,0,s*PI/2);
      b.box(base,s*.209,-.181,.119,.1,.152,.151,.039,.092,.1*s,-.46*s);
      b.box(edge,s*.191,.184,.076,.074,.144,.146,.021,.14,.19*s);
    }
    const i=b.p.length;
    for(let j=0;j<3;j++)b.box(dark,0,-.121+j*.041,.248,.251+.042*j,.017,.021,.005);
    mirror(b,i);
  }else{
    const hulk=k===5,broad=k===8||hulk;
    b.box(hulk?green:f.skin,0,-.033,0,broad?.544:.494,hulk?.494:.439,.487,.072,0,0,0,true);
    for(const s of [-1,1])b.box(hulk?green:f.skin,s*(broad?.267:.243),-.036,.003,.073,.131,.119,.032);
    if(hulk||k===6)darkHair(b,k);else goldenHair(b,k===8);
    if(!hulk)beard(b,k);
    if(hulk){
      b.box(0x68a33a,0,-.198,.161,.44,.183,.199,.053);
      for(const s of [-1,1])b.box(green,s*.139,.066,.213,.234,.066,.088,.021,0,0,s*.305);
    }
    if(k===8){
      // Blindfold-like temple inlay and blank, pupil-less eyes. No wounds.
      for(const s of [-1,1]){
        plate(b,[[.046,.04],[.175,.121],[.223,.075],[.185,-.081],[.047,-.053]].map(([x,y])=>[x*s,y]),.252,.057,0x64371e,0x86451a);
        b.box(gold,s*.173,.078,.264,.082,.026,.014,.006,0,0,s*.28);
      }
    }
  }
}

function visor(b) {
  const outline=[[-.235,.176],[-.159,.242],[-.076,.248],[-.055,.122],[.055,.122],[.076,.248],
    [.159,.242],[.235,.176],[.227,.019],[.164,-.062],[.159,-.146],[.085,-.221],[-.085,-.221],
    [-.159,-.146],[-.164,-.062],[-.227,.019]];
  plate(b,outline,.294,.122,0xffbe38,0xc4780e,iron);
  for(const s of [-1,1]){
    const inset=[[.022,-.007],[.212,.025],[.195,-.046],[.059,-.067]].map(([x,y])=>[s*x,y]);
    b.emblem(inset,.295,0x2a2333);
    b.emblem(inset.map(([x,y])=>[x*.803+s*.022,y*.56-.012]),.297,0xc0feff);
    plate(b,[[.158,.183],[.224,.156],[.21,.06],[.135,.069]].map(([x,y])=>[x*s,y]),.301,.012,0xffda73,0xde8b13);
    b.emblem([[.207*s,-.021],[.129*s,-.073],[.111*s,-.121],[.168*s,-.163],[.178*s,-.089]],.296,0xdf8613);
  }
  ribbon(b,[[-.119,-.159],[-.083,-.137],[.083,-.137],[.119,-.159]],.306,.018,0x392636);
  b.box(0xffcf6c,0,-.186,.297,.143,.052,.018,.009);
}
function eyes(b,k,f) {
  for(const s of [-1,1]){
    if(k===0)b.emblem(points(14,.12*s,0,.026,.057),.277,ink);
    else if(k===1){
      const shape=[[.014,-.073],[.054,-.031],[.244,.113],[.236,-.008],[.203,-.083],
        [.137,-.132],[.092,-.139],[.041,-.119]].map(([x,y])=>[s*x,y]);
      plate(b,shape,.287,.085,0x100e19,ink);
      b.emblem(shape.map(([x,y])=>[x*.755+s*.028,y*.682-.017]),.29,white);
      b.emblem([[.063*s,-.082],[.112*s,-.101],[.18*s,-.057],[.115*s,-.117]],.292,0xb3c3da);
    }else if(k===3){
      b.emblem([[.04*s,-.016],[.212*s,.05],[.167*s,-.019],[.074*s,-.041]],.273,silver);
      ribbon(b,[[.079*s,-.017],[.166*s,.015]],.275,.017,white);
    }else if(k===8){
      b.emblem([[.043*s,-.004],[.177*s,.039],[.144*s,-.021],[.058*s,-.032]],.259,0xfff9cd);
    }else{
      const hulk=k===5,cap=k===2,z=cap?.263:k===4?.259:.248;
      const x=(hulk?.124:.104)*s;
      if(hulk||cap)b.emblem(points(10,x,0,hulk?.073:.062,cap?.037:.034),z,white);
      b.emblem(points(10,x,0,cap?.027:.025,hulk||cap?.032:.043),z+.001,hulk?0x142412:ink);
      b.emblem(points(7,x-.006,.013,.008),z+.002,white);
      if(!cap){
        const c=hulk?0x193220:k===7?0x8b542f:0x321f1f;
        const path=[[.03,.024],[.162,.082],[.203,.053],[.068,.007]].map(([x,y])=>[x*s,y]);
        b.emblem(path,z+(hulk?.02:.004),c);
      }
    }
  }
}
function expression(b,k,f,face) {
  const laugh=face===1,front=[.277,.268,.252,.289,.262,.264,.272,.269,.35][k];
  if(k===1||k===3||k===8)return;
  if(k===5){
    b.emblem([[-.144,-.174],[-.112,-.115],[.099,-.108],[.152,-.159],[.119,-.206],[-.09,-.214]],front,ink);
    const rows=laugh?2:1;
    for(let j=0;j<rows;j++)for(let i=-2;i<=2;i++)
      b.box(0xeff4cf,i*.043,-.137-.042*j-.005*abs(i),front+.003,.041,.033,.007);
    return;
  }
  const lines=[[],[]],w=laugh?.137:k===0?.146:k===2?.106:.093;
  const y=k===0?-.129:k===2?-.146:-.153;
  for(let i=0;i<=12;i++){
    const u=i/6-1,h=1-u*u;
    const top=y+(k===0?.065:k===2?.036:.016)*u*u*(face===2?-.83:1);
    lines[0].push([u*w,top-(laugh?.068*h:k===0?.023:.018),front]);
    lines[1].push([u*w,top,front]);
  }
  b.sheet(lines,[ink],0,false);
  if(laugh)b.sheet([lines[1].slice(1,-1).map(([x,y,z])=>[x*.913,y-.019,z+.001]),
      lines[1].slice(1,-1).map(([x,y,z])=>[x*.921,y-.004,z+.001])],[white],0,false);
  if(!face&&k===0)for(const s of [-1,1])b.emblem(points(8,.142*s,-.076,.011,.011),front+.001,ink);
}

function boss(b,x,y,z,r){
  disk(b,x,y,z,r,.038,iron,night);
  disk(b,x,y,z+.009,r*.91,.019,silver,steel);
  disk(b,x,y,z+.013,r*.797,.009,steel);
  disk(b,x,y,z+.017,r*.707,.012,silver);
  b.emblem(points(7,x-r*.22,y+r*.25,r*.35,r*.192,.242),z+.018,white);
}
function torso(b,k,f) {
  const [base,dark,edge,core,trim,cloth]=f.colors;
  if(!k) {
    b.box(f.top,0,.259,0,.581,.556,.357,.043);
    b.box(f.skin,0,.571,0,.201,.153,.213,.053);
    return;
  }
  const thick=k===5,w=[0,.289,.326,.298,.309,.397,.291,.342,.367][k];
  b.box(k===1?red:thick?green:k>=6?f.skin:dark,0,.526,0,.234,.222,.21,.059);
  b.profile([[.009,w*.747,.158,dark],[.093,w*.801,.167,base],[.287,w*.956,.196,base],
    [.394,w,.202,base],[.475,w*.941,.182,base],[.523,w*.551,.115,dark]],16,.431,.41);
  if(k===1){
    b.box(red,0,.281,.178,.331,.422,.074,.025);
    for(const s of [-1,1]){
      plate(b,[[.088,.115],[.179,.341],[.294,.456],[.278,.145],[.223,.087]].map(([x,y])=>[s*x,y]),.189,.346,blue,navy,blue);
      b.box(red,.174*s,.411,.061,.215,.156,.259,.041,.046,0,-.116*s);
    }
    bodiceWeb(b);
    spider(b,0,.311,.219,.799,ink);
    b.box(red,0,.093,.003,.48,.076,.367,.019);
    const i=b.p.length;
    b.box(blue,0,.278,.142,.451,.342,.146,.039);
    spider(b,0,.276,.218,1.05,red);
    mirror(b,i);
  }else if(k===2){
    b.box(blue,0,.374,.142,.5,.195,.112,.038,.045);
    for(const s of [-1,1]){
      b.box(leather,s*.222,.375,.148,.073,.279,.098,.017,.101,.034*s,-s*.13);
      b.box(0xb16a44,s*.222,.354,.199,.077,.055,.032,.006,0,0,-s*.13);
      b.box(steel,s*.222,.364,.212,.077,.013,.022);
    }
    star(b,0,.382,.206,.139,night);star(b,0,.382,.21,.124,white);
    for(const s of [-1,1]){
      const i=b.p.length;
      for(let j=-2;j<=2;j++){
        const d=abs(j),x=j*.087;
        b.box(j%2?white:capRed,x,.189,.181-d*.008,.09,.157,.052,.007,.123,-.01*j,j*-.061);
      }
      if(s===-1)b.box(leather,0,.059,0,.525,.11,.352,.023);
      b.box(steel,0,.061,.177,.122,.079,.031,.011);
      for(const d of [-1,1]) {
        b.box(0x754028,d*.164,.059,.161,.1,.132,.093,.011);
        b.box(0x9b5631,d*.164,.088,.201,.103,.057,.032,.007);
        b.box(steel,d*.164,.078,.22,.031,.021,.012);
      }
      if(s===1)mirror(b,i);
    }
    const i=b.p.length;
    for(const s of [-1,1]) {
      line(b,.22*s,.481,-.199*s,.122,.212,.061,leather);
      b.box(0x804d34,.217*s,.486,.023,.066,.094,.369,.021,.016,0,-s*.201);
    }
    b.box(steel,0,.297,.232,.127,.123,.021,.014);star(b,0,.297,.245,.051,white);
    mirror(b,i);
  }else if(k===3){
    for(let i=0;i<2;i++){
      const start=b.p.length;
      for(const s of [-1,1]){
        plate(b,[[.017,.201],[.029,.41],[.234,.461],[.291,.369],[.2,.273]].map(([x,y])=>[s*x,y]),.203,.048,0x293345,dark);
        for(let j=0;j<3;j++)
          ribbon(b,[[.031*s,.257-.069*j],[s*.17,.281-.068*j],[s*.245,.327-.059*j]],.205,.013,0x434d63);
        ribbon(b,[[.014*s,.065],[.162*s,.129],[.231*s,.204]],.203,.011,steel);
      }
      const path=Array.from({length:9},(_,j)=>[(j-4)*.068,.392+.086*abs((j-4)/4)**1.62]);
      ribbon(b,path,.211,.024,steel);
      for(let j=0;j<9;j++){
        const [x,y]=path[j],w=j%2?.014:.023,h=j%2?.062:.121;
        plate(b,[[x-w,y],[x+w,y],[x-x*.087,y-h]],.228,.033,j%2?steel:silver,iron);
      }
      if(i)mirror(b,start);
    }
    b.profile([[.023,.254,.166,0x373f52],[.057,.254,.166,dark],[.091,.239,.174,night]],12,.519);
  }else if(k===4){
    b.box(dark,0,.239,.154,.401,.389,.137,.033);
    for(const s of [-1,1]){
      plate(b,[[.011,.486],[.25,.476],[.327,.369],[.226,.267],[.11,.253],[0,.333]].map(([x,y])=>[x*s,y]),.251,.113,red,redDark);
      ribbon(b,[[.124*s,.39],[.226*s,.398],[.287*s,.368]],.254,.014,0xff7463);
      for(let j=0;j<3;j++){
        b.box(j===1?brass:edge,s*.18,.102+j*.059,.172,.137,.049,.089,.009,.03,0,.322*s);
        b.box(redDark,s*.234,.108+j*.061,.117,.077,.051,.081,.013,.03,0,.303*s);
      }
      b.box(base,s*.225,.441,-.017,.171,.171,.301,.043,.31,0,-s*.229);
    }
    for(let j=0;j<3;j++)b.box(j===1?base:red,0,.093+j*.078,.191,.228+.037*j,.069,.107,.016,.06);
    disk(b,0,.365,.261,.125,.043,dark);
    disk(b,0,.365,.267,.097,.012,core);
    disk(b,0,.365,.272,.072,.012,white);
    const i=b.p.length;
    b.box(redDark,0,.28,.181,.289,.333,.047,.013);
    for(const s of [-1,1]){
      b.box(edge,.141*s,.39,.204,.186,.103,.048,.013,0,0,.343*s);
      b.box(red,.197*s,.292,.195,.116,.281,.067,.017,0,.071*s,.157*s);
      b.box(0xff754f,.144*s,.377,.231,.159,.024,.022,0,0,0,.332*s);
    }
    for(let j=0;j<3;j++)b.box(j===2?core:iron,0,.116+j*.063,.211,.196+j*.019,.041,.025,.01);
    mirror(b,i);
  }else if(k===5){
    b.box(base,0,.289,.014,.629,.413,.421,.111);
    for(const s of [-1,1]){
      b.box(0x8bc94c,s*.179,.382,.137,.367,.234,.271,.075,.11,-.081*s,.131*s);
      b.box(green,s*.268,.432,0,.273,.186,.33,.083,.05,0,-.14*s);
      b.box(0x64aa40,s*.207,.199,.078,.18,.219,.231,.071,-.07,0,.209*s);
      b.box(0x6bb541,s*.168,.337,-.144,.369,.297,.273,.078,.239,.072*s,-s*.291);
      for(let j=0;j<2;j++)
        b.box(j?0x85c444:0x79b744,s*.074,.128+.086*j,.177,.157,.097,.112,.037,.032,0,s*.044);
    }
  }else if(k===6){
    for(const s of [-1,1]){
      b.box(0x21487a,.074*s,.301,.166,.197,.47,.085,.016,.058,.081*s,-.491*s);
      for(let j=0;j<3;j++)ribbon(b,[[(-.062+.041*j)*s,.114],[(.16+.041*j)*s,.468]],.215,.011,0x3e6493);
      // Folded, high collar seen in the supplied front three-quarter view.
      plate(b,[[.119,.429],[.225,.694],[.41,.83],[.391,.527],[.289,.408]].map(([x,y])=>[s*x,y]),-.029,.233,cloth,redDark,redDark);
      line(b,.14*s,.457,.294*s,.718,.006,.029,0xe83930);
      b.box(cloth,s*.261,.454,.058,.148,.156,.299,.041,.29,0,-.244*s);
      line(b,.179*s,.49,0,.357,.224,.017,gold);
    }
    disk(b,0,.34,.241,.084,.027,brass);
    disk(b,0,.34,.249,.072,.011,gold);
    b.emblem([[0,.302],[-.062,.335],[0,.373],[.062,.335]],.253,0x5c3a0d);
    disk(b,0,.34,.257,.027,.014,0x67ffa1);
    for(let j=0;j<3;j++)b.box(j===1?walnut:leather,0,.048+j*.049,.008,.531,.052,.384,.019,0,0,j===1?.06:-.069);
    b.box(brass,.142,.114,.211,.11,.102,.03,.016);
    b.box(leather,.142,.115,.226,.069,.062,.019,.01);
  }else if(k===7){
    b.box(0x1b2339,0,.282,.148,.528,.431,.132,.065);
    for(const s of [-1,1]) {
      b.box(cloth,.257*s,.446,-.05,.236,.153,.298,.046,.138,0,-.1*s);
      const path=[[s*.164,.477],[s*.051,.347],[s*.024,.232],[s*.037,.122]];
      ribbon(b,path,.218,.057,iron);ribbon(b,path,.219,.023,steel);
      for(let j=0;j<2;j++)ribbon(b,[[.026*s,.09+.041*j],[.278*s,.078+.039*j]],.217,.023,steel);
      boss(b,.19*s,.434,.233,.104);boss(b,.151*s,.257,.234,.077);boss(b,.149*s,.101,.226,.066);
      b.box(silver,s*.209,.468,.016,.132,.071,.347,.021,.026,0,-s*.25);
    }
  }else{
    b.box(base,0,.291,.13,.551,.421,.154,.043);
    for(let j=0;j<4;j++)for(let i=-2;i<=2;i++)
      b.emblem(points(4,i*.087+.026*(j%2),.162+.066*j,.042,.049),.211+j*.001,(i+j)%2?0x1b7599:0x123d5c);
    for(const s of [-1,1]){
      b.box(cloth,.267*s,.501,-.032,.343,.215,.404,.102,.071,0,.374*s);
      b.box(0xe05225,.261*s,.447,.116,.317,.123,.139,.043,.11,.118*s,.334*s);
      line(b,.223*s,.41,.177*s,.169,.222,.046,iron);
      for(let j=0;j<3;j++)ring(b,(.203-.012*j)*s,.321-.055*j,.237,.034,.012,.014,silver,iron,8);
      boss(b,.229*s,.422,.259,.119);boss(b,.149*s,.169,.248,.085);
      ring(b,.074*s,.163,.24,.036,.011,.014,steel,iron,9);
    }
    b.profile([[.029,.28,.191,brass],[.05,.296,.203,gold],[.112,.294,.206,brass],[.129,.279,.195,gold]],16,.412);
    for(let j=-2;j<=2;j++)ring(b,j*.085,.084,.215,.039,.013,.016,0x8b3f13,brass,4);
  }
}
function hipsShape(b,k,f) {
  const [base,dark,edge,core,trim,cloth]=f.colors;
  if(!k){b.box(f.leg,0,-.023,0,.532,.111,.299,.025);return}
  b.box(k===5?cloth:k===1?blue:k===3?dark:base,0,-.013,0,k===5?.571:.498,.171,.325,.043);
  if(k===6||k===8){
    for(const s of [-1,1]){
      const path=[[.104,.019],[.241,.041],[.323,-.284],[.206,-.214]].map(([x,y])=>[x*s,y]);
      plate(b,path,.149,.301,base,dark,base);
      line(b,s*.23,0,s*.286,-.224,.156,.032,k===6?0x264f7f:0x227999);
    }
    if(k===8){
      plate(b,[[-.123,.041],[.123,.041],[.15,-.274],[0,-.327],[-.15,-.274]],.181,.065,0x1e6f8c,dark);
      for(let j=0;j<5;j++)for(let i=-1;i<=1;i++)
        b.emblem(points(4,i*.067,-.03-.052*j,.031,.044),.183+j*.001,(i+j)%2?dark:0x155270);
    }
  }else if(k===4) {
    for(const s of [-1,1])b.box(redDark,.144*s,-.013,.124,.121,.131,.105,.024,.104,0,-s*.348);
  }else if(k===5){
    for(let i=-2;i<=2;i++)
      b.emblem([[.102*i-.046,.064],[.102*i,.016-.031*(i%2)],[.102*i+.047,.064]],.173,green);
  }
}

function legs(b,k,f,s,lower) {
  const [base,dark,edge,core,trim,cloth]=f.colors;
  if(!k) {
    b.box(f.leg,0,lower?-.137:-.143,0,.255,lower?.322:.354,.272,.032);
    return;
  }
  const thick=k===5,w=thick?.274:k===1||k===3?.202:.229;
  if(!lower){
    const c=k===1?blue:thick?cloth:k===6?dark:base;
    b.box(c,0,-.139,0,w,.386,w+.011,.063);
    if(k===2){
      b.box(navy,.073*s,-.165,.024,.127,.146,.191,.029,-.032);
      b.box(blue,.121*s,-.115,.048,.045,.054,.151,.011);
    }else if(k===3){
      b.box(dark,.069*s,-.134,.043,.084,.257,.122,.021,0,.563*s,.181*s);
      ribbon(b,[[.046*s,-.026],[.08*s,-.119],[.051*s,-.213]],.118,.009,steel);
    }else if(k===4){
      b.box(edge,.036*s,-.128,.01,.181,.261,.223,.053,-.037,.123*s);
      b.box(red,-.047*s,-.123,.067,.109,.281,.123,.039,-.118,-.141*s,-.055*s);
      b.box(0xffd871,.084*s,-.127,.106,.051,.157,.052,.021,.049,.156*s);
    }else if(k===5){
      b.box(0x463661,.04*s,-.137,.033,.229,.261,.237,.07,-.036);
      for(let j=-1;j<=1;j++){
        const x=j*.084;
        plate(b,[[x-.051,-.213],[x+.059,-.211],[x+.018,-.313+(j%2)*.028]],.151,.179,cloth,0x38264b);
      }
    }else if(k===7||k===8){
      b.box(dark,.079*s,-.139,.027,.059,.298,.137,.018,.036,.255*s,-.134*s);
      if(k===8)b.box(gold,s*.098,-.203,.049,.041,.093,.119,.012,.081,.11*s,.316*s);
    }
    return;
  }
  const c=[0,red,leather,dark,red,green,0x302631,night,gold][k];
  b.box(c,0,-.139,0,w,.345,w+.006,.052);
  if(k===1){
    b.box(blue,0,-.034,-.014,w+.013,.105,w,.019);
    webSleeve(b,-.169,.184,.108,.11,.211);
  }else if(k===2||k===6){
    for(let j=0;j<3;j++)
      b.box(k===6?0x53332d:j===2?0xa76635:capRed,0,-.038-j*.079,0,.243,.054,.257,.014,0,0,(j%2?.13:-.13)*s);
    b.box(k===6?brass:steel,s*.061,-.171,.13,.055,.041,.016,.005);
  }else if(k===3){
    b.box(base,0,-.071,.05,.195,.19,.148,.037);
    for(const d of [-1,1])ribbon(b,[[.044*d,-.149],[.087*d,-.057],[.068*d,.006]],.128,.012,steel);
  }else if(k===4){
    b.box(base,0,-.129,.047,.209,.231,.186,.033);
    b.box(redDark,0,-.211,.107,.194,.065,.075,.023,.1);
    b.box(edge,0,-.208,-.092,.097,.171,.071,.016);
    plate(b,[[0,.064],[.1,0],[.062,-.095],[0,-.114],[-.062,-.095],[-.1,0]],.174,.097,red,dark);
  }else if(k===5){
    b.box(cloth,0,-.011,0,.269,.144,.284,.037);
    b.box(0x6bb63c,s*.031,-.155,-.011,.204,.221,.209,.068,.13,.08*s);
  }else{
    const king=k===8;
    b.box(king?brass:iron,0,-.112,0,.237,.265,.259,.041);
    plate(b,[[0,.073],[.113,.011],[.099,-.187],[0,-.221],[-.099,-.187],[-.113,.011]],
      .153,.062,king?gold:steel,king?brass:iron);
    plate(b,[[0,.046],[.083,-.009],[.046,-.158],[0,-.199],[-.046,-.158],[-.083,-.009]],.16,.018,king?0xffd257:base,king?gold:iron);
    if(king)for(let j=0;j<3;j++)b.box(j===1?0xffe26b:gold,0,-.042-j*.075,.115,.251,.049,.092,.017,.041,0,s*.138);
  }
}
function shoes(b,k,f,s){
  if(!k){
    b.box(f.leg,0,-.031,.02,.262,.208,.347,.023);
    return;
  }
  const w=k===5?.318:k===1||k===3?.235:.263;
  const c=[0,red,leather,night,red,green,0x38222a,0x162134,gold][k];
  const sole=[0,redDark,walnut,night,0x601c28,0x589538,0x18131c,night,brass][k];
  b.box(sole,0,-.101,.054,w,.068,.415,.018);
  b.box(c,0,-.032,.048,w-.006,.147,.383,.039);
  b.box(c,0,.011,-.042,w-.026,.165,.226,.041);
  if(k===5){
    for(let i=0;i<4;i++)b.box(i===0?0x95d856:green,s*(i-1.5)*.069,-.066,.201,.068,.089,.111,.023);
  }else{
    const accent=[0,0xbf1829,0xa05e39,iron,0xe93131,0,leather,iron,0xffcf4b][k];
    b.box(accent,0,-.017,.172,w-.032,.103,.139,.028,.163);
    if(k===2||k===6||k>=7)b.box(k===2?0x935122:k===8?brass:iron,0,.029,.079,w-.038,.046,.078,.012,.396);
    if(k===4) {
      b.box(0x86fafc,0,-.127,.076,.133,.014,.181,.006);
      b.box(f.colors[3],0,-.091,-.154,.114,.021,.012,.005);
    }
    if(k===3)for(let j=-1;j<=1;j++)b.box(silver,.057*j,-.047,.232,.021,.043,.046,.008,.47);
  }
}
function upper(b,k,f,s) {
  const [base,dark,edge,core,trim,cloth]=f.colors;
  if(!k){b.box(f.skin,0,-.084,0,.222,.422,.264,.039);return}
  if(k===5){
    b.box(0x68a53d,0,-.146,0,.28,.359,.271,.103);
    b.box(green,.031*s,-.173,.049,.314,.332,.3,.126,-.17,0,.099*s,true);
    b.box(0x88ca49,.014*s,.011,-.02,.413,.319,.393,.129,.072,.062*s,.215*s,true);
    return;
  }
  const c=[0,blue,base,dark,edge,green,base,iron,f.skin][k];
  b.box(c,0,-.16,0,k===8?.256:.214,.396,k===8?.255:.218,.063);
  if(k===1) {
    webSleeve(b,.001,.22,.128,.139,.241);
    b.box(base,s*.085,-.123,.008,.038,.251,.193,.018,0,0,-s*.091);
  }else if(k===2){
    b.box(base,0,-.025,0,.289,.269,.289,.065);
    b.box(navy,0,-.116,0,.277,.047,.264,.013);
    b.box(white,0,-.249,0,.225,.149,.223,.041);
    const i=b.p.length;
    disk(b,0,0,.149,.096,.041,capRed,leather);
    disk(b,0,0,.152,.073,.008,white);
    disk(b,0,0,.155,.052,.008,blue);
    star(b,0,0,.157,.041,white);turn(b,i,0,-.02,0,s*1.41);
  }else if(k===3){
    b.box(base,0,-.037,0,.259,.272,.267,.071);
    for(let j=0;j<3;j++)ribbon(b,[[s*.108,.039-j*.041],[0,-.018-j*.041],[-s*.076,.011-j*.04]],.138,.011,j===0?steel:iron);
  }else if(k===4){
    b.box(base,0,-.031,0,.293,.277,.322,.061);
    b.box(red,0,.024,0,.319,.171,.329,.046,-.031,0,s*.236);
    b.box(redDark,0,-.123,0,.273,.046,.26,.014);
    b.box(0xffde81,.041*s,-.205,.09,.078,.129,.061,.013,.067,.28*s);
  }else if(k===6){
    b.box(base,0,-.015,0,.239,.282,.283,.061);
    b.box(0x274876,0,-.17,0,.23,.124,.251,.041);
    b.box(cloth,0,.043,-.043,.283,.16,.286,.043,-.13,0,-.22*s);
  }else if(k===7){
    b.box(steel,0,-.103,0,.247,.361,.251,.06);
    // Alloy mesh sleeves. A few rows of diamond scales read without a texture.
    for(let d=0;d<3;d++){
      const i=b.p.length;
      for(let r=0;r<5;r++)for(let j=0;j<3;j++){
        const x=(j-1)*.063+(r%2-.5)*.018;
        b.emblem(points(4,x,-.226+r*.052,.032,.039),.127+r*.0002,(j+r)%2?iron:0x566981);
      }
      turn(b,i,0,0,0,d===1?PI/2*s:d===2?PI:0);
    }
    b.box(iron,0,.05,0,.289,.117,.29,.037);
    b.box(cloth,0,.054,-.082,.275,.123,.181,.036,-.205,0,-s*.184);
  }else{
    b.box(f.skin,.027*s,-.109,.007,.277,.269,.267,.092);
    b.box(cloth,.019*s,.061,-.011,.325,.215,.329,.076,.234,.089*s,.457*s);
    b.box(0xe04a27,.015*s,.061,.081,.323,.114,.183,.043,.109,0,.436*s);
  }
}
function lowerArm(b,k,f,s) {
  const [base,dark,edge,core,trim,cloth]=f.colors;
  if(!k){b.box(f.skin,0,-.158,0,.217,.364,.248,.041);return}
  if(k===5){
    b.box(green,0,-.139,0,.289,.356,.277,.104);
    b.box(0x84c747,.029*s,-.124,.016,.28,.283,.291,.118,.123,.066*s,.047);
    return;
  }
  const c=[0,red,leather,dark,red,green,leather,redDark,f.skin][k];
  b.box(c,0,-.139,0,.195,.351,.208,.054);
  if(k===1){
    webSleeve(b,-.134,.281,.109,.116,.174,4);
  }else if(k===2||k===6){
    for(let i=0;i<3;i++)b.box(i===1?walnut:k===6?leather:0x8c4f2c,0,-.068-.078*i,0,.223,.072,.228,.018,0,0,.119*s);
    b.box(k===6?brass:steel,.057*s,-.111,.111,.047,.081,.024,.009);
  }else if(k===3){
    b.box(base,0,-.137,.022,.219,.231,.218,.063);
    for(let j=0;j<3;j++)ribbon(b,[[.081*s,-.046-.056*j],[0,-.093-.056*j],[-.081*s,-.046-.056*j]],.136,.012,silver);
  }else if(k===4){
    b.box(base,0,-.126,0,.249,.221,.261,.043);
    b.box(edge,0,-.234,0,.214,.057,.225,.012);
    b.box(redDark,.047*s,-.134,.121,.087,.134,.034,.01);
    b.box(core,.047*s,-.146,.138,.047,.059,.021,.009);
  }else if(k===7){
    b.box(steel,0,-.109,.031,.228,.206,.214,.038);
    b.box(iron,0,-.126,.091,.156,.186,.114,.027,.173);
    for(const j of [0,1])b.box(redDark,0,-.036-j*.19,0,.232,.051,.233,.014,0,0,s*.083);
  }else{
    b.box(cloth,0,-.176,0,.268,.176,.26,.036);
    b.box(0xe05c27,0,-.119,0,.266,.041,.268,.011);
    b.box(dark,0,-.193,.021,.28,.083,.234,.011);
    ring(b,0,-.189,.161,.064,.022,.031,steel,iron,6);
  }
}
function hand(b,k,f,s,open) {
  const [base,dark,edge,core,trim]=f.colors;
  if(!k){
    b.box(f.skin,0,0,0,.198,.202,.226,.041);
    b.box(f.skin,-.077*s,-.013,.077,.081,.102,.107,.026,-.074);
    return;
  }
  const c=[0,red,leather,dark,red,green,f.skin,f.skin,f.skin][k];
  const hulk=k===5;
  const col=k===2?walnut:k===3?0x283244:k===5?0x88c847:c;
  b.box(c,0,.002,0,.209,open?.164:.215,open?.117:.196,.049);
  for(let j=0;j<4;j++){
    const x=(j-1.5)*s*.049;
    if(open){
      const curl=k===1&&(j===1||j===2);
      const h=curl?.068:.139-.014*abs(j-1);
      b.box(col,x*1.227,-.06-h*.5,.014+(curl?.038:0),.044,h+.023,.058,.019,curl?-.91:-.14,0,.154*(j-1.5)*s);
    }else b.box(col,x,-.01-(j===3?.021:0),.064,.049,.153,.127,.022,-.078);
  }
  b.box(c,(open?-.114:-.085)*s,.032,open?.019:.036,open?.066:.091,.093,open?.116:.168,.028,.298,.09*s,.284*s);
  if(k===4){
    disk(b,0,0,open?.068:.135,.068,.037,redDark);
    disk(b,0,0,open?.073:.14,.052,.017,core);
    disk(b,0,0,open?.077:.143,.032,.009,white);
  }
  if(k===3)for(let j=0;j<3;j++)b.box(steel,.063*(j-1),.064,.126,.024,.023,.039,.006);
  if(hulk)for(let j=0;j<3;j++)b.box(forest,(j-1)*.055,-.01,.126,.006,.078,.008);
}

// Rebuild only on an actual outfit / palette change. All painted ornaments are
// part of the corresponding joint. Finger poses are switched by geometry, not
// separate permanent meshes in the scene.
export function createShell({body,hips,skull,gaze,faces,limbs,p,owned,shape,empty,hood}) {
  let index=-1, palette=-1;
  function paint(mesh,draw) {
    const old=mesh.geometry;
    if(old!==empty&&owned.delete(old))old.dispose();
    mesh.geometry=shape(draw);owned.add(mesh.geometry);
  }
  return (k,i)=>{
    if(k===index&&i===palette)return;
    const f=swatch(k,p,i);
    if(k)f.skin=[0,0xfabe89,0xffbc7b,0x7d4624,0xffb277,green,0xffb881,0xffbf89,0xf0a15e][k];
    paint(skull,b=>head(b,k,f));
    gaze.position.set(0,[.052,.016,.016,.017,.007,-.021,-.006,-.007,.014][k],0);
    paint(gaze,b=>eyes(b,k,f));
    faces.forEach((m,j)=>paint(m,b=>expression(b,k,f,j)));
    paint(body,b=>torso(b,k,f));
    paint(hips,b=>hipsShape(b,k,f));
    if(k===4)paint(hood,visor);
    for(const l of limbs){
      paint(l.thigh,b=>legs(b,k,f,l.s,false));
      paint(l.calf,b=>legs(b,k,f,l.s,true));
      paint(l.foot,b=>shoes(b,k,f,l.s));
      paint(l.arm,b=>upper(b,k,f,l.s));
      paint(l.forearm,b=>lowerArm(b,k,f,l.s));
      if(l.closed) {
        l.hand.geometry=l.closed;
        if(l.open!==l.closed&&owned.delete(l.open))l.open.dispose();
      }
      paint(l.hand,b=>hand(b,k,f,l.s,false));l.closed=l.hand.geometry;
      l.open=[1,4,6,8].includes(k)?shape(b=>hand(b,k,f,l.s,true)):l.closed;
      owned.add(l.open);
    }
    index=k;palette=i;
  };
}
