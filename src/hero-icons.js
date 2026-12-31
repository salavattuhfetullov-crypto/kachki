// КАЧКИ · the same marks are engraved on the armour and used in the stage bar.
const heroNames = ['Новичок','Человек-паук','Капитан Америка','Чёрная Пантера','Железный человек','Халк','Доктор Стрэндж','Тор','Король Рун Тор'];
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
  // Paint from back to front. Keep the high-contrast shapes legible at 22 px.
  const steel='#98bee3', red='#ef1934', wine='#9f102d', blue='#1875ec', gold='#ffc440';
  const skin='#ffbf88', warm='#cb643d', hair='#442337';
  const star='M0 -10L2.7 -3L10 -3L4.1 1.8L6.2 9L0 5L-6.2 9L-4.1 1.8L-10 -3L-2.7 -3Z';
  const chest=(color,shade,rim)=>slab(color,
    'M4 82L9 68Q22 61 33 60H63Q74 61 87 68L92 82L70 90L48 94L26 90Z',
    pair(p(shade,'M4 82L9 73L23 80L44 79L48 94L25 90Z')+
      p(rim,'M9 74L11 68L29 62L24 68Z')+p(ink,'M19 87L23 74L25 89Z')));
  const disc=(x,y,n=1)=>g(`translate(${x} ${y}) scale(${n})`,dot(ink,0,0,11)+
    dot(steel,0,0,8.8)+p('#5179a6','M-8 3Q4 6 8 -3Q9 5 2 8Q-4 10 -8 3Z')+
    p(ice,'M-8 1Q-7 -10 5 -7L0 -4L-4 -1Z')+dot(ice,4,4,1.3));
  const jaw=slab(skin,'M22 30L26 58L36 68L45 72H55L70 61L74 34L56 23Z',
    p(warm,'M23 30H73L70 59L55 72L40 69L58 63L64 54L65 39L25 46Z')+
    p('#ffe4b2','M25 42L30 44L32 54L27 51Z')+p(warm,'M48 43L53 54L46 55Z'));
  const stare=pair(p(ink,'M26 35L44 40V45L28 40Z')+
    p(ice,'M29 42L42 46L41 50L33 49Z')+dot(ink,37.5,46.6,3));
  const cape=pair(slab(red,'M6 80L6 55Q10 47 28 53L40 69L20 89Z',
    p(wine,'M7 68L17 56L20 65L21 82L15 74L12 83L7 80Z')+
    p('#ff8c56','M8 62L8 54L19 51L14 56Z'),3));
  const armor=chest('#31497c','#111d3e','#87bce2')+pair(disc(24,75,.93));
  const rookie =
    pair(slab('#79d62a','M24 77H48V92H24Z',p('#359337','M24 86L48 82V92H24Z'),3))+
    pair(slab('#ffd430','M5 64L14 58L24 61L22 82L13 85L4 81Z',
      p('#ff9c12','M5 77L20 72L22 82L12 85L4 81Z')+p(sun,'M7 73V65L14 60L16 65Z'),3.5))+
    slab(blue,'M21 57L31 54H65L75 57V82H21Z',
      p('#123abb','M21 75L53 72L68 62L74 60V82H21Z')+p('#62d6ff','M23 59H35L25 75Z'))+
    slab('#ffda27','M20 17Q20 5 48 5Q76 5 76 17V52Q76 64 48 64Q20 64 20 52Z',
      p('#ffab0c','M21 47Q35 55 58 51Q72 49 69 11L76 15V53Q76 65 48 64Q20 64 21 47Z')+
      p('#fff886','M24 26V15Q29 7 55 9L38 13Q29 13 24 26Z')+
      pair(l(ink,6,'M36 28V33'))+l(ink,4.4,'M34 41C39 52 57 52 62 41'));

  const spider = chest(blue,'#173792','#88ddff')+
    slab(red,'M12 67L34 57H62L84 67L73 76L66 74L60 91L48 93L36 91L30 74L23 76Z',
      pair(p(wine,'M16 66L30 69L39 84L48 93L36 91L30 74L23 76Z'))+
      pair(l(ink,1.9,'M47 81L39 78L37 74M47 81L40 82L38 86M46 83L43 87V89'))+
      dot(ink,48,82,3.8),3)+
    slab('#ed202d','M19 32C19 14 30 4 48 4S77 14 77 32L74 50Q69 61 57 70Q48 76 39 70Q27 61 22 50Z',
      p(wine,'M54 5Q71 9 77 27L74 50L59 69L48 73L35 67L28 58L43 62Q65 58 65 28Z')+
      p('#ff704f','M23 29Q23 11 46 7L31 19L27 34Z')+
      l('#600e29',1.45,'M48 5V72M35 7L48 42L61 7M23 18L48 42L73 18M22 49L48 42L74 49M31 61L48 42L65 61M40 69L48 42L56 69')+
      pair(l('#600e29',1.4,'M48 16Q41 13 38 15Q31 12 28 13M48 27Q44 23 41 24Q35 21 31 25L22 23M48 35Q40 31 37 32M48 54L42 50L35 51M48 63L42 59L36 56L28 55'))+
      pair(slab(ice,'M24 27L44 42Q43 53 35 53Q25 51 24 27Z',
        p('#9edbff','M26 35L37 48L43 45Q40 56 33 51Z'),4.1)),4);

  const captain = chest('#136bcd','#103076','#66c8ff')+
    pair(p('#723625','M18 65L25 62L33 89L25 88Z')+l('#be764e',2.2,'M20 67L27 83'))+
    g('translate(50 82) scale(1.05)',p(ice,star))+jaw+
    l(ink,2.7,'M39 59Q49 63 55 58')+
    slab('#1754a3','M19 38L21 21Q24 4 48 4Q72 4 75 21L77 38L73 53L65 58L60 49L49 53L36 49L31 58L23 53Z',
      p('#0d3168','M60 6Q76 10 77 38L73 53L65 58L60 49L49 53L36 49L31 58L23 53L21 35L34 34L46 39L62 32L68 25Z')+
      p('#388eef','M23 26Q25 6 53 7L40 12L33 31Z')+
      l('#91e7ff',2.5,'M26 21Q29 11 41 10')+
      l(ice,4.5,'M40 29L47 13H49L56 29M43 24H53')+
      pair(p(ink,'M23 32L45 37V47L29 46Z')+p(ice,'M27 36L42 39V44L32 43Z')+dot(ink,37,40,3))+
      p('#4396ed','M48 35L54 49L48 51Z'))+
    g('translate(22 72) rotate(-23) scale(.92 1)',
      dot(ink,0,0,22.7)+dot(red,0,0,19.5)+dot(ice,0,0,15.2)+dot('#da0e28',0,0,11.8)+
      dot('#145cac',0,0,8.8)+g('scale(.8)',p(ice,star))+p('#ffffff','M-18 0Q-16 -17 0 -18L-11 -11Z'));

  const panther = chest('#203159','#131a36','#98c6ea')+
    pair(p('#9746f6','M9 79L25 70L15 80L22 81L20 85Z')+
      slab(steel,'M22 66L31 73L28 83Z',p(ice,'M23 68L28 74L27 77Z'),1.8)+
      slab(steel,'M32 73L42 77L37 89Z',p(ice,'M34 75L40 78L37 82Z'),1.8))+
    p(ice,'M43 78H53L48 92Z')+
    slab('#15223f','M18 30L18 6L34 14L48 10L62 14L78 6V30L75 53L60 70L48 76L36 70L21 53Z',
      p('#2e4361','M19 7L34 15L48 11L61 14L44 20L30 36L20 30Z')+
      p('#334775','M62 15L77 7L75 35L69 25L57 39L51 44Z')+
      pair(p(ink,'M22 13L31 18L23 25ZM24 30L46 39V50L31 47Z')+
        p('#bda4ff','M26 35L44 41L42 46L32 44Z')+p(ice,'M29 36L43 41L35 42Z')+
        p(steel,'M20 10L34 15L25 17ZM23 45L33 52L46 53L37 56L32 56Z')+
        p('#819dca','M22 24L35 17L46 35L34 21Z')+
        l('#a369ff',2.3,'M25 52L34 62L37 59L44 69'))+
      p(ink,'M48 23L54 48L48 56L42 48Z')+p(steel,'M43 48H53L48 52Z')+
      p('#43567b','M40 60L48 56L56 60L48 69Z')+p(ink,'M42 61L48 59L54 61Z'),4);

  const iron = chest(red,'#801032','#ff9371')+
    pair(slab('#c9182b','M4 77L7 65L23 58L32 66L22 83L6 84Z',
      p('#ff5144','M8 68L23 60L28 65L6 75Z')+l(gold,2.6,'M9 69L19 64'),3))+
    dot(ink,48,81,12)+dot('#00cfff',48,81,9)+dot(ice,48,81,6.6)+
    slab('#e31827','M19 23L28 9L39 5H57L68 9L77 23L74 53L62 68L55 73H41L34 68L22 53Z',
      p(wine,'M59 6L68 9L77 23L74 53L62 68L55 73H41L34 68L22 53L20 39L36 57L57 61L68 32Z')+
      p('#ff8d6a','M24 22L30 10L43 7L37 12L28 24Z')+l('#ff733e',2,'M42 10H54'))+
    slab(gold,'M25 24L35 13L40 25H56L61 13L71 24L68 47L62 53L59 65L51 69H44L37 65L34 53L28 47Z',
      p('#d3751b','M63 16L70 24L68 47L62 53L59 65L52 69H44L38 65L57 57L55 53L63 47L60 38Z')+
      p(sun,'M26 25L34 16L36 24L31 35L47 39L27 37ZM33 45L46 50L37 53Z')+
      pair(p(ink,'M26 34L46 39V48L30 44Z')+p('#4ff6ff','M29 37L44 40V45L32 42Z')+
        p(ice,'M30 37L44 40V43L34 41Z'))+
      l(ink,2.9,'M36 61L41 57H55L60 61')+l(sun,2,'M43 61H51'),2.8)+flash(65,13,.75);

  const hulk =
    slab('#4bab43','M3 79L5 65Q9 51 24 48H72Q87 51 91 65L93 79L77 88L48 94L19 88Z',
      pair(p('#23753a','M4 74L19 67L25 77L24 87L19 88L3 79Z')+
        p('#9cde45','M7 68Q12 50 23 54L28 63L16 60ZM25 71L43 81L29 78Z')+
        p('#215638','M8 80L16 83L21 80L25 86L42 85L48 94L19 88Z'))+
      l(ink,3,'M48 82V92M14 78Q26 74 28 82M82 78Q70 74 68 82'))+
    pair(slab('#63ae37','M18 37L10 38L13 52L22 56Z','',3))+
    slab('#7fd042','M16 28L24 15H72L80 28L76 59L62 76L47 79L32 75L20 59Z',
      p('#38833b','M16 28L24 15H72L80 28L76 59L62 76L47 79L32 75L25 66L41 72L55 70L66 59L68 34L56 31L44 36L29 31L18 44Z')+
      p('#b5ef61','M21 36L42 40L28 41L20 51ZM32 30L36 24L45 31L52 26L56 31L44 34Z')+
      pair(p('#2b6f38','M21 44L41 45L37 53L32 54L34 50L26 49Z')+
        p(ink,'M20 31L45 39V46L29 42L24 38Z')+
        p(sun,'M27 41L42 45L39 49L30 47Z')+dot(ink,36,45.3,2.7))+
      p('#285d33','M48 45L56 54L49 56L40 53L47 52Z')+
      slab('#fff9cf','M31 64L35 58L60 57L65 64L53 63L44 63Z',
        l('#a08546',1.2,'M42 59V62M53 59V62'),2.7)+l('#3f883a',2.4,'M42 68L54 67'))+
    slab('#101f29','M15 38L10 21L18 23L15 10L32 13L35 4L46 10L58 3L60 11L76 7L75 16L86 16L80 39L70 27L58 31L54 25L43 32L35 24L30 29L23 24Z',
      p('#2d5140','M16 25L21 23L18 14L35 17L36 8L46 14L55 8L53 18L72 11L68 20L80 19L77 25L65 20L52 24L44 20L34 22L26 19Z')+
      p('#669662','M21 15L33 17L26 19ZM36 10L45 15L41 17Z'),3.6);

  const charm = g('translate(75 73)',
    dot(ink,0,0,20.2)+dot('#ec5a13',0,0,18.3)+dot('#973129',0,0,14.4)+
    l(sun,2,'M0 -15L15 0L0 15L-15 0ZM-10 -10H10V10H-10Z')+
    '<circle r="17" stroke="#ffe75e" stroke-width="2.3" stroke-dasharray="4.3 2.4"/>'+
    dot(gold,0,0,7)+dot('#fff4c2',0,0,4.2));
  const doctor =
    pair(slab('#ce142f','M24 79L8 63L3 33L24 41L45 80Z',
      p('#840e30','M7 42L21 49L28 71L13 57Z')+p('#ff894e','M5 36L20 41L17 44Z'),3.6))+
    chest('#105389','#182341','#40b9dc')+
    pair(p(wine,'M5 81L10 68L22 63L38 75L21 74L19 87Z')+
      l(gold,2.5,'M26 65L47 83'))+jaw+
    slab(hair,'M20 45L16 27L21 15L29 13L32 6L53 4Q68 3 69 14Q80 13 78 30L74 44L66 32L63 21L53 28L41 29L34 24L27 27L26 38Z',
      p('#7b3d34','M20 25L26 16L35 16L36 9L55 7L66 13L49 12L40 16L54 16L45 20L33 19Z')+
      pair(p(steel,'M18 24L28 20L25 39L20 43Z')+p(ice,'M19 24L25 22L21 29L22 36Z')))+
    stare+
    slab(hair,'M25 51L32 56L35 62L41 64L46 62L51 62L55 65L62 60L71 51L67 64L54 74H42L29 65Z',
      p('#9c5243','M33 59L45 66L47 72L40 67Z'),2.5)+
    p(hair,'M32 61L40 55L47 54L48 56L50 54L57 55L64 61L50 58L47 58Z')+
    l(ink,1.8,'M42 60H54')+
    slab(gold,'M36 82L47 76L58 82L48 91Z',dot('#007558',47,82,4.6)+dot('#88ff96',46,81,2.8),2.1)+
    charm+flash(88,62,.7);

  const locks=pair(slab('#eea62e','M30 22L17 36L15 58L9 70L22 65L19 77L35 64L39 36Z',
    p('#ffda55','M28 34L26 56L14 65L20 48Z')+p(sun,'M22 44L25 39L21 57L16 62Z'),3));
  const hammer=g('translate(18 70) rotate(-23)',
    l(ink,3.8,'M-3 15Q-11 25 3 19')+l('#f8ba65',1.7,'M-3 15Q-11 25 3 19')+
    slab('#82412e','M-3 -6H4V19H-3Z',l(sun,1.5,'M-2 9L3 7M-2 14L3 12'),2.2)+
    slab(steel,'M-10 -10H11L15 -6V5L11 9H-10L-13 6V-6Z',
      p('#516a93','M-12 5H8L14 -4V5L11 9H-10Z')+p(ice,'M-10 -9H10L7 -5H-11Z')+
      l('#53769e',1.8,'M-6 -5V5M7 -6V4'),3));
  const thor = cape+armor+locks+jaw+
    pair(p(ink,'M27 37L44 41L43 50L31 48Z')+
      p('#47efff','M29 40L44 44L41 49L31 46Z')+p(ice,'M30 41L42 44L40 47L33 45Z'))+
    slab('#c57025','M25 48L34 57L45 54H51L62 57L71 48L66 63L55 72L48 75L35 69L28 62Z',
      p('#ffd351','M28 54L37 61L48 65L40 67L46 72L34 65ZM61 59L68 54L61 65L55 68Z')+
      l(ink,2.3,'M40 60L49 59L56 61'),2.7)+
    slab('#83a4cb','M21 35L24 20L35 11L48 8L61 11L72 20L75 35L62 32L48 41L34 32Z',
      p('#465078','M48 9L63 26L71 24L73 33L61 31L48 40Z')+
      p(ice,'M26 26L30 19L42 12L37 24L33 23L25 31Z')+
      p(sun,'M48 10L53 19L48 35L43 19Z')+
      l('#213455',2.4,'M34 22L48 33L62 22'))+
    pair(slab(steel,'M25 44L12 34L6 23L12 26L4 6L19 13L29 24Z',
      p(ice,'M6 9L17 15L26 26L16 21L19 28L13 23Z')+
      p('#4d739e','M11 27L22 31L24 41L16 33Z'),3.3))+hammer+
    p('#76faff','M76 45L92 32L86 47H93L76 64L82 50Z');

  const raven=pair(slab('#101e36','M9 49L5 39L13 32L5 29L15 24L6 12L26 22L33 43L24 57Z',
    p('#386374','M10 16L23 22L16 23ZM9 36L16 31L13 44Z')+dot(sun,17,28,2.1),2.2));
  const lord =
    raven+cape+chest('#116574','#0e2440','#65fbff')+
    pair(slab('#bb2726','M3 79L7 55L22 45L34 70L16 88Z',
      p('#ff723b','M5 70L9 56L18 49L15 61L9 59Z')+
      p('#721436','M9 75L17 65L15 83L11 85Z'),3)+disc(24,74,.9))+
    slab('#c36a19','M19 65L11 67L15 52L16 29Q22 4 46 3Q69 3 77 25L81 48L86 64L74 61L77 74L47 60L21 77Z',
      pair(p('#ffca36','M14 64L19 43L19 28L32 11L24 33L25 53L20 61L23 45Z')+
        p(sun,'M17 56L20 39L22 50Z')))+
    slab('#bc6225','M25 37L37 18L58 17L71 35L66 54L48 66L30 53Z',
      p('#f3a347','M28 39L41 23L51 26L47 54L38 45L32 48Z')+
      pair(p(ink,'M27 32L45 37V45L33 45Z')+p('#fffde5','M30 38L44 40L43 43L34 42Z'))+
      p('#7e3230','M47 41L53 51L44 50Z'),2.8)+
    slab('#ffc22f','M19 43Q14 5 46 4Q75 2 78 42L68 30L67 36L56 28L56 33L45 20L35 32L36 24Z',
      p('#e58219','M45 6Q66 9 75 33L65 24L69 31L55 18L60 30L45 20L35 32L40 19L24 33Z')+
      p('#fff18b','M22 30Q26 8 47 7L36 12L42 12L31 21L33 15ZM50 7Q62 8 69 21L57 13L59 18Z'),2.6)+
    slab('#f5a324','M25 42L33 50L44 48L48 51L52 48L63 50L71 42L71 63L65 58L66 75L60 70L58 84L53 79L48 93L39 83L38 87L33 71L28 76L29 59L24 64Z',
      p('#ffd336','M28 49L35 54L46 51L53 51L61 54L68 48L67 56L60 59L58 71L54 65L49 84L44 76L44 82L36 62L34 68Z')+
      p('#fff99d','M29 51L36 55L43 52L39 57L34 57ZM38 61L45 66L48 79ZM57 61L62 57L58 69Z')+
      p('#9f4e1b','M33 56L43 50L49 53L54 50L64 56L55 55L48 57L42 55Z')+
      l('#572439',2.2,'M41 59Q48 56 55 59'),2.7)+
    pair(glyph(8,sun,2,47,.6))+flash(79,20,.96,sun)+flash(16,75,.63);
  return [rookie,spider,captain,panther,iron,hulk,doctor,thor,lord];
})();

export function heroIcon(id, size = 64) {
  const k=heroKey(id);
  if (!Number.isInteger(k) || k<0 || k>8) return '';
  return heroSvg(heroSize(size,64),96,heroNames[k],`<g transform="translate(1.5 1.5) scale(.96875)">${portraits[k]}</g>`);
}
