// The paper plane's geometry, shared by the 2D first screen and the 3D room. Plain maths, no drawing.
// Units: half the sheet's width = 1. x across, y towards the nose, z out of the paper. Sheet height = SH.
export const SH = 2.5;
export type P3 = [number, number, number];
/** One flat piece of paper. `side` -1 left / 1 right; `up` = layer on top (0 = the sheet itself). */
export type Face = { p: P3[]; side: number; up: number };

const T = Math.tan(Math.PI / 8), N: P3 = [0, SH, 0], K = 0.2, KY = SH - K / T, QY = SH - 1 / T;
/** Turn a point about the crease through the nose that goes to (cx, cy), lifting it towards z. */
function fold([x, y]: P3, cx: number, cy: number, a: number): P3 {
  const l = Math.hypot(cx, cy - SH), ux = cx / l, uy = (cy - SH) / l, d = x * ux + (y - SH) * uy;
  const fx = ux * d, fy = SH + uy * d, ox = x - fx, oy = y - fy;
  return [fx + ox * Math.cos(a), fy + oy * Math.cos(a), Math.hypot(ox, oy) * Math.sin(a)];
}
/** Last step: the middle drops into a keel and the wings stay out. */
function wing([x, y, z]: P3, f: number): P3 {
  const a = f * 1.35, d = f * 0.2;
  return x <= K ? [x * Math.cos(a), y, z + (x - K) * Math.sin(a)]
    : [K * Math.cos(a) + (x - K) * Math.cos(d), y, z + (x - K) * Math.sin(d)];
}
/** The paper at fold progress f: 0 = flat sheet, 1 = corners in, 2 = edges in again, 3 = plane. Back-to-front order. */
export function paperAt(f: number): Face[] {
  const a1 = Math.min(1, f) * Math.PI, a2 = Math.min(1, Math.max(0, f - 1)) * Math.PI, f3 = Math.min(1, Math.max(0, f - 2));
  let half: [P3[], number][];
  const C: P3 = [1, SH - 1, 0], Q: P3 = [1, QY, 0], M: P3 = [T, SH - 1, 0];
  if (f <= 1) half = [[[N, C, [1, 0, 0], [0, 0, 0]], 0], [[N, C, fold([1, SH, 0], 1, SH - 1, a1)], 1]];
  else if (f <= 2) {
    const C2 = fold(C, 1, QY, a2);
    half = [[[N, Q, [1, 0, 0], [0, 0, 0]], 0], [[N, M, [0, SH - 1, 0]], 1], [[N, C2, Q], 2]];
  } else {
    const y2 = SH - Math.SQRT2 - K; // where the folded edge crosses the keel line
    half = [[[N, [K, KY, 0], [K, 0, 0], [0, 0, 0]], 0], [[N, [K, KY, 0], [K, y2, 0], [0, y2 + K, 0]], 1],
      [[[K, KY, 0], Q, [1, 0, 0], [K, 0, 0]], 0], [[[K, KY, 0], Q, [K, y2, 0]], 1]];
    half = half.map(([p, up]) => [p.map((v) => wing(v, f3)), up]);
  }
  const out: Face[] = [];
  for (const [p, up] of half) for (const side of [-1, 1]) out.push({ p: p.map(([x, y, z]) => [x * side, y, z] as P3), side, up });
  return out;
}
