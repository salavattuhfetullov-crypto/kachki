// Screen-space effects. All times are seconds. No animation loop or DOM listeners.
const { PI, sin, cos, abs, min, max, sqrt, floor } = Math;
const TAU = 2 * PI, unit = t => max(0, min(1, t)), out = t => t * (2 - t);
const GOLD = '#ffca32', LIGHT = '#fff6aa', WHITE = '#fffdf1', LILAC = '#cb89ff';
const FIRE = '#ff591e', VIOLET = '#9347ff';
const PARTY = [GOLD, '#35f2ff', '#ff4368', '#abe947', '#ff822d', LILAC, '#448bff', '#f659f9'];

// Duration, simultaneous bursts, local repaint radius (0 = whole viewport).
const effects = {
  rep: [0.27, 6, 48], combo: [0.56, 3, 112], buy: [0.78, 3, 136],
  rebirth: [1.65, 1, 0], win: [2.65, 1, 0]
};

// A short, repeatable scatter table. Never draw random numbers from gameplay.
const scatter = (() => {
  let n = 71273;
  const rand = () => ((n = Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296;
  return Array.from({ length: 96 }, () => ({
    lag: rand(), span: rand(), lift: rand(), phase: rand() * TAU, spin: rand(), size: rand()
  }));
})();
const grain = (fx, i) => scatter[(fx.seed + i) % scatter.length];

function ring(g, r, width, color, alpha) {
  g.globalAlpha = alpha;
  g.strokeStyle = color;
  g.lineWidth = width;
  g.beginPath();
  g.arc(0, 0, r, 0, TAU);
  g.stroke();
}

const gradients = new WeakMap();
function glow(g, r, color, alpha, x = 0, y = 0) {
  if (alpha <= 0 || !g.createRadialGradient) return;
  let cache = gradients.get(g);
  if (!cache) gradients.set(g, cache = Object.create(null));
  if (!cache[color]) {
    const grad = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    grad.addColorStop(0, WHITE);
    grad.addColorStop(0.28, color);
    grad.addColorStop(1, color + '00');
    cache[color] = grad;
  }
  g.save();
  g.translate(x, y);
  g.scale(r, r);
  g.globalAlpha = alpha;
  g.fillStyle = cache[color];
  g.fillRect(-1, -1, 2, 2);
  g.restore();
}

// Four-point glints and five-point prize stars, with independent spin.
function star(g, x, y, r, angle, color, points = 4) {
  const ratio = points === 4 ? 0.22 : 0.49;
  g.fillStyle = color;
  g.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const a = angle + i * PI / points, d = (i & 1) ? r * ratio : r;
    if (i) g.lineTo(x + cos(a) * d, y + sin(a) * d);
    else g.moveTo(x + cos(a) * d, y + sin(a) * d);
  }
  g.closePath();
  g.fill();
}

// A tapered shard whose thickest point follows its leading end.
function shard(g, x, y, dx, dy, width, color) {
  const k = width / max(0.01, sqrt(dx * dx + dy * dy));
  const a = x + dx * 0.72, b = y + dy * 0.72;
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(a + dy * k, b - dx * k);
  g.lineTo(x + dx, y + dy);
  g.lineTo(a - dy * k, b + dx * k);
  g.closePath();
  g.fill();
}

function charge(g, fx, strong) {
  const t = fx.age / fx.life, fade = 1 - t, radius = (strong ? 56 : 28) * out(t);
  const phase = grain(fx, 0).phase;
  if (strong) {
    glow(g, 65, FIRE, fade * 0.68);
    // Five curling tongues with a shorter, bright core.
    for (let i = -2; i <= 2; i++) {
      const p = grain(fx, i + 3);
      const h = (72 - 10 * abs(i) + p.lift * 15) * (0.36 + 0.64 * out(t));
      const x = i * (5 + 9 * t), lean = sin(p.phase + t * 9) * 12 + i * 6;
      const foot = 4 - 2 * i * i - 16 * t * t;
      for (let j = 0; j < 2; j++) {
        const w = (j ? 6 : 12) * (1 - 0.65 * t), y = -h * (j ? 0.63 : 1);
        g.globalAlpha = fade * (j ? 0.94 : 0.78);
        g.fillStyle = j ? LIGHT : (i & 1) ? '#ff9429' : FIRE;
        g.beginPath();
        g.moveTo(x - w, foot);
        g.bezierCurveTo(x - w * 1.8, y * 0.44, x + lean, y * 0.42, x + lean, y);
        g.bezierCurveTo(x + lean + w, y * 0.65, x + w * 1.8, y * 0.38, x + w, foot);
        g.bezierCurveTo(x + w * 0.6, foot + w, x - w * 0.6, foot + w, x - w, foot);
        g.closePath();
        g.fill();
      }
    }
    ring(g, radius + 9, 3.2, GOLD, 0.52 * fade);
  }
  ring(g, radius + 4, strong ? 2 : 1.35, fx.color, 0.88 * fade);
  g.globalAlpha = fade * fade;
  star(g, 0, 0, (strong ? 22 : 10) * fade, phase + t, WHITE);
  const count = strong ? 12 : 5;
  for (let i = 0; i < count; i++) {
    const p = grain(fx, i);
    const a = phase + TAU * (i + p.lag * 0.37) / count;
    const r = 5 + out(t) * (strong ? 48 + p.span * 32 : 20 + p.span * 14);
    const len = (strong ? 19 : 10) * (0.4 + p.size * 0.6) * (1 - t * t);
    g.globalAlpha = 1 - t * t;
    shard(g, cos(a) * r, sin(a) * r - (strong ? 15 * t : 0),
      cos(a) * len, sin(a) * len, (strong ? 2.6 : 1.45) * fade,
      i % 3 === 0 ? WHITE : strong ? (i & 1 ? GOLD : FIRE) : fx.color);
  }
}

function disk(g, y, r, color) {
  g.fillStyle = color;
  g.beginPath();
  g.arc(0, y, r, 0, TAU);
  g.fill();
}

function purchase(g, fx) {
  const flash = unit(1 - fx.age / 0.32);
  if (flash) {
    ring(g, 10 + 48 * (1 - flash * flash), 2, fx.color, flash);
    glow(g, 57, GOLD, flash * 0.68);
  }
  for (let i = 0; i < 7; i++) {
    const p = grain(fx, i), t = (fx.age - 0.07 * p.lag) / 0.71;
    if (t <= 0 || t >= 1) continue;
    const a = TAU * (i / 7) + grain(fx, 0).phase;
    const x = cos(a) * (54 + p.span * 36) * out(t);
    const y = sin(a) * 43 * out(t) - (49 + p.lift * 25) * 4 * t * (1 - t) + 34 * t * t;
    const size = (7 + p.size * 4.5) * unit(t * 7);
    const flip = abs(cos(p.phase + t * (6 + p.spin * 5)));
    g.globalAlpha = unit((1 - t) * 3.6);
    g.save();
    g.translate(x, y);
    g.rotate((p.spin - 0.5) * 1.4 + t * 0.9);
    g.scale(size * (0.22 + 0.78 * flip), size);
    disk(g, 0.13, 1, '#cd6712');
    disk(g, 0, 1, LIGHT);
    disk(g, 0, 0.82, GOLD);
    star(g, 0, 0, 0.62, 0, '#f18818');
    star(g, -0.07, -0.08, 0.49, 0, WHITE);
    g.restore();
    if (flip > 0.84) star(g, x + size * 0.58, y - size * 0.69, size * 0.47, 0, WHITE);
  }
}

// Two tapered turns around the same rising axis. Only draw the moving tail.
function helix(g, time, height, phase, color) {
  const end = min(1, time), start = max(0, time - 0.41);
  if (end <= start) return;
  const steps = 24;
  let headX, headY;
  g.fillStyle = color;
  const fade = unit((1.41 - time) * 3);
  g.beginPath();
  for (let i = 0; i <= steps * 2; i++) {
    const u = 1 - abs(i / steps - 1), t = start + (end - start) * u;
    const a = 4.4 * PI * t + phase, radius = 19 + 64 * sin(PI * t);
    const x = cos(a) * radius, y = sin(a) * radius * 0.23 - height * t;
    const edge = (i <= steps ? 1 : -1) * (3.4 + sin(a) * 1.9) * u;
    if (i === steps) { headX = x; headY = y; }
    if (i) g.lineTo(x, y + edge);
    else g.moveTo(x, y);
  }
  g.closePath();
  g.globalAlpha = 0.22 * fade;
  g.strokeStyle = color;
  g.lineWidth = 2.4;
  g.stroke();
  g.globalAlpha = 0.94 * fade;
  g.fill();
  if (time < 1.12) {
    const pulse = unit((1.12 - time) * 8);
    glow(g, 33, color, 0.57 * pulse, headX, headY);
    g.globalAlpha = pulse;
    star(g, headX, headY, 16, time * 5, color);
    star(g, headX, headY, 9.5, time * 5, WHITE);
  }
}

function ascend(g, fx, height) {
  const time = fx.age, flash = unit(1 - time / 0.58);
  if (flash) {
    const r = 9 + 119 * (1 - flash * flash);
    glow(g, r * 1.4, VIOLET, flash * 0.78);
    ring(g, r * 1.2, 1.6, LILAC, flash * 0.75);
    ring(g, r, 5 * flash, LIGHT, flash * 0.78);
    for (let i = 0; i < 16; i++) {
      const p = grain(fx, i), a = i * TAU / 16 + 0.19 * (1 - flash);
      const len = (0.53 + 0.96 * p.span) * (i % 4 ? 1 : 1.45) * r;
      const base = (1 - flash) * len * 0.64;
      g.globalAlpha = flash * (i & 1 ? 0.68 : 0.94);
      shard(g, cos(a) * base, sin(a) * base, cos(a) * (len - base),
        sin(a) * (len - base), flash * (i & 1 ? 3 : 7), i & 1 ? LILAC : LIGHT);
    }
    glow(g, 78, GOLD, flash);
    g.globalAlpha = flash;
    star(g, 0, 0, 52 * flash, 0, WHITE);
  }

  for (let i = 0; i < 42; i++) {
    const p = grain(fx, i), t = (time - 0.29 * p.lag) / (0.87 + 0.48 * p.spin);
    if (t <= 0 || t >= 1) continue;
    const vx = (p.span - 0.5) * 372, lift = height * (0.51 + p.lift * 0.79);
    const dy = (2.8 * t - 1.9) * lift;
    const x = vx * t, y = lift * t * (1.4 * t - 1.9);
    const ink = i % 4 === 0 ? LILAC : i % 9 === 0 ? fx.color : i % 3 === 0 ? LIGHT : GOLD;
    const size = 1.1 + p.size * 1.85;
    g.globalAlpha = unit((1 - t) * 4) * unit(t * 15);
    if (i % 4 === 1) {
      star(g, x, y, size * (3 + sin(p.phase + t * 10)), p.phase + t * 3, ink);
      star(g, x, y, size * 1.65, p.phase + t * 3, WHITE);
    } else {
      const trail = 0.038 + 0.024 * p.size;
      shard(g, x - vx * trail, y - dy * trail, vx * trail, dy * trail, size, ink);
    }
  }
  const u = (time - 0.055) / 1.13;
  helix(g, u, height, 0, GOLD);
  helix(g, u, height, PI, LILAC);
}

function cube(g, color) {
  g.fillStyle = color;
  g.fillRect(-0.88, -0.75, 1.62, 1.65);
  g.beginPath();
  g.moveTo(-0.88, -0.75); g.lineTo(-0.35, -1.12);
  g.lineTo(1.27, -1.12); g.lineTo(0.74, -0.75);
  g.closePath(); g.fill();
  g.fillStyle = '#ffffff77'; g.fill();
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(0.74, -0.75); g.lineTo(1.27, -1.12);
  g.lineTo(1.27, 0.53); g.lineTo(0.74, 0.9);
  g.closePath(); g.fill();
  g.fillStyle = '#23073866';
  g.fill();
}

function confetti(g, fx, w, h, sx, sy, scale) {
  // Opposite corners, short launch, long drifting descent. Distances are
  // fractions of the viewport, so a phone rotation redirects both fans.
  const flash = unit(1 - fx.age / 0.26);
  if (flash) {
    for (let side = 0; side < 2; side++) {
      const dir = side ? -1 : 1;
      g.setTransform(sx * scale * dir, 0, 0, sy * scale, sx * w * (side ? 0.98 : 0.02), sy * h * 0.94);
      glow(g, 58, GOLD, 0.72 * flash);
      g.globalAlpha = flash;
      star(g, 0, 0, 24 * flash, 0.4, WHITE);
      for (let i = 0; i < 5; i++) {
        const a = i * 0.31 + 0.18, r = (36 + (1 - flash * flash) * 55) * (i & 1 ? 0.68 : 1);
        shard(g, 0, 0, r * cos(a), -r * sin(a), 3.6 * flash, i & 1 ? LIGHT : GOLD);
      }
    }
  }
  for (let i = 0; i < 76; i++) {
    const p = grain(fx, i), left = !(i & 1);
    const age = fx.age - p.lag * 0.21;
    if (age < 0) continue;
    const up = 0.57 + p.spin * 0.32;
    const t = age < up ? age / up : 1 + (age - up) / (up * 1.65);
    if (t > 2.08) continue;
    const spin = p.phase + age * (2.4 + p.size * 6.5);
    const drift = (0.12 + p.span * 0.91) * out(unit(age / (up * 2.5)));
    const x = (left ? 0.02 + drift : 0.98 - drift) * w + sin(spin) * scale * 10 * t;
    const y = h * (0.94 - (0.47 + p.lift * 0.57) * out(t));
    if (x < -55 || x > w + 55 || y < -55 || y > h + 55) continue;
    const size = (4.4 + 3.8 * p.size) * scale;
    const kind = i % 11;
    const angle = kind < 2 ? 0.53 * cos(spin) : spin;
    const c = cos(angle) * size, s = sin(angle) * size;
    g.setTransform(sx * c, sy * s, -sx * s, sy * c, sx * x, sy * y);
    g.globalAlpha = unit((2.08 - t) * 4) * unit((fx.life - fx.age) * 4);
    const color = i % 7 === 0 ? fx.color : PARTY[(fx.seed + i) % PARTY.length];
    if (kind < 2) {
      const bend = 1.7 * sin(spin);
      g.beginPath();
      g.moveTo(0, -3.2);
      g.bezierCurveTo(-bend * 2, -1, bend * 2, -1.2, 0, 0);
      g.bezierCurveTo(-bend * 2, 1, bend * 2, 1.2, 0, 3.2);
      g.strokeStyle = color;
      g.lineWidth = 0.61;
      g.stroke();
    } else if (kind < 4) {
      star(g, 0, 0.2, 1.72, 0, '#f48114', 5);
      star(g, 0, 0, 1.7, 0, GOLD, 5);
      star(g, -0.27, -0.33, 0.64, -spin, WHITE);
    } else if (kind < 6) {
      cube(g, color);
    } else {
      g.fillStyle = color;
      const half = 0.13 + 0.53 * abs(cos(p.phase + age * 10));
      g.fillRect(-half, -1.23, half * 2, 2.46);
      g.fillStyle = '#ffffff66';
      g.fillRect(-half, -1.23, half * 2, 0.44);
    }
  }
}

export function celebrations(canvas) {
  const g = canvas.getContext('2d', { alpha: true });
  if (!g) return { burst() {}, update() {}, reset() {} };

  const active = [];
  let serial = 0, width = 0, height = 0, sx = 1, sy = 1, scale = 1;
  let left = 0, top = 0, right = 0, bottom = 0;

  // Measure only for a new burst or an active frame. Limit backing storage
  // to ~5 MB even on high-DPI phones. The owner supplies the CSS size.
  function resize() {
    const w = canvas.clientWidth || globalThis.innerWidth || width || canvas.width || 1;
    const h = canvas.clientHeight || globalThis.innerHeight || height || canvas.height || 1;
    const ratio = min(globalThis.devicePixelRatio || 1, 1.75, sqrt(1250000 / (w * h)), 2560 / max(w, h));
    const pw = max(1, floor(w * ratio)), ph = max(1, floor(h * ratio));
    if (canvas.width !== pw || canvas.height !== ph) {
      // Shrink before growing on rotation, so the intermediate allocation
      // never needs a square buffer as large as the longer screen side.
      if (canvas.height > ph) canvas.height = ph;
      if (canvas.width !== pw) canvas.width = pw;
      if (canvas.height !== ph) canvas.height = ph;
      right = bottom = 0; // a backing-store resize already erased the canvas
    }
    width = w;
    height = h;
    sx = pw / w;
    sy = ph / h;
    scale = max(0.78, min(1.55, min(w, h) / 390));
  }

  function burst(type, x, y, color) {
    if (!Object.prototype.hasOwnProperty.call(effects, type)) return;
    resize();
    const [life, limit, area] = effects[type];
    let count = 0, oldest = -1;
    for (let i = 0; i < active.length; i++) {
      if (active[i].type !== type) continue;
      if (oldest < 0) oldest = i;
      count++;
    }
    if (count >= limit) active.splice(oldest, 1);
    // Relative anchors survive a resize, including between burst() and update().
    active.push({
      type, life, area, age: 0, seed: (serial++ * 23) % scatter.length,
      x: Number.isFinite(x) ? x / width : 0.5,
      y: Number.isFinite(y) ? y / height : 0.5,
      color: typeof color === 'string' && /^#(?:[\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i.test(color) ? color : GOLD
    });
  }

  function erase() {
    if (right > left && bottom > top) g.clearRect(left, top, right - left, bottom - top);
    left = canvas.width;
    top = canvas.height;
    right = bottom = 0;
  }

  function update(dt) {
    if (active.length === 0) return;
    resize();
    erase();
    if (!Number.isFinite(dt) || dt < 0) dt = 0;
    let kept = 0;
    for (const fx of active) {
      fx.age += dt;
      if (fx.age >= fx.life) continue;
      active[kept++] = fx;
      const x = width * fx.x, y = height * fx.y;
      // Track the union of the painted areas in actual backing pixels.
      if (fx.area) {
        const d = fx.area * scale;
        left = max(0, min(left, floor((x - d) * sx) - 2));
        top = max(0, min(top, floor((y - d) * sy) - 2));
        right = min(canvas.width, max(right, Math.ceil((x + d) * sx) + 2));
        bottom = min(canvas.height, max(bottom, Math.ceil((y + d) * sy) + 2));
      } else {
        left = top = 0;
        right = canvas.width;
        bottom = canvas.height;
      }
      if (fx.type === 'win') {
        confetti(g, fx, width, height, sx, sy, scale);
        continue;
      }
      g.setTransform(sx * scale, 0, 0, sy * scale, sx * x, sy * y);
      if (fx.type === 'rebirth') ascend(g, fx, min(360, max(140, y * 0.9 / scale)));
      else if (fx.type === 'buy') purchase(g, fx);
      else charge(g, fx, fx.type === 'combo');
    }
    active.length = kept;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = 1;
  }

  function reset() {
    active.length = 0;
    erase();
  }

  return { burst, update, reset };
}
