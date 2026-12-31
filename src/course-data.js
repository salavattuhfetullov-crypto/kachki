// Distances increase along -Z. Layout and collision windows are identical for
// all clients. No RNG, clocks or DOM reads are needed to reconstruct a route.
export const LENGTHS=[320,380,420,460,505,555,620,700];
export const BASE=[1,2,4,8,15];
export const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
export const worldId=n=>clamp(Math.trunc(Number(n))||0,0,7);
export const W=7, START=12;
export const SIDE=5;
export const STEP_LABELS=[
  ['Аллея граффити','Тяжёлые прессы','Поезда метро','Погоня по крышам','Башня над городом'],
  ['Грузовой причал','Краны над бухтой','Горячая палуба','Полоса препятствий','Рубка авианосца'],
  ['Лианы и корни','Гул водопада','Зеркальные шахты','Мост стража','Лазурные сады'],
  ['Цех сборки','Импульсный контур','Три генератора','Подъёмники','Крыша реактора'],
  ['Блок лабораторий','Разлом карьера','Каскад плотины','Лавовый разгон','Сердце вулкана'],
  ['Двор монастыря','Печати библиотеки','Невесомая улица','Карусель зеркал','Башня времени'],
  ['Радужный мост','Щиты стражи','Молоты кузни','Гроза на стене','Ворота дворца'],
  ['Корни у родника','Внутри ствола','Тропа ветвей','Нити судьбы','Три небесные печати']
];
// deck, second tile, edge, metal, light, power, shadow, trim
export const TINT=[
  [0x73c055,0x86d862,0x32cdff,0x216ce3,0xffe691,0xffae33,0x142954,0xc0eaff],
  [0x4297ad,0x4ea2be,0x56f7fc,0x12507d,0xffdf77,0xff8138,0x0c3450,0xd4faff],
  [0x40a687,0x50c591,0x95ffe0,0x3c4089,0xffd26d,0x80eaf7,0x182a4a,0xe5faff],
  [0x556cb3,0x627dcc,0x6eedff,0x283979,0xb8a5ff,0xc493ff,0x192645,0xd3eafd],
  [0xb26945,0xc67b4e,0xffd465,0x823c2a,0xffdfa7,0xff8032,0x332640,0xffdaa4],
  [0x8673cf,0x9b85d6,0xff9beb,0x4c3b9b,0x87f6ff,0xf376e3,0x22234f,0xe4ccff],
  [0x518ec1,0x63b0d7,0xffdc64,0x314d93,0xffec9c,0x73ebff,0x162a63,0xfff1c7],
  [0x649483,0x72aa99,0xffeba2,0x31615b,0xfdeabe,0x8cfff3,0x172b43,0xfaf3cf]
];
// Each entry is one tangible obstacle. A suffix indicates the lane, not the
// player's colour. Separate approach zones give a view of the next cycle.
const PLAN=[
  [
    'beam beam',
    'press- press+ press',
    'gap gap gap',
    'sweep fence- sweep+ wall',
    'ramp press- guard gate'
  ],[
    'box- box+ sweep gap',
    'cable cable- cable+',
    'jet- jet+ beam sweep',
    'gap press+ shield- gap',
    'cable bolt- guard gate'
  ],[
    'beam sweep+ gap wall',
    'jet+ hop- jet- hop+',
    'mirror- mirror+ mirror',
    'shield- sweep shield+ gap',
    'mirror gap guard gate'
  ],[
    'press- belt+ belt- press+',
    'beam pulse- sweep pulse+',
    'pulse- pulse pulse+',
    'hop+ press- hop- sweep',
    'belt pulse guard gate'
  ],[
    'jet- wall jet+ beam',
    'fly- fly+ fly gap',
    'press+ gap jet- press-',
    'jet- fly jet+ fly+',
    'fly bolt+ guard gate'
  ],[
    'hop- hop+ beam gap',
    'seal- wall seal+ seal',
    'belt- blink belt+ blink',
    'sweep seal- sweep seal+',
    'seal bolt guard gate'
  ],[
    'blink blink blink blink',
    'shield- shield+ sweep shield-',
    'hammer- hammer+ hammer hammer-',
    'bolt- bolt+ bolt bolt-',
    'portal- portal+ guard gate'
  ],[
    'wall hop- gap hop+ sweep',
    'press- seal+ hammer+ seal-',
    'fly+ blink fly- gap blink',
    'bolt+ portal- bolt- portal+',
    'rune- rune rune+ guard gate'
  ]
];
export const SKILLS=new Set(['mirror','seal','pulse','rune','portal']);
export const AERIAL=new Set(['fly','cable']);
export const PITS=new Set(['gap','blink','hop','fly','cable']);
export const STRIKE=new Set(['bolt','jet']);
export const CRUSH=new Set(['press','hammer']);
const cache=new Map();
export function layout(world,length){
  const w=worldId(world);
  const len=Number.isFinite(length)&&length>=250&&length<=1600?length:LENGTHS[w];
  const hit=cache.get(w);
  if(hit?.length===len)return hit;
  const span=len/5, segments=[], all=[], gates=[], flags=[];
  for(let n=0;n<6;n++)flags.push(n===5?len-5:n*span);
  for(let n=0;n<5;n++){
    const a=flags[n],b=flags[n+1],number=5*w+n+1;
    const g={x:0,z:n?-START-a-5:-11,d:n?a+5:-1,stage:number,local:n+1};
    gates.push(g);
    const kinds=PLAN[w][n].split(' ');
    const parts=kinds.map((s,i)=>{
      const type=s.replace(/[+-]/g,''),sign=s.endsWith('-')?-1:s.endsWith('+')?1:0;
      const frac=kinds.length===2?[.35,.72][i]:kinds.length===3?[.29,.55,.80][i]:
        kinds.length===4?[.235,.437,.643,.835][i]:[.185,.345,.51,.698,.855][i];
      const d=a+(b-a)*frac,x=sign*(type==='shield'?2.15:type==='box'?2.25:2.7);
      const width=type==='gap'?(w===0?1.26:1.52):type==='blink'?1.86:
        type==='hop'?4.8:AERIAL.has(type)?Math.min(11,span*.133):type==='ramp'?12:0;
      const item={type,sign,x,d,z:-START-d,delta:width*.5,from:d-width*.5,to:d+width*.5,
        i,id:all.length,n,phase:(w*1.1+n*1.37+i*.87)%3.48};
      all.push(item);
      return item;
    });
    const deck=w===0&&n>=1?[0x608ecc,0x6d9cd6,0x22dcff,0x194eb2,0xffd352,0xf88942,0x192e5a,0xd0eeff]:TINT[w];
    const train=w===0&&n===2,roof=w===0&&n===3,tower=w===0&&n===4;
    // Piecewise linear changes in height form physical slopes. The same knots
    // cut the render mesh so there's no invisible staircase or floating ramp.
    const profile=train?[[a+8,0],[a+13,1.05],[b-9,1.05],[b-4,0]]:
      roof?[[a+7,0],[a+12,1.68],[b-8,1.68],[b-3.5,0]]:
      tower?[[parts[0].from,0],[parts[0].d,2.14],[parts[1].d+2.42,2.14],[parts[2].d-4.1,0]]:[];
    const branch=n===2?{x:-5,width:2.86,start:a+6.84,entry:a+9.32,token:a+10.2,
      exit:Math.min(a+16,parts[0].from-6.57),end:Math.min(a+18.46,parts[0].from-4.11)}:null;
    segments.push({n,number,a,b,g,parts,deck,label:STEP_LABELS[w][n],train,roof,tower,profile,branch});
  }
  const route={w,length:len,span,flags,gates,segments,all};
  cache.set(w,route);return route;
}
export function localAt(r,d){
  return clamp(Math.floor((d+.000001)/r.span),0,4);
}
export function rampHeight(segment,d){
  const pts=segment.profile;
  for(let i=1;i<pts.length;i++){
    const [a,y]=pts[i-1],[b,z]=pts[i];
    if(d>=a&&d<=b)return y+(z-y)*(d-a)/(b-a);
  }
  return 0;
}
export function branchHeight(v,d){
  return .69*clamp(Math.min((d-v.start)/(v.entry-v.start),(v.end-d)/(v.end-v.exit)),0,1);
}
// +Infinity or NaN must never turn a door into a blocking collider.
export function aperture(g,d){
  const u=clamp((17-Math.abs(d-g.d))/12,0,1);
  return 1.65+3.89*u*u*(3-2*u);
}
const cycle=(t,p,period)=>(((t+p)%period)+period)%period;
export function motion(a,t){
  if(a.type==='sweep')return Math.sin(t*1.6+a.phase)*4.08;
  if(a.type==='belt')return Math.sin(t*1.32+a.phase)*(a.sign||1)*3.35;
  if(a.type==='press'||a.type==='hammer'){
    const h=cycle(t,a.phase,a.type==='hammer'?3.18:3.85);
    return clamp(Math.min((h-.98)*1.9,(2.70-h)*2.65),0,1);
  }
  if(a.type==='shield')return Math.cos(t*1.46+a.phase)*1.47+a.sign*1.98;
  if(a.type==='blink'){
    const f=cycle(t,a.phase,4.35);return f<2.32?0:f<3.12?1:2;
  }
  if(STRIKE.has(a.type)){
    const f=cycle(t,a.phase,a.type==='bolt'?4.4:3.84);
    return f<1.46?1:f<(a.type==='bolt'?2.06:2.71)?2:0;
  }
  if(a.type==='guard'){
    const f=cycle(t,a.phase,4.4);return f<1.22?1:f<1.69?2:0;
  }
  return 0;
}
export const climb=(a,d)=>Math.sin(Math.PI*clamp((d-a.from)/(a.to-a.from),0,1))*(a.type==='cable'?2.8:2.2);
export function surface(r,x,d,t=0){
  if(d<0||d>r.length)return 0;
  if(Math.abs(x)>7)return null;
  const segment=r.segments[localAt(r,d)],h=rampHeight(segment,d);
  for(const a of segment.parts){
    if(d<=a.from||d>=a.to||!PITS.has(a.type))continue;
    if(a.type==='gap')return null;
    if(a.type==='hop')return Math.abs(x-a.x)<=2.06?h+.22:null;
    if(a.type==='blink')return motion(a,t)===2?null:h+.04;
    if(AERIAL.has(a.type))return Math.abs(x-a.x)<=2.5?h+climb(a,d):null;
  }
  const v=segment.branch;
  if(v&&d>v.start&&d<v.end&&Math.abs(x-v.x)<=v.width*.5)return h+branchHeight(v,d);
  const idx=clamp(Math.round(d/r.span),0,5);
  if(Math.abs(Math.abs(x)-SIDE)<=1.68&&Math.abs(d-padAt(r,idx))<=1.44)return h+.224;
  return h;
}
export function price(w,n){return BASE[n]*(w+1)}
export const START_LENGTH=1.35;
export const padAt=(r,i)=>i===0?START_LENGTH:r.flags[i];
export const padX=index=>index===0?-SIDE:SIDE;
export const guideNames={
  beam:'Прыгни через жёлтую балку',press:'Обойди пресс или подожди подъёма',gap:'Прыгай у жёлтой кромки',sweep:'Перепрыгни подвижную планку',
  fence:'Обойди ограждение',wall:'Проломи стену или обойди сбоку',box:'Обойди груз',jet:'Жди, пока пар погаснет',
  cable:'Войди под трос — он перенесёт через пролёт',hop:'Держись на подсвеченной опоре',shield:'Обойди движущийся щит',
  blink:'Жёлтый — прыгай, голубой — беги',hammer:'Подожди подъёма молота',bolt:'Гроза! Уйди с отмеченной полосы',
  fly:'Наведи героя на кольца для полёта',belt:'Обойди подвижный груз',seal:'Разбей печать на светлой плите',
  portal:'Перенаправь луч у портала',rune:'Проведи молот через печать',pulse:'Направь волну в генератор',
  mirror:'Отрази диск в зеркало',guard:'Страж • наступи на обе мишени',gate:'Финиш • прыгни или обойди барьер',ramp:'Поднимись на верхнюю площадку'
};

