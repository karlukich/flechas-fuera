// node test.js — genera y juega hasta vaciar muestras de toda la historia en los 3 modos y 2 orientaciones.
const E = require('./engine.js');
let fails = 0, worst = 0, worstAt = '';
const levels = [];
for (let l = 1; l <= 300; l += 7) levels.push(l);
levels.push(30, 60, 150, 270, 300, 301, 450, 900); // jefes y modo infinito
for (const mode of ['facil', 'medio', 'dificil']) for (const aspect of [1.55, .7]) for (const l of levels) {
  const t = Date.now(), st = E.makeLevel(l, mode, aspect, l * 7919), ms = Date.now() - t;
  if (ms > worst) { worst = ms; worstAt = `${mode} nivel ${l} ${st.W}x${st.H}` }
  const ok = st.arrows.length > 0 && E.analyse(st).ok && st.taps > 0 && (!st.maxTaps || st.taps <= st.maxTaps);
  if (!ok) { fails++; console.log('FALLO', mode, aspect, l, st.W + 'x' + st.H, st.taps) }
}
// la niebla no se puede tocar y el hielo cuesta un toque más
const s = E.makeLevel(200, 'facil', 1.4, 1);
const fogged = s.arrows.find(a => a.fog && !E.revealed(a, s));
if (fogged && E.tapAction(fogged, E.cloneState(s)).type !== 'fog') { fails++; console.log('FALLO niebla') }
const iced = s.arrows.find(a => a.ice && !a.fog);
if (iced) { const c = E.cloneState(s), a = c.arrows[iced.id]; if (E.tapAction(a, c).type !== 'crack' || a.ice !== 0) { fails++; console.log('FALLO hielo') } }
for (const l of [1, 31, 61, 91, 121, 151, 181, 211, 241, 271]) { const p = E.levelSpec(l, 'facil'); console.log(`nivel ${l} (mundo ${p.world + 1}): ${p.W}x${p.H}`, ['rot', 'rocks', 'ice', 'link', 'fog'].filter(k => p[k] > 0).join(',') || '-', p.tapLimit ? 'toques' : '', p.timer ? 'reloj' : '') }
console.log(`fallos: ${fails} · generación más lenta: ${worst}ms (${worstAt})`);
process.exit(fails ? 1 : 0);
