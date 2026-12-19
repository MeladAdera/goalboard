// Take a photo of the wall (whole cork panel or the board only), frame it, then share or save it.
// The picture moves under a fixed frame: drag to move, pinch / mouse wheel to zoom.
import { blip } from "../audio";
import { $, $$ } from "../dom";
import { t } from "../i18n/index";
import { panelShot, wallpaper } from "../scene/stage";

const box = $("#crop"), stage = $("#cstage"), img = $("#cimg") as HTMLImageElement, frame = $("#cframe");
let src: "p" | "b" = "p", ratio = 0;
const cache: Record<string, string> = {};
/** Image placement inside the stage: top-left (x,y) and scale s (shown px per image px). */
let v = { x: 0, y: 0, s: 1 }, f = { x: 0, y: 0, w: 0, h: 0 };
let busy = false;

const canShareFiles = () => {
  try { return !!navigator.canShare && navigator.canShare({ files: [new File([""], "a.jpg", { type: "image/jpeg" })] }); } catch { return false; }
};

/** Open the photo screen. `from` = which picture to start with. */
export function openShot(from: "p" | "b" = "p", board?: string) {
  for (const k in cache) delete cache[k];
  if (board) cache.b = board;
  box.classList.add("on");
  $("#cshare").style.display = canShareFiles() ? "" : "none";
  pick(from);
  blip(1200, 3, .05, .1);
}
function close() { box.classList.remove("on"); }

async function pick(s: "p" | "b") {
  src = s;
  $$("#csrc button").forEach((b: any) => b.setAttribute("aria-pressed", String(b.dataset.s == s)));
  if (!cache[s]) {
    busy = true; box.classList.add("busy");
    try { cache[s] = await (s == "p" ? panelShot() : wallpaper()); } finally { busy = false; box.classList.remove("busy"); }
  }
  if (src != s) return;
  img.onload = () => setRatio(ratio);
  img.src = cache[s];
}

/** Fit the frame (aspect w/h = r, or the picture's own aspect when r = 0) in the stage and cover it with the picture. */
function setRatio(r: number) {
  ratio = r;
  $$("#cratio button").forEach((b: any) => b.setAttribute("aria-pressed", String(+b.dataset.r == r)));
  if (!img.naturalWidth) return;
  const sw = stage.clientWidth, sh = stage.clientHeight, a = r || img.naturalWidth / img.naturalHeight;
  let w = sw * .92, h = w / a; if (h > sh * .92) { h = sh * .92; w = h * a; }
  f = { x: (sw - w) / 2, y: (sh - h) / 2, w, h };
  Object.assign(frame.style, { left: f.x + "px", top: f.y + "px", width: w + "px", height: h + "px" });
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  v = { s, x: f.x + (w - img.naturalWidth * s) / 2, y: f.y + (h - img.naturalHeight * s) / 2 };
  place();
}
/** Keep the picture covering the frame, then draw it. */
function place() {
  const iw = img.naturalWidth, ih = img.naturalHeight;
  v.s = Math.min(Math.max(v.s, Math.max(f.w / iw, f.h / ih)), Math.max(f.w / iw, f.h / ih) * 6);
  v.x = Math.min(f.x, Math.max(f.x + f.w - iw * v.s, v.x));
  v.y = Math.min(f.y, Math.max(f.y + f.h - ih * v.s, v.y));
  img.style.width = iw * v.s + "px"; img.style.transform = `translate(${v.x}px,${v.y}px)`;
}
/** Zoom by k around stage point (px,py). */
function zoomAt(px: number, py: number, k: number) {
  const s0 = v.s; v.s *= k; place(); const q = v.s / s0;
  v.x = px - (px - v.x) * q; v.y = py - (py - v.y) * q; place();
}

const pts = new Map<number, { x: number; y: number }>();
const local = (e: PointerEvent) => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
stage.addEventListener("pointerdown", (e: PointerEvent) => { stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, local(e)); });
stage.addEventListener("pointermove", (e: PointerEvent) => {
  const p0 = pts.get(e.pointerId); if (!p0) return;
  const p = local(e);
  if (pts.size == 1) { v.x += p.x - p0.x; v.y += p.y - p0.y; pts.set(e.pointerId, p); place(); return; }
  const [a, b] = [...pts.entries()], other = a[0] == e.pointerId ? b[1] : a[1];
  const d0 = Math.hypot(p0.x - other.x, p0.y - other.y), d1 = Math.hypot(p.x - other.x, p.y - other.y);
  pts.set(e.pointerId, p);
  if (d0 > 0) zoomAt((p.x + other.x) / 2, (p.y + other.y) / 2, d1 / d0);
});
const lift = (e: PointerEvent) => pts.delete(e.pointerId);
stage.addEventListener("pointerup", lift); stage.addEventListener("pointercancel", lift);
stage.addEventListener("wheel", (e: WheelEvent) => { e.preventDefault(); const p = local(e as any); zoomAt(p.x, p.y, Math.exp(-e.deltaY * .0015)); }, { passive: false });

/** The framed part as a JPEG file: 1080px wide for the presets, the picture's own pixels for "as it is". */
function render(): Promise<File> {
  const sx = (f.x - v.x) / v.s, sy = (f.y - v.y) / v.s, sw = f.w / v.s, sh = f.h / v.s;
  const W = ratio ? 1080 : Math.round(sw), H = Math.round(W * sh / sw);
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  c.getContext("2d")!.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);
  return new Promise((res) => c.toBlob((b) => res(new File([b!], "wish-room.jpg", { type: "image/jpeg" })), "image/jpeg", .92));
}
$("#cdown").onclick = async () => {
  if (busy) return;
  const u = URL.createObjectURL(await render()), a = document.createElement("a");
  a.href = u; a.download = "wish-room.jpg"; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 4000);
};
$("#cshare").onclick = async () => {
  if (busy) return;
  const file = await render();
  try { await navigator.share({ files: [file], title: t("snap") }); } catch (e: any) { if (e?.name != "AbortError") $("#cdown").click(); }
};
$("#csrc").onclick = (e: any) => { const b = e.target.closest("[data-s]"); if (b && !busy) pick(b.dataset.s); };
$("#cratio").onclick = (e: any) => { const b = e.target.closest("[data-r]"); if (b) setRatio(+b.dataset.r); };
$("#cclose").onclick = close;
$("#snap").onclick = () => openShot("p");
$("#mshare").onclick = () => openShot("b", ($("#shot") as HTMLImageElement).src || undefined);
addEventListener("resize", () => { if (box.classList.contains("on")) setRatio(ratio); });
// Escape closes this screen first (before the room's own Escape handling).
addEventListener("keydown", (e) => { if (e.key == "Escape" && box.classList.contains("on")) { e.stopImmediatePropagation(); close(); } }, true);
