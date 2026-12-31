// КАЧКИ · the same marks are engraved on the armour and used in the stage bar.
const heroNames = ['Новичок','Струна','Бастион','Пульсар','Вектор','Кремень','Мираж','Громовержец','Владыка рун'];
const marks = [
  '',
  'M4 20L14 10M5 13L4 20L11 19M10 6L17 3L21 7L18 14M14 10L18 6',
  'M12 2L21 6L19 15L12 22L5 15L3 6Z M8 9L12 12L16 9M12 12V17',
  'M2 12H5L8 5L12 20L16 4L19 12H22',
  'M3 19L12 3L21 19L12 14Z M12 14V21',
  'M3 9L8 4H16L21 9L17 20H7Z M3 9L12 12L21 9M12 12L15 5M12 12L10 20',
  'M12 4Q4 1 3 12Q3 19 8 20L14 10M12 20Q20 23 21 12Q21 5 16 4L10 14',
  'M4 6L7 3H17L20 6V12L16 10H8L4 12Z M12 10V21M9 21H15',
  'M12 2L17 7L12 12L7 7Z M12 12V22M3 9L6 15L12 18L18 15L21 9'
];
const heroSize = (v,base) => {
  const x = typeof v === 'string' ? Number(v) : v;
  return Number.isFinite(x) && x > 0 ? x : base;
};
const heroKey = id => typeof id === 'string' && /^[0-8]$/.test(id) ? +id : id;
const heroSvg = (s,v,label,content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${v} ${v}" role="img" aria-label="${label}" focusable="false" fill="none" stroke="none" stroke-linejoin="round" stroke-linecap="round">${content}</svg>`;

export function runeIcon(id, size = 24) {
  const k = heroKey(id);
  if (!Number.isInteger(k) || k < 1 || k > 8) return '';
  return heroSvg(heroSize(size,24),24,'Руна · '+heroNames[k],
    `<path d="${marks[k]}" stroke="currentColor" stroke-width="2.35"/>`);
}

const portraits = (() => {
  const ink='#07132f', ice='#eaffff', sun='#fff4a8';
  const p=(c,d)=>`<path d="${d}" fill="${c}"/>`;
  const l=(c,w,d)=>`<path d="${d}" stroke="${c}" stroke-width="${w}"/>`;
  const slab=(c,d,faces='',w=3.6)=>p(c,d)+faces+l(ink,w,d);
  const g=(t,body)=>`<g transform="${t}">${body}</g>`;
  const pair=body=>body+g('translate(96 0) scale(-1 1)',body);
  const dot=(c,x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const flash=(x,y,n,c=ice)=>g(`translate(${x} ${y}) scale(${n})`,p(c,'M0 -9L2 -2L8 0L2 2L0 9L-2 2L-8 0L-2 -2Z'));
  const glyph=(n,c,x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,l(c,2.7,marks[n]));
  const suit=(base,shade,rim,mark,metal=false)=>
    slab(base,'M4 83L9 70L26 62L34 60H62L70 62L87 70L92 83L76 90L48 94L20 90Z',
      p(shade,'M4 83L25 76L47 82L69 74L90 77L92 83L76 90L48 94L20 90Z')+
      pair(p(rim,'M7 79L10 70L29 62L25 69Z')+p(ink,'M16 88L25 75L23 90Z')))+
    (metal?pair(slab(shade,'M4 78L8 64L24 57L33 70L22 84L6 85Z',
      p(base,'M5 77L9 65L24 58L27 64L19 76Z')+p(rim,'M8 73L10 66L24 59L20 66Z'),3.2)):'')+
    slab(ink,'M24 64L48 70L72 64L66 78L48 93L30 78Z',pair(p(base,'M26 66L44 77L47 90L32 78Z')),2.5)+
    (mark?glyph(mark,rim,39.6,74.5,.7):'');
  const face=(skin,shadow,light)=>
    pair(slab(shadow,'M22 39L15 41L17 54L26 57Z',p(skin,'M17 43L23 43L23 51Z'),3))+
    slab(skin,'M21 27Q21 19 30 18H65Q74 19 75 29L73 56Q72 64 62 68L51 73H43L29 66Q23 63 22 56Z',
      p(shadow,'M22 27L74 28L73 56L67 65L50 73H43L26 64L39 66L57 62L65 56L67 37L24 38Z')+
      p(light,'M24 38L29 36L29 52L24 49Z')+p(shadow,'M48 44L53 54L46 55Z'));
  const eyes=(iris=ink)=>pair(
    slab(iris,'M31 40L42 44L40 53L34 54L31 51Z',dot(ice,35,45,1.8),1.6)+
    p(ink,'M27 33L44 39L43 44L28 39Z'));
  const grin=slab('#fffdf2','M37 58L60 56Q56 65 45 63Z','',2.4);
  const visor=(rim,c)=>pair(
    p(ink,'M23 35L46 42V55L31 52Z')+
    p(c,'M27 39L44 44V51L33 48Z')+p(rim,'M32 42L43 45V48L36 46Z'));
  const cable=(d,c)=>l(ink,8,d)+l(c,4.4,d)+l('#f4ffff',1.25,d);
  const hammer=(c,h)=>g('translate(1 -1) rotate(-21 23 31)',
    slab('#26345e','M18 22H27V76H18Z',l(c,3,'M21 29V69'),3)+
    slab(c,'M8 11L13 7H33L39 13V27L33 32H12L7 27Z',
      p('#203463','M10 24H36L33 31H13Z')+p(h,'M9 13L14 9H33L37 14H16L10 18Z')+
      p(ink,'M17 10H29L26 29H20Z')+p(h,'M19 18L23 13L27 18L23 23Z'),3.3));

  const rookie = suit('#217afa','#1441ae','#72e9ff',0)+
    slab('#f39a5b','M33 59H63L61 75L49 85L35 75Z',p('#b95435','M34 61L63 61L61 71L45 77L35 71Z'),3)+
    pair(p(ice,'M22 65L30 62L34 76L27 71Z'))+
    face('#ffb976','#db6b3f','#ffe4a0')+eyes()+grin+
    slab('#53283b','M19 42L12 26L21 27L16 14L32 18L31 5L46 12L57 3L64 14L75 11L72 22L83 21L75 42L66 32L29 33Z',
      p('#9e4735','M16 15L34 19L31 6L49 15L57 4L63 16L74 12L66 26L32 27Z')+
      p('#f78a45','M35 10L45 16L42 22ZM50 15L57 5L60 12L54 20Z'))+
    slab('#1666ef','M19 27Q47 20 77 27L76 37Q48 31 20 37Z',
      p('#4ecfff','M21 28Q50 22 74 28L73 31Q50 27 21 32Z'),3)+
    p('#ffdf26','M48 25H55L49 29H53L43 37L46 31H42Z');

  const string = cable('M22 72C-6 55 6 13 40 22M74 67C92 55 96 37 78 28','#34ffeb')+
    suit('#01bea9','#046580','#9efffd',1)+
    slab('#087886','M38 26L27 15L38 4L55 3L65 13L56 25Z',
      p('#73ffec','M32 14L40 6L55 5L45 11L40 19Z'))+
    face('#c97a50','#85384a','#ffc88f')+
    slab('#053150','M19 37L14 22L31 24L28 15L53 17L72 12L80 26L73 40L63 32L44 37L30 33Z',
      p('#09e0c3','M15 22L33 25L30 15L50 21L71 13L62 25L36 30Z')+
      p('#a7fff5','M38 20L51 23L67 16L58 23L46 25Z'))+
    slab('#053952','M20 35L48 39L76 35L73 51L58 56L48 50L37 56L22 51Z',
      visor(ice,'#14fddd'),3)+
    slab('#01988c','M21 51L47 56L74 51L70 66L48 76L26 65Z',
      p('#014b66','M47 57L73 52L69 65L47 75Z')+l('#6cfff0',3,'M28 57L43 61L47 68'),3)+
    cable('M22 45Q8 53 20 70L32 80','#27fbea')+
    dot('#f6ffe9',21,45,4);

  const bastion=suit('#1967ff','#112c78','#9bebff',2,true)+
    slab('#246af4','M17 30L23 17L40 11H57L73 17L79 30L75 58L59 70L48 75L37 70L21 58Z',
      p('#103787','M48 13L72 18L79 30L75 58L48 74Z')+
      p('#74cfff','M19 31L24 18L40 12L38 20L28 24L24 34Z'))+
    slab('#172851','M16 34L29 30L48 35L67 30L80 34L73 52L48 60L23 52Z',
      pair(p('#50d9ff','M22 36L46 41V49L29 46Z')+p(ice,'M29 39L43 42V45L33 43Z')))+
    slab('#4baaff','M34 8L43 6L44 14H52L53 6L62 8L60 24L48 36L36 24Z',
      p('#123abb','M48 16L60 10V24L48 35Z')+p('#d8fbff','M37 9H41V19L48 23L41 23Z'),3.2)+
    slab('#287afa','M22 49L36 53L48 46L60 53L74 49L70 64L48 77L26 64Z',
      p('#122a70','M48 47L60 54L73 50L69 63L48 76Z')+pair(l('#75c8ff',2.6,'M31 58L40 64')))+
    p('#ffc435','M48 50L53 56L48 71L43 56Z');

  const pulsar=pair(l('#9b52ff',4,'M13 16Q-2 33 11 54')+l('#f1a7ff',2.4,'M20 19Q7 32 17 45'))+
    suit('#8f43fc','#471bad','#ffd6ff',3)+
    face('#985337','#632343','#e99368')+
    slab('#361662','M18 35L15 21L21 14L30 14L35 7L47 9L55 4L68 9L70 15L78 21L77 34L63 31L47 35L33 30Z',
      p('#8942dd','M18 24L23 16H31L36 9L46 12L55 6L67 10L70 19L57 16L46 24L37 19L31 25Z')+
      p('#da89ff','M51 12L56 7L65 10L60 13Z'))+
    pair(slab('#9659ff','M21 33L13 35L11 50L18 57H25V35Z',l('#ffb7ff',3,'M16 39L15 47'),3))+
    slab('#251044','M20 35H76L73 52L63 55L47 51L33 55L23 52Z',
      l('#aa51ff',6,'M25 44H36L41 38L48 50L55 38L60 44H71')+
      l('#fff4ff',2.7,'M25 44H36L41 38L48 50L55 38L60 44H71'),3)+grin;

  const vector=pair(p('#ff7222','M5 56L13 18L18 39Z')+p('#ffde72','M10 57L16 39L16 53Z'))+
    suit('#ff7b13','#b83820','#fff3b7',4,true)+
    face('#ffb169','#de6936','#ffe5ab')+grin+
    slab('#ff7710','M18 33L21 18L35 7L55 5L72 15L79 31L72 42L60 31L30 34L21 45Z',
      p('#feac25','M22 26L27 16L46 6L67 13L55 21L35 21Z')+
      p(ice,'M34 10L48 6L42 28L31 28Z')+p('#b33423','M55 8L72 17L78 33L64 29Z'))+
    pair(slab('#ffb124','M23 35L8 29L13 43L24 50Z',p('#fffada','M11 33L21 36L21 41Z'),3))+
    slab('#112a55','M18 31L34 26L48 30L62 26L78 31L73 50L58 54L48 47L38 54L23 50Z',
      pair(p('#0f8ac3','M23 34L34 30L44 34L39 47L28 46Z')+
      p('#70faff','M23 34L35 30L29 45L26 43ZM36 44L41 33L44 34L39 44Z')));

  const flint=suit('#24c672','#146253','#dcff7a',5,true)+
    slab('#176152','M18 24L31 15L34 9L48 15L60 4L70 19L79 24L75 58L63 70L41 75L20 60L15 39Z',
      p('#30b465','M17 28L34 12L47 19L60 5L70 21L49 40L28 34L20 44Z')+
      p('#8fea55','M18 29L34 11L29 23L40 28ZM48 18L59 6L58 20L44 32Z')+
      p('#053944','M57 30L74 22L76 54L60 70L43 72L50 51Z')+
      p('#afff61','M66 21L56 39L64 36L54 49L58 40L51 43Z'))+
    visor('#fffbd4','#afff27')+
    slab('#298760','M21 50L35 53L49 49L66 54L74 50L69 65L58 75L37 74L24 63Z',
      p('#164841','M43 57L73 51L68 65L57 74H48Z')+
      p('#72db69','M23 53L39 57L32 61L37 70L26 63Z')+
      l(ink,4,'M36 60L50 57L61 60'),3.3)+
    pair(slab('#36a964','M5 78L9 57L23 53L31 68L20 82Z',
      p('#b5ff84','M7 70L10 58L22 54L17 63Z')+p('#145047','M17 64L23 56L30 68L21 79Z'),3));

  const mirage=pair(l('#ad168a',8,'M16 68C-4 44 14 8 33 12')+l('#ff86fc',3,'M16 68C-4 44 14 8 33 12'))+
    suit('#e221a6','#670a72','#ffcbff',6)+
    slab('#a20e83','M14 60L18 26L33 11L56 4L75 23L82 57L71 71L47 76L23 70Z',
      p('#ff359d','M16 52L20 26L34 12L55 6L47 19L33 26Z')+
      p('#5a0d68','M55 7L73 23L81 55L60 49Z')+l('#ffaddc',3,'M24 28L36 15L45 12'))+
    slab('#170e3b','M22 43L34 28L49 20L68 32L74 48L64 64L49 72L30 63Z',
      pair(p('#ff6bfd','M27 40L43 44L40 51L33 49Z')+p(ice,'M31 42L41 45L38 48Z'))+
      p('#792592','M47 53L67 51L54 61L49 68Z')+p('#ff68cc','M48 23L58 29L48 41L51 31Z'))+
    slab('#cc2299','M15 55L44 64L73 52L83 66L51 80L18 70Z',
      p('#680e70','M18 60L45 69L76 57L80 65L49 78L19 69Z')+l('#ff87ec',2.7,'M53 64L68 58'),3)+flash(81,22,.86);

  const thunder=hammer('#2085dd',ice)+p('#7cfaff','M83 11L66 33H77L71 51L92 22H82Z')+
    suit('#1ca8ee','#144ca9','#e8ffff',7,true)+face('#ac613a','#71314a','#f7a460')+
    slab('#2773bc','M21 36L17 18L29 24L25 9L40 16L49 3L55 14L72 6L68 22L81 17L74 39L62 29L45 34L32 29Z',
      p('#8af8ff','M21 25L19 19L34 26L28 11L44 22L49 6L54 20L70 9L62 27L48 32L36 25Z')+
      p(ice,'M28 12L44 21L49 6L51 19L47 26L40 24ZM55 20L70 9L62 21Z'))+
    eyes('#b8ffff')+
    slab('#104790','M20 48L32 56L45 57L56 54L68 56L75 48L71 66L57 72L48 76L25 67Z',
      p('#1eaaff','M24 52L36 61L48 65L42 73L27 65Z')+p('#83faff','M66 57L57 63L63 62L52 73L56 65L50 67Z')+
      l(ink,3.8,'M39 61L48 59L56 61'),3);

  const lord =
    `<circle cx="48" cy="43" r="39" stroke="#fdac23" stroke-width="3"/><circle cx="48" cy="43" r="35" stroke="#fff4ba" stroke-width="2" stroke-dasharray="4 8"/>`+
    hammer('#fcad22',ice)+suit('#eeba58','#454169','#fffde8',8,true)+
    slab('#29254a','M20 30L33 15H63L76 30L71 59L48 76L25 59Z',
      p('#504979','M23 30L47 35V72L27 58Z')+visor(ice,'#ffde5c')+
      pair(p('#ffda68','M24 50L35 54L44 69L30 60Z')+p(ice,'M27 51L35 54L38 60Z')))+
    slab('#ef9b27','M18 14L37 24L48 3L59 24L78 14L73 37L61 32L48 42L35 32L23 37Z',
      p('#ffe892','M18 15L37 25L48 4L59 24L78 15L71 28L60 27L48 38L34 28L24 31Z')+
      p(ice,'M21 17L37 24L48 4L44 22L37 30ZM55 19L59 24L75 16L61 30Z')+
      slab('#894b2e','M48 14L55 24L48 34L41 24Z',p('#fffce9','M48 17L52 24L48 30L45 24Z'),2.6),3.2)+
    p(sun,'M48 44L53 55L48 66L43 55Z')+
    pair(slab('#dda232','M5 55L29 69L30 81L12 74Z',p(ice,'M7 57L27 69L24 73Z'),3))+
    pair(flash(11,38,.85,sun))+flash(78,9,.8);
  return [rookie,string,bastion,pulsar,vector,flint,mirage,thunder,lord];
})();

export function heroIcon(id, size = 64) {
  const k=heroKey(id);
  if (!Number.isInteger(k) || k<0 || k>8) return '';
  return heroSvg(heroSize(size,64),96,heroNames[k],`<g transform="translate(1.5 1.5) scale(.96875)">${portraits[k]}</g>`);
}
