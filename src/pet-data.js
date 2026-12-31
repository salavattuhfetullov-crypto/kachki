// The numeric species key is shared by the save format, the room and the renderer.
export const PET_RANKS = ["Обычный","Необычный","Редкий","Эпический","Легендарный","Мифический"];
export const PET_WORLDS = ['Мегаполис','Военный порт','Ваканда','Город технологий','Гамма-пустошь','Зеркальный город','Асгард','Иггдрасиль'];
export const RANK_COLORS = ['#9de9ed','#9ce889','#68caff','#d9a1ff','#ffcf59','#ff8eb9'];
const STRENGTH = [20,35,55,80,120,160];
// Name, silhouette, rank, coat. The active codes 65..112 mean a radiant form.
const types = [null,
  ['Искра','Щенок',0,'#ffb34e'], // 1
  ['Медь','Лисёнок',1,'#ff8054'], // 2
  ['Скала','Голем',2,'#85d5ff'], // 3
  ['Фитиль','Дракон',4,'#fd676f'], // 4
  ['Блик','Кот',0,'#c89af8'], // 5
  ['Жужа','Пчела',0,'#ffd44e'], // 6
  ['Луна','Сова',1,'#9bafff'], // 7
  ['Прыг','Заяц',1,'#ffabc9'], // 8
  ['Риф','Акула',2,'#5edaff'], // 9
  ['Панцирь','Черепаха',1,'#72dfad'], // 10
  ['Север','Волк',2,'#a4bfdc'], // 11
  ['Заря','Феникс',3,'#ff9042'], // 12
  ['Знак','Рунный ворон',5,'#c19aff'], // 13
  ['Пик','Мышонок',0,'#f8b1ce'], // 14
  ['Шум','Голубь',1,'#70c6cb'], // 15
  ['Плут','Енот',2,'#9faee5'], // 16
  ['Вольт','Летучая мышь',3,'#9678fc'], // 17
  ['Гудок','Бык',4,'#ffbd69'], // 18
  ['Клёш','Краб',0,'#ff765a'], // 19
  ['Буй','Тюлень',1,'#a3ddff'], // 20
  ['Маяк','Рыба-фонарь',3,'#62f9df'], // 21
  ['Шторм','Скат',4,'#538dff'], // 22
  ['Лист','Хамелеон',0,'#93e56f'], // 23
  ['Манго','Тукан',1,'#ff9834'], // 24
  ['Шип','Носорог',2,'#a6cde2'], // 25
  ['Тень','Ягуар',3,'#ffd16a'], // 26
  ['Карат','Жук-олень',4,'#65e4bd'], // 27
  ['Диск','Робот',1,'#8bdfff'], // 28
  ['Ток','Электроугорь',2,'#c4f857'], // 29
  ['Пульс','Киберзаяц',3,'#ff8bdf'], // 30
  ['Спутник','Дрон',4,'#89eeff'], // 31
  ['Турбо','Сокол',5,'#faa155'], // 32
  ['Дюна','Броненосец',1,'#e7b171'], // 33
  ['Лава','Саламандра',2,'#fd7546'], // 34
  ['Разлом','Скорпион',3,'#9de768'], // 35
  ['Гейзер','Мамонт',4,'#f69458'], // 36
  ['Муар','Мотылёк',1,'#eab3ff'], // 37
  ['Грань','Кристальный ёж',2,'#8ae5ff'], // 38
  ['Зенит','Песочный кот',3,'#e6b278'], // 39
  ['Ореол','Нарвал',4,'#8c83ee'], // 40
  ['Облако','Крылатый баран',2,'#ffe7a4'], // 41
  ['Призма','Радужный волк',3,'#75faff'], // 42
  ['Дозор','Ворон тайников',4,'#f5c46e'], // 43
  ['Крона','Лесной олень',2,'#69df9a'], // 44
  ['Пыльца','Светлячок',2,'#e1ff76'], // 45
  ['Астра','Звёздный кит',3,'#8fadff'], // 46
  ['Век','Древень',4,'#b3e493'], // 47
  ['Вьюга','Небесный змей',5,'#f9ecdb'], // 48
];
const money = {2:10,5:5,6:6,7:6,9:7,12:10,13:8,19:5,24:6,30:7,38:6,41:8};
const accuracy = {3:15,6:6,7:10,8:4,10:12,11:10,12:6,13:12,20:5,25:10,31:9,35:8,42:6};
export const isSpecies = k => Number.isInteger(k) && k >= 1 && k <= 48;
export const petCode = pet => isSpecies(pet?.species) ? pet.species + (pet.shiny === true ? 64 : 0) : 0;
export const isPetCode = code => isSpecies(code) || (Number.isInteger(code) && isSpecies(code-64));

export const PET_CATALOG = Object.freeze(Array.from({length:113}, (_,code) => {
  if (!isPetCode(code)) return null;
  const shiny=code>64, species=shiny?code-64:code;
  const [name,type,rank,color]=types[species];
  const points=STRENGTH[rank]*(shiny?2:1);
  const extra=x=>Math.round((x[species]||0)*(shiny?1.6:1));
  return Object.freeze({code,species,name,type,rank,rarity:PET_RANKS[rank],shiny,color,
    points,bonus:(100+points)/100,money:extra(money),precision:extra(accuracy),save:species===4});
}));

export function petInfo(pet) {
  const code=typeof pet==='number'?pet:petCode(pet);
  return isPetCode(code)?PET_CATALOG[code]:null;
}

export const START_EGG = Object.freeze({index:-1,world:0,name:'Первый друг',currency:'free',price:0,odds:[[1,100]]});
// One row per world: affordable, trophy and challenge eggs. Weights are percentages.
const groups = [
  [
    ['Дворовое',60,[[1,26],[5,24],[14,20],[6,14],[15,11],[16,4],[17,1]]],
    ['Неоновое',7,[[2,35],[8,30],[16,18],[3,12],[17,4],[12,1]]],
    ['Грозовое',1,[[15,45],[16,26],[3,17],[17,9],[18,3]]]
  ],[
    ['Морское',160,[[19,41],[10,25],[20,23],[9,9],[21,2]]],
    ['Стальное',12,[[20,35],[10,25],[3,21],[9,13],[21,5],[22,1]]],
    ['Адмиральское',1,[[10,31],[9,32],[3,20],[21,12],[22,5]]]
  ],[
    ['Лесное',320,[[23,34],[6,22],[7,19],[24,12],[25,11],[26,2]]],
    ['Вибраниумное',18,[[24,32],[7,22],[25,26],[11,12],[26,7],[27,1]]],
    ['Королевское',1,[[7,27],[25,29],[11,22],[26,16],[27,6]]]
  ],[
    ['Плазменное',580,[[14,23],[5,21],[28,29],[29,18],[16,6],[30,3]]],
    ['Реакторное',25,[[28,37],[29,29],[3,20],[30,11],[31,2],[32,1]]],
    ['Орбитальное',1,[[28,23],[29,28],[9,21],[30,20],[31,6],[32,2]]]
  ],[
    ['Каменное',920,[[19,24],[23,19],[33,28],[3,15],[34,10],[35,4]]],
    ['Гамма',34,[[33,35],[34,24],[25,20],[35,14],[12,5],[36,2]]],
    ['Вулканическое',1,[[33,20],[34,24],[3,22],[35,17],[12,10],[36,5],[4,2]]]
  ],[
    ['Зеркальное',1380,[[14,23],[8,22],[37,25],[38,16],[29,10],[39,4]]],
    ['Астральное',46,[[37,27],[7,11],[38,28],[11,13],[39,14],[40,5],[4,2]]],
    ['Временное',1,[[37,18],[38,32],[34,14],[39,22],[40,9],[4,5]]]
  ],[
    ['Золотое',1960,[[5,18],[15,18],[33,21],[41,24],[11,13],[42,6]]],
    ['Радужное',60,[[20,17],[28,15],[41,30],[11,13],[42,18],[12,5],[43,2]]],
    ['Яйцо Всеотца',1,[[41,32],[11,21],[42,22],[12,10],[43,12],[4,3]]]
  ],[
    ['Корневое',2700,[[23,17],[37,21],[8,14],[44,23],[45,17],[46,8]]],
    ['Звёздное',80,[[37,24],[45,25],[44,18],[46,19],[42,8],[47,5],[48,1]]],
    ['Яйцо вечной руны',1,[[44,23],[45,23],[46,22],[12,9],[47,13],[4,6],[48,4]]]
  ]
];
export const PET_EGGS=Object.freeze(groups.flatMap((rows,world)=>rows.map(([name,price,odds],i)=>
  Object.freeze({index:3*world+i,world,name,price,currency:['coins','trophies','trial'][i],
    odds:Object.freeze(odds.map(pair=>Object.freeze(pair)))})
)));
export const EGG_AT = index=>index===-1?START_EGG:Number.isInteger(index)?PET_EGGS[index]:undefined;

// Guaranteed rolls use the exact same integer distribution as the percentages in the UI.
// Largest remainders avoid 99% or 101% when several rare species qualify.
function high(egg) {
  const eligible=egg.odds.filter(([s])=>types[s][2]>=3);
  const total=eligible.reduce((n,[,weight])=>n+weight,0);
  const a=eligible.map(([id,n])=>[id,Math.floor(n*100/total),(n*100)%total]);
  const missing=100-a.reduce((n,v)=>n+v[1],0);
  for (const pair of a.slice().sort((x,y)=>y[2]-x[2]).slice(0,missing)) pair[1]++;
  return Object.freeze(a.map(([id,n])=>Object.freeze([id,n])));
}
const guaranteed=PET_EGGS.map(high);
export function eggOdds(index,dry=0) {
  const egg=EGG_AT(index);
  if (!egg) return [];
  return index>=0 && dry>=19 ? guaranteed[index] : egg.odds;
}
