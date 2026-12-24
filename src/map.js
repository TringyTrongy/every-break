/** The picture of every shot: which ones to work out next, the colours, and what can be read from it. */
export const COLOURS = [[38, 14, 20], [116, 26, 34], [196, 54, 34], [236, 128, 38], [250, 196, 82], [255, 240, 176], [255, 255, 255]], FOUL = [64, 118, 168];
export const colour = (v) => v & 32 ? FOUL : COLOURS[Math.min(6, v & 31)];
/** The aim and power of a dot. Written so that a dot and its mirror image get exactly opposite aims. */
export const aimOf = (w, x, W) => (w.a0 + w.a1) / 2 + (x + 0.5 - W / 2) * (w.a1 - w.a0) / W;
export const speedOf = (w, y, H) => w.v1 - (w.v1 - w.v0) * (y + 0.5) / H;
/** Rows of work, coarse first: every 8th shot, then every 4th, and so on, never the same shot twice. With `half`, only the left side. */
export function rows(W, H, half = false) { const out = []; for (const step of [8, 4, 2, 1]) for (let y = 0; y < H; y += step) { const xs = []; for (let x = 0; x < (half ? W / 2 : W); x += step) if (step === 8 || x % (2 * step) || y % (2 * step)) xs.push(x); if (xs.length) out.push({ step, y, xs }); } return out; }
export const score = (v) => v & 32 ? 0 : v & 31;
/** The shot that sinks the most, and the shot whose neighbours within dx and dy do best on average. */
export function pick(grid, W, H, dx, dy) {
  let best = 0; for (let i = 1; i < grid.length; i++) if (score(grid[i]) > score(grid[best])) best = i;
  const S = new Float64Array((W + 1) * (H + 1)); for (let y = 0; y < H; y++) { let r = 0; for (let x = 0; x < W; x++) { r += score(grid[y * W + x]); S[(y + 1) * (W + 1) + x + 1] = S[y * (W + 1) + x + 1] + r; } }
  let steady = 0, top = -1; for (let y = dy; y < H - dy; y++) for (let x = dx; x < W - dx; x++) { const a = x - dx, b = x + dx + 1, c = y - dy, d = y + dy + 1, m = (S[d * (W + 1) + b] - S[c * (W + 1) + b] - S[d * (W + 1) + a] + S[c * (W + 1) + a]) / ((b - a) * (d - c)); if (m > top + 1e-9) { top = m; steady = y * W + x; } }
  return { best, steady, average: Math.max(0, top) };
}
export function tally(grid) { let some = 0, foul = 0, queen = 0; for (const v of grid) { if (v & 32) foul++; else if (v & 31) some++; if (v & 64) queen++; } const n = grid.length; return { some: some / n, foul: foul / n, queen: queen / n, none: 1 - (some + foul) / n }; }
