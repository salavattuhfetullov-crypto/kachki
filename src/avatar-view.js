import * as T from '../vendor/three.module.min.js';
import { createAthlete } from './athlete.js';
import { colorSets } from './avatar-parts.js';

export const avatarPalettes = colorSets;

// Single WebGL context, common camera and light for both sides of the comparison.
// set(after, before) always leaves the selected outfit on the right.
export function createAvatarViewer(canvas, options = {}) {
  const renderer = options.renderer || new T.WebGLRenderer({
    canvas, antialias: true, alpha: true, stencil: false, powerPreference: 'low-power'
  });
  renderer.setClearColor(0, 0);
  renderer.outputColorSpace = T.SRGBColorSpace;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, .05, 32);
  camera.position.set(0, 2.67, 9.3);
  camera.lookAt(0, 1.26, 0);
  const key = new T.DirectionalLight(0xffefd7, 2.37);
  const rim = new T.DirectionalLight(0x9fe5ff, 2.56);
  const back = new T.DirectionalLight(0xffc793, 1.45);
  key.position.set(3.5, 6, 6); rim.position.set(-5, 4, -4); back.position.set(4, 3, -6);
  scene.add(key, rim, back, new T.HemisphereLight(0xfffeff, 0x879fd5, 1.88));
  const floor = new T.CircleGeometry(.79, 32);
  const shade = new T.MeshBasicMaterial({ color: 0x080c29, transparent: true, opacity: .21, depthWrite: false });
  const slots = [];
  let yaw = options.yaw ?? .18, time = 0, last = 0, raf = 0, paused = !!options.paused;
  let oldW = 0, oldH = 0, oldCount = 0, pending = null, disposed = false;
  let cellWidth = 2.31, minHeight = 3.12;
  const doc = canvas.ownerDocument, reduced = !!options.reduced;
  const originalTouch = canvas.style.touchAction;
  const originalLabel = canvas.getAttribute('aria-label'), originalTab = canvas.getAttribute('tabindex');
  if (originalLabel == null) canvas.setAttribute('aria-label', 'Модель героя. Поверните свайпом или стрелками. Home возвращает вид спереди.');
  if (originalTab == null) canvas.tabIndex = 0;
  canvas.style.touchAction = 'pan-y pinch-zoom';
  const off = [];
  function on(where, name, fn) {
    if (!where) return;
    where.addEventListener(name, fn);
    off.push(() => where.removeEventListener(name, fn));
  }
  function add(id) {
    const hero = createAthlete(id), shadow = new T.Mesh(floor, shade);
    shadow.rotation.x = -Math.PI / 2; shadow.scale.y = .61; shadow.position.y = .001;
    scene.add(hero.root, shadow);
    return { hero, shadow, id, state: null };
  }
  function remove(slot) {
    slot.hero.dispose();
    slot.shadow.removeFromParent();
  }
  // Measure just once per selection. A bounding cylinder covers *all* drag
  // angles, so the camera never breathes or zooms while a hero is spinning.
  // In compare mode use a common world-unit scale for an honest size comparison.
  function measure(slot) {
    const root=slot.hero.root;
    root.rotation.y=yaw;root.position.x=0;
    slot.hero.update(slot.state,time,0);
    root.updateMatrixWorld(true);
    let r2=0,above=0;
    root.traverseVisible(mesh=>{
      if(!mesh.geometry?.attributes.position||mesh.material?.transparent)return;
      const e=mesh.matrixWorld.elements, points=mesh.geometry.attributes.position.array;
      for(let j=0;j<points.length;j+=3) {
        const x=points[j],y=points[j+1],z=points[j+2];
        const u=e[0]*x+e[4]*y+e[8]*z+e[12],v=e[2]*x+e[6]*y+e[10]*z+e[14];
        r2=Math.max(r2,u*u+v*v);
        above=Math.max(above,Math.abs(e[1]*x+e[5]*y+e[9]*z+e[13]-1.26));
      }
    });
    const r=Math.sqrt(r2);
    cellWidth=Math.max(cellWidth,2.21*r+.044);
    minHeight=Math.max(minHeight,2.08*(above+.151*r)+.062);
  }
  function draw(dt = 0) {
    if (disposed || !slots.length || renderer.getContext?.().isContextLost?.()) return;
    const w = Math.round(canvas.clientWidth || 0), h = Math.round(canvas.clientHeight || 0);
    if (!w || !h) return;
    if (w !== oldW || h !== oldH || oldCount !== slots.length) {
      oldW = w; oldH = h; oldCount = slots.length;
      const aspect = w / h, height = Math.max(minHeight, cellWidth * oldCount / aspect), width = height * aspect;
      camera.top = height / 2; camera.bottom = -height / 2;
      camera.left = -width / 2; camera.right = width / 2;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(2, globalThis.devicePixelRatio || 1, Math.sqrt(1050000 / (w*h))));
      renderer.setSize(w, h, false);
    }
    for (let i = 0; i < slots.length; i++) {
      const { hero, state, shadow } = slots[i];
      hero.root.position.x = shadow.position.x = slots.length === 2 ? camera.right * (i ? .5 : -.5) : 0;
      hero.root.rotation.y = yaw;
      hero.update(state, time, dt);
    }
    renderer.render(scene, camera);
  }
  function stopFrame() {
    if (raf) cancelAnimationFrame(raf);
    raf = last = 0;
  }
  function schedule() {
    if (!raf && !disposed && slots.length && !paused && !reduced && !doc?.hidden)
      raf = requestAnimationFrame(frame);
  }
  function frame(ms) {
    raf = 0;
    const dt = last ? Math.max(0, Math.min(.067, (ms - last) * .001)) : 0;
    time += dt; last = ms;
    draw(dt); schedule();
  }
  function set(after, before = null) {
    if (disposed) return;
    const data = before == null ? [after] : [before, after];
    while (slots.length > data.length) remove(slots.pop());
    for (let i = 0; i < data.length; i++) {
      const p = typeof data[i] === 'number' ? {skin: data[i]} : data[i] || {};
      const id = Math.min(2, Math.max(0, p.id | 0));
      if (slots[i]?.id !== id) {
        if (slots[i]) remove(slots[i]);
        slots[i] = add(id);
      }
      slots[i].state = {
        skin: 0, step: 0, growth: .25, aura: false, action: 'idle', speed: 1,
        ...p, reduced: reduced || !!p.reduced, preview: true
      };
    }
    cellWidth=1.68;minHeight=2.93;
    for (const slot of slots) measure(slot);
    oldCount=0;
    draw(0); schedule();
  }
  function angle(value) {
    if (Number.isFinite(value)) {
      yaw = Math.atan2(Math.sin(value), Math.cos(value));
      draw(0);
    }
    return yaw;
  }
  function rotate(delta) { return angle(yaw + delta); }
  on(canvas, 'pointerdown', e => {
    if (e.isPrimary === false || e.button !== 0 || pending) return;
    pending = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw, dragging: false };
    canvas.setPointerCapture?.(e.pointerId);
  });
  on(canvas, 'pointermove', e => {
    if (!pending || e.pointerId !== pending.id) return;
    const dx = e.clientX - pending.x, dy = e.clientY - pending.y;
    if (!pending.dragging) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 5) return;
      if (Math.abs(dx) <= Math.abs(dy)) { pending = null; return; }
      pending.dragging = true;
    }
    angle(pending.yaw + dx * 6.28 / Math.max(160, Math.min(520, oldW)));
  });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture'])
    on(canvas, event, e => { if (pending?.id === e.pointerId) pending = null; });
  on(canvas, 'keydown', e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === 'Home') angle(0);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') rotate((e.key === 'ArrowLeft' ? -1 : 1) * Math.PI / 8);
    else return;
    e.preventDefault(); e.stopPropagation();
  });
  on(doc, 'visibilitychange', () => { if (doc.hidden) stopFrame(); else schedule(); });
  on(canvas, 'webglcontextlost', e => { e.preventDefault(); stopFrame(); });
  on(canvas, 'webglcontextrestored', () => { oldW = 0; draw(); schedule(); });
  const observer = globalThis.ResizeObserver ? new ResizeObserver(() => draw()) : null;
  observer?.observe(canvas);
  return {
    set, rotate, angle, render: draw,
    pause() { paused = true; stopFrame(); },
    play() { paused = false; draw(); schedule(); },
    dispose() {
      if (disposed) return;
      disposed = true; stopFrame(); observer?.disconnect();
      for (const fn of off) fn();
      while (slots.length) remove(slots.pop());
      floor.dispose(); shade.dispose();
      if (!options.renderer) renderer.dispose();
      canvas.style.touchAction = originalTouch;
      if (originalLabel == null) canvas.removeAttribute('aria-label');
      if (originalTab == null) canvas.removeAttribute('tabindex');
    }
  };
}
