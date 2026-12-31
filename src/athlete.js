import * as T from '../vendor/three.module.min.js';
import { createWardrobe } from './athlete-gear.js';

// The rig faces +Z. One colored, indexed mesh per rigid part, no textures or skins.
const PI = Math.PI, TAU = 2 * PI, { sin, cos, sqrt, abs, min, max } = Math;
const clamp = (x, a = 0, b = 1) => max(a, min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
function ease(x) { x = clamp(x); return x * x * (3 - 2 * x); }
function between(x, a, b) { return ease((x - a) / (b - a)); }
function pulse(x, a, b, c, d) { return between(x, a, b) * (1 - between(x, c, d)); }
const vector = () => new T.Vector3();
const tones = new Map();
function rgb(hex) {
  let c = tones.get(hex);
  if (!c) tones.set(hex, c = new T.Color(hex));
  return c;
}

const ink = 0x160f1b, midnight = 0x182141, boot = 0x10172f;
const white = 0xfffcf4, ice = 0xd7e6ff, gold = 0xffb21e, lemon = 0xffec63;
const teams = [
  { skin: 0xffa56a, shadow: 0xe5844a, hair: 0x512922, shine: 0x703727, dark: 0x291723,
    top: 0x1654f6, edge: 0x428cff, shade: 0x0b2f9d, sign: white,
    band: 0x106af8, seam: 0x60ceff, neon: 0x29edff, hi: 0xa2ffff },
  { skin: 0xff995d, shadow: 0xd9703b, hair: 0xd13211, shine: 0xef4e17, dark: 0x7d2018,
    top: 0xf32135, edge: 0xff5239, shade: 0xa51029, sign: 0xffdc24,
    band: 0xff700d, seam: 0xffb62c, neon: 0xff950c, hi: 0xffed66 },
  { skin: 0xf89a63, shadow: 0xc36636, hair: 0x213341, shine: 0x3e5a56, dark: 0x102336,
    top: 0x76ce1f, edge: 0xb9fc39, shade: 0x238056, sign: white,
    band: 0x97e924, seam: 0xe9ff75, neon: 0xafff39, hi: 0xf2ffa1 }
];

// Small geometry builder. Flat faces on metal, rounded bevels on toys and fabric.
function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function mix(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
function unit(x, y, z) {
  const l = sqrt(x * x + y * y + z * z) || 1;
  return [x / l, y / l, z / l];
}
function cross(a, b) {
  return unit(a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]);
}
class Parts {
  p = []; n = []; c = []; ix = [];
  add(p, n, color, gain = 1) {
    const c = rgb(color), at = this.p.length / 3;
    this.p.push(p[0], p[1], p[2]);
    this.n.push(n[0], n[1], n[2]);
    this.c.push(c.r * gain, c.g * gain, c.b * gain);
    return at;
  }
  quad(a, b, c, d, color, gain = 1) {
    const n = cross(sub(b, a), sub(d, a)), i = this.add(a, n, color, gain);
    this.add(b, n, color, gain); this.add(c, n, color, gain); this.add(d, n, color, gain);
    this.ix.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  box(col, x, y, z, w, h, d, r = 0, rx = 0, ry = 0, rz = 0, dense = false) {
    const scale = [w * .5, h * .5, d * .5];
    r = min(r, ...scale.map(s => s * .995));
    const inner = scale.map(s => s - r);
    const rot = (rx || ry || rz) && new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz)).elements;
    const turn = (p) => rot ? [rot[0] * p[0] + rot[4] * p[1] + rot[8] * p[2],
      rot[1] * p[0] + rot[5] * p[1] + rot[9] * p[2], rot[2] * p[0] + rot[6] * p[1] + rot[10] * p[2]] : p;
    const rows = scale.map((s, j) => !r ? [-s, s] : dense ?
      [-s, -s + .58 * r, -inner[j], inner[j], s - .58 * r, s] : [-s, -inner[j], inner[j], s]);
    for (let k = 0; k < 3; k++) for (let sign = -1; sign <= 1; sign += 2) {
      const u = (k + 1) % 3, v = (k + 2) % 3, size = rows[u].length;
      for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
        const p = [0, 0, 0], n = [0, 0, 0];
        p[k] = sign * scale[k]; p[u] = sign * rows[u][i]; p[v] = rows[v][j]; n[k] = sign;
        if (r) {
          for (let a = 0; a < 3; a++) {
            const q = clamp(p[a], -inner[a], inner[a]);
            n[a] = p[a] - q; p[a] = q;
          }
          const norm = 1 / sqrt(n[0] ** 2 + n[1] ** 2 + n[2] ** 2);
          for (let a = 0; a < 3; a++) { n[a] *= norm; p[a] += n[a] * r; }
        }
        const q = turn(p);
        const at = this.add([q[0] + x, q[1] + y, q[2] + z], turn(n), col);
        if (i && j) this.ix.push(at - size - 1, at - size, at, at - size - 1, at, at - 1);
      }
    }
  }
  // Connect increasing rows, with optional smoothing between the facets of a ring.
  sheet(grid, colors, smooth = 0, loop = true) {
    const m = grid[0].length;
    for (let i = 0; i < grid.length - 1; i++) {
      const a = grid[i], b = grid[i + 1];
      const normals = smooth ? a.map((p, j) => {
        const left = loop ? (j + m - 1) % m : max(0, j - 1);
        const right = loop ? (j + 1) % m : min(m - 1, j + 1);
        return cross(sub(mix(a[right], b[right], .5), mix(a[left], b[left], .5)), sub(b[j], p));
      }) : null;
      for (let j = 0; j < m - (loop ? 0 : 1); j++) {
        const k = (j + 1) % m, color = typeof colors === 'function' ? colors(i, j) : colors[i];
        if (!smooth) { this.quad(a[j], a[k], b[k], b[j], color); continue; }
        const normal = cross(sub(a[k], a[j]), sub(b[j], a[j]));
        const n = mix(normal, normals[j], smooth), l = mix(normal, normals[k], smooth);
        const at = this.add(a[j], n, color);
        this.add(a[k], l, color); this.add(b[k], l, color); this.add(b[j], n, color);
        this.ix.push(at, at + 1, at + 2, at, at + 2, at + 3);
      }
    }
  }
  // Rows [height, x radius, z radius, color above, optional offset z, optional offset x].
  profile(rows, count = 12, exponent = 1, smooth = .55, sideways = false) {
    const pow = x => Math.sign(x) * abs(x) ** exponent;
    const grid = rows.map(([y, w, d, , shiftZ = 0, shiftX = 0]) =>
      Array.from({ length: count }, (_, i) => {
        const a = TAU * (i + .5) / count, x = shiftX + w * pow(sin(a)), z = shiftZ + d * pow(cos(a));
        return sideways ? [y, -x, z] : [x, y, z];
      }));
    this.sheet(grid, rows.map(r => r[3]), smooth);
    for (const hi of [false, true]) {
      const j = hi ? grid.length - 1 : 0, row = grid[j], s = hi ? 1 : -1;
      const n = sideways ? [s, 0, 0] : [0, s, 0];
      const start = this.p.length / 3;
      for (const p of row) this.add(p, n, rows[j][3]);
      for (let i = 1; i < count - 1; i++)
        this.ix.push(start, start + i + (hi ? 0 : 1), start + i + (hi ? 1 : 0));
    }
  }
  // Extruded 2D emblem in the XY plane. The front cap is always wound toward +Z.
  emblem(points, z, col, thickness = 0, side = col) {
    const loop = points.map(p => new T.Vector2(p[0], p[1]));
    if (T.ShapeUtils.isClockWise(loop)) loop.reverse();
    const at = this.p.length / 3;
    for (const v of loop) this.add([v.x, v.y, z], [0, 0, 1], col);
    for (const [a, b, c] of T.ShapeUtils.triangulateShape(loop, [])) this.ix.push(at + a, at + b, at + c);
    if (thickness) for (let i = 0; i < loop.length; i++) {
      const a = loop[i], b = loop[(i + 1) % loop.length];
      this.quad([a.x, a.y, z - thickness], [b.x, b.y, z - thickness], [b.x, b.y, z], [a.x, a.y, z], side);
    }
  }
  geometry() {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
    g.setIndex(this.ix);
    g.computeBoundingSphere();
    return g;
  }
}

function shape(draw) { const b = new Parts(); draw(b); return b.geometry(); }
function lightning(b, x, y, z, r, color, edge) {
  const p = [[-.24, .52], [.48, .52], [.08, .10], [.48, .10], [-.36, -.62], [-.09, -.07], [-.49, -.07]];
  b.emblem(p.map(([a, d]) => [x + a * r, y + d * r]), z, color, .014, edge);
}

// Each lock is a tapered, swept prism. A few separately lit planes read at phone scale.
function hairstyle(b, p, id) {
  const dir = id ? -1 : 1;
  b.box(p.dark, 0, .135, -.105, .648, .357, .391, .075);
  b.profile([[.167, .318, .291, p.dark], [.217, .335, .307, p.hair],
    [.266, .328, .289, p.hair], [.329, .261, .218, p.hair]], 24, .45, .68);
  function lock(path, color = p.hair, bright = p.shine) {
    const grid = path.map(([x, y, z, r, d, angle]) => {
      const start = path[0], end = path[path.length - 1];
      angle ??= Math.atan2(start[0] - end[0], end[1] - start[1]);
      angle *= dir;
      return Array.from({ length: 8 }, (_, k) => {
        const a = TAU * (k + .5) / 8;
        const w = r * Math.sign(sin(a)) * abs(sin(a)) ** .68;
        const h = d * Math.sign(cos(a)) * abs(cos(a)) ** .68;
        return [x * dir + cos(angle) * w, y + sin(angle) * w, z + h];
      });
    });
    b.sheet(grid, (i, j) => (j === (id ? 6 : 0) && i > 0) ? bright : color, .41);
  }
  // Nape and temples.
  for (const s of [-1, 1]) {
    lock([[.21 * s, .16, -.14, .079, .121], [.309 * s, .086, -.176, .074, .131],
      [.361 * s, .039, -.238, .003, .005]], p.dark, p.hair);
    lock([[.109 * s, .197, -.117, .096, .156], [.261 * s, .219, -.119, .099, .166],
      [.361 * s, .229, -.139, .069, .139], [.443 * s, .291, -.157, .003, .004]], p.dark, p.hair);
    lock([[.054 * s, .274, -.119, .115, .121], [.155 * s, .354, -.157, .116, .144],
      [.221 * s, .395, -.193, .092, .096], [.302 * s, .441, -.312, .004, .003]]);
    lock([[.073 * s, .178, -.245, .121, .061], [.081 * s, .052, -.268, .102, .053],
      [.153 * s, -.087, -.293, .003, .002]], p.dark, p.hair);
  }
  lock([[-.129, .256, .035, .112, .155, 1.15], [-.254, .284, .067, .104, .17, 1.19],
    [-.346, .314, .091, .065, .132, 1.02], [-.438, id ? .414 : .359, .014, .002, .002, .9]]);
  lock([[.192, .249, .079, .086, .13, -1.32], [.29, .281, .11, .073, .157, -1.46],
    [.352, .264, .151, .058, .126, -1.98], [.386, .163, .22, .002, .002, -2.54]]);
  // The main quiff, combed in opposite directions on the two athletes.
  lock([[-.023, .263, -.085, .158, .185, .2], [-.051, .377, -.06, .147, .159, .31],
    [-.119, .46, -.049, .088, .133, .49], [-.186, id ? .549 : .52, -.12, .002, .003, .71]]);
  lock([[-.043, .234, .101, .103, .122, .67], [-.139, .316, .124, .105, .153, .86],
    [-.22, .375, .135, .076, .132, .81], [-.29, id ? .492 : .468, .07, .003, .003, .71]]);
  lock([[.123, .211, .109, .119, .136, -.05], [.147, .309, .121, .139, .165, .023],
    [.148, .392, .115, .111, .14, .209], [.102, .466, .091, .066, .096, .535],
    [.032, id ? .557 : .545, .043, .002, .002, .75]]);
  lock([[.093, .268, .231, .069, .056, 1.18], [.032, .32, .264, .066, .076, 1.531],
    [-.048, .294, .303, .048, .063, 2.098], [-.104, id ? .219 : .152, .346, .002, .002, 2.61]]);
}

function headShape(b, p, id) {
  b.box(p.skin, 0, -.036, 0, .627, .474, .55, .059, 0, 0, 0, true);
  hairstyle(b, p, id);
  for (const s of [-1, 1]) {
    b.box(p.skin, .318 * s, -.034, .032, .095, .153, .122, .036, .09, 0, .08 * s);
    b.box(p.dark, .311 * s, .068, .14, .033, .178, .069, .012, .29);
  }
  b.profile([[.116, .326, .3, p.shade], [.124, .342, .318, p.band],
    [.202, .342, .318, p.seam], [.211, .34, .315, p.band], [.218, .326, .304, p.band]],
  24, .385, .82);
  b.box(p.band, id ? .244 : -.244, .166, -.306, .136, .111, .133, .036, 0, .2, id ? .3 : -.3);
}
function bandTails(b, p, id) {
  const s = id ? 1 : -1;
  for (let i = 0; i < 2; i++) {
    const color = i ? p.top : p.band;
    const rows = i
      ? [[0, 0, 0, .065], [.085, -.009, -.046, .078], [.19, -.081, -.085, .09], [.247, -.086, -.123, .085]]
      : [[0, 0, 0, .071], [.115, .027, -.034, .089], [.224, .018, -.047, .097], [.327, .068, -.084, .102]];
    const grid = rows.map(([x, y, z, w], j) => {
      const skew = j === rows.length - 1 ? .033 : -.012;
      return [[s * (x - skew), y - w * .5, z + .012], [s * (x + skew), y + w * .5, z + .012],
        [s * (x + skew), y + w * .5, z - .012], [s * (x - skew), y - w * .5, z - .012]];
    });
    if (s > 0) for (const ring of grid) ring.reverse();
    b.sheet(grid, (_, j) => j === 0 || j === 2 ? color : p.seam);
    b.quad(...grid[grid.length - 1], color);
  }
}
function eyes(b) {
  for (const s of [-1, 1]) {
    b.box(0x160e16, .111 * s, 0, 0, .073, .099, .058, .026);
    b.box(0x070b19, .111 * s, -.006, .017, .06, .076, .028, .013);
    b.box(white, .111 * s - .009, .017, .033, .021, .022, .008, .003);
  }
}
function grin(b, variant) {
  const red = variant === 'laugh', frown = variant === 'frown';
  const width = frown ? .107 : red ? .161 : .157;
  const points = (v, span = 1, shift = 0, z = 0) => {
    const row = [];
    for (let i = 0; i <= 16; i++) {
      const x = (i / 8 - 1) * span + shift, h = max(.01, 1 - x * x);
      const top = frown ? -.13 - .04 * x * x : -.113 + .041 * x * x + x * (red ? -.011 : .012);
      const y = top - (frown ? .026 : red ? .106 : .097) * h ** .69 * (typeof v === 'function' ? v(x) : v);
      row.push([x * width, y, .279 + .006 * h + z]);
    }
    return row;
  };
  b.sheet([points(1), points(0)], [frown ? 0x4f221d : 0x2d0d15], 0, false);
  if (frown) return;
  b.sheet([points(red ? .425 : .474, .818, -.025, .0015), points(.111, .857, -.025, .0015)], [white], 0, false);
  if (red) {
    b.sheet([points(.925, .475, .096, .0015), points(x => .687 + .85 * (x - .096) ** 2, .475, .096, .0015)],
      [0xff5660], 0, false);
  } else {
    b.sheet([points(.908, .761, -.01, .0015), points(.53, .814, -.017, .0015)], [ice], 0, false);
  }
}

function tank(b, p) {
  // The collar and contrast piping follow a U in the actual shoulder surface.
  const round = x => Math.sign(x) * abs(x) ** .68;
  const steps = 40;
  const shape = (w, d, y, shift = 0) => Array.from({ length: steps }, (_, j) => {
    const a = TAU * j / steps, x = round(sin(a)), z = round(cos(a));
    return [w * x, typeof y === 'function' ? y(x, z) : y, d * z + shift];
  });
  const collar = (x, z) => .504 - (z > 0 ? .127 : .055) * (1 - clamp(abs(x) / .64) ** 2.45) - .035 * abs(x) ** 9;
  const grid = [
    shape(.244, .16, .014), shape(.269, .18, .061), shape(.267, .179, .104),
    shape(.297, .194, .205), shape(.343, .214, .308, .004),
    shape(.36, .218, (x, z) => collar(x, z) - .038, .006),
    shape(.356, .222, (x, z) => collar(x, z) - .027, .005),
    shape(.354, .22, collar, .005), shape(.333, .165, (x, z) => lerp(collar(x, z), .535 - .033 * x * x, .62)),
    shape(.275, .096, x => .533 - .025 * x * x), shape(.112, .046, .54)
  ];
  for (const ring of [grid[8], grid[9]]) for (const pt of ring) {
    if (pt[2] <= 0 || abs(pt[0]) > .195) continue;
    const chest = sin(PI * abs(pt[0]) / .195);
    pt[1] += .017 * chest; pt[2] += .032 * chest;
  }
  b.sheet(grid, (i, j) => {
    const x = abs(grid[7][j][0] + grid[7][(j + 1) % steps][0]) * .5;
    if (i >= 7 && x < .215) return p.skin;
    if (i < 1 || (i === 5 && x < .215)) return p.shade;
    if ((i === 6 && x < .215) || (x > .335 && i > 3)) return p.edge;
    return p.top;
  }, .82);
  b.profile([[.453, .165, .132, p.skin], [.512, .146, .126, p.shadow],
    [.598, .135, .122, p.shadow], [.665, .146, .125, p.skin]], 12, .72, .62);
  const start = b.p.length;
  lightning(b, 0, .276, .224, .155, p.sign, p.shade);
  for (let j = start; j < b.p.length; j += 3) b.p[j + 2] += .148 * (b.p[j + 1] - .276);
  for (const s of [-1, 1]) {
    b.box(p.edge, s * .314, .197, -.025, .02, .228, .045, .007, 0, 0, -.33 * s);
    b.box(p.edge, s * .051, .349, -.22, .116, .025, .009, .004, 0, 0, .435 * s);
  }
}
function shorts(b, p) {
  b.profile([[-.097, .273, .158, midnight], [-.02, .288, .19, midnight],
    [.038, .269, .19, boot], [.074, .26, .184, boot]], 16, .55);
  b.box(p.edge, 0, .039, .187, .095, .031, .016, .006);
}
function belt(b) {
  b.profile([[-.002, .291, .195, gold], [.014, .291, .197, boot],
    [.073, .288, .196, gold], [.083, .286, .194, gold]], 16, .54);
  b.box(gold, 0, .042, .202, .153, .119, .048, .026);
  lightning(b, 0, .043, .231, .081, white, 0xe4981a);
}

const THIGH = .296, CALF = .288, ANKLE = .135;
const HUMERUS = .318, ULNA = .348;
function thigh(b, p, s) {
  b.profile([[-.312, .089, .09, p.skin, .015], [-.256, .107, .118, p.skin, .014],
    [-.165, .109, .112, p.skin]], 12, .68);
  b.profile([[-.235, .133, .143, p.edge], [-.219, .141, .149, p.top],
    [-.198, .141, .151, midnight], [-.102, .139, .154, midnight], [.019, .137, .142, midnight]], 12, .56);
  b.box(p.top, s * .134, -.093, -.012, .012, .214, .064, .004);
}
function calf(b, p) {
  b.box(p.skin, 0, -.016, .017, .192, .173, .198, .062);
  b.profile([[-.188, .073, .071, p.skin], [-.137, .085, .087, p.skin, -.012],
    [-.079, .099, .107, p.skin, -.008], [.009, .086, .091, p.skin]], 12, .81);
  b.profile([[-.29, .09, .089, ice], [-.166, .095, .103, p.top, -.01],
    [-.146, .102, .106, white, -.01], [-.135, .102, .107, p.top, -.011],
    [-.123, .103, .109, white, -.011], [-.105, .105, .111, white, -.011]], 12, .66);
}
function shoe(b, p, s) {
  b.box(boot, 0, -.113, .054, .274, .044, .415, .019);
  b.box(white, 0, -.079, .054, .285, .055, .42, .024);
  b.box(p.top, 0, -.025, .05, .269, .13, .398, .052);
  b.box(p.shade, 0, .017, -.02, .245, .135, .252, .044);
  b.box(p.edge, 0, -.008, .135, .246, .1, .178, .037, .215);
  b.box(white, 0, -.034, .199, .251, .077, .105, .031, .15);
  b.box(p.band, s * .133, -.014, .076, .017, .051, .165, .007, .235);
  b.box(white, s * .136, -.013, .042, .016, .086, .051, .005, -.52);
  for (let j = 0; j < 3; j++)
    b.box(white, 0, .071 - .014 * j, .066 + .041 * j, .144, .018, .022, .007, .31, (j % 2 - .5) * .22);
}
function bicep(b, p) {
  b.profile([[-HUMERUS - .061, .055, .059, p.skin], [-.332, .097, .103, p.skin],
    [-.262, .114, .123, p.skin, .007], [-.207, .132, .148, p.skin, .023],
    [-.166, .13, .141, p.skin, .021], [-.094, .111, .119, p.skin, .006]], 12, .8, .39);
  b.profile([[-.157, .077, .081, p.skin], [-.107, .137, .146, p.skin],
    [-.025, .159, .167, p.skin], [.053, .142, .155, p.skin],
    [.112, .093, .099, p.skin], [.128, .057, .065, p.skin]], 12, .79, .29);
}
function forearm(b, p) {
  b.profile([[-.304, .084, .091, p.skin], [-.213, .094, .101, p.skin, .002],
    [-.108, .114, .123, p.skin, .001], [-.054, .116, .12, p.skin],
    [.019, .091, .098, p.skin], [.041, .072, .077, p.skin]], 12, .77, .32);
  b.profile([[-.302, .104, .108, p.shade], [-.283, .112, .114, p.band],
    [-.235, .111, .117, p.edge], [-.219, .113, .119, p.shade],
    [-.213, .109, .114, p.band], [-.193, .114, .12, p.band]], 12, .74, .6);
}
function fist(b, p, s) {
  b.box(boot, 0, -.007, -.006, .218, .171, .198, .043);
  for (let j = 0; j < 4; j++) {
    const x = (1.5 - j) * .05 * s, y = j === 0 ? -.013 : j === 3 ? -.01 : .003;
    b.box(p.skin, x, .051 + y, .036, .049, .106, .119, .02);
    b.box(midnight, x, .01 + y, .067, .05, .088, .079, .015);
  }
  b.box(p.skin, -.089 * s, .041, .073, .074, .095, .075, .027, -.2, 0, -.33 * s);
  b.box(p.shade, 0, -.066, .035, .211, .037, .126, .016);
}
function glove(b, p, s) {
  b.box(p.shade, 0, -.05, -.018, .253, .227, .227, .084);
  b.box(p.top, 0, .049, .008, .308, .251, .286, .091, 0, 0, 0, true);
  b.box(p.edge, 0, .089, .079, .214, .127, .155, .057);
  b.box(p.top, -s * .127, -.015, .068, .128, .184, .154, .06, -.06, 0, .35 * s);
  b.box(boot, 0, -.11, -.012, .263, .091, .234, .032);
  b.box(p.sign, 0, -.106, .103, .147, .045, .017, .008);
  lightning(b, 0, .043, .163, .145, p.sign, p.shade);
}

function iron(b, p, tier, bar) {
  const chrome = 0xc3d7fb, steel = 0x7d90b8, slate = 0x3c4867;
  const color = [p.neon, p.band, p.neon, gold, p.neon][tier];
  const rim = [0x303955, steel, p.top, gold, 0x954dff][tier];
  const body = [0x272e48, slate, p.shade, 0x673111, 0x261144][tier];
  const accent = [p.hi, ice, white, lemon, lemon][tier];
  const r = (bar ? .197 : .145) + .015 * tier;
  const a = bar ? .705 : .132, w = (bar ? .188 : .131) + tier * .009;
  const length = a + w + .058;
  const shaft = bar ? .029 : .03;
  const lathe = (rows, s, count = 16, round = .13) => {
    const design = rows.map(([x, r, color]) => [s * x, r, r, color]);
    if (s < 0) {
      design.reverse();
      const last = design[0][3];
      for (let j = 0; j < design.length - 1; j++) design[j][3] = design[j + 1][3];
      design[design.length - 1][3] = last;
    }
    b.profile(design, count, 1, round, true);
  };
  lathe((bar ? [-length,-.696,-.631,-.561,0,.561,.631,.696,length] : [-length,length])
    .map(x=>[x,shaft,chrome]), 1, 12, .78);
  for (const s of [-1, 1]) {
    if (bar) lathe([[.389, .033, slate], [.662, .033, steel]], s, 12);
    lathe([[a - .022, .037, steel], [a - .013, r * .41, chrome],
      [a + w + .009, r * .41, steel], [a + w + .022, r * .34, chrome]], s, 12);
    lathe([[a, r * .88, body], [a + .013, r, rim], [a + .022, r, body],
      [a + w * .4, r, color], [a + w * .47, r * 1.017, accent], [a + w * .53, r * 1.017, color],
      [a + w * .6, r, body], [a + w - .021, r, rim], [a + w - .012, r, rim], [a + w, r * .89, body]], s);
    // The end plate has inset concentric rings, also visible from a side view.
    lathe([[a + w + .001, r * .745, color], [a + w + .005, r * .725, color]], s);
    lathe([[a + w + .006, r * .61, rim], [a + w + .011, r * .59, body]], s);
    lathe([[a + w + .012, r * .375, chrome], [a + w + .023, r * .302, steel],
      [length - .003, r * .259, chrome], [length + .003, r * .211, slate]], s, 8);
    if(bar&&tier>0)for(let l=0;l<tier;l++){
      const offset=a+.024+(l+.5)*(w-.048)/tier;
      lathe([[offset-.004,r,slate],[offset-.003,r*1.029,l%2?rim:steel],
        [offset+.003,r*1.029,slate],[offset+.004,r,body]],s,16);
    }
  }
}

function flash(b, p, celebrate = false) {
  // Thin, asymmetric wedges leave the centre clear so the glove stays readable.
  const n = celebrate ? 14 : 11;
  for (let i = 0; i < n; i++) {
    const a = TAU * i / n, d = (i % 3) * .043;
    const r = (celebrate ? .61 : .115) + d, outer = r + (celebrate ? .215 : .118) + d;
    const w = i % 2 ? .026 : .041, k = r + w;
    const point = (r, x) => [r * cos(a) - x * sin(a), r * sin(a) + x * cos(a)];
    b.emblem([point(r, 0), point(k, w), point(outer, 0), point(k, -w)], 0, i % 3 ? p.hi : white);
    if (i % 2 === 0)
      b.emblem([point(outer, .062), point(outer + w, .102), point(outer + w * .6, .039)], 0, gold);
  }
}

// Two-link analytic IK. The pole steers knees forward and elbows away from the ribs.
// The direction remains valid at full extension (e.g. at the top of a press).
const dir = vector(), lateral = vector(), boneX = vector(), boneY = vector(), boneZ = vector();
const frame = new T.Matrix4(), joint = vector();
function bend(a, end, lenA, lenB, px, py, pz) {
  dir.subVectors(end, a);
  const d = max(.0001, dir.length()); dir.multiplyScalar(1 / d);
  lateral.set(px, py, pz);
  lateral.addScaledVector(dir, -lateral.dot(dir));
  if (lateral.lengthSq() < 1e-8) lateral.set(dir.y, -dir.x, 0);
  const slide = clamp((d * d + lenA ** 2 - lenB ** 2) / (2 * d), 0, d);
  // Ease the square-root singularity near full extension. A hard clamp there
  // makes the elbow snap for a single frame when the bar reaches lockout.
  const h2 = lenA ** 2 - slide ** 2, soft = lenA * .43;
  const w = clamp(.5 + .5 * h2 / (soft * soft));
  const arc = h2 >= soft * soft ? sqrt(h2) : soft * w * w * (2 - w);
  joint.copy(a).addScaledVector(dir, slide).addScaledVector(lateral.normalize(), arc);
}
function segment(mesh, a, end, basisLength, width, depth = width) {
  boneY.subVectors(a, end);
  const length = max(.0001, boneY.length()); boneY.multiplyScalar(1 / length);
  if (abs(boneY.x) > .9999) boneX.set(0, 0, 1);
  else boneX.set(1, 0, 0);
  boneX.addScaledVector(boneY, -boneY.dot(boneX)).normalize();
  boneZ.crossVectors(boneX, boneY);
  mesh.quaternion.setFromRotationMatrix(frame.makeBasis(boneX, boneY, boneZ));
  mesh.position.copy(a); mesh.scale.set(width, length / basisLength, depth);
}

// Shared by the moving rig and the bag contact query, so upgrades, growth and
// alternating arms never need a second, approximate hit-distance formula.
function upperBody(obj, side, jab, wind, breath, sway) {
  obj.position.set(-.031 * jab * side, .664 + .008 * breath - .047 * wind - .036 * jab, .073 * jab - .032 * wind);
  obj.rotation.set(.105 * jab - .063 * wind, -side * (.408 * jab - .19 * wind),
    .021 * jab * side + .013 * sway, 'YXZ');
}
function guard(obj, side, jab, wind, growth, sway) {
  const x = .312 + .122 * growth + (.1 - .071 * growth) * jab;
  obj.position.set(side * x, .364 + .126 * jab - .091 * wind + .009 * sway,
    .388 + .36 * jab + .058 * growth - .078 * wind);
  obj.rotation.set(.21 + .966 * jab, -.11 * side, -.196 * side, 'YXZ');
  obj.scale.setScalar(1 + .259 * growth);
}

export function createAthlete(id) {
  id = id === 2 ? 2 : id === 1 ? 1 : 0;
  const p = teams[id], lead = id ? -1 : 1;
  const root = new T.Group(); root.name = ['Volt', 'Blaze', 'Lime'][id];
  const cloth = new T.MeshPhongMaterial({ vertexColors: true, specular: 0x151220, shininess: 21 });
  const metal = new T.MeshPhongMaterial({ vertexColors: true, specular: 0x4c5371, shininess: 32 });
  const glint = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide });
  glint.forceSinglePass = true;
  const owned = new Set();
  function group(parent, name) {
    const obj = new T.Group();
    obj.name = name;
    parent.add(obj);
    return obj;
  }
  function part(parent, name, draw, material = cloth) {
    const geometry = typeof draw === 'function' ? shape(draw) : draw;
    const obj = new T.Mesh(geometry, material);
    obj.name = name;
    parent.add(obj); owned.add(geometry);
    return obj;
  }
  const rig = group(root, 'Stance'), trunk = group(rig, 'Spine'), neck = group(trunk, 'Neck');
  const body = part(trunk, 'Singlet', b => tank(b, p));
  const hips = part(rig, 'Shorts', b => shorts(b, p));
  const champ = part(trunk, 'Champion', belt, metal);
  const head = group(neck, 'Head');
  head.position.y = .236;
  part(head, 'Quiff', b => headShape(b, p, id));
  const tails = part(head, 'Ribbons', b => bandTails(b, p, id));
  tails.position.set(-lead * .244, .166, -.303);
  const gaze = part(head, 'Eyes', eyes);
  gaze.position.set(0, -.021, .257);
  const faces = ['grin', 'laugh', 'frown'].map(label => part(head, label, b => grin(b, label)));
  const medals = [-1, 0, 1].map(n => part(head, 'Rank', b => {
    const star = Array.from({ length: 10 }, (_, j) => {
      const a = TAU * j / 10, r = j % 2 ? .016 : .036;
      return [sin(a) * r, cos(a) * r];
    });
    b.emblem(star, .322, n === 0 ? lemon : gold, .012, 0xc37913);
  }, metal));
  let gearTier = -1, steelShape, steelBend, bentBy = 0;
  const noGear = new T.BufferGeometry();
  const bar = part(trunk, 'Bar', noGear, metal);
  const impact = part(rig, 'Power', b => flash(b, p), glint);
  const aura = part(rig, 'Level', b => flash(b, p, true), glint);
  const calfGeo = shape(b => calf(b, p)), upperGeo = shape(b => bicep(b, p)), foreGeo = shape(b => forearm(b, p));
  const limbs = [-1, 1].map(s => {
    const brow = part(head, 'Brow', b => {
      const poly = [[-.107, .026], [.09, .038], [.107, -.028], [-.086, -.022]];
      b.emblem(poly.map(([x, y]) => [s * x, y]), .306, 0x251516, .041, 0x170e18);
    });
    return { s, brow, hip: vector(), ankle: vector(), origin: vector(), target: vector(),
      thigh: part(rig, 'Thigh', b => thigh(b, p, s)), calf: part(rig, 'Shin', calfGeo),
      foot: part(rig, 'Sneaker', b => shoe(b, p, s)), arm: part(trunk, 'Deltoid', upperGeo),
      forearm: part(trunk, 'Wrist', foreGeo), hand: part(trunk, 'Grip', b => fist(b, p, s)),
      glove: part(trunk, 'Glove', b => glove(b, p, s)), weight: part(trunk, 'Dumbbell', noGear, metal) };
  });
  const wardrobe = createWardrobe({root, rig, trunk, body, head, limbs, p, part, owned, cloth, metal, bar});
  // Only allocate currently equipped plates, and share the dumbbell between hands.
  function equip(tier) {
    if (tier === gearTier) return;
    gearTier = tier;
    for (const old of [limbs[0].weight.geometry, bar.geometry]) if (owned.delete(old)) old.dispose();
    const dumbbell = shape(b => iron(b, p, tier, false));
    bar.geometry = shape(b => iron(b, p, tier, true));
    const position=bar.geometry.attributes.position.array;
    steelShape=position.slice();steelBend=new Float32Array(position.length/3);bentBy=0;
    for(let i=0;i<steelBend.length;i++)steelBend[i]=between(abs(position[i*3]),.562,.704);
    owned.add(dumbbell); owned.add(bar.geometry);
    for (const limb of limbs) limb.weight.geometry = dumbbell;
  }
  let lastAction = '', lastPhase = 0, swing = lead, stride = .25 * id;
  let currentGrowth = 0, currentSway = 0, currentBreath = 0;
  const proxy = new T.Object3D();
  const grasp=vector(), inverse=new T.Quaternion();
  // Return the world position of the knuckles without changing the displayed pose.
  // The straight reaches its peak at phase .45 and retracts after .482.
  function knuckles(out) {
    out.set(0, .1745, .038);
    guard(proxy, swing, 1, 0, currentGrowth, currentSway);
    proxy.updateMatrix(); out.applyMatrix4(proxy.matrix);
    upperBody(proxy, swing, 1, 0, currentBreath, currentSway);
    proxy.scale.setScalar(1); proxy.updateMatrix();
    return out.applyMatrix4(proxy.matrix);
  }
  function punchPoint(out = vector(), peak = true) {
    if (!peak && lastAction === 'punch')
      return limbs[swing > 0 ? 1 : 0].glove.localToWorld(out.set(0, .1745, .038));
    return rig.localToWorld(knuckles(out));
  }
  function update(s = {}, t = 0, dt = 0) {
    const action = s.action || 'idle';
    const reduced = !!s.reduced;
    const power = max(0, Number(s.power) || 0);
    const g = clamp(s.growth ?? power / (power + 150));
    const rank = max(0, s.rebirth | 0);
    const skin=clamp(s.skin|0,0,8), level=clamp(s.step|0,0,10);
    const cast=clamp(s.cast||0), ascend=clamp(s.ascend||0), jump=clamp(s.jump||0);
    const pull=clamp(s.pull||0), tug=between(pull,0,.14);
    const form=s.form||skin, finale=form===8&&ascend>0, strike=clamp(s.strike||0);
    const slam=finale?pulse(strike,.009,.5/1.53,.39,.897):0;
    const charge=finale?between(ascend,.146,.87)*(1-between(strike,.035,.317)):0;
    const crush=form===5?pulse(ascend,.313,.44,.468,.665):0;
    const airborne=sin(PI*jump), landing=pulse(jump,.753,.938,.954,1);
    const shift=sin(PI*ascend), ability=pulse(cast,0,.244,.727,1);
    const newPath=s.step!==undefined||s.skin!==undefined;
    const slouch=newPath&&!skin&&!pull&&!ascend&&!cast&&action==='idle'?(level?.17:1)*(1-g):0;
    const phase = clamp(s.phase || 0), speed = clamp(s.speed ?? 1);
    const walking = action === 'walk', running = action === 'run', moving = walking || running;
    const curl = action === 'curl', duel = action === 'duel', boxing = action === 'punch';
    const liftingSide = s.outerLift ? -lead : lead;
    const pressing = action === 'barbell', squatting = action === 'squat';
    const win = action === 'win', lose = action === 'lose', reborn = action === 'rebirth';
    const tier = clamp(s.tier | 0, 0, 4);
    if (curl || duel || squatting || pressing) equip(tier);
    if (lastAction === 'punch' && lastPhase > .38 && (!boxing || lastPhase > phase + .34)) swing *= -1;
    const tt = reduced ? 0 : t + id * .83;
    const breath = sin(tt * 3.2), sway = sin(tt * 2.1);
    currentBreath = breath; currentSway = sway; currentGrowth = g;
    const lift = (curl || duel || pressing) ? pulse(phase, .015, .475, .542, .99) : 0;
    const squat = squatting ? pulse(phase, .01, .46, .525, .965) : 0;
    const press = pressing ? lift : 0;
    const punch = boxing ? pulse(phase, .17, .45, .482, .845) : 0;
    const wind = boxing ? pulse(phase, 0, .165, .21, .351) : 0;
    const stepRate = running ? 1.55 + speed * .77 : .85 + speed * .76;
    if (moving) {
      if (dt <= 0) stride = (t * stepRate + .25 * id) % 1;
      else stride = (stride + stepRate * min(.1, dt)) % 1;
    }
    const pace = running ? .69 + .31 * speed : walking ? .38 + .62 * speed : 0;
    // Walking has a double-support phase. Running trades that overlap for flight.
    const contact = running ? .377 : .58, gait = TAU * (stride - contact * .5);
    const step = -sin(gait) * pace, bounce = (running ? -1 : 1) * cos(2 * gait) * pace;
    const celebrate = win ? .77 + .23 * sin(tt * 6.8) : 0;
    const rise = ascend ? shift : reborn ? pulse(phase, .075, .455, .545, .925) : 0;
    const hop = reduced ? 0 : win ? .089 * max(0, sin(tt * 6.8)) ** 2
      : finale?.063*rise:form===5&&ascend?.423*pulse(ascend,.005,.234,.25,.434):.231 * rise;
    const effort = max(lift, squat, punch, rise, tug, ability);
    const pressDip = pressing ? pulse(phase, 0, .084, .097, .24) : 0;
    rig.scale.setScalar(1 + .205 * g + .023 * min(1, rank) + (reduced ? 0 : .049 * rise));
    const flip=!reduced&&form===1&&ascend?-TAU*between(ascend,.256,.809):0;
    rig.rotation.set(flip,reborn&&!ascend&&!reduced?TAU*between(phase,.055,.912):0,0);
    // Pivot the aerial roll about the athlete's mid-point, not the feet.
    const centre=rig.scale.x*(1.042+hop);
    rig.position.set(0,centre*(1-cos(flip)),-centre*sin(flip));

    // Hips move back as the knees fold. The shoes are independent contact targets.
    upperBody(trunk, swing, punch, wind, breath, sway);
    if (moving) trunk.position.x = -.028 * sin(TAU * stride) * pace;
    trunk.position.y += hop - .282 * squat - .064 * pressDip - .094 * lose
      + (running ? .014 + bounce * .041 : bounce * .017);
    trunk.position.z -= .224 * squat + .043 * lose;
    trunk.rotation.x += .261 * squat + .142 * lose + (running ? .184 : .045 * pace)
      - .048 * lift * (curl || duel) - .064 * celebrate;
    trunk.rotation.y += (running ? .216 : .146) * step + (duel ? -.097 * liftingSide * lift : 0);
    trunk.rotation.z += .025 * step - .046 * lose;
    const strain=reduced?0:sin(t*39)*(.015*tug*pull+.008*(level>=6?press:0));
    trunk.position.y-=.03*slouch+.092*landing+.108*tug-.045*pull+.046*(skin===5?ability:0)+.243*slam+.193*crush;
    trunk.position.z+=.021*slouch+.074*tug+.066*ability;
    trunk.rotation.x+=.109*slouch+.153*landing+(.384-.436*pull)*tug+strain+.136*airborne;
    trunk.rotation.x+=.419*slam+.226*crush-.079*charge;
    if(skin===4)trunk.rotation.x+=.29*ability;
    if(skin===5||skin>=7)trunk.rotation.x+=ability*(.37*between(cast,.36,.54)-.181);
    if(skin===1||skin===2||skin>=7)trunk.rotation.y-=.274*ability;
    const { x: hipX, y: hipY, z: hipZ } = trunk.position;
    const { x: tilt, y: yaw, z: roll } = trunk.rotation;
    hips.position.copy(trunk.position); hips.rotation.y = -.069 * step;
    hips.scale.set(1 + .29 * g, 1 + .065 * g, 1 + .155 * g);
    const rookie=newPath&&!skin?1-g:0;
    const bodyWidth = 1 + .391 * g - .145*rookie, height = 1 + .043 * g + .019 * breath + .092 * press;
    body.scale.set(bodyWidth, height, 1 + .254 * g + .038 * effort + .012 * breath);
    champ.scale.set(1 + .285 * g, 1, 1 + .188 * g); champ.visible = rank > 0;

    neck.position.set(0, (squatting ? .626 : .611) + .022 * g + .011 * breath - .029 * lose - .027 * press,
      (squatting ? .089 : 0) - .072 * press + .013 * lift);
    neck.rotation.set(-.127 - tilt * .68 - .096 * press + .056 * squat + .276 * lose
      - .116 * celebrate + .011 * sway, -.77 * yaw + .034 * sway, -.52 * roll + .015 * breath, 'YXZ');
    const headSize = newPath?1/(1+.191*g):1 + .026 * g;
    head.scale.setScalar(headSize);head.position.y=.236*headSize;
    tails.rotation.set(.15 * sin(tt * 5.2) + .175 * bounce, .11 * sway - lead * .39 * pace,
      lead * (.079 * sin(tt * 5.9) - .17 * bounce + .065 * lift));
    const blink = (tt + .75) % 3.97;
    const openness = 1 - .952 * pulse(blink, 0, .055, .092, .166);
    gaze.scale.y = openness * (1 - .136 * effort - .34 * lose);
    const expression = lose ? 2 : win || reborn || (id && effort < .75) ? 1 : 0;
    for (let j = 0; j < faces.length; j++) faces[j].visible = expression === j;
    const mouth = faces[expression];
    mouth.scale.y = 1 + .083 * celebrate - .105 * effort;
    mouth.position.y = .124 * (mouth.scale.y - 1);
    for (let j = 0; j < 3; j++) {
      medals[j].visible = rank > j;
      medals[j].position.set((j - .5 * (min(rank, 3) - 1)) * .076, .164, 0);
    }

    const spread = .378 + .144 * g-.045*rookie;
    const shoulderY = .431 * height + .075 * press - .038 * lose + .019 * effort-.05*slouch;
    const barX = .561 + .135 * g, barY = pressing ? .427 + 1.017 * press + .053 * g : .479 + .017 * g;
    const barZ = pressing ? .329 + .049 * g + .102 * sin(PI * press)
      - .323 * between(press, .797, 1) : -.154 - .030 * g;
    bar.visible = pressing || squatting;
    if (bar.visible) {
      bar.position.set(0, barY, barZ); bar.scale.set(1 + .233 * g, 1 + .075 * g, 1 + .075 * g);
      const sag=(newPath?.006+.005*tier+.018*effort+abs(strain):0);
      if(abs(bentBy-sag)>.0005){
        const attr=bar.geometry.attributes.position;
        for(let i=0;i<steelBend.length;i++)attr.array[i*3+1]=steelShape[i*3+1]-steelBend[i]*sag;
        attr.needsUpdate=true;bentBy=sag;
      }
    }
    impact.visible = false;
    aura.visible = !reduced && s.aura!==false && (reborn||ascend) && rise > .01&&!finale;
    if (aura.visible) {
      aura.position.set(0, 1.122 + hop, -.17); aura.rotation.set(-.2, -rig.rotation.y, .64 * phase, 'YXZ');
      aura.scale.setScalar(.71 + phase * .94); glint.opacity = min(1, 1.5 * rise);
    }

    for (const leg of limbs) {
      const side = leg.s;
      leg.brow.position.set(side * .128, .057 - .013 * effort + .015 * celebrate + .007 * lose, 0);
      leg.brow.rotation.z = side * (.399 + .071 * effort - .169 * celebrate - .746 * lose);
      const cycle = (stride + (side < 0 ? .5 : 0)) % 1;
      const drive = step * side;
      const ground = clamp(cycle / contact), flight = clamp((cycle - contact) / (1 - contact));
      const travel = flight > 0 ? -cos(PI * flight) - .17 * sin(TAU * flight) : 1 - 2 * ground;
      const air = moving ? sin(PI * flight) : 0;
      const toe = running ? .31 : .194, heel = -.139;
      const footAngle = pace * (flight > 0
        ? lerp(toe, heel, ease(flight)) + (running ? .391 : .165) * sin(TAU * flight)
        : heel * (1 - between(ground, 0, .158)) + toe * between(ground, .779, 1));
      const footScale = newPath?1/(1+.173*g):1 + .155 * g;
      const edge = footAngle > 0 ? .2615 : -.1535;
      const soleY = (ANKLE * cos(footAngle) + edge * sin(footAngle)
        - .018 * (cos(footAngle) + abs(sin(footAngle)) - 1)) * footScale;
      const footZ = moving ? (running ? .304 : .229) * travel * pace
        + (ANKLE * sin(footAngle) + edge * (1 - cos(footAngle))) * footScale
        : boxing ? -.106 * lead * side : .023 * side * lead;
      leg.ankle.set(side * (.184 + .06 * g + (squatting ? .065 : boxing ? .043 : 0)
        +.069*pull+.042*landing-.022*slouch),
        soleY + hop + (1-airborne)*air * (running ? .163 : .061) * pace+airborne*(side===lead?.173:.081),
        footZ*(1-airborne)+side*lead*airborne*.163-.107*pull+side*.086*tug);
      leg.foot.position.copy(leg.ankle);
      leg.foot.rotation.set(footAngle+.257*airborne, side * (moving ? .036 : .139 + .154 * squat), 0, 'YXZ');
      leg.foot.scale.setScalar(footScale);
      leg.hip.set(hipX + side * (.151 + .047 * g), hipY, hipZ + .013 * drive);
      bend(leg.hip, leg.ankle, THIGH, CALF, side * (.15 + .24 * squat), 0, 1);
      segment(leg.thigh, leg.hip, joint, THIGH, 1 + .277 * g);
      segment(leg.calf, joint, leg.ankle, CALF, 1 + .191 * g);

      const active = side === swing, weighted = curl || (duel && side === liftingSide);
      const { origin, target, hand, glove, weight } = leg;
      origin.set(side * spread, shoulderY, 0);
      let px = .395, py = -.644, pz = -.93, angle = .042, twist = 0, cant = 0;
      let reachX = .489 + .2 * g, reachY = -.041 + .013 * sway * side, reachZ = .154 + .018 * breath;
      if (weighted) {
        reachX = .565 + .167 * g - .03 * lift + (duel ? .079 : 0);
        reachY = -.096 + (.493 + (duel ? .083 : 0)) * lift;
        // Larger plates and wider torsos need a correspondingly wider wrist arc.
        reachZ = .277 + .014 * tier + .046 * g + (.137 + .014 * g) * lift
          + .105 * sin(PI * lift) + (duel ? .036 : 0);
        px = .328; py = -1; pz = -.379;
        angle = -.44 + .808 * lift; twist = side * (.143 - .07 * lift); cant = side * .054 * lift;
      } else if (bar.visible) {
        reachX = barX; reachY = barY; reachZ = barZ;
        px = squatting ? .826 : .35 + .402 * press; py = -1; pz = squatting ? .532 : -.08;
        angle = squatting ? -.378 : -.14 + press * .107;
      } else if (boxing) {
        const jab = active ? punch : 0;
        guard(glove, side, jab, active ? wind : 0, g, sway);
        reachX = glove.position.x * side; reachY = glove.position.y; reachZ = glove.position.z;
        px = .642; py = -1; pz = -.188;
        if (active && !reduced && phase > .414 && phase < .71) {
          // Sparks stay at the bag as the arm retracts. Turn them toward the camera.
          const progress = (phase - .414) / .296;
          impact.visible = true; knuckles(impact.position);
          impact.position.x -= .26 * sin(root.rotation.y);
          impact.position.z += .26 * cos(root.rotation.y);
          impact.position.y += .095;
          impact.rotation.set(-.31, -root.rotation.y, side * progress * .44, 'YXZ');
          impact.scale.setScalar((1.05 + .751 * ease(progress)) * (1 + .154 * g)*(level>=3?1.27:1));
          glint.opacity = pulse(progress, 0, .084, .245, 1);
        }
      } else if (moving&&!ascend) {
        reachX = spread + .091 + .095 * g;
        reachY = (running ? .199 : -.032) + (running ? .14 : .041) * -drive;
        reachZ = (running ? .139 : .068) - (running ? .366 : .281) * drive;
        px = .132; py = -1; pz = -.89; angle = -.44 * drive; twist = -.371 * side;
      } else if (win || reborn || ascend) {
        const cheer = win ? 1 : ease(rise * 1.25);
        reachX = lerp(reachX, spread + .215 + .092 * celebrate + .134 * rise, cheer);
        reachY = lerp(reachY, .588 + .259 * celebrate + .367 * rise, cheer);
        reachZ = lerp(reachZ, .148 + .043 * sway, cheer) + .211 * sin(PI * cheer);
        px = lerp(px, 1, cheer); py = lerp(py, -.588, cheer); pz = lerp(pz, -.392, cheer);
        angle = lerp(angle, .108, cheer); cant = side * (.305 - .482 * rise) * cheer;
      } else if (lose) {
        reachX = spread + .048 + .053 * g; reachY = -.194; reachZ = .125; angle = -.51;
      } else if (duel) {
        reachX = spread + .014; reachY = .095; reachZ = .251; px = 1; py = -.334; pz = -.414;
      }
      if(!bar.visible&&!weighted&&!boxing&&!duel){
        if(skin>=7&&side===1&&!moving&&!win&&!lose&&!reborn){
          reachX+=.064;reachY+=.115;reachZ+=.236;
        }
        if(airborne>0){
          reachX=lerp(reachX,spread+.361,airborne);
          reachY=lerp(reachY,side===lead?.673:.322,airborne);
          reachZ=lerp(reachZ,.103+.14*side*lead,airborne);cant=-.621*side*airborne;
        }
        if(ability>0){
          let x=spread+.206,y=.461,z=.446;
          if(skin===1||skin===2){
            x=side>0?.29:spread+.086;y=side>0?.576:.083;z=side>0?.691:.146;
          }else if(skin===3){
            x=spread+.414;y=.52;z=.153;cant=-.61*side*ability;
          }else if(skin===4){
            x=spread+.117;y=-.127;z=-.237;
          }else if(skin===5||skin>=7){
            const drop=between(cast,.316,.558);
            x=side>0?spread+.099:spread+.159;
            y=side>0?.963-.637*drop:.228;z=side>0?.137+.536*drop:.123;
            px=.75;pz=-.147;
          }else if(skin===6){x=spread+.103;y=.481+side*.114;z=.493;}
          reachX=lerp(reachX,x,ability);reachY=lerp(reachY,y,ability);reachZ=lerp(reachZ,z,ability);
        }
        if(ascend&&form===5){
          reachY=lerp(reachY,-.109,crush);reachZ=lerp(reachZ,.274,crush);
        }
        if(ascend&&form===6){
          reachX=spread+.118+.217*shift;
          reachY+=side*.145*shift;reachZ+=.183*shift;
        }
        if(finale){
          reachX=lerp(reachX,spread+.215,charge);
          reachY=lerp(reachY,side>0?.72:.417,charge);
          reachZ=lerp(reachZ,side>0?.242:.314,charge);
          if(side<0){reachX+=.176*slam;reachY+=.22*slam}
        }
      }
      target.set(reachX * side, reachY, reachZ);
      if(slam&&side>0){
        inverse.copy(trunk.quaternion).invert();
        grasp.set(.451,.539*(1+.118*g),.608).sub(trunk.position).applyQuaternion(inverse);
        target.lerp(grasp,slam);px=1;py=-.816;pz=.145;
      }
      if(tug&&!(form>=7&&side<0)){
        // A world-height grip stays on the embedded handle as hips and feet slide.
        inverse.copy(trunk.quaternion).invert();
        grasp.set(.048*side,1.15+.061*side,.6).divideScalar(rig.scale.x).sub(trunk.position).applyQuaternion(inverse);
        target.lerp(grasp,tug);px=.825;py=-.883;pz=-.091;
      }
      // A soft reach transition for free hands. Shared bars always lock immediately.
      if (!bar.visible && !weighted && !boxing && !moving && !win && !reborn && !pull&&!ascend&&!cast&&!jump&&dt > 0 && lastAction)
        target.lerp(hand.position, Math.exp(-min(dt, .102) * 21));
      bend(origin, target, HUMERUS + .019 * g, ULNA + .026 * g, side * px, py, pz);
      const flex = weighted ? lift : pressing ? 1 - .5 * lift : effort;
      const breadth = 1 + .536 * g + .083 * flex-.151*rookie;
      segment(leg.arm, origin, joint, HUMERUS, breadth, breadth + .089 * flex);
      segment(leg.forearm, joint, target, ULNA, 1 + .356 * g + .046 * flex-.147*rookie);
      glove.visible = boxing; hand.visible = !boxing; weight.visible = weighted;
      hand.position.copy(target); hand.rotation.set(angle, twist, cant, 'YXZ');
      hand.scale.setScalar(1 + .259 * g);
      if (weighted) {
        weight.position.copy(target); weight.rotation.set(angle, twist, cant, 'YXZ');
        weight.scale.setScalar(1 + .15 * g + (duel ? .227 : 0));
      }
    }
    wardrobe.pose(s, t, dt, g, effort);
    lastPhase = phase; lastAction = action;
  }
  function dispose() {
    wardrobe.dispose();
    root.removeFromParent();
    for (const g of owned) g.dispose();
    owned.clear(); cloth.dispose(); metal.dispose(); glint.dispose();
    root.clear();
  }
  update();
  lastAction = '';
  return { root, update, punchPoint, dispose };
}
