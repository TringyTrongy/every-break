import { play } from './carrom.js';
import { aimOf, speedOf } from './map.js';
/** One row of the picture, or a handful of nearly the same shot. */
onmessage = ({ data: d }) => {
  if (d.shake) { let men = 0, foul = 0, none = 0; const seed = [1]; const r = () => (seed[0] = seed[0] * 16807 % 2147483647) / 2147483647 * 2 - 1; for (let i = 0; i < d.shake; i++) { const q = play(d.pos, d.aim + r() * 1, d.speed * (1 + r() * 0.05)); if (q.foul) foul++; else { men += q.men; if (!q.men) none++; } } postMessage({ id: d.id, shake: { men: men / d.shake, foul: foul / d.shake, none: none / d.shake } }); return; }
  const out = new Uint8Array(d.xs.length); d.xs.forEach((x, i) => { const q = play(d.pos, aimOf(d, x, d.W), speedOf(d, d.y, d.H)); out[i] = q.men | q.foul << 5 | q.queen << 6; }); postMessage({ id: d.id, y: d.y, step: d.step, xs: d.xs, out });
};
