import * as T from '../vendor/three.module.min.js';
import { createTraining,exercise,activity } from './avatar-training.js';
import { createArsenal,costumeMove } from './avatar-weapons.js';
import { createShell } from './avatar-forms.js';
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

const THIGH = .296, CALF = .288, ANKLE = .135;
const HUMERUS = .318, ULNA = .348;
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
  const empty = new T.BufferGeometry(), noGear = new T.BufferGeometry();
  const body = part(trunk, 'Singlet', empty), hips = part(rig, 'Shorts', empty);
  const head = group(neck, 'Head'), skull = part(head, 'Skull', empty);
  const gaze = part(head, 'Eyes', empty);
  const visorPivot = group(head, 'Hinge');
  visorPivot.position.set(0,.202,.036);
  const hood = part(visorPivot, 'Visor', empty, metal);
  hood.position.set(0,-.202,-.036);
  const faces = ['grin', 'laugh', 'frown'].map(label => part(head, label, empty));
  let gearTier = -1, steelShape, steelBend, bentBy = 0;
  const bar = part(trunk, 'Bar', noGear, metal);
  const impact = part(rig, 'Power', b => flash(b, p), glint);
  const aura = part(rig, 'Level', b => flash(b, p, true), glint);
  const limbs = [-1, 1].map(s => ({
    s, hip: vector(), ankle: vector(), origin: vector(), target: vector(),
    thigh: part(rig,'Thigh',empty), calf: part(rig,'Shin',empty),
    foot: part(rig,'Sneaker',empty), arm: part(trunk,'Deltoid',empty),
    forearm: part(trunk,'Wrist',empty), hand: part(trunk,'Grip',empty),
    glove: part(trunk,'Glove',b=>glove(b,p,s)), weight: part(trunk,'Dumbbell',noGear,metal)
  }));
  const selectShell=createShell({body,hips,skull,gaze,faces,limbs,p,owned,shape,empty,hood});
  const station = createTraining({rig,trunk,limbs,part,owned,metal});
  const arsenal = createArsenal({trunk,limbs,part,owned,metal});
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
  let lastJump=0,settle=1;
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
    const stationId=exercise(s),action=activity(s,stationId);
    const reduced = !!s.reduced;
    const power = max(0, Number(s.power) || 0);
    const g = clamp(s.growth ?? power / (power + 150));
    const rank = max(0, s.rebirth | 0);
    const skin=clamp(s.skin|0,0,8), level=clamp(s.step|0,0,10);
    const cast=costumeMove(s,skin), ascend=clamp(s.ascend||0), jump=clamp(s.jump||0);
    const pull=clamp(s.pull||0), tug=between(pull,0,.14);
    const form=s.form||skin, finale=form===8&&ascend>0, strike=clamp(s.strike||0);
    const slam=finale?pulse(strike,.009,.5/1.53,.39,.897):0;
    const charge=finale?between(ascend,.146,.87)*(1-between(strike,.035,.317)):0;
    const crush=form===5?pulse(ascend,.313,.44,.468,.665):0;
    // V3 already transmits a height fraction, including the held flight
    // plateau. Legacy callers without world state still pass a phase 0..1.
    const heightSignal=s.world!=null||s.jumpTime!=null;
    const airborne=heightSignal?jump:sin(PI*jump);
    if(heightSignal&&dt>0&&dt<.2&&lastJump>0&&!jump)settle=0;
    else if(jump||dt<=0||dt>=.2)settle=1;
    settle=clamp(settle+max(0,dt)/.211);lastJump=jump;
    const landing=stationId>=0||pull||ascend?0:heightSignal?
      pulse(settle,0,.235,.358,1):pulse(jump,.753,.938,.954,1);
    const shift=sin(PI*ascend), ability=pulse(cast,0,.244,.727,1);
    selectShell(skin,skin?0:clamp(s.palette|0,0,5));
    const slouch=!skin&&!pull&&!ascend&&!cast&&action==='idle'?(level?.024:.159)*(1-g):0;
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
    // At level six the weight slows through the sticking point. The second
    // push only starts after the elbows have stopped accelerating.
    const heavy=level>=6&&(curl||duel||pressing||squatting);
    const resisted=heavy?phase-.056*pulse(phase,.067,.312,.369,.538):phase;
    const lift = (curl || duel || pressing) ? pulse(resisted, .015, .475, .542, .99) : 0;
    const squat = squatting ? pulse(resisted, .01, .46, .525, .965) : 0;
    const press = pressing ? lift : 0;
    const punch = boxing ? pulse(phase, .17, .45, .482, .845) : 0;
    const wind = boxing ? pulse(phase, 0, .165, .21, .351) : 0;
    const stepRate = (running ? 1.55 + speed * .77 : .85 + speed * .76)*(skin===5?.779:skin===1?1.115:skin===8?.84:1);
    if (moving) {
      if (dt <= 0) stride = (t * stepRate + .25 * id) % 1;
      else stride = (stride + stepRate * min(.1, dt)) % 1;
    }
    const gliding=skin===8&&!s.tread&&stationId<0&&moving;
    const pace = (gliding?.162:1)*(running ? .69 + .31 * speed : walking ? .38 + .62 * speed : 0);
    // Walking has a double-support phase. Running trades that overlap for flight.
    const contact = running ? .377 : .58, gait = TAU * (stride - contact * .5);
    const step = -sin(gait) * pace, bounce = (running ? -1 : 1) * cos(2 * gait) * pace;
    const celebrate = win ? .77 + .23 * sin(tt * 6.8) : 0;
    const rise = ascend ? shift : reborn ? pulse(phase, .075, .455, .545, .925) : 0;
    const stationLift=station.begin(stationId,phase,t,g,reduced);
    const free=!station.enabled&&!tug&&!ascend&&!jump&&!win&&!lose&&!reborn&&!boxing&&!duel&&!curl&&!squatting&&!pressing;
    const planted=free&&!moving&&!cast;
    const workout=station.enabled||stationId===12||boxing||duel||curl||squatting||pressing||!!s.tread||win||lose||reborn;
    const attacking=arsenal.begin(s,skin,workout,moving);
    const hover=skin===8&&free&&!workout ? .094 + .028 * sin(tt*2.7) : 0;
    const hop = hover + stationLift + (reduced ? 0 : win ? .089 * max(0, sin(tt * 6.8)) ** 2
      : finale?.063*rise:form===5&&ascend?.423*pulse(ascend,.005,.234,.25,.434):.231 * rise);
    const effort = max(lift,squat,punch,rise,tug,ability,attacking,station.effort);
    const pressDip = pressing ? pulse(phase, 0, .084, .097, .24) : 0;
    rig.scale.setScalar(1.058 + .153 * g + .018 * min(1, rank) + (reduced ? 0 : .049 * rise));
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
    const strain=reduced?0:sin(t*39)*(.015*tug*pull+.009*(heavy?max(lift,squat):0));
    trunk.position.y-=.03*slouch+.092*landing+.108*tug-.045*pull+.046*(skin===5?ability:0)+.243*slam+.193*crush;
    trunk.position.z+=.021*slouch+.074*tug+.066*ability;
    trunk.rotation.x+=.109*slouch+.153*landing+(.384-.436*pull)*tug+strain+.136*airborne;
    trunk.rotation.x+=.419*slam+.226*crush-.079*charge;
    if(skin===4)trunk.rotation.x+=.29*ability;
    if(skin===5||skin===7)trunk.rotation.x+=ability*(.37*between(cast,.36,.54)-.181);
    if(skin===1||skin===2||skin===7)trunk.rotation.y-=(skin===2?-.274:.274)*ability;
    // Each form has a rest stance, foot separation and running cadence.
    if(free||airborne>0&&moving){
      const rock=skin===5, crouch=skin===1||skin===3, regal=skin===8;
      trunk.position.y-=(crouch?(skin===1?.147:.094):rock?.097:0)*(1-airborne);
      trunk.position.y+=planted&&level>=1?.028:0;
      trunk.position.y+=rock?.021*bounce:0;
      trunk.rotation.x+=(crouch?.191:rock?.142:regal?-.073:0)*(1-airborne);
      trunk.rotation.y+=planted?([0,-.201,.153,-.125,-.059,.126,-.152,.073,0][skin]):0;
      if(rock){trunk.rotation.z+=step*.088;trunk.position.x+=step*.043}
    }
    arsenal.body(s);
    station.posture();station.hold();
    const { x: hipX, y: hipY, z: hipZ } = trunk.position;
    const { x: tilt, y: yaw, z: roll } = trunk.rotation;
    hips.position.copy(trunk.position); hips.rotation.y = -.069 * step;
    hips.scale.set(1 + .29 * g, 1 + .065 * g, 1 + .155 * g);
    const rookie=!skin?1-g:0;
    const bodyWidth = 1 + (skin===5?.268:.338) * g - .044*rookie, height = 1 + .043 * g + .019 * breath + .092 * press;
    body.scale.set(bodyWidth, height, 1 + .254 * g + .038 * effort + .012 * breath);
    neck.position.set(0, (squatting ? .626 : .611) + .022 * g + .011 * breath - .029 * lose - .027 * press,
      (squatting ? .089 : 0) - .072 * press + .013 * lift);
    neck.rotation.set(-.127 - tilt * .68 - .096 * press + .056 * squat + .276 * lose
      - .116 * celebrate + .011 * sway, -.77 * yaw + .034 * sway, -.52 * roll + .015 * breath, 'YXZ');
    const headSize = (skin===5?.92:1)/(1+.158*g);
    head.scale.setScalar(headSize);head.position.y=(skin===0?.241:skin===5?.184:.216)*headSize;
    if(skin===7||skin===8)neck.position.z+=.039;
    if(skin===5||skin===1)neck.position.z+=free?.082:.021;
    visorPivot.visible=skin===4;
    if(visorPivot.visible){
      const open=ascend?1-between(ascend,.621,.846):s.visorOpen?1:0;
      visorPivot.rotation.x=-1.291*open;
      visorPivot.position.z=.036+.057*sin(PI*open);
    }
    const blink = (tt + .75) % 3.97;
    const openness = 1 - .952 * pulse(blink, 0, .055, .092, .166);
    gaze.scale.y = ([1,3,8].includes(skin)?1:openness)*(1-.105*effort-.34*lose);
    gaze.scale.x=skin===1&&ascend?.01+.99*between(ascend,.562,.707):1;
    const expression = lose ? 2 : win || reborn ? 1 : 0;
    for (let j = 0; j < faces.length; j++) faces[j].visible = expression === j && ![1,3,8].includes(skin);
    const mouth = faces[expression];
    mouth.scale.y = 1 + .083 * celebrate - .105 * effort;
    mouth.position.y = .124 * (mouth.scale.y - 1);
    const spread = [.391,.377,.409,.371,.401,.478,.363,.426,.448][skin]+.148*g;
    const shoulderY = .431 * height + .075 * press - .038 * lose + .019 * effort-.05*slouch-(skin===8&&free?.052:0);
    const barX = .561 + .135 * g, barY = pressing ? .427 + 1.017 * press + .053 * g : .479 + .017 * g;
    const barZ = pressing ? .329 + .049 * g + .102 * sin(PI * press)
      - .323 * between(press, .797, 1) : -.154 - .030 * g;
    bar.visible = pressing || squatting;
    if (bar.visible) {
      bar.position.set(0, barY, barZ); bar.scale.set(1 + .233 * g, 1 + .075 * g, 1 + .075 * g);
      const sag=.006+.005*tier+.018*effort+abs(strain);
      if(abs(bentBy-sag)>.0005){
        const attr=bar.geometry.attributes.position;
        for(let i=0;i<steelBend.length;i++)attr.array[i*3+1]=steelShape[i*3+1]-steelBend[i]*sag;
        attr.needsUpdate=true;bentBy=sag;
      }
    }
    impact.visible = false;
    // Three culls on strict false. Leaving this at numeric 0 draws the
    // celebration flash around the shoes even on the first frame.
    aura.visible = !reduced && s.aura!==false && (reborn||ascend>0) && rise > .01&&!finale;
    if (aura.visible) {
      aura.position.set(0, 1.122 + hop, -.17); aura.rotation.set(-.2, -rig.rotation.y, .64 * phase, 'YXZ');
      aura.scale.setScalar(.71 + phase * .94); glint.opacity = min(1, 1.5 * rise);
    }

    for (const leg of limbs) {
      const side = leg.s;
      const cycle = (stride + (side < 0 ? .5 : 0)) % 1;
      const drive = step * side;
      const ground = clamp(cycle / contact), flight = clamp((cycle - contact) / (1 - contact));
      const travel = flight > 0 ? -cos(PI * flight) - .17 * sin(TAU * flight) : 1 - 2 * ground;
      const air = moving ? sin(PI * flight) : 0;
      const toe = running ? .31 : .194, heel = -.139;
      const footAngle = pace * (flight > 0
        ? lerp(toe, heel, ease(flight)) + (running ? .391 : .165) * sin(TAU * flight)
        : heel * (1 - between(ground, 0, .158)) + toe * between(ground, .779, 1));
      const footScale = 1/(1+.047*g);
      const edge = footAngle > 0 ? (skin?.2615:.1935) : -.1535;
      const soleY = (ANKLE * cos(footAngle) + edge * sin(footAngle)
        - .018 * (cos(footAngle) + abs(sin(footAngle)) - 1)) * footScale;
      const footZ = moving ? (running ? .304 : .229) * travel * pace
        + (ANKLE * sin(footAngle) + edge * (1 - cos(footAngle))) * footScale
        : boxing ? -.106 * lead * side : .023 * side * lead;
      leg.ankle.set(side * (.184 + .06 * g + (squatting ? .065 : boxing ? .043 : 0)
        +.069*pull+.042*landing-.022*slouch
        +(free&&!moving?([-.036,.125,.02,.077,.034,.101,-.017,.072,-.011][skin]):0)
        +(planted&&level>=1?.027:0)),
        soleY + hop + (1-airborne)*air * (running ? .163 : .061) * pace+airborne*(side===lead?.173:.081),
        footZ*(1-airborne)+side*lead*airborne*.163+(planted?side*[-.023,.113,.048,.118,.053,.05,.083,.086,.038][skin]:0)-.107*pull+side*.086*tug);
      leg.foot.position.copy(leg.ankle);
      leg.foot.rotation.set(footAngle+.257*airborne, side * (moving ? .036 : .139 + .154 * squat), 0, 'YXZ');
      leg.foot.scale.setScalar(footScale);station.foot(leg);
      leg.hip.set(hipX + side * (.151 + .047 * g), hipY, hipZ + .013 * drive);
      const rookieStand=planted&&!skin&&!attacking&&level===0;
      bend(leg.hip, leg.ankle, THIGH-(rookieStand?.03:0), CALF-(rookieStand?.032:0), side * (.15 + .24 * squat), 0, 1);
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
        if(planted){
          const right=side>0;
          reachX=spread+[.018,.127,.081,.146,.119,.162,.062,.105,.093][skin]+.069*g;
          reachY=[-.134,.121,.129,.054,-.031,-.072,.231,.065,.028][skin]+.014*sway*side;
          reachZ=[.028,.271,.261,.266,.091,.203,.341,.293,.177][skin]+.014*breath;
          if(skin===1){reachX+=right?.116:0;reachY+=right?.17:-.157;reachZ+=right?.127:.041}
          if(skin===2&&!right){reachX-=.116;reachY+=.179;reachZ+=.123}
          if(skin===3){cant=-.57*side;reachZ+=right?.079:-.061;reachY+=right?-.036:.087}
          if(skin===4){cant=.27*side;reachZ-=.07}
          if(skin===5){px=.66;reachY+=right?.136:0;reachZ+=right?.126:.04}
          if(skin===6){reachY+=right?.103:-.086;reachZ+=right?.036:-.011;cant=.35*side}
          if(skin===7){reachY+=right?.091:-.094;reachZ+=right?.061:-.177}
          if(skin===8){reachY+=right?.219+.04*sway:0;reachZ+=right?.247:0;cant=right?.537:-.28;angle=right?-.74:0}
          if(level>=1) {reachX+=.035;reachY+=.038;reachZ+=.027}
          if(level>=2) {twist=-.346*side;angle-=.163}
        }
        if(moving&&skin===5){reachX+=.084;reachY-=.023;reachZ*=.84}
        if(moving&&skin===8){reachY=.063-.038*drive;reachX+=.046;reachZ=.201-.129*drive}

        if(airborne>0){
          reachX=lerp(reachX,spread+.361,airborne);
          reachY=lerp(reachY,side===lead?.673:.322,airborne);
          reachZ=lerp(reachZ,.103+.14*side*lead,airborne);cant=-.621*side*airborne;
        }
        if(ability>0){
          let x=spread+.206,y=.461,z=.446;
          if(skin===1||skin===2){
            const release=skin===2?side<0:side>0;
            x=release?.29:spread+.086;y=release?.576:.083;z=release?.691:.146;
            if(skin===1&&release){x+=.162*sin(PI*cast);y+=.279*sin(PI*cast);z-=.113*sin(PI*cast)}
          }else if(skin===3){
            x=spread+.414;y=.52;z=.153;cant=-.61*side*ability;
          }else if(skin===4){
            x=spread+.117;y=-.127;z=-.237;
          }else if(skin===8){
            x=spread+(side>0?.122:.021);y=side>0?.554+.07*sin(TAU*cast):.043;
            z=side>0?.59:.2;cant=side>0?.145:-.151;angle=side>0?-2.83:0;
          }else if(skin===5||skin===7){
            const drop=between(cast,.316,.558);
            x=side>0?spread+.099:spread+.159;
            y=side>0?.963-.637*drop:.228;z=side>0?.137+.536*drop:.123;
            px=.75;pz=-.147;
            if(skin===7&&side>0)x+=.146;
            if(skin===5&&side>0){
              const toss=pulse(cast,.21,.458,.54,.814);
              x=spread+.021;y=-.167+.779*toss;z=.251+.39*toss;
            }
          }else if(skin===6){
            const runeAngle=TAU*cast*side;
            x=spread+.047+.169*cos(runeAngle);
            y=.421+side*.114+.117*sin(runeAngle);z=.434+.056*cos(runeAngle);
          }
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
      arsenal.aim(side,target,spread);
      station.aim(leg);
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
      if (!station.enabled && !bar.visible && !weighted && !boxing && !moving && !win && !reborn && !pull&&!ascend&&!cast&&!jump&&!attacking&&dt > 0 && lastAction)
        target.lerp(hand.position, Math.exp(-min(dt, .102) * 21));
      bend(origin, target, HUMERUS + .019 * g-(rookieStand?.047:0), ULNA + .026 * g-(rookieStand?.05:0), side * px, py, pz);
      const flex = weighted ? lift : pressing ? 1 - .5 * lift : effort;
      const breadth = 1 + .442 * g + .083 * flex-.021*rookie;
      segment(leg.arm, origin, joint, HUMERUS, breadth, breadth + .089 * flex);
      segment(leg.forearm, joint, target, ULNA, 1 + .324 * g + .046 * flex-.029*rookie);
      glove.visible = boxing; hand.visible = !boxing; weight.visible = weighted;
      hand.position.copy(target); hand.rotation.set(angle, twist, cant, 'YXZ');
      hand.scale.setScalar((1+.233*g)*(skin===5&&!weighted&&!bar.visible?1.55:1)*(planted&&level>=2?1.086:1));
      hand.geometry=(free||skin===8&&ascend&&side<0)&&!s.tread&&!(attacking&&!cast&&(s.weapon===0||s.weapon===8||s.weapon===15))?leg.open:leg.closed;
      if(skin===1&&(cast||attacking)&&side>0)hand.rotation.x-=1.29*(cast?ability:attacking);
      if(skin===4&&cast)hand.rotation.x-=ability*1.124;
      if(skin===8&&ascend&&side<0)hand.rotation.x-=2.486*shift;

      if (weighted) {
        weight.position.copy(target); weight.rotation.set(angle, twist, cant, 'YXZ');
        weight.scale.setScalar(1 + .15 * g + (duel ? .227 : 0));
      }
    }
    arsenal.draw(s,t,g,slam);
    wardrobe.pose(s,t,dt,g,effort,stride,pace,attacking,cast,airborne,settle);
    lastPhase = phase; lastAction = action;
  }
  function dispose() {
    station.dispose();arsenal.dispose();wardrobe.dispose();
    root.removeFromParent();
    for (const g of owned) g.dispose();
    owned.clear(); cloth.dispose(); metal.dispose(); glint.dispose();
    root.clear();
  }
  update();
  lastAction = '';
  return { root, update, punchPoint, dispose };
}
