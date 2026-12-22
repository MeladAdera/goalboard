// Write the year-end phrase (and the visitor's word) onto the bottom of a story-sized board photo.
import { SITE_NAME } from "../config";
import { L } from "../i18n/index";

export interface Caption { phrase: string; word?: string }

function lines(g: CanvasRenderingContext2D, text: string, max: number) {
  const out: string[] = []; let cur = "";
  for (const w of text.split(" ")) { const tt = cur ? cur + " " + w : w; if (g.measureText(tt).width > max && cur) { out.push(cur); cur = w; } else cur = tt; }
  if (cur) out.push(cur);
  return out;
}

/** Returns a new JPEG data URL with the caption drawn over a dark fade at the bottom. */
export async function captionize(url: string, cap: Caption): Promise<string> {
  try { await document.fonts.ready; } catch {}
  const img = new Image(); img.src = url; await img.decode();
  const W = img.width, H = img.height, c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d")!; g.drawImage(img, 0, 0);
  const ar = L == "ar", k = W / 1080;
  g.direction = ar ? "rtl" : "ltr"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = ar ? `${64 * k}px "Aref Ruqaa", serif` : `italic 600 ${58 * k}px "Playfair Display", serif`;
  const ls = lines(g, cap.phrase, W * .82), lh = 84 * k;
  const block = ls.length * lh + (cap.word ? 70 * k : 0) + 80 * k;
  const top = H - block - 20 * k, fade = g.createLinearGradient(0, top - 160 * k, 0, H);
  fade.addColorStop(0, "rgba(12,7,4,0)"); fade.addColorStop(.35, "rgba(12,7,4,.72)"); fade.addColorStop(1, "rgba(12,7,4,.92)");
  g.fillStyle = fade; g.fillRect(0, top - 160 * k, W, H - top + 160 * k);
  g.shadowColor = "rgba(0,0,0,.6)"; g.shadowBlur = 12 * k; g.fillStyle = "#f7eedd";
  ls.forEach((l, i) => g.fillText(l, W / 2, top + lh * (i + .5)));
  let y = top + ls.length * lh;
  if (cap.word) { g.font = `500 ${36 * k}px Tajawal, sans-serif`; g.fillStyle = "#f6c57f"; g.fillText(cap.word, W / 2, y + 40 * k); y += 70 * k; }
  g.shadowBlur = 0; g.font = `500 ${26 * k}px Tajawal, sans-serif`; g.fillStyle = "rgba(233,214,184,.6)";
  g.direction = "ltr"; g.fillText(`${SITE_NAME.en} · ${SITE_NAME.ar}`, W / 2, H - 56 * k);
  return c.toDataURL("image/jpeg", .92);
}
