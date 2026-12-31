// КАЧКИ · all artwork is local. Build the paths once, even when the score changes.
const lootArt = (() => {
  const ink = '#071534';
  const fill = (color, d) => `<path fill="${color}" d="${d}"/>`;
  const line = (color, width, d) =>
    `<path fill="none" stroke="${color}" stroke-width="${width}" d="${d}"/>`;
  const shell = (d, color, facets = '', width = 4.4) =>
    fill(color, d) + facets + line(ink, width, d);
  const disk = (x, y, r, color, edge = 'none', width = 0) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="${edge}" stroke-width="${width}"/>`;
  const group = (transform, art) => `<g transform="${transform}">${art}</g>`;
  const mirror = art => art + group('translate(64 0) scale(-1 1)', art);
  const star = (x, y, scale, color) => group(`translate(${x} ${y}) scale(${scale})`,
    fill(color, 'M0-10Q1-2 9 0Q1 1 0 10Q-1 1-9 0Q-1-2 0-10Z'));

  const handle = 'M18 13H6.6C6 23 10 30 22 31';
  const trophy =
    mirror(line(ink, 9.7, handle) + line('#ffb014', 5.4, handle)
      + line('#fff196', 2, 'M6.6 17V13H14')) +
    shell('M15 11H49C49 25 45 34 37 37L38.5 44L45 48V51H19V48L25.5 44L27 37C19 34 15 25 15 11Z', '#ffdb18',
      fill('#ff9b0a', 'M27 36H37L38.5 44L45 48H19L25.5 44Z') +
      fill('#ffea63', 'M28 38H32V45L23 47L26 44Z') +
      fill('#d76b0a', 'M25 35H39L37.5 41H26.5Z') +
      fill('#ff9209', 'M44 12H49C49 29 44 38 32 39Q23 38 20 31C34 38 44 28 44 12Z') +
      fill('#ffbc0a', 'M16 12H47V18H16Z') +
      line('#fff7a4', 3.7, 'M20.5 18Q21 23 23 26') +
      fill('#cf5607', 'M32 16.8L34.7 22L40.4 22.8L36.3 27L37.2 32.5L32 29.8L26.8 32.5L27.7 27L23.6 22.8L29.3 22Z')) +
    shell('M15 5H49Q52 5 52 8V11Q52 14 49 14H15Q12 14 12 11V8Q12 5 15 5Z', '#ffb310',
      fill('#ffec5a', 'M14 6H49V10H14Z') + line('#fffdec', 2.4, 'M17 8.5H29'), 3.6) +
    shell('M19 48H45L49 54V59.5H15V54Z', '#22498e',
      fill('#448cfa', 'M19 48H45L47 52H17Z') +
      fill('#ffcf23', 'M23 51H41V57.8H23Z'), 4);

  const bolt =
    shell('M28 5H54L41 21.5H58L15 60L23 38.5H6Z', '#ffda10',
      fill('#ff9704', 'M15 60L31 33H13L6 38.5H23ZM54 5L41 21.5H32L49 5Z') +
      fill('#ffaf07', 'M15 60L46 27L58 21.5Z') +
      fill('#fff474', 'M28 5H54L43 10H31L6 38.5Z') +
      line('#fffde4', 3.1, 'M21.5 21L29.5 9H39') +
      line('#fff67f', 2.7, 'M37 25H48'), 4.3);

  // The sleeve and the thick blue plate are separate so the bar reads at 22 px.
  const plate =
    shell('M7 19.5H15V44.5H7L3 41V23Z', '#1462f7',
      fill('#144ccc', 'M3 35L14 32V44H7L3 41Z') +
      line('#6cdeff', 2.7, 'M5.5 28V24L9 21'), 3.3) +
    shell('M15 12H20.5L24.5 16V48L20.5 52H15L11 48V16Z', '#157dff',
      fill('#1553dd', 'M11 38L24.4 34V49L20 52H15L11 48Z') +
      fill('#29c9ff', 'M11 16L15 12H20L24 16V21L11 26Z') +
      line('#adffff', 3.1, 'M15 24V18L18 15') +
      line('#47afff', 2.5, 'M15 30V42'), 3.4);
  const dumbbell = group('rotate(-32 32 32)',
    shell('M18 25H46V39H18Z', '#b6d6f9',
      fill('#4776af', 'M20 33H44V38H20Z') + line('#fff', 2, 'M23 28.5H41'), 3.6) +
    mirror(plate));

  const coin =
    disk(32, 32, 27.8, '#f68606') +
    fill('#ffbb0a', 'M7 33A25 25 0 0 0 57 33L52 44Q31 54 11 43Z') +
    line('#d75d07', 2.8, 'M17 49L16 51M26 52L25 55M36 53V56M46 49L47 52') +
    disk(32, 30, 24.5, '#ffdc25') +
    fill('#fff88f', 'M8 32A24 24 0 0 1 48 12L43 19L17 42Z') +
    disk(32, 30, 18.3, '#d86a06') +
    disk(32, 31.7, 16.2, '#ffb00b') +
    fill('#ffca18', 'M17 38L42 19Q49 24 48 32L29 47Q21 46 17 38Z') +
    fill('#ffe773', 'M31 19H42L34.5 29H43L24 46L28 35H20Z') +
    fill('#753009', 'M31 16.5H42L34.5 26.5H43L24 43.5L28 32.5H20Z') +
    line('#fff', 3.2, 'M13 21Q16 14 23 11') +
    star(47, 14, .7, '#fff') +
    disk(32, 32, 27.8, 'none', ink, 4.4);

  const flame =
    shell('M31 60C15 60 6 49 8 34Q9 25 17 17Q16 25 21 28C28 19 30 12 27 4C39 8 47 17 46 27Q51 25 52 20C57 26 59 35 56 43Q51 60 31 60Z',
      '#ff5021',
      fill('#dc1837', 'M46 28Q50 26 52 20C57 26 59 35 56 43Q51 60 31 60C15 60 6 49 8 34C14 52 35 47 38 30Q41 25 39 17Q44 21 46 28Z') +
      fill('#ff920c', 'M12 38Q16 42 21 40Q19 35 23 29Q27 24 31 15Q42 26 38 37Q45 36 49 31Q51 51 35 59H27Q13 54 12 38Z') +
      fill('#ffe32a', 'M31 59C20 59 15 48 21 39L25 43Q32 37 31 27Q43 36 44 45C45 53 39 59 31 59Z') +
      fill('#fff9be', 'M32 59C26 57 25 51 33 42Q42 54 32 59Z') +
      line('#ffddb1', 3.2, 'M33 12L35 15') + line('#ffbf8f', 2.6, 'M13 32L14 29'), 4.5);

  const boxing = group('translate(-1.5 0) rotate(10 32 32)',
    shell('M16 20C16 9 23 5 34 5H40C50 5 55 11 55 21V27Q55 36 48 45L21 46C17 40 8 39 8 28Q8 17 16 20Z',
      '#fb3042',
      fill('#bf1036', 'M49 8Q55 12 55 22V28Q55 37 47 45L22 46L18 40C32 45 45 39 46 28C38 24 30 25 24 30Q28 21 41 22C50 22 51 15 49 8Z') +
      fill('#ff6e5d', 'M17 18Q19 5 34 5H40Q49 6 51 13C38 8 34 19 17 18Z') +
      line('#fff0c9', 3.9, 'M23 15Q26 10 34 10') +
      line('#ff9586', 3.1, 'M40 10L42 10.4') +
      fill('#e31c3c', 'M9 29Q12 36 22 31L23 38Q15 41 9 29Z') +
      line('#811430', 3.5, 'M15 20Q20 21 23 30Q27 24 36 25L40 25.5') +
      line('#ffab88', 3.2, 'M13 25Q12 27 13 30')) +
    shell('M20 43H48L50 46V55Q50 58 47 58H20Q17 58 17 55V46Z',
      '#f7283c',
      fill('#ad0c34', 'M17 51H49V58H19Z') +
      fill('#f1f8ff', 'M24 44H42V57H24Z') +
      fill('#b4d1f6', 'M24 53H42V57H24Z') +
      line('#182954', 2.8, 'M29 50H37'), 4));

  // One continuous arrow, with clear space between its head and tail.
  const portal = group('translate(1 0)',
    shell('M50 50A26.4 26.4 0 1 1 50.7 15.6L58 8.7L59.5 33L33.4 25.8L41.4 20.7A15 15 0 1 0 41.3 43Q47 37 51 42Q54.6 46 50 50Z',
      '#9a48ff',
      fill('#6724cd', 'M6 38Q24 63 47 42Q52 41 52 46L49 52Q24 71 6 38Z') +
      fill('#c78bff', 'M6 26Q19-4 49 16L46 20Q22 6 6 28Z') +
      fill('#d89eff', 'M34 26L58 9L53 22Z') +
      fill('#7832e2', 'M34 26L53 22L59 33Z') +
      line('#ffdeff', 3.6, 'M11 27Q16 12 31 11') +
      line('#e4b7ff', 3.4, 'M14 43Q26 60 46 46'), 4.2) +
    star(30.2, 32, 1.24, '#8a4af5') +
    star(30.2, 32, .94, '#faf4ff') +
    star(54.3, 54, .77, '#e1a2ff') + star(54.3, 54, .42, '#fff') +
    star(10, 9.5, .61, '#86f7ff'));

  function sword(degrees, grip, shine) {
    return group(`rotate(${degrees} 32 32)`,
      shell('M32-5L39.2 4V46H24.8V4Z', '#f4fcff',
        fill('#82ccfd', 'M32-4L39 4V46H32Z') +
        fill('#498ae2', 'M32 36L39 30V46H32Z') +
        fill('#b1ebff', 'M25 27L32 20V27L25 34Z'), 3.7) +
      shell('M27 46H37V60Q39 66 34 69H30Q25 66 27 60Z', grip,
        line(shine, 2.9, 'M31 49V59') +
        fill('#ffba07', 'M27 60H37V65L34 69H30L27 65Z') +
        line('#fff784', 2, 'M29 61H34'), 3.4) +
      shell('M20 44L25 40H39L44 44V50L37 48L32 52L27 48L20 50Z',
        '#ffb20e', fill('#ffed69', 'M20 44L25 40H39L44 44V46L32 43L20 46Z'), 3.2));
  }
  const swords = sword(-45, '#ec3233', '#ff9882') + sword(45, '#1773fb', '#61f0ff');

  const crown =
    shell('M12 50L7.7 22A5 5 0 1 1 13.1 17.8L21 25.5L28.4 12.4A5.45 5.45 0 1 1 35.6 12.4L43 25.5L50.9 17.8A5 5 0 1 1 56.3 22L52 50Z', '#ffd01a',
      fill('#ff9106', 'M8 17L21 26L18 40L30 45H12ZM56 17L52 47H26Q45 40 43 26Z') +
      fill('#fff36a', 'M8 17L21 26L32 9L43 26L56 17L44 32L32 16L20 32Z') +
      line('#fffdd5', 2.7, 'M24 27L30 18') +
      disk(7.5, 16, 1.9, '#fff8ae') + disk(55, 16, 1.9, '#fff8ae') +
      disk(31, 7.5, 2.7, '#fff68b'), 3.8) +
    shell('M11 46Q32 42 53 46L52 57Q32 53 12 57Z', '#ffad0a',
      fill('#ffe53e', 'M11 46Q32 42 53 46L52 51Q32 47 12 51Z') +
      line('#fff6a5', 2.4, 'M18 48L24 47'), 3.7) +
    shell('M32 22L39.4 31.5L32 40.5L24.6 31.5Z', '#209bff',
      fill('#194ada', 'M25 31.5H39L32 40.5Z') + fill('#8effff', 'M32 22V31.5H25Z'), 2.8);

  return {
    trophy: ['Кубок', trophy], bolt: ['Молния', bolt],
    dumbbell: ['Гантель', dumbbell], coin: ['Монета', coin],
    flame: ['Огонь', flame], boxing: ['Боксёрская перчатка', boxing],
    portal: ['Перерождение', portal], swords: ['Дуэль', swords],
    crown: ['Корона', crown],
  };
})();

// No IDs, shared paint servers or embedded styles. Safe to repeat in one document.
export function loot(name, size = 32) {
  if (typeof name !== 'string' || !Object.prototype.hasOwnProperty.call(lootArt, name)) return '';
  const [label, art] = lootArt[name];
  const n = typeof size === 'string' ? Number(size) : size;
  const edge = Number.isFinite(n) && n > 0 ? n : 32;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${edge}" height="${edge}" viewBox="0 0 64 64" role="img" aria-label="${label}" focusable="false" fill="none" stroke="none" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`;
}
