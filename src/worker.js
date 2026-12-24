import { play } from './carrom.js';
import { aimOf, speedOf, shaky } from './map.js';
/** One row of the picture, or a handful of nearly the same shot. */
onmessage = ({ data: d }) => {
  if (d.shake) { postMessage({ id: d.id, k: d.k, shake: shaky(d.pos, d.aim, d.speed, d.shake, d.seed) }); return; }
  const out = new Uint8Array(d.xs.length); d.xs.forEach((x, i) => { const q = play(d.pos, aimOf(d, x, d.W), speedOf(d, d.y, d.H)); out[i] = q.men | q.foul << 5 | q.queen << 6; }); postMessage({ id: d.id, y: d.y, step: d.step, xs: d.xs, out });
};
