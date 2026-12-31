// Orthographic Canvas2D view. Movement, combat and rewards stay in the simulation.
import {
  AERIAL, CRUSH, PITS, SKILLS, STRIKE, START, W, aperture, branchHeight, clamp,
  layout, motion, padAt, rampHeight,
} from './course-data.js';
import { localState } from './course-step.js';
import { altColor, grow, zones } from './rules.js';

const TAU = Math.PI * 2;
const SIDES = [-1, 1];
const BELTS = [-4, 0, 4];
const INK = '#10192e';
const SILVER = '#b7d3e6';
const GOLD = '#ffe27f';
const ICE = '#9decff';
const KIT = ['#479bdf', '#ed7e4c', '#3cc5bd', '#a28de9', '#fd7548', '#95d46a', '#db82d1', '#edbe63', '#b3f3d9'];
const SKIES = [
  ['#497ab7', '#b8dffa', '#416c51'],
  ['#236883', '#a7dbe0', '#315a70'],
  ['#326f68', '#afe2c5', '#385f48'],
  ['#3d54a2', '#b9c9f9', '#424e82'],
  ['#713e52', '#fac397', '#895545'],
  ['#594c91', '#cec1fa', '#5a578b'],
  ['#516ba3', '#fce3a2', '#53688e'],
  ['#2f6d69', '#c3e4b7', '#456755'],
];
const css = color => '#' + color.toString(16).padStart(6, '0');
const finite = (n, fallback = 0) => Number.isFinite(n) ? n : fallback;
const hasPosition = point => Number.isFinite(point?.x) && Number.isFinite(point?.z);
const seen = (set, id) => typeof set?.has === 'function' && set.has(id);

function prepareRoad(plan) {
  return plan.segments.map(segment => {
    const end = segment.n === 4 ? plan.length : segment.b;
    const pits = segment.parts.filter(part => PITS.has(part.type));
    const edges = new Set([segment.a, end, ...segment.profile.map(([at]) => at)]);
    for (const pit of pits) { edges.add(pit.from); edges.add(pit.to); }
    for (let d = segment.a + 3.8; d < end; d += 3.8) edges.add(d);
    const marks = [...edges].sort((a, b) => a - b);
    const slabs = [];
    for (let i = 1; i < marks.length; i++) {
      const a = marks[i - 1], b = marks[i];
      if (b - a < .001 || a < segment.a || b > end) continue;
      const middle = (a + b) / 2;
      slabs.push({
        a, b, yA: rampHeight(segment, a), yB: rampHeight(segment, b),
        pit: pits.find(pit => middle > pit.from && middle < pit.to), stripe: i % 2,
      });
    }
    return { ...segment, slabs, colors: segment.deck.map(css) };
  });
}

// The roof renderer is loaded only when entering a legacy mode.
export async function arena2D(canvas) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) throw new Error('Canvas 2D недоступен');
  const media = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  let w = 0, h = 0, ratio = 1, cx = 0, cy = 0, cz = 5, scale = 15, anchor = .6;
  let sx = 0, sy = 0, zx = 0, zy = 0, tx = 0, ty = 0, angle = .28, tilt = .64;
  let plan, segments, atlas, palette, time = 0, local, reduced = false, first = true;
  let disposed = false, legacy, legacyLoading, usingLegacy = false, sky, skyWorld = -1;
  let zNear = 0, zFar = 0;
  const solids = [];

  function fit() {
    const width = Math.max(1, canvas.clientWidth || globalThis.innerWidth || canvas.width);
    const height = Math.max(1, canvas.clientHeight || globalThis.innerHeight || canvas.height);
    if (w === width && h === height) return;
    w = width;
    h = height;
    ratio = Math.min(finite(globalThis.devicePixelRatio, 1) || 1, 1.35, Math.sqrt(900000 / (w * h)));
    canvas.width = Math.max(1, Math.round(w * ratio));
    canvas.height = Math.max(1, Math.round(h * ratio));
    skyWorld = -1;
    first = true;
  }

  function projection() {
    const c = Math.cos(angle), s = Math.sin(angle);
    sx = c * scale;
    sy = s * tilt * scale;
    zx = -s * scale;
    zy = c * tilt * scale;
    tx = w / 2 - sx * cx - zx * cz;
    ty = h * anchor + cy * scale - sy * cx - zy * cz;
  }

  function project(x, y, z) {
    if (usingLegacy) return legacy.view.project(x, y, z);
    const px = tx + sx * x + zx * z;
    const py = ty + sy * x + zy * z - scale * y;
    return { x: px, y: py, show: px >= -35 && px <= w + 35 && py >= -35 && py <= h + 35 };
  }

  function locate(x, y) {
    const bounds = canvas.getBoundingClientRect?.();
    const localX = x - (bounds?.left || 0), localY = y - (bounds?.top || 0);
    if (usingLegacy) return legacy.view.locate(localX, localY);
    const det = sx * zy - sy * zx;
    if (!det || !Number.isFinite(localX) || !Number.isFinite(localY)) return null;
    const u = localX - tx, v = localY - ty;
    return { x: (zy * u - zx * v) / det, z: (sx * v - sy * u) / det };
  }

  function camera(p, g, movie, dt) {
    const close = movie || g.working || p.tread;
    const zoom = clamp(finite(atlas?.zoom, 1), .5, 1.6);
    const inPlaza = p.z >= -12;
    const viewWidth = movie ? 23 : close ? 29 : 33;
    const viewHeight = close ? 16 : inPlaza ? 25 : 20;
    const targetScale = Math.min(w / Math.min(viewWidth, h > w ? 24 : viewWidth), h / viewHeight) / zoom;
    const weight = first || reduced ? 1 : 1 - Math.exp(-Math.max(.001, finite(dt, .016)) * 9);
    const targetZ = p.z + (p.z < -12 ? -1.5 : 0);
    cx += (p.x - cx) * weight;
    cz += (targetZ - cz) * weight;
    cy += (Math.max(0, finite(p.y)) * .7 - cy) * weight;
    angle += ((movie ? .38 : .27) - angle) * weight;
    tilt += ((movie ? .49 : .57) - tilt) * weight;
    scale += (targetScale - scale) * weight;
    anchor += ((movie ? .68 : inPlaza && !close ? .71 : .65) - anchor) * weight;
    const reach = 20 + h / (scale * tilt) + w * .28 / scale;
    zNear = cz + reach;
    zFar = cz - reach;
    first = false;
    projection();
  }

  function vertex(x, y, z, begin = false) {
    const px = tx + sx * x + zx * z, py = ty + sy * x + zy * z - scale * y;
    if (begin) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }

  function paint(color, stroke) {
    ctx.fillStyle = color;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  function quad(x0, z0, y0, x1, z1, y1, color, stroke) {
    ctx.beginPath();
    vertex(x0, y0, z0, true); vertex(x1, y0, z0);
    vertex(x1, y1, z1); vertex(x0, y1, z1);
    ctx.closePath();
    paint(color, stroke);
  }

  function box(x, y, z, width, height, depth, top, front, side = '#202f49') {
    const a = x - width / 2, b = x + width / 2;
    const n = z + depth / 2, f = z - depth / 2, upper = y + height;
    ctx.beginPath();
    vertex(b, y, f, true); vertex(b, y, n); vertex(b, upper, n); vertex(b, upper, f);
    ctx.closePath();
    paint(side);
    ctx.beginPath();
    vertex(a, y, n, true); vertex(b, y, n); vertex(b, upper, n); vertex(a, upper, n);
    ctx.closePath();
    paint(front);
    quad(a, f, upper, b, n, upper, top, '#e1f4ff24');
  }

  function line(x, y, z, x2, y2, z2, color, thickness = .07) {
    ctx.beginPath();
    vertex(x, y, z, true);
    vertex(x2, y2, z2);
    ctx.lineWidth = Math.max(1, thickness * scale);
    ctx.strokeStyle = color;
    ctx.stroke();
  }

  function ground(fn, elevation = 0) {
    ctx.save();
    ctx.transform(sx, sy, zx, zy, tx, ty - scale * elevation);
    fn();
    ctx.restore();
  }

  function disc(x, z, radius, fill, rim, thickness = .09, elevation = 0) {
    ground(() => {
      ctx.beginPath();
      ctx.arc(x, z, radius, 0, TAU);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (rim) { ctx.strokeStyle = rim; ctx.lineWidth = thickness; ctx.stroke(); }
    }, elevation);
  }

  function add(x, z, draw, margin = 180, elevation = 0) {
    if (z < zFar || z > zNear) return;
    const px = tx + sx * x + zx * z;
    const py = ty + sy * x + zy * z - scale * elevation;
    if (px < -margin || px > w + margin || py < -margin || py > h + margin) return;
    solids.push({ order: sy * x + zy * z, draw });
  }

  function background() {
    if (skyWorld !== plan.w) {
      sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, palette[0]);
      sky.addColorStop(.68, palette[1]);
      sky.addColorStop(1, palette[2]);
      skyWorld = plan.w;
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#172d4c32';
    const crest = h * .39;
    ctx.beginPath();
    ctx.moveTo(0, crest + 12);
    for (let i = 0; i <= 16; i++) {
      const x = i * w / 16;
      ctx.lineTo(x, crest - h * ((i * 13 + plan.w * 5) % 17) / 180);
      ctx.lineTo(x + w * .035, crest + 6);
    }
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
    ctx.fill();
  }

  function architecture(x, z, width, height, depth, accent) {
    box(x, 0, z, width, height, depth, '#9eb6cd', '#3e5b7a');
    box(x, height, z, width * .74, .28, depth * .81, accent, '#31587a');
    for (let i = 1; i * 1.15 < height - .35; i++) {
      line(x - width * .36, i * 1.15, z + depth / 2 + .02,
        x + width * .36, i * 1.15, z + depth / 2 + .02, '#aedeff85', .09);
    }
  }

  function planter(x, z, height) {
    box(x, 0, z, 2.5, .47, 2.5, '#56776a', '#314c56');
    box(x, .48, z, .29, height * .64, .29, '#b39768', '#644b49');
    const p = project(x, height, z);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y - scale * .73);
    ctx.lineTo(p.x + scale * .91, p.y + scale * .51);
    ctx.lineTo(p.x - scale * .08, p.y + scale * .79);
    ctx.lineTo(p.x - scale * .94, p.y + scale * .34);
    ctx.closePath();
    paint(plan.w === 4 ? '#db8751' : '#74c58a', '#e3f6ad64');
  }

  function egg(x, z, y, color) {
    const p = project(x, y, z);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(scale, scale);
    ctx.beginPath();
    ctx.moveTo(0, -.92);
    ctx.bezierCurveTo(.36, -.94, .64, -.26, .59, .08);
    ctx.bezierCurveTo(.54, .58, -.53, .58, -.59, .08);
    ctx.bezierCurveTo(-.64, -.26, -.36, -.94, 0, -.92);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.fillStyle = '#fff0c8';
    ctx.fillRect(-.28, -.41, .15, .41);
    ctx.fillRect(.17, -.08, .14, .12);
    ctx.restore();
  }

  function landmark(point) {
    const { x, z, type } = point;
    const accent = segments[0].colors[2];
    if (type === 'egg') {
      box(x, 0, z - .19, 7.5, .26, 3.5, '#a9bace', '#506298');
      box(x, .26, z - .48, 6.7, .24, 2.83, '#677bc1', '#3c518a');
      const colors = ['#81eeb3', '#b39bff', '#ffd879'];
      for (let i = 0; i < 3; i++) {
        const px = x + (i - 1) * 2.32, pz = z + (i === 1 ? -.08 : .68);
        box(px, .5, pz, 1.46, .22, 1.15, colors[i], '#394d79');
        egg(px, pz, 1.55, colors[i]);
      }
    } else if (type === 'forge') {
      box(x, 0, z - .82, 6.6, .35, 3.35, '#7795b1', '#405a7a');
      box(x, .35, z - .65, 1.8, .83, 1.18, '#7b96b4', '#364762');
      box(x + .31, 1.18, z - .65, 2.47, .28, .9, SILVER, '#40526c');
      box(x + 2.16, .35, z - 1.12, 1.13, 1.65, 1.32, '#ffc274', '#7c493b');
      box(x + 2.16, .85, z - .42, .69, .56, .12, '#ffe08a', '#fa8349');
    } else if (type === 'record') {
      box(x, 0, z - .65, 3.15, 2.9, .43, '#9ed3ed', '#293e62');
      for (let i = 0; i < 3; i++) {
        const y = 2.2 - i * .56;
        line(x - 1.05, y, z - .407, x + .92 - i * .28, y, z - .407, i === 0 ? GOLD : ICE, .12);
      }
    } else if (type === 'district') {
      architecture(x + Math.sign(x) * 5.2, z - 3.4, 3.7, 4.3 + plan.w * .38, 4, accent);
      architecture(x + Math.sign(x) * 8.6, z - 5.2, 4.3, 5.4, 3.2, GOLD);
      disc(x, z, 1.34, '#253b56', accent, .18, .05);
    } else if (type === 'side') {
      disc(x, z, 1.26, '#263d55', accent, .17, .05);
      line(x - .46, .07, z + .34, x, .07, z - .42, ICE, .2);
      line(x, .07, z - .42, x + .46, .07, z + .34, ICE, .2);
    } else if (type === 'secret') {
      box(x, .05, z, 1.22, .58, .92, GOLD, '#8e6643');
      box(x, .26, z + .49, .24, .24, .12, '#ffeea6', '#ffd27b');
    }
  }


  function plaza() {
    const accents = segments[0].colors;
    ground(() => {
      ctx.fillStyle = '#43678e';
      ctx.fillRect(-24, -12, 48, 35);
      ctx.fillStyle = '#577da1';
      ctx.fillRect(-5.4, -12, 10.8, 34.7);
      ctx.fillRect(-24, 3.65, 48, 1.72);
      ctx.beginPath();
      for (let x = -24; x <= 24; x += 2) { ctx.moveTo(x, -12); ctx.lineTo(x, 23); }
      for (let z = -12; z <= 23; z += 2) { ctx.moveTo(-24, z); ctx.lineTo(24, z); }
      ctx.strokeStyle = '#11274e55';
      ctx.lineWidth = .069;
      ctx.stroke();
    });
    disc(0, 4, 10, '#355777', '#88bdcf', .1, .02);
    disc(0, 4, 9.18, '#7796af', GOLD, .44, .03);
    disc(0, 4, 8.81, '', '#293f6b', .09, .04);
    ground(() => {
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 4, 8.78, 0, TAU);
      ctx.clip();
      ctx.beginPath();
      for (let i = -9; i <= 9; i++) {
        ctx.moveTo(i, -5); ctx.lineTo(i, 13);
        ctx.moveTo(-9, 4 + i); ctx.lineTo(9, 4 + i);
      }
      ctx.lineWidth = .033;
      ctx.strokeStyle = '#3e5a80aa';
      ctx.stroke();
      ctx.restore();
    }, .052);
    disc(0, 4, 1.47, '#839eb6', '#d2e7ec', .08, .07);
    for (const x of BELTS) add(x, -5.4, () => {
      box(x, .02, -5.4, 2.3, .18, 3.3, '#4b657d', '#263a59');
      quad(x - .9, -6.99, .21, x + .9, -3.84, .21, '#203245');
      for (let i = 0; i < 5; i++) {
        const z = -6.94 + i * .6 + (reduced ? 0 : time * .62 % .6);
        line(x - .91, .23, z, x + .91, .23, z, '#9ac2d51f', .045);
      }
      box(x, .22, -6.87, 2.27, .33, .24, accents[2], accents[3]);
    });
    for (const zone of zones) {
      if (!zone.base) continue;
      add(zone.x, zone.z + .75, () => {
        box(zone.x, .04, zone.z + .5, 2.86, .17, 2.53, '#415b80', '#253950');
        disc(zone.x, zone.z, .75, '', zone.color, .11, .26);
        if (zone.id === 1) {
          line(zone.x, .3, zone.z + 1.12, zone.x, 3.1, zone.z + 1.12, SILVER, .13);
          line(zone.x, 3.1, zone.z + 1.12, zone.x, 3.1, zone.z + .52, SILVER, .13);
          box(zone.x, .83, zone.z + .52, .61, 1.5, .64, '#ff926b', '#a34147');
        } else {
          for (const side of SIDES) {
            box(zone.x + side * .97, .2, zone.z + 1.18, .21, 1.45, .29, SILVER, '#556a86');
            box(zone.x + side * .85, 1.4, zone.z + 1.18, .45, .43, .52, zone.color, '#3f5277');
          }
          line(zone.x - .95, 1.57, zone.z + 1.18, zone.x + .95, 1.57, zone.z + 1.18, SILVER, .13);
        }
      });
    }
    const portal = zones[4];
    if (portal) add(portal.x, portal.z, () => {
      disc(portal.x, portal.z, 1.44, '#2b4265', '#c0aaff', .15, .06);
      box(portal.x, .06, portal.z, .78, 1.24, .7, '#caaaff', '#62588f');
    });
    for (const s of SIDES) {
      add(s * 20.55, 13.21, () => architecture(s * 20.55, 13.21, 6.26, 5.7, 4.23, accents[2]));
      add(s * 19.74, -6.8, () => architecture(s * 19.74, -6.8, 7.44, 4.9, 6.42, accents[4]));
      add(s * 16.8, 7.3, () => planter(s * 16.8, 7.3, 2.4));
      add(s * 18.1, -3.2, () => planter(s * 18.1, -3.2, 2.7));
      add(s * 12.64, 20.65, () => architecture(s * 12.64, 20.65, 7.12, 3.3, 3.9, accents[2]));
    }
  }

  function terrain() {
    const front = Math.max(-START - plan.length, zFar);
    const back = Math.min(-START, zNear);
    if (front >= back) return;
    quad(-24, front, -.18, -W, back, -.18, palette[2]);
    quad(W, front, -.18, 24, back, -.18, palette[2]);
    quad(-W, front, -2.05, W, back, -2.05, '#1c3548');
    for (const s of SIDES) {
      const x = s * 11;
      quad(x - 2.8, front, .01, x + 2.8, back, .01, '#465f78');
      quad(x - 2.63, front, .02, x - 2.49, back, .02, '#88a7b2');
      quad(x + 2.49, front, .02, x + 2.63, back, .02, '#88a7b2');
      const bound = Math.ceil(front / 4) * 4;
      for (let z = bound; z < back; z += 4) {
        quad(x - .062, z, .031, x + .062, Math.min(z + 1.5, back), .031, '#b5c5b7');
      }
      for (let z = Math.ceil(front / 12) * 12; z < back; z += 12) {
        const varied = .7 + Math.abs(z * 7 % 13) / 14;
        const outer = s * (18.2 + varied);
        add(outer, z, () => {
          if (plan.w === 0 || plan.w === 1 || plan.w === 3 || plan.w === 5) {
            architecture(outer, z, 3.7, 3.3 * varied, 4.2, segments[0].colors[2]);
          } else planter(outer, z, 2.7 * varied);
        });
      }
    }
  }

  function deck(slab, segment) {
    const { pit, stripe, yA, yB } = slab;
    const zA = -START - slab.a, zB = -START - slab.b;
    const [main, alternate, edge] = segment.colors;
    if (pit?.type === 'gap' || (pit?.type === 'blink' && motion(pit, time) === 2)) return;
    if (AERIAL.has(pit?.type)) {
      line(pit.x, yA + 2.45, zA, pit.x, yB + 2.45, zB, ICE, .13);
      return;
    }
    const hop = pit?.type === 'hop';
    const x0 = hop ? pit.x - 2.06 : -W, x1 = hop ? pit.x + 2.06 : W;
    const y0 = yA + (hop ? .22 : 0), y1 = yB + (hop ? .22 : 0);
    const blink = pit?.type === 'blink' && motion(pit, time) === 1;
    const trim = blink ? GOLD : edge;
    quad(x0, zB, y1, x1, zA, y0, blink ? '#a27448' : stripe ? main : alternate, '#2033484e');
    quad(x0, zB, y1 + .023, x0 + .22, zA, y0 + .023, trim);
    quad(x1 - .22, zB, y1 + .023, x1, zA, y0 + .023, trim);
    if (!pit && stripe) quad(-.075, (zA + zB) / 2, (y0 + y1) / 2 + .026, .075, zA, y0 + .026, '#d6f1edab');
  }

  function gate(gate, segment, playerDepth) {
    const z = gate.z;
    const [, , edge, panel, light] = segment.colors;
    const color = gate.local === 1 && plan.w === 0 ? '#3d94f5' : panel;
    const base = rampHeight(segment, gate.d);
    const opening = aperture(gate, playerDepth);
    for (const side of SIDES) {
      const x = side * 6.19;
      box(x, base, z, 1.65, 6.4, 1.77, edge, color);
      box(x, base + .27, z, 2.13, .52, 2.26, SILVER, '#405675');
      line(x, base + 1.1, z + .93, x, base + 5.8, z + .93, edge, .16);
      const width = 5.56 - opening;
      if (width > .22) box(side * (opening + width / 2), base, z, width, 3.9, .39, '#91c0ea', color);
    }
    box(0, base + 5.38, z, 13.18, 1.3, 1.5, edge, color);
    line(-5.64, base + 5.59, z + .8, 5.64, base + 5.59, z + .8, edge, .16);
    box(0, base + 6.67, z, 1.56, .73, 1.04, light, '#b38346');
  }

  function checkpoint(i, playerFlag) {
    const d = padAt(plan, i), z = -START - d;
    const y = rampHeight(segments[Math.max(0, i - 1)], d);
    const tone = playerFlag >= i ? '#80ecc6' : GOLD;
    for (const s of SIDES) {
      const x = s * 5;
      box(x, y, z, 3.32, .224, 2.88, s > 0 ? '#cc9a56' : '#797ac5', '#424662');
      if (i) {
        line(s * 3.13, y, z, s * 3.13, y + 3.44, z, SILVER, .105);
        box(s * 3.58, y + 2.57, z, .91, .65, .092, tone, tone);
      }
    }
    if (!i) return;
    for (let k = 0; k < 10; k++) {
      const x = -2.5 + k * .5;
      quad(x, z - .31, y + .021, x + .5, z, y + .021, k % 2 ? '#f0f3db' : '#26374e');
      quad(x, z, y + .021, x + .5, z + .31, y + .021, k % 2 ? '#26374e' : '#f0f3db');
    }
  }

  function obstacle(part, segment, playerFlag) {
    const { x, z, type, id } = part;
    const y = rampHeight(segment, part.d);
    const moved = motion(part, time);
    if (type === 'ramp' || type === 'blink') return;
    if (PITS.has(type)) {
      for (const d of [part.from, part.to]) {
        const height = rampHeight(segment, d);
        const edge = -START - d;
        quad(-W, edge - .11, height + .029, W, edge + .11, height + .029, GOLD);
        if (AERIAL.has(type)) {
          for (const s of SIDES) box(x + s * 2.5, height, edge, .37, 2.75, .37, ICE, '#408caf');
        }
      }
      return;
    }
    if (type === 'guard') {
      if (!local?.q?.mini) {
        box(-.91, y, z - 1.75, .97, 2.56, 1, '#819ac1', '#405875');
        box(.91, y, z - 1.75, .97, 2.56, 1, '#819ac1', '#405875');
        box(0, y + 1, z - 1.83, 2.46, 1.93, 1.25, '#76c0ea', '#405f91');
        box(0, y + 2.9, z - 1.71, 1.22, .86, 1.05, '#b4dbeb', moved ? '#ed8057' : '#408c96');
        line(-W, y + .75, z, W, y + .75, z, GOLD, .09);
      }
      return;
    }
    if (SKILLS.has(type)) {
      const done = playerFlag > part.n || seen(local?.solved, id);
      disc(x, z + 1.02, 1.47, '', done ? '#8df4bf' : ICE, .14, y + .05);
      if (!done) {
        box(x, y, z, 1.1, 1.9, .61, '#a6b0ff', '#6054b4');
        box(x, y + 1.94, z, .61, .65, .42, GOLD, '#a18458');
      }
      return;
    }
    if (STRIKE.has(type)) {
      const color = !moved ? '#8ce7bc' : moved === 1 ? GOLD : '#ff8277';
      const alpha = !moved ? '20' : moved === 1 ? '48' : '90';
      quad(x - 2.75, z - 1.81, y + .055, x + 2.75, z + 1.81, y + .055, color + alpha, color);
      if (moved === 2) {
        for (const n of [-1, 0, 1]) line(x + n * .64, y + .08, z, x + n * .82, y + 2.7, z, color, .16);
      }
      return;
    }
    if (CRUSH.has(type)) {
      const height = .55 + 3.4 * (1 - moved);
      for (const s of SIDES) box(x + s * 2.47, y, z, .26, 4.16, .37, SILVER, '#516689');
      box(x, y + height, z, 4.86, .72, 2.14, '#ffb379', '#a95639');
    } else if (type === 'beam' || type === 'sweep' || type === 'gate') {
      if (seen(local?.flat, id)) return;
      const width = type === 'beam' ? 13.05 : type === 'sweep' ? 3.82 : 7.42;
      const offset = type === 'sweep' ? moved : 0;
      box(offset, y + .29, z, width, .47, .54, GOLD, '#bb743a');
      for (let t = -width / 2 + .51; t < width / 2; t += 1.19) {
        line(offset + t - .13, y + .34, z + .283, offset + t + .14, y + .68, z + .283, INK, .125);
      }
    } else if (type === 'wall') {
      if (!seen(local?.solved, id) && playerFlag <= part.n) box(x, y, z, 5.32, 2.36, 1.04, SILVER, '#687a98');
    } else if (type === 'shield' || type === 'belt') {
      box(moved, y, z, type === 'shield' ? 4.49 : 3.37, 1.85, .8, segment.colors[2], segment.colors[3]);
    } else {
      box(x, y, z, 4.08, type === 'fence' ? 1.15 : 1.68, type === 'fence' ? .46 : 2.25, GOLD, '#946540');
    }
  }

  function route(p, state) {
    terrain();
    const depth = -START - p.z;
    const flag = clamp(finite(state?.flag ?? local?.q?.flag ?? p.route?.[plan.w]?.flag), 0, 5);
    for (let i = segments.length - 1; i >= 0; i--) {
      const segment = segments[i];
      if (-START - segment.a < zFar || -START - segment.b > zNear) continue;
      for (let j = segment.slabs.length - 1; j >= 0; j--) {
        const slab = segment.slabs[j];
        if (-START - slab.a >= zFar && -START - slab.b <= zNear) deck(slab, segment);
      }
      const branch = segment.branch;
      if (branch && -START - branch.start >= zFar && -START - branch.end <= zNear) {
        const { x, width, start, entry, exit, end } = branch;
        for (const [a, b] of [[start, entry], [entry, exit], [exit, end]]) {
          quad(x - width / 2, -START - b, rampHeight(segment, b) + branchHeight(branch, b) + .04,
            x + width / 2, -START - a, rampHeight(segment, a) + branchHeight(branch, a) + .04,
            '#628da4', ICE);
        }
      }
      for (const part of segment.parts) {
        if (PITS.has(part.type)) {
          if (part.z >= zFar && part.z <= zNear) obstacle(part, segment, flag);
        } else add(part.x, part.z, () => obstacle(part, segment, flag));
      }
    }
    for (const marker of plan.gates) {
      add(0, marker.z, () => gate(marker, segments[marker.local - 1], depth), 235);
    }
    for (let i = 0; i <= 5; i++) {
      const z = -START - padAt(plan, i);
      add(0, z, () => checkpoint(i, flag));
    }
  }


  function bossArena(result) {
    const entrance = -START - plan.length;
    if (entrance < zFar - 9 || entrance - 32 > zNear) return;
    const [, , accent, metal, light] = segments[4].colors;
    quad(-15.35, entrance - 32.25, 0, 15.35, entrance, 0, '#344465', '#88aab880');
    disc(0, entrance - 16, 11.6, '#3b5173', accent, .15, .02);
    disc(0, entrance - 16, 8.7, '#485b7c', '#8aabc38a', .13, .025);
    for (const s of SIDES) {
      const x = s * 14;
      add(x, entrance - 17, () => box(x, .03, entrance - 17, .8, .83, 27, accent, metal));
      add(s * 7.2, entrance - 29, () => box(s * 7.2, 0, entrance - 29, 1.15, 5.4, 2.15, light, metal));
    }
    if (hasPosition(result?.target) && result.active && !result.done) {
      const { x, z } = result.target;
      const radius = reduced ? 1.62 : 1.62 + .09 * Math.sin(time * 4);
      disc(x, z, radius, '#fff0ac39', GOLD, .18, .05);
      disc(x, z, .91, '', '#fff4bc', .075, .052);
    }
    const z = entrance - 23.5;
    if (result?.done) return;
    add(0, z, () => {
      const warning = result?.active && result.warning > .38;
      for (const s of SIDES) {
        box(s * .92, 0, z, 1.16, 2.7, 1.39, accent, metal);
        box(s * 2.17, .97 + (warning ? 1.81 : 0), z, 1.23, 2.31, 1.31, light, metal);
      }
      box(0, 1.87, z, 3.24, 2.09, 1.71, accent, metal);
      box(0, 2.51, z + .88, .85, .82, .09, warning ? '#ff8984' : GOLD, light);
      box(0, 4.1, z, 1.53, .92, 1.26, SILVER, metal);
      line(-.58, 4.55, z + .66, .58, 4.55, z + .66, warning ? '#ff9991' : ICE, .12);
      if (result?.active) {
        const pt = project(0, 5.6, z);
        const width = Math.min(115, 4.5 * scale);
        ctx.fillStyle = '#152036';
        ctx.fillRect(pt.x - width / 2 - 2, pt.y - 2, width + 4, 8);
        ctx.fillStyle = warning ? '#ff9c78' : GOLD;
        ctx.fillRect(pt.x - width / 2, pt.y, width * clamp(finite(result.health, 1), 0, 1), 4);
      }
    });
  }

  function flatShape(points, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = .055; ctx.stroke(); }
  }

  function actor(p, own, movie) {
    const groundY = finite(p.y);
    const jump = clamp(finite(p.jump), 0, 1);
    const skin = clamp(Math.trunc(finite(movie?.i ?? p.skin)), 0, KIT.length - 1);
    const growth = clamp(Number.isFinite(p.growth) ? p.growth : finite(grow(p)), 0, 1);
    const stride = p.tread || p.speed > .06 || p.action === 'run' || p.action === 'walk';
    const motionT = reduced ? 0 : time;
    const step = stride ? Math.sin(motionT * 13 + finite(p.id)) * .22 : 0;
    const phase = Math.sin(Math.PI * clamp(finite(p.phase), 0, 1));
    const work = ['curl', 'punch', 'barbell', 'squat'].includes(p.action) ? phase : 0;
    const attack = Math.sin(Math.PI * clamp(finite(p.attack), 0, 1));
    const cast = Math.sin(Math.PI * clamp(finite(p.cast), 0, 1));
    const hop = jump * 1.13 + (movie ? Math.max(finite(movie.lift), finite(movie.rise)) * .58 : 0);
    const facing = Math.sin(finite(p.yaw) - angle) < 0 ? -1 : 1;
    const visibleFace = Math.cos(finite(p.yaw) - angle) > -.28;
    const body = KIT[skin];
    const trim = altColor[p.id] || ICE;
    const foot = project(p.x, groundY + hop, p.z);
    const shadow = project(p.x, Math.max(-1.6, groundY), p.z);
    ctx.beginPath();
    ctx.ellipse(shadow.x, shadow.y, scale * .78, scale * .285, 0, 0, TAU);
    paint('#101a2b9e', own ? trim : undefined);
    ctx.save();
    ctx.translate(foot.x, foot.y);
    const size = scale * (1 + growth * .24);
    ctx.scale(size * facing, size);
    const y = p.action === 'squat' ? work * .31 : -Math.abs(step) * .37;
    const shoulder = .53 + growth * .14;
    if (movie || p.aura && p.step >= 2 && !atlas?.hideAura) {
      ctx.beginPath();
      ctx.ellipse(0, -1.13, .92 + growth * .22, 1.21, 0, 0, TAU);
      ctx.strokeStyle = movie ? GOLD : trim + '96';
      ctx.lineWidth = .042;
      ctx.stroke();
    }
    if (skin >= 6) flatShape([-.29, y - 1.8, -.8, -.45, .35, -.36, .44, y - 1.76], '#425d83', INK);
    for (const s of SIDES) {
      const leg = s * .23, swing = step * s;
      flatShape([leg - .17, y - 1.07, leg + .14, y - 1.07, leg + .14 + swing, -.18,
        leg - .15 + swing, -.19], s < 0 ? '#46607e' : '#263d59', INK);
      flatShape([leg - .17 + swing, -.27, leg + .17 + swing, -.27, leg + .26 + swing, -.08,
        leg + .24 + swing, .03, leg - .17 + swing, .03], '#1e2d48', INK);
      const arm = s * shoulder;
      const swingOut = s > 0 ? Math.max(attack * .45, p.action === 'punch' ? work * .35 : 0) : 0;
      const wrist = arm + s * (.085 + swingOut);
      const lift = p.action === 'barbell' ? work * 1.06 : Math.max(work * .44, cast * .72);
      const handY = y - .91 - lift + s * step;
      flatShape([arm - .13, y - 1.61, arm + .13, y - 1.63, wrist + .15, handY,
        wrist - .15, handY + .07], s < 0 ? '#8fae9f' : '#e5c5a1', INK);
      if (work && p.action === 'curl') {
        flatShape([wrist - .2, handY - .15, wrist + .2, handY - .15, wrist + .2, handY + .13,
          wrist - .2, handY + .13], '#637c9b', INK);
      }
    }
    flatShape([-shoulder, y - 1.73, -.29, y - 1.83, .31, y - 1.83, shoulder, y - 1.67,
      .31, y - .99, -.31, y - .99], body, INK);
    flatShape([-.35, y - 1.60, .28, y - 1.65, .36, y - 1.50, -.36, y - 1.42], '#d6f2ee69');
    flatShape([-.29, y - 2.18, .16, y - 2.25, .31, y - 2.11, .27, y - 1.78,
      -.23, y - 1.81, -.34, y - 2.02], visibleFace ? '#e5c3a1' : '#4a4758', INK);
    flatShape([-.31, y - 2.06, -.32, y - 2.25, -.04, y - 2.36, .29, y - 2.23,
      .29, y - 2.02, .10, y - 2.16], skin >= 3 ? '#466486' : '#32374d', INK);
    if (visibleFace) {
      ctx.fillStyle = '#33445e';
      ctx.fillRect(.07, y - 2.02, .16, .049);
    }
    if (p.action === 'barbell' && work > 0) {
      const by = y - .91 - work * 1.06;
      ctx.fillStyle = SILVER;
      ctx.fillRect(-.91, by - .05, 1.82, .10);
      ctx.fillStyle = '#334464';
      ctx.fillRect(-.98, by - .19, .23, .36);
      ctx.fillRect(.75, by - .19, .23, .36);
    }
    if (attack > .1 || cast > .1) {
      ctx.beginPath();
      ctx.arc(.28, y - 1.16, .86 + cast * .18, -.95, .63);
      ctx.strokeStyle = cast > attack ? ICE : GOLD;
      ctx.lineWidth = .065;
      ctx.stroke();
    }
    ctx.restore();
    if (!movie) for (let i = 0; i < Math.min(3, p.orbit?.length || 0); i++) {
      const orbit = motionT * 1.25 + i * TAU / 3;
      const x = p.x + 1.22 * Math.cos(orbit), z = p.z + .85 * Math.sin(orbit);
      const yd = groundY + .63 + .09 * Math.cos(orbit * 2);
      box(x, yd, z, .43, .37, .39, KIT[(p.orbit[i] || 0) % KIT.length] || GOLD, '#526090');
    }
  }

  function markTarget(target, p) {
    if (!hasPosition(target) || Math.hypot(p.x - target.x, p.z - target.z) < .22) return;
    disc(target.x, target.z, .51, '#fce49b2b', GOLD, .12, .07);
    const length = Math.hypot(target.x - p.x, target.z - p.z);
    for (let i = .89; i < Math.min(length, 7.2); i += .52) {
      const x = p.x + (target.x - p.x) * i / length;
      const z = p.z + (target.z - p.z) * i / length;
      disc(x, z, .046, '#ffefacb5', '', 0, Math.max(0, finite(p.y)) + .065);
    }
  }

  function vector(g, actorFocus, t, dt, movie) {
    atlas = g.campaign;
    const next = layout(atlas?.world, atlas?.length);
    if (next !== plan) {
      plan = next;
      palette = SKIES[plan.w];
      segments = prepareRoad(plan);
      first = true;
    }
    local = localState(actorFocus, plan);
    const state = atlas?.roadState;
    time = finite(local?.tick, finite(state?.tick, finite(t)));
    if (!local && (state?.flat || state?.solved || state?.q)) local = state;
    reduced = Boolean(media?.matches || actorFocus.reduced);
    camera(actorFocus, g, movie, dt);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    background();
    solids.length = 0;
    route(actorFocus, state);
    if (zFar < 23 && zNear > -12) plaza();
    const points = atlas?.points ?? [];
    for (let i = 0; i < points.length; i++) {
      const point = points[i];
      if (!hasPosition(point)) continue;
      if (point.type === 'secret' && Math.hypot(actorFocus.x - point.x, actorFocus.z - point.z) > 10 &&
        !actorFocus.visits?.includes(plan.w + ':' + i)) continue;
      add(point.x, point.z, () => landmark(point));
    }
    bossArena(atlas?.duel);
    if (!movie) markTarget(actorFocus.target, actorFocus);
    const visible = movie ? [actorFocus] : atlas?.actors?.() ?? g.players ?? [actorFocus];
    for (const p of visible) {
      if (!hasPosition(p) || (p !== actorFocus && (atlas?.hideOthers || g.visible && !g.visible(p)))) continue;
      add(p.x, p.z, () => actor(p, p === actorFocus, movie), 110, finite(p.y));
    }
    solids.sort((a, b) => a.order - b.order);
    for (const item of solids) item.draw();
    if (movie) {
      ctx.strokeStyle = '#d5ebff4a';
      ctx.lineWidth = 1;
      ctx.strokeRect(12, 12, Math.max(0, w - 24), Math.max(0, h - 24));
    }
  }

  function startLegacy() {
    if (legacyLoading) return;
    legacyLoading = import('./fallback.js').then(async module => {
      if (disposed) return;
      const source = document.createElement('canvas');
      Object.defineProperties(source, {
        clientWidth: { get: () => w }, clientHeight: { get: () => h },
      });
      const view = await module.arena2D(source);
      if (disposed) view.dispose();
      else legacy = { source, view };
    }).catch(error => console.warn('Не загрузились материалы ретрозала', error));
  }

  function render(g, t, dt, realDt) {
    if (disposed) return;
    fit();
    const p = g.mine ?? g.players?.[g.me];
    if (!hasPosition(p)) return;
    const cinema = g.story?.cinema;
    const movie = (cinema && typeof cinema === 'object' ? cinema : g.story?.movie) || (cinema === true ? {} : null);
    const useRoof = !g.campaign || g.campaign.retro || Boolean(g.fight);
    if (useRoof && !legacy) startLegacy();
    if (useRoof && legacy) {
      if (!usingLegacy) legacy.view.reset();
      usingLegacy = true;
      legacy.view.render(g, t, dt, realDt);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.drawImage(legacy.source, 0, 0, w, h);
      first = true;
      return;
    }
    usingLegacy = false;
    vector(g, hasPosition(movie?.p) ? movie.p : p, t, dt, movie);
  }

  function reset() {
    first = true;
    legacy?.view.reset();
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    usingLegacy = false;
    legacy?.view.dispose();
    legacy = null;
    solids.length = 0;
    canvas.width = canvas.height = 1;
  }

  return { mode: 'Лёгкий режим', render, project, locate, reset, dispose };
}

