// Motor de Flechas Fuera: reglas y generador de niveles, sin DOM (se prueba en node con test.js).
// Celdas: -1 vacía, -2 roca, >=0 id de flecha. Tablero W columnas x H filas.
// Regla de oro: sacar una flecha nunca empeora a otra, así que basta un recorrido voraz para saber si se resuelve.
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const ROCK = -2;
const turn = ([dx, dy]) => [-dy, dx]; // 90° horario (y hacia abajo)
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a;
  t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296 } }

// Primer obstáculo en la línea de salida (otra flecha o roca), o null si sale. `skip` = id que no cuenta (la pareja).
function rayHit(a, dir, st, skip = -9) {
  const { W, H, occ } = st; let [x, y] = a.cells[a.cells.length - 1], d = 0;
  for (;;) { x += dir[0]; y += dir[1];
    if (x < 0 || y < 0 || x >= W || y >= H) return null;
    const o = occ[y * W + x]; if (o !== -1 && o !== a.id && o !== skip) return { id: o, dist: d }; d++ }
}
// La niebla se levanta cuando alguna celda de la flecha toca un hueco o el borde.
function revealed(a, st) {
  if (!a.fog) return true;
  const { W, H, occ } = st;
  return a.cells.some(([x, y]) => DIRS.some(([dx, dy]) => { const X = x + dx, Y = y + dy; return X < 0 || Y < 0 || X >= W || Y >= H || occ[Y * W + X] === -1 }));
}
// ¿Puede salir ya? Giratoria: si alguna dirección está libre. Pareja: las dos a la vez.
function canGo(a, st) {
  if (a.gone || !revealed(a, st)) return false;
  if (a.rot) return DIRS.some(d => !rayHit(a, d, st));
  if (a.link >= 0) { const b = st.arrows[a.link]; return revealed(b, st) && !rayHit(a, a.dir, st, b.id) && !rayHit(b, b.dir, st, a.id) }
  return !rayHit(a, a.dir, st);
}
function removeArrow(a, st) { a.gone = true; for (const [x, y] of a.cells) st.occ[y * st.W + x] = -1 }
// Qué pasa al tocar una flecha (lo usa la interfaz). No modifica nada salvo ice/dir.
//  fog: no se puede tocar · crack: rompe el hielo · spin: gira (y sale si queda libre) · go: salen ids · bump: choca
function tapAction(a, st) {
  if (a.gone) return { type: 'none' };
  if (!revealed(a, st)) return { type: 'fog' };
  if (a.ice > 0) { a.ice--; return { type: 'crack' } }
  if (a.rot) { a.dir = turn(a.dir); return { type: 'spin', go: !rayHit(a, a.dir, st) } }
  if (a.link >= 0) {
    const b = st.arrows[a.link];
    if (!revealed(b, st)) return { type: 'bump', who: a.id, hit: rayHit(a, a.dir, st, b.id) || { id: b.id, dist: 0 } };
    const ha = rayHit(a, a.dir, st, b.id), hb = rayHit(b, b.dir, st, a.id);
    if (ha) return { type: 'bump', who: a.id, hit: ha };
    if (hb) return { type: 'bump', who: b.id, hit: hb };
    return { type: 'go', ids: [a.id, b.id] };
  }
  const h = rayHit(a, a.dir, st);
  return h ? { type: 'bump', who: a.id, hit: h } : { type: 'go', ids: [a.id] };
}
const cloneState = st => ({ W: st.W, H: st.H, occ: st.occ.slice(), arrows: st.arrows.map(a => ({ ...a, cells: a.cells, dir: a.dir.slice() })) });
// Recorrido voraz por rondas: ok, profundidad (rondas) y libres al empezar. No toca st.
function analyse(st) {
  const s = cloneState(st); let left = s.arrows.filter(a => !a.gone), depth = 0, free0 = -1;
  while (left.length) {
    const go = left.filter(a => canGo(a, s));
    if (free0 < 0) free0 = go.length;
    if (!go.length) return { ok: false, depth, free0 };
    go.forEach(a => removeArrow(a, s)); left = left.filter(a => !a.gone); depth++;
  }
  return { ok: true, depth, free0: Math.max(free0, 0) };
}
// Juega el nivel hasta vaciarlo usando tapAction (la misma regla que la interfaz). Devuelve los toques usados o -1.
function playThrough(st) {
  const s = cloneState(st); let taps = 0;
  for (let guard = 0; guard < 100000; guard++) {
    const left = s.arrows.filter(a => !a.gone); if (!left.length) return taps;
    const a = left.find(a => canGo(a, s)); if (!a) return -1;
    for (let k = 0; k < 8; k++) {   // hielo + giros hasta salir
      const r = tapAction(a, s); taps++;
      if (r.type === 'go') { r.ids.forEach(id => removeArrow(s.arrows[id], s)); break }
      if (r.type === 'spin' && r.go) { removeArrow(a, s); break }
      if (r.type === 'bump' || r.type === 'fog') return -1;
    }
    if (!a.gone) return -1;
  }
  return -1;
}

// Genera un tablero. p: { W, H, maxLen, rot, rocks, ice, link, fog }
function build(p, r) {
  const { W, H } = p, N = W * H, occ = Array(N).fill(-1), arrows = [], st = { W, H, occ, arrows };
  const nRocks = Math.round(N * (p.rocks || 0));
  for (let k = 0; k < nRocks; k++) { const i = Math.floor(r() * N); if (occ[i] === -1) occ[i] = ROCK }
  let fails = 0;
  const limit = 60 + N;
  while (fails < limit) {
    const empty = []; for (let i = 0; i < N; i++) if (occ[i] === -1) empty.push(i);
    if (!empty.length) break;
    const s = empty[Math.floor(r() * empty.length)], cells = [[s % W, Math.floor(s / W)]];
    let dir = DIRS[Math.floor(r() * 4)];
    const isRot = p.rot > 0 && r() < p.rot, len = isRot ? 1 : 1 + Math.floor(r() * p.maxLen);
    for (let k = 1; k < len; k++) {
      const [cx, cy] = cells[cells.length - 1];
      const opts = DIRS.filter(d => { const x = cx + d[0], y = cy + d[1];
        return x >= 0 && y >= 0 && x < W && y < H && occ[y * W + x] === -1 && !cells.some(c => c[0] === x && c[1] === y) });
      if (!opts.length) break;
      dir = opts.includes(dir) && r() < .55 ? dir : opts[Math.floor(r() * opts.length)];
      cells.push([cx + dir[0], cy + dir[1]]);
    }
    const a = { id: arrows.length, cells, dir, rot: isRot, ice: 0, link: -1, fog: false, gone: false };
    // la salida no puede cruzar su propio cuerpo
    const [hx, hy] = cells[cells.length - 1]; let x = hx, y = hy, selfHit = false;
    for (;;) { x += dir[0]; y += dir[1]; if (x < 0 || y < 0 || x >= W || y >= H) break; if (cells.some(c => c[0] === x && c[1] === y)) { selfHit = true; break } }
    if (selfHit) { fails++; continue }
    cells.forEach(([x, y]) => occ[y * W + x] = a.id); arrows.push(a);
    if (!analyse(st).ok) { arrows.pop(); cells.forEach(([x, y]) => occ[y * W + x] = -1); fails++ }
  }
  // decoraciones de reglas que no rompen la resolución
  const plain = arrows.filter(a => !a.rot);
  for (const a of plain) if (r() < (p.ice || 0)) a.ice = 1;
  for (const a of arrows) if (r() < (p.fog || 0)) a.fog = true;
  const nLinks = Math.round(plain.length * (p.link || 0) / 2);
  const mid = a => a.cells[a.cells.length >> 1];
  for (let k = 0, tries = 0; k < nLinks && tries < nLinks * 30; tries++) {
    const a = plain[Math.floor(r() * plain.length)], b = plain[Math.floor(r() * plain.length)];
    if (a === b || a.link >= 0 || b.link >= 0) continue;
    const [ax, ay] = mid(a), [bx, by] = mid(b); if (Math.abs(ax - bx) + Math.abs(ay - by) > 5) continue; // cuerdas cortas, fáciles de seguir
    a.link = b.id; b.link = a.id;
    if (analyse(st).ok) k++; else { a.link = b.link = -1 }
  }
  return st;
}
// Varios candidatos y se queda con el más enredado (más rondas, menos flechas libres al principio).
function generate(p, seed) {
  let best = null, bestScore = -1;
  for (let k = 0; k < (p.K || 1); k++) {
    const st = build(p, rng(seed * 31 + k * 7919)), a = analyse(st);
    if (!a.ok || !st.arrows.length) continue;
    const score = a.depth * 10 - a.free0 * 10 / st.arrows.length;
    if (score > bestScore) { best = st; bestScore = score; best.depth = a.depth }
  }
  best.taps = playThrough(best);
  return best;
}

// Curva de dificultad. El mundo decide qué reglas existen (para que la historia las presente);
// el modo desplaza tamaño y densidad y fija vidas, pistas y margen de toques y tiempo.
const WORLD_LEN = 30, WORLDS = 10;
// Mundo (0-based) en el que aparece cada regla
const MECH_AT = { rot: 1, rocks: 2, ice: 3, link: 4, fog: 5, tapLimit: 6, timer: 7 };
const MODE_TUNE = {
  facil: { off: 0, lives: 5, hints: 5, slack: .5, sec: 2 },
  medio: { off: 20, lives: 4, hints: 3, slack: .25, sec: 1.5 },
  dificil: { off: 45, lives: 3, hints: 2, slack: .12, sec: 1.3 },
};
function levelSpec(l, mode = 'facil', aspect = 1.4) {
  const M = MODE_TUNE[mode] || MODE_TUNE.facil, w = Math.floor((l - 1) / WORLD_LEN), boss = (l - 1) % WORLD_LEN === WORLD_LEN - 1;
  const d = l + M.off, k = Math.min(1, d / 320), has = m => w >= MECH_AT[m];
  const cells = Math.min(24 + d * 2.3, 360) * (boss ? 1.3 : 1), ar = Math.max(.6, Math.min(aspect, 1.7));
  const W = Math.max(4, Math.round(Math.sqrt(cells / ar))), H = Math.max(4, Math.round(W * ar));
  return { W, H, maxLen: Math.min(2 + Math.floor(d / 7), 14), K: 1 + Math.min(5, Math.floor(d / 30)),
    rot: has('rot') ? .08 + .12 * k : 0, rocks: has('rocks') ? .015 + .03 * k : 0, ice: has('ice') ? .06 + .12 * k : 0,
    link: has('link') ? .06 + .12 * k : 0, fog: has('fog') ? .06 + .16 * k : 0, tapLimit: has('tapLimit'), timer: has('timer'),
    lives: Math.max(1, M.lives - Math.floor(w / 4)), hints: Math.max(0, M.hints - Math.floor(w / 3)), slack: M.slack, sec: M.sec, world: w, boss };
}
// Nivel listo para jugar: tablero + límites derivados de una partida real (así siempre se puede ganar)
function makeLevel(l, mode, aspect, seed) {
  const p = levelSpec(l, mode, aspect), st = generate(p, seed);
  st.spec = p;
  st.maxTaps = p.tapLimit ? Math.ceil(st.taps * (1 + p.slack)) + 3 : 0;
  st.seconds = p.timer ? Math.ceil(st.taps * p.sec) + 15 : 0;
  return st;
}

if (typeof module !== 'undefined') module.exports = { DIRS, ROCK, turn, rng, rayHit, revealed, canGo, removeArrow, tapAction, analyse, playThrough, build, generate, cloneState, levelSpec, makeLevel, WORLD_LEN, WORLDS, MECH_AT, MODE_TUNE };
