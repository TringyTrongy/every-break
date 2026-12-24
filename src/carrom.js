/** A carrom board, seen from above, in centimetres, grams and seconds. The player sits at the bottom, y points away from them. No screen code in here. */
export const HALF = 37, MAN = 1.55, STRIKER = 2.05, HOLE = 2.225, LINE = -25.2, SIDE = 23.5, SLOWEST = 100, FASTEST = 700, WIDEST = 60;
const M = 5.25, MS = 15, DRAG = 110, BOUNCE = 0.92, WALL = 0.75, GAP = 0.02, TICK = 1 / 240, FAR = HALF - HOLE;
/** Sine and cosine from plain sums, so that every browser gets the same digits and a shared shot plays out the same. Degrees, any size. */
export function turn(deg) { let d = deg % 360; if (d > 180) d -= 360; if (d < -180) d += 360; let flip = 1; if (d > 90) { d = 180 - d; flip = -1; } else if (d < -90) { d = -180 - d; flip = -1; } const a = d * 0.017453292519943295, q = a * a; let s = a, c = 1, x = a, y = 1; for (let i = 1; i < 12; i++) { x *= -q / (2 * i * (2 * i + 1)); y *= -q / ((2 * i - 1) * 2 * i); s += x; c += y; } return [s, c * flip]; }
/** The nineteen men at the start: kind 0 queen, 1 white, 2 black. */
export function rack() { const d = 2 * MAN + GAP, out = [[0, 0, 0]], at = (deg, r, k) => { const [s, c] = turn(deg); out.push([r * c, r * s, k]); }; for (let i = 0; i < 6; i++) at(90 + i * 60, d, i % 2 ? 2 : 1); for (let i = 0; i < 6; i++) { at(90 + i * 60, 2 * d, 1); at(120 + i * 60, Math.sqrt(3) * d, 2); } return out; }
const RACK = rack(), N = RACK.length + 1, X = new Float64Array(N), Y = new Float64Array(N), U = new Float64Array(N), V = new Float64Array(N), IN = new Uint8Array(N);
/** Play one break. pos -1..1 along the base line, aim in degrees (0 straight ahead, right is positive), speed in cm/s. With `film`, also keeps where everything was 60 times a second. */
export function play(pos, aim, speed, film = null) {
  for (let i = 0; i < N - 1; i++) { X[i] = RACK[i][0]; Y[i] = RACK[i][1]; U[i] = V[i] = 0; IN[i] = 1; }
  const s = N - 1, [sin, cos] = turn(aim), knocks = film ? [] : null; X[s] = pos * SIDE; Y[s] = LINE; U[s] = speed * sin; V[s] = speed * cos; IN[s] = 1;
  const fell = []; let t = 0, shot = 0, hits = 0; const still = () => Float32Array.from({ length: N * 2 }, (_, k) => IN[k >> 1] ? (k & 1 ? Y : X)[k >> 1] : NaN);
  for (let guard = 0; guard < 40000; guard++) {
    let top = 0; for (let i = 0; i < N; i++) if (IN[i]) { const q = U[i] * U[i] + V[i] * V[i]; if (q > top) top = q; }
    if (film && t >= shot) { film.push(still()); shot += 1 / 60; }
    if (top === 0) break;
    // the powder slows everybody: half of it now, the rest once we know how long this step was
    for (let i = 0; i < N; i++) if (U[i] !== 0 || V[i] !== 0) { const v = Math.sqrt(U[i] * U[i] + V[i] * V[i]), k = v <= DRAG * TICK / 2 ? 0 : 1 - DRAG * TICK / 2 / v; U[i] *= k; V[i] *= k; }
    // what happens first: two men meet, somebody reaches the frame, or somebody reaches a pocket
    let h = TICK, a = -1, b = -1;
    for (let i = 0; i < N; i++) { if (!IN[i] || (U[i] === 0 && V[i] === 0)) continue; const u = U[i], v = V[i], w = HALF - (i === s ? STRIKER : MAN);
      if (u !== 0) { const q = Math.max(0, ((u > 0 ? w : -w) - X[i]) / u); if (q < h) { h = q; a = i; b = -2; } } if (v !== 0) { const q = Math.max(0, ((v > 0 ? w : -w) - Y[i]) / v); if (q < h) { h = q; a = i; b = -3; } }
      const px = X[i] - (X[i] > 0 ? FAR : -FAR), py = Y[i] - (Y[i] > 0 ? FAR : -FAR), pb = px * u + py * v, pc = px * px + py * py - HOLE * HOLE; if (pc <= 0) { h = 0; a = i; b = -4; } else if (pb < 0 && pc + 2 * pb * h < 0) { const D = pb * pb - (u * u + v * v) * pc; if (D > 0) { const q = pc / (-pb + Math.sqrt(D)); if (q < h) { h = q; a = i; b = -4; } } }
      for (let j = 0; j < N; j++) { if (j === i || !IN[j] || (j < i && (U[j] !== 0 || V[j] !== 0))) continue; const dx = X[j] - X[i], dy = Y[j] - Y[i], du = U[j] - u, dv = V[j] - v, m = dx * du + dy * dv; if (m >= -1e-6) continue; const r = MAN + (i === s || j === s ? STRIKER : MAN), c = dx * dx + dy * dy - r * r; if (c + 2 * m * h > 0) continue; if (c <= 0) { if (h > 0 || b === -1) { h = 0; a = i; b = j; } continue; } const D = m * m - (du * du + dv * dv) * c; if (D <= 0) continue; const q = c / (-m + Math.sqrt(D)); if (q < h) { h = q; a = i; b = j; } } }
    t += h; const rest = DRAG * (h - TICK / 2);
    for (let i = 0; i < N; i++) if (U[i] !== 0 || V[i] !== 0) { X[i] += U[i] * h; Y[i] += V[i] * h; const v = Math.sqrt(U[i] * U[i] + V[i] * V[i]), k = v <= rest ? 0 : 1 - rest / v; U[i] *= k; V[i] *= k; }
    if (b === -2) U[a] *= -WALL; else if (b === -3) V[a] *= -WALL; else if (b === -4) { IN[a] = 0; U[a] = V[a] = 0; fell.push([a, t, X[a], Y[a]]); }
    else if (b >= 0) { const ma = a === s ? MS : M, mb = b === s ? MS : M; let nx = X[b] - X[a], ny = Y[b] - Y[a]; const l = Math.sqrt(nx * nx + ny * ny); nx /= l; ny /= l; const near = (U[b] - U[a]) * nx + (V[b] - V[a]) * ny; if (near < 0) { const p = -(1 + BOUNCE) * near * ma * mb / (ma + mb); U[a] -= p / ma * nx; V[a] -= p / ma * ny; U[b] += p / mb * nx; V[b] += p / mb * ny; hits++; if (knocks) knocks.push([t, -near]); } }
  }
  if (film) for (let k = 0; k < 14; k++) film.push(still()); // a moment longer, so the last man has time to drop out of sight
  let white = 0, black = 0, queen = 0, foul = 0; for (const [i] of fell) if (i === s) foul = 1; else if (i === 0) queen = 1; else if (RACK[i][2] === 1) white++; else black++;
  return { white, black, queen, foul, men: white + black + queen, time: t, hits, fell, knocks };
}
