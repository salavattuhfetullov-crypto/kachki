import { LENGTHS, STEP_LABELS } from './course-data.js';
import { PET_EGGS } from './pet-data.js';

const WORLDS = [
  ['Мегаполис', '#83edbc', '#153b37'],
  ['Военный порт', '#78ddff', '#133849'],
  ['Изумрудные джунгли', '#b6f78b', '#243e26'],
  ['Город технологий', '#a8bbff', '#242e50'],
  ['Гамма-пустошь', '#ffbc80', '#48342e'],
  ['Зеркальный город', '#ecb1ff', '#3e2e4b'],
  ['Асгард', '#ffe290', '#413b28'],
  ['Иггдрасиль', '#99f3c8', '#224037'],
];
const TOTAL_STAGES = 5;
const HUB = { x: 0, z: 5 };
const START_Z = -12;
const ROAD_START = 23;
const ROAD_END = 87;
const BOSS_POSITION = 95;
const fmt = new Intl.NumberFormat('ru-RU');
const TYPES = new Map([
  ['egg', { title: 'Яйца', symbol: '◒' }],
  ['forge', { title: 'Кузница', symbol: '◆' }],
  ['record', { title: 'Доска рекордов', symbol: '≡' }],
  ['district', { title: 'Район', symbol: '▪' }],
  ['side', { title: 'Боковой маршрут', symbol: '↗' }],
  ['secret', { title: 'Тайник', symbol: '✦' }],
]);

function boundedInteger(value, max) {
  return Number.isFinite(value) ? Math.min(max, Math.max(0, Math.trunc(value))) : 0;
}

function hasPosition(value) {
  return Number.isFinite(value?.x) && Number.isFinite(value?.z);
}

function mapPosition(x, z, length) {
  const distance = START_Z - z;
  let left;
  if (distance <= 0) {
    left = ROAD_START + Math.max(-35, distance) * (ROAD_START - 5) / 35;
  } else if (distance <= length) {
    left = ROAD_START + distance * (ROAD_END - ROAD_START) / length;
  } else {
    left = ROAD_END + Math.min(16, distance - length) * (BOSS_POSITION - ROAD_END) / 16;
  }
  return [left, 50 + Math.min(24, Math.max(-24, x)) * 1.53];
}

function pointTarget(point, index, world, visits) {
  if (!hasPosition(point) || !TYPES.has(point.type)) return null;
  const visited = visits.has(world + ':' + index);
  if (point.type === 'secret' && !visited) return null;
  const type = TYPES.get(point.type);
  const inHub = point.z >= START_Z && point.z <= 23 && Math.abs(point.x) <= 24;
  const open = visited || (inHub && (point.type === 'egg' || point.type === 'forge'));
  return {
    key: 'point-' + index,
    kind: point.type,
    name: point.name || type.title,
    category: type.title,
    symbol: type.symbol,
    status: visited ? 'Посещено' : open ? 'На площади' : 'Ещё не посещено',
    inHub,
    x: point.x,
    z: point.z,
    open,
  };
}

function atlasTargets(world, length, stage, points, players, visits) {
  const targets = [
    { ...HUB, key: 'hub', kind: 'hub', name: 'Площадь', category: 'Хаб',
      symbol: '⌂', status: 'Открыто', open: true },
    { key: 'gate', kind: 'gate', name: 'Стартовая арка', category: 'Трасса',
      symbol: '›', status: 'Вход с площади', x: 0, z: -11, open: false },
  ];
  for (let index = 0; index < TOTAL_STAGES; index++) {
    const number = index + 1;
    const passed = number <= stage;
    targets.push({
      key: 'flag-' + number,
      kind: 'flag',
      category: 'Этап ' + (world * TOTAL_STAGES + number),
      symbol: String(world * TOTAL_STAGES + number),
      name: STEP_LABELS[world][index],
      status: passed ? 'Флаг пройден' : index === stage ? 'Следующий флаг' : 'Впереди',
      next: index === stage,
      x: 0,
      z: START_Z - length * number / TOTAL_STAGES,
      open: passed,
      requirementIndex: index,
    });
  }
  targets.push({
    key: 'boss', kind: 'boss', name: 'Арена босса', category: 'Финал', symbol: '✹',
    status: stage === TOTAL_STAGES ? 'Вход с трассы' : 'После 5 флагов',
    x: 0, z: START_Z - length - 16, open: false,
  });
  const places = points.map((point, index) => pointTarget(point, index, world, visits)).filter(Boolean);
  targets.splice(1, 0, ...places.filter(target => target.inHub));
  targets.push(...places.filter(target => !target.inHub));
  players.forEach((player, index) => {
    if (!hasPosition(player)) return;
    const completed = boundedInteger(player.stage, TOTAL_STAGES);
    const name = typeof player.name === 'string' && player.name.trim() ? player.name : 'Друг';
    targets.push({
      key: 'friend-' + index, kind: 'friend', name, category: 'Игрок',
      symbol: name.trim().slice(0, 1).toUpperCase(), status: completed + ' из 5 флагов',
      x: player.x, z: player.z, open: false,
    });
  });
  return targets;
}

function element(tag, className, value) {
  const node = document.createElement(tag);
  node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}

function button(className, label) {
  const node = element('button', className, label);
  node.type = 'button';
  return node;
}

function addMetric(container, label, value) {
  const metric = element('div', 'atlas__metric');
  metric.append(element('span', '', label), element('strong', '', value));
  container.append(metric);
}

function addLine(container, label, value) {
  const line = element('div', 'atlas__fact');
  line.append(element('span', '', label), element('strong', '', value));
  container.append(line);
}

function decorate(scene, stage) {
  const terrain = element('div', 'atlas__terrain');
  terrain.setAttribute('aria-hidden', 'true');
  terrain.append(
    element('div', 'atlas__plaza'),
    element('div', 'atlas__spur atlas__spur--north'),
    element('div', 'atlas__spur atlas__spur--south'),
    element('div', 'atlas__road'),
    element('div', 'atlas__arena'),
  );
  for (let i = 0; i < TOTAL_STAGES; i++) {
    const tile = element('div', 'atlas__segment');
    tile.style.left = ROAD_START + (ROAD_END - ROAD_START) * i / TOTAL_STAGES + '%';
    tile.classList.toggle('is-cleared', i < stage);
    tile.classList.toggle('is-next', i === stage);
    terrain.append(tile);
  }
  terrain.append(
    element('span', 'atlas__map-label atlas__map-label--hub', 'Площадь'),
    element('span', 'atlas__map-label atlas__map-label--route', 'Трасса'),
    element('span', 'atlas__map-label atlas__map-label--boss', 'Арена'),
  );
  scene.append(terrain);
}

function showFacts(facts, target, world, requirements, power, hasSecrets) {
  facts.replaceChildren();
  if (target.kind === 'egg') {
    for (const egg of PET_EGGS) {
      if (egg.world !== world) continue;
      const price = fmt.format(egg.price);
      const cost = egg.currency === 'trial' ? 'За испытание' : price + (egg.currency === 'coins' ? ' мон.' : ' троф.');
      addLine(facts, egg.name, cost);
    }
    return;
  }
  if (target.kind === 'flag') {
    const force = requirements[target.requirementIndex];
    if (Number.isFinite(force) && force >= 0) addLine(facts, 'Рекомендуемая сила', fmt.format(force));
    addLine(facts, 'Твоя сила', fmt.format(power));
    return;
  }
  if (target.kind === 'hub' && hasSecrets) {
    addLine(facts, 'Тайник', 'Нужно найти');
    return;
  }
  if (target.kind === 'boss') addLine(facts, 'Вход на арену', 'Пешком с трассы');
}

// A map instance displays a snapshot. All movement and rewards belong to the game.
export function openAtlas({
  world = 0, length, p = {}, players = [], points = [], stage = 0,
  travel, close, requirements = [],
} = {}) {
  const chapter = boundedInteger(world, WORLDS.length - 1);
  const distance = Number.isFinite(length) && length > 0 ? length : LENGTHS[chapter];
  const passed = boundedInteger(stage, TOTAL_STAGES);
  const power = Number.isFinite(p?.power) ? p.power : 0;
  const trophies = Number.isFinite(p?.trophies) ? p.trophies : 0;
  const visits = new Set(Array.isArray(p?.visits) ? p.visits : []);
  const hasSecrets = points.some((point, index) => point?.type === 'secret' && !visits.has(chapter + ':' + index));
  const targets = atlasTargets(chapter, distance, passed, points, players, visits);
  const [worldName, accent, tint] = WORLDS[chapter];
  const previous = document.activeElement;
  const dialog = element('dialog', 'atlas');
  dialog.setAttribute('aria-label', 'Атлас мира. ' + worldName);
  dialog.style.setProperty('--atlas-accent', accent);
  dialog.style.setProperty('--atlas-terrain', tint);

  const header = element('header', 'atlas__header');
  const heading = element('div', 'atlas__heading');
  heading.append(
    element('span', 'atlas__eyebrow', 'Атлас · мир ' + (chapter + 1) + ' из ' + WORLDS.length),
    element('h2', '', worldName),
  );
  const metrics = element('div', 'atlas__metrics');
  addMetric(metrics, 'Сила', fmt.format(power));
  addMetric(metrics, 'Трофеи', fmt.format(trophies));
  const exit = button('atlas__close', '×');
  exit.setAttribute('aria-label', 'Закрыть атлас');
  exit.autofocus = true;
  header.append(heading, metrics, exit);

  const body = element('div', 'atlas__body');
  const board = element('section', 'atlas__board');
  board.setAttribute('aria-label', 'Трасса и районы');
  const boardHead = element('div', 'atlas__board-head');
  const progress = element('div', 'atlas__progress');
  progress.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < TOTAL_STAGES; i++) {
    progress.append(element('span', i < passed ? 'is-filled' : ''));
  }
  boardHead.append(element('strong', '', 'Флаги ' + passed + '/' + TOTAL_STAGES), progress,
    element('span', 'atlas__swipe', 'Листай карту →'));
  const viewport = element('div', 'atlas__viewport');
  viewport.tabIndex = 0;
  viewport.setAttribute('role', 'region');
  viewport.setAttribute('aria-label', 'Карта с горизонтальной прокруткой');
  const scene = element('div', 'atlas__scene');
  decorate(scene, passed);
  viewport.append(scene);
  const legend = element('div', 'atlas__legend');
  for (const [kind, label] of [['open', 'Доступен переход'], ['next', 'Следующий флаг'], ['friend', 'Друзья']]) {
    const key = element('span', 'atlas__legend-key atlas__legend-key--' + kind);
    key.append(element('i', ''), element('span', '', label));
    legend.append(key);
  }
  board.append(boardHead, viewport, legend);

  const panel = element('aside', 'atlas__panel');
  const tabs = element('div', 'atlas__tabs');
  const placesTab = button('atlas__tab', 'Точки');
  const friendsCount = targets.filter(target => target.kind === 'friend').length;
  const friendsTab = button('atlas__tab', 'Друзья · ' + friendsCount);
  tabs.append(placesTab, friendsTab);
  const list = element('div', 'atlas__list');
  list.setAttribute('role', 'group');
  const info = element('div', 'atlas__info');
  const announcement = element('div', 'atlas__announcement');
  announcement.setAttribute('aria-live', 'polite');
  const detail = element('div', 'atlas__detail');
  const category = element('span', 'atlas__category');
  const title = element('h3', 'atlas__title');
  const status = element('p', 'atlas__status');
  const facts = element('div', 'atlas__facts');
  detail.append(category, title, status, facts);
  const jump = button('atlas__jump', 'Переместиться');
  info.append(detail, jump, announcement);
  panel.append(tabs, list, info);
  body.append(board, panel);
  dialog.append(header, body);

  const markers = new Map();
  const rows = new Map();
  let selected = targets[0];
  let removed = false;

  function cleanup() {
    if (removed) return;
    removed = true;
    if (dialog.open && typeof dialog.close === 'function') dialog.close();
    dialog.remove();
    if (previous?.isConnected) previous.focus({ preventScroll: true });
  }
  function dismiss() {
    if (removed) return;
    cleanup();
    close?.();
  }
  function markSelection(collection, target) {
    for (const [key, node] of collection) {
      node.setAttribute('aria-pressed', String(key === target.key));
    }
  }
  function select(target, pan = false) {
    selected = target;
    markSelection(markers, target);
    markSelection(rows, target);
    category.textContent = target.category;
    title.textContent = target.name;
    status.textContent = target.status;
    announcement.textContent = [target.category, target.name, target.status].join('. ');
    showFacts(facts, target, chapter, requirements, power, hasSecrets);
    detail.scrollTop = 0;
    jump.disabled = !target.open || typeof travel !== 'function';
    if (pan) {
      const [left] = mapPosition(target.x, target.z, distance);
      const position = scene.offsetWidth * left / 100;
      if (position < viewport.scrollLeft + 26 || position > viewport.scrollLeft + viewport.clientWidth - 26) {
        viewport.scrollLeft = position - viewport.clientWidth / 2;
      }
    }
  }

  function showList(friends) {
    placesTab.setAttribute('aria-pressed', String(!friends));
    friendsTab.setAttribute('aria-pressed', String(friends));
    list.setAttribute('aria-label', friends ? 'Друзья на карте' : 'Точки на карте');
    list.replaceChildren();
    rows.clear();
    for (const target of targets) {
      if ((target.kind === 'friend') !== friends) continue;
      const row = button('atlas__row');
      const sign = element('span', 'atlas__row-sign', target.symbol);
      sign.setAttribute('aria-hidden', 'true');
      const labels = element('span', 'atlas__row-labels');
      labels.append(element('strong', '', target.name), element('small', '', target.category + ' · ' + target.status));
      row.append(sign, labels);
      row.setAttribute('aria-pressed', String(target === selected));
      row.addEventListener('click', () => select(target, true));
      rows.set(target.key, row);
      list.append(row);
    }
    if (!rows.size) list.append(element('p', 'atlas__empty', 'Друзей в этом мире пока нет.'));
    list.scrollTop = 0;
  }

  for (const target of targets) {
    const [left, top] = mapPosition(target.x, target.z, distance);
    const marker = button('atlas__pin');
    marker.dataset.kind = target.kind;
    marker.classList.toggle('is-open', target.open);
    marker.classList.toggle('is-next', Boolean(target.next));
    marker.style.left = left + '%';
    marker.style.top = top + '%';
    marker.append(element('span', 'atlas__pin-sign', target.symbol));
    marker.setAttribute('aria-label', target.category + '. ' + target.name + '. ' + target.status);
    marker.addEventListener('click', () => select(target));
    markers.set(target.key, marker);
    scene.append(marker);
  }

  exit.addEventListener('click', dismiss);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    dismiss();
  });
  dialog.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.key === 'Escape') {
      event.preventDefault();
      dismiss();
    }
  });
  jump.addEventListener('click', () => {
    if (removed || !selected.open || typeof travel !== 'function') return;
    const { x, z } = selected;
    cleanup();
    travel(x, z);
  });
  placesTab.addEventListener('click', () => showList(false));
  friendsTab.addEventListener('click', () => showList(true));
  showList(false);
  select(selected);
  document.body.append(dialog);
  dialog.showModal();
  return cleanup;
}

