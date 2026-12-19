// @ts-nocheck: canvas drawing, typed loosely like board/canvas.ts.
// The cork panel around the board: its size, the default example items, and the drawings of it.
import { EX_POS, TWINE, makeExamples } from "./examples";
import { P, PXM } from "./panel";
export { P, PXM, defaultCork } from "./panel";
import { speck } from "./paint";
import { boardCanvas, drawItems } from "./canvas";
import { th } from "./themes";
import { S } from "../state";

let tile;
/** Plain cork texture tile (covers half the panel each way, like the 3D cork). */
export function corkTile() {
  if (tile) return tile;
  tile = document.createElement("canvas"); tile.width = tile.height = 512;
  const g = tile.getContext("2d"); g.fillStyle = "#b08259"; g.fillRect(0, 0, 512, 512);
  speck(g, 512, 512, 26000, ["#8a6038", "#c99d6c", "#6f4a2a", "#d8b080"], 0.55, 2.2);
  return tile;
}

/** Example pin position (in panel px) for the twine. */
function pinAt(it, W, H) {
  const [w, h] = EX_POS[it.k], a = (it.r * Math.PI) / 180, py = -(h * PXM) / 2 + 20;
  return [it.x / 100 * W - Math.sin(a) * py, it.y / 100 * H + Math.cos(a) * py];
}

/**
 * Transparent layer with everything the visitor (or the examples) put on the cork.
 * It sits just in front of the board in 3D, so things can overlap the board's edge.
 * Returns null when the cork is empty.
 */
export async function corkLayer(scale = 1) {
  if (!S.cork.length) return null;
  try { await document.fonts.ready; } catch (e) {}
  const W = P.W * PXM, H = P.H * PXM, c = document.createElement("canvas");
  c.width = Math.round(W * scale); c.height = Math.round(H * scale);
  const g = c.getContext("2d"); g.scale(scale, scale);
  const ex = S.cork.some((i) => i.type == "ex") ? makeExamples() : null;
  // examples first, then their twine, then the visitor's own things on top
  await drawItems(g, S.cork.filter((i) => i.type == "ex"), W, H, ex);
  const byK = {}; for (const it of S.cork) if (it.type == "ex") byK[it.k] = it;
  g.strokeStyle = "#b5302c"; g.lineWidth = 2.4; g.shadowColor = "rgba(0,0,0,.35)"; g.shadowBlur = 4; g.shadowOffsetY = 3;
  for (const [a, b] of TWINE) {
    if (!byK[a] || !byK[b]) continue;
    const A = pinAt(byK[a], W, H), B = pinAt(byK[b], W, H);
    g.beginPath(); g.moveTo(A[0], A[1]); g.quadraticCurveTo((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 50, B[0], B[1]); g.stroke();
  }
  g.shadowColor = "transparent";
  await drawItems(g, S.cork.filter((i) => i.type != "ex"), W, H, ex);
  return c;
}

/** Flat picture of the whole panel (used when there is no WebGL). */
export async function panel2D() {
  const s = 0.8, W = P.W * PXM, H = P.H * PXM, fr = 0.06 * PXM;
  const c = document.createElement("canvas"); c.width = Math.round((W + 2 * fr) * s); c.height = Math.round((H + 2 * fr) * s);
  const g = c.getContext("2d"); g.scale(s, s);
  g.fillStyle = "#a2774f"; g.fillRect(0, 0, W + 2 * fr, H + 2 * fr); g.translate(fr, fr);
  const t = corkTile(); for (const x of [0, W / 2]) for (const y of [0, H / 2]) g.drawImage(t, x, y, W / 2, H / 2);
  const bw = P.BW * PXM, bh = P.BH * PXM, f = ((P.FW - P.BW) / 2) * PXM;
  g.fillStyle = th().fr; g.shadowColor = "rgba(0,0,0,.4)"; g.shadowBlur = 20; g.shadowOffsetY = 8;
  g.fillRect((W - bw) / 2 - f, (H - bh) / 2 - f, bw + 2 * f, bh + 2 * f); g.shadowColor = "transparent";
  g.drawImage(await boardCanvas(), (W - bw) / 2, (H - bh) / 2, bw, bh);
  const lay = await corkLayer(1); if (lay) g.drawImage(lay, 0, 0, W, H);
  return c.toDataURL("image/jpeg", 0.92);
}
