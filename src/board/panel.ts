// Size of the cork wall panel and the default example items on it.
// Kept free of drawing code so state.ts can import it without import cycles.
import { EX_POS } from "./examples";

/** Wall panel in metres: cork W×H centred at (BX,BY); the board (BW×BH) and its frame (FW×FH) sit in the middle. */
export const P = { W: 1.44, H: 1.26, BX: -0.05, BY: 1.66, BW: 0.84, BH: 1.12, FW: 0.87, FH: 1.15 };
/** Pixels per metre: same density as the 1080px-wide board texture. */
export const PXM = 1080 / P.BW;

/** Example items at their original places, as cork items (positions in % of the cork panel). */
export function defaultCork() {
  return EX_POS.map(([, , x, y, rz], k) => ({
    id: -(k + 1), type: "ex", k,
    x: ((x - (P.BX - P.W / 2)) / P.W) * 100,
    y: ((P.BY + P.H / 2 - y) / P.H) * 100,
    r: Math.round((-rz * 180) / Math.PI),
    z: k + 1,
  }));
}
