// Extras sin DOM: racha del reto diario, medallas y aspectos de flecha (se prueba en node con test.js).
const dayKey = d => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
const keyDate = k => new Date(Math.floor(k / 10000), Math.floor(k / 100) % 100 - 1, k % 100);
const dayBefore = d => new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1); // vale para fin de mes y de año
// Racha viva: termina hoy o ayer (hoy aún se puede jugar)
function streak(days, today = new Date()) {
  const set = new Set(days); let d = new Date(today.getFullYear(), today.getMonth(), today.getDate()), n = 0;
  if (!set.has(dayKey(d))) d = dayBefore(d);
  while (set.has(dayKey(d))) { n++; d = dayBefore(d) }
  return n;
}
function bestStreak(days) {
  const ks = [...new Set(days)].sort((a, b) => a - b); let best = 0, run = 0, prev = null;
  for (const k of ks) { run = prev && dayKey(dayBefore(keyDate(k))) === prev ? run + 1 : 1; best = Math.max(best, run); prev = k }
  return best;
}
// s: { max, stars (total), perfect (algún mundo entero con 3 estrellas), out, bestRun, streak (mejor racha) }
const MEDALS = [
  { id: 'first', name: 'Primer vuelo', desc: 'Supera tu primer nivel', ok: s => s.max > 1 },
  { id: 'w1', name: 'Huerto en calma', desc: 'Termina el mundo 1', ok: s => s.max > 30 },
  { id: 'w5', name: 'Caravanera', desc: 'Termina el mundo 5', ok: s => s.max > 150 },
  { id: 'w10', name: 'Cazatormentas', desc: 'Termina la historia', ok: s => s.max > 300 },
  { id: 'inf', name: 'Cielo infinito', desc: 'Llega al nivel 360', ok: s => s.max >= 360 },
  { id: 's100', name: 'Puñado de estrellas', desc: 'Consigue 100 estrellas', ok: s => s.stars >= 100 },
  { id: 's500', name: 'Constelación', desc: 'Consigue 500 estrellas', ok: s => s.stars >= 500 },
  { id: 'perfect', name: 'Mundo perfecto', desc: 'Tres estrellas en los 30 niveles de un mundo', ok: s => s.perfect },
  { id: 'run100', name: 'Pulso firme', desc: '100 flechas seguidas sin chocar', ok: s => s.bestRun >= 100 },
  { id: 'run500', name: 'Mano de cirujana', desc: '500 flechas seguidas sin chocar', ok: s => s.bestRun >= 500 },
  { id: 'out1k', name: 'Mil flechas', desc: 'Saca 1.000 flechas', ok: s => s.out >= 1000 },
  { id: 'out10k', name: 'Diez mil flechas', desc: 'Saca 10.000 flechas', ok: s => s.out >= 10000 },
  { id: 'd3', name: 'Constante', desc: 'Racha de 3 días en el reto diario', ok: s => s.streak >= 3 },
  { id: 'd7', name: 'Semana redonda', desc: 'Racha de 7 días en el reto diario', ok: s => s.streak >= 7 },
  { id: 'd30', name: 'Mes de viento', desc: 'Racha de 30 días en el reto diario', ok: s => s.streak >= 30 },
];
const earned = s => MEDALS.filter(m => m.ok(s)).map(m => m.id);
// Aspectos de flecha: paleta + grosor. Se desbloquean con estrellas o con una medalla.
const SKINS = [
  { id: 'caramelo', name: 'Caramelo', colors: ['#FF6B6B', '#FF9F43', '#F7B500', '#51CF66', '#22B8CF', '#4C8DFF', '#845EF7', '#F06595'], need: null },
  { id: 'pastel', name: 'Pastel', colors: ['#EE8FA3', '#F2A86F', '#D9B44A', '#7CC495', '#6CB8C9', '#86A6E8', '#A98BD6', '#E08AB9'], need: { stars: 30 } },
  { id: 'neon', name: 'Neón', style: 'fina', colors: ['#FF2E88', '#FF7A00', '#E8C500', '#00D68F', '#00B8E6', '#3D7BFF', '#B026FF', '#F032E6'], need: { stars: 100 } },
  { id: 'otono', name: 'Otoño', style: 'gruesa', colors: ['#C0583B', '#D98E32', '#B8962E', '#6B8E3D', '#3F8A8A', '#4F6D9A', '#7D5BA6', '#A64B6E'], need: { medal: 'd7' } },
  { id: 'gominola', name: 'Gominola', style: 'gruesa', colors: ['#FF5C8A', '#FFB347', '#FFE14D', '#7BE495', '#5CE1E6', '#7C9CFF', '#C77DFF', '#FF85C0'], need: { medal: 'w5' } },
  { id: 'oro', name: 'Oro', style: 'fina', colors: ['#E0A800', '#C98B00', '#F0C030', '#B8860B', '#D4A017', '#E8B923', '#C9A227', '#DAA520'], need: { medal: 'w10' } },
];
const unlocked = (sk, stars, medals) => !sk.need || (sk.need.stars ? stars >= sk.need.stars : medals.includes(sk.need.medal));
const needText = sk => !sk.need ? '' : sk.need.stars ? `${sk.need.stars} estrellas` : 'Medalla «' + MEDALS.find(m => m.id === sk.need.medal).name + '»';

if (typeof module !== 'undefined') module.exports = { dayKey, keyDate, dayBefore, streak, bestStreak, MEDALS, earned, SKINS, unlocked, needText };
