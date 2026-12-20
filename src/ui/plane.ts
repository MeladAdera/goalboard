// First screen: write a word, the paper folds itself into a plane and flies
// through the window into the room.
// Must stay light: no import of the scene, the editor or i18n/index here (they arrive with main.ts).
// Two ready-made pictures on one 2D canvas (#night), only redrawn while something moves.
import { foldSnd, pinSnd, whoosh } from "../audio";
import { fillYears } from "../config";
import { $ } from "../dom";
import { ar } from "../i18n/ar";
import { en } from "../i18n/en";
import { paperAt, SH } from "../paper";
import roomImg from "../assets/room.webp";
import cabinImg from "../assets/cabin.webp";
import paperImg from "../assets/paper.webp";
import { S, allItems } from "../state";

type Key = "t0" | "t0b" | "b0" | "b0b" | "iPh" | "iEmpty" | "iLoad" | "iFail";
const tr = (k: string) => fillYears(((document.documentElement.lang === "en" ? en : ar) as any)[k]);
const intro = $("#intro"), word = $("#iword"), err = $("#i-e"), go = $("#light"), head = $("#i-t"), sheet = $("#ipap");
const cv = $("#night") as HTMLCanvasElement, g = cv.getContext("2d")!;
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
/** Set a text and its key, so the language button (i18n/index) can keep it up to date once the room has loaded. */
const say = (el: any, k: Key) => { el.dataset.t = k; el.textContent = tr(k); };

// someone who already has a word on the board only has to fly in
const back = !!S.word && allItems().some((i: any) => i.type === "word");
say(head, back ? "t0b" : "t0"); say(go, back ? "b0b" : "b0");
word.dataset.tp = "iPh"; word.placeholder = tr("iPh"); $("#i-skip").textContent = tr("iSkip");
intro.classList.toggle("back", back);

const room = import("../main").then(async (m) => { await m.ready; return m; });
room.catch((e) => console.error(e));

/* ---- the picture: a cabin in the snow, and our own room behind its window (tools/room-shot.mjs) ---- */
const clamp = (x: number) => Math.min(1, Math.max(0, x)), lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };
const load = (src: string) => { const i = new Image(); i.onload = () => { if (step !== "gone") size(); }; i.src = src; return i; };
/** Focal length of the live room's camera in px (same angles as setCamHome in scene/stage.ts). */
const focal = () => { const a = W / H; return H / 2 / Math.tan(((a < 0.8 ? 66 : a < 1.2 ? 58 : 48) * Math.PI) / 360); };
/** The cabin picture: its size, the glass of its window, and the point kept in the middle at first (picture px). */
const PIC = { w: 735, h: 919, gx: 202, gy: 528, gw: 90, gh: 98, px: 322, py: 460, ly: 612 }, CABIN = load(cabinImg);
const PAPER = load(paperImg), ROOM = load(roomImg), ROOM_F = 0.5 / Math.tan((33 * Math.PI) / 180); // the room picture has a 66 degree view
let W = 0, H = 0;
/** 0 = outside, 1 = through the window, where the picture matches the live room. */
let into = 0;
type Plane = { x: number; y: number; a: number; f: number; pitch: number; yaw: number; roll: number };
let pl: Plane | null = null;
/** Shadow of the paper on the snow: place, half width, strength. */
let sh = { x: 0, y: 0, a: 0, k: 0 };
const TILT = 0, TURN = -0.035; // how the sheet is held, same as .ipap in main.css
/** Where the picture is now: its scale, and the place of the window's middle on the screen. */
const view = () => {
  const { w, h, gx, gy, gw, gh, px, py, ly } = PIC, s0 = Math.max(W / w, H / h), fit = (at: number, len: number, full: number) => Math.min(0, Math.max(full - len, at)); // never show past the picture's edges
  const z = Math.exp(Math.log(Math.max(W / (gw * s0), H / (gh * s0)) * 1.02) * into), s = s0 * z, m = smooth(into * 1.5);
  const x0 = fit(W / 2 - px * s0, w * s0, W) + gx * s0, y0 = fit(H / 2 - (W < H ? py : ly) * s0, h * s0, H) + gy * s0;
  return { s, left: fit(lerp(x0, W / 2, m) - gx * s, w * s, W), top: fit(lerp(y0, H / 2, m) - gy * s, h * s, H) };
};

function drawPlane(p: Plane) {
  const cr = Math.cos(p.roll), sr = Math.sin(p.roll), cp = Math.cos(p.pitch), sp = Math.sin(p.pitch), cy = Math.cos(p.yaw), sy = Math.sin(p.yaw);
  const pr = ([x, y, z]: number[]) => { // model -> screen
    y -= SH / 2; const x1 = x * cr + z * sr, z1 = -x * sr + z * cr, u = y * cp + z1 * sp, d = y * sp - z1 * cp, s = p.a / (1 + d * 0.16), X = x1 * s, Y = -u * s;
    return [p.x + X * cy - Y * sy, p.y + X * sy + Y * cy];
  };
  const faces = paperAt(p.f), out = 1 - smooth((into - 0.35) / 0.5);
  let wrote = p.f >= 2.4;
  for (const { p: pts, side, up } of faces) {
    if (up && !wrote) { wrote = true; ink(p, pr); }
    const [a, b, c] = pts, ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, n = Math.hypot(nx, ny, nz) || 1;
    const lit = clamp(0.62 + 0.36 * Math.abs(nz / n) - 0.13 * (Math.sign(nz) * nx / n) - (up ? 0.035 * up : 0) - (side > 0 && p.f > 2 ? 0.07 : 0));
    const base = `rgb(${[250, 241, 226].map((v, i) => Math.round(lerp(v, [226, 208, 182][i], out) * lit))})`; g.fillStyle = base;
    g.beginPath(); pts.forEach((q, i) => { const [x, y] = pr(q); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fill();
    if (out > 0 && PAPER.naturalWidth) { // outside: the same lantern-lit paper as the sheet; inside it turns into the room's paper
      const w = p.a * 2.5, h = w * 1.3 * Math.max(0.6, cp);
      g.save(); g.clip(); g.globalAlpha = out; g.translate(p.x, p.y); g.rotate(p.yaw); g.drawImage(PAPER, -w / 2, -h / 2, w, h);
      g.fillStyle = `rgba(34,24,30,${clamp((0.98 - lit) * 1.5)})`; g.fillRect(-w, -h, w * 2, h * 2); g.restore();
    }
    if (p.f > 0.02) { g.strokeStyle = up ? "rgba(90,66,44,.28)" : base; g.lineWidth = Math.max(0.5, p.a / 110); g.stroke(); }
  }
  if (!wrote) ink(p, pr);
}
/** The written word, on the flat sheet. */
function ink(p: Plane, pr: (q: number[]) => number[]) {
  const [x, y] = pr([0, 1.225, 0]);
  g.save(); g.translate(x, y); g.rotate(p.yaw); g.scale(1, Math.min(1, Math.cos(p.pitch) * 1.4)); g.globalAlpha = clamp((2.4 - p.f) * 2.5); g.fillStyle = "#2b1e15"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = getComputedStyle(word).font.replace(/[\d.]+px(\s*\/\s*[\d.]+(px)?)?/, `${p.a * 0.32}px`); g.fillText(word.value.trim(), 0, 0); g.restore();
}

function draw() {
  g.fillStyle = "#0b0f1c"; g.fillRect(0, 0, W, H);
  if (CABIN.naturalWidth && into < 1) { const { s, left, top } = view(); g.drawImage(CABIN, left, top, PIC.w * s, PIC.h * s); }
  if (into > 0.4 && ROOM.naturalWidth) { // close to the glass, the real room takes the place of the one in the picture; at the end it is exactly the live camera's view
    const { s, left, top } = view(), { gx, gy, gw, gh } = PIC, ow = gw * s, oh = gh * s, cx = left + gx * s, cy = top + gy * s, end = focal() / ROOM_F, k = smooth((into - 0.4) / 0.6);
    const h = Math.max(oh, lerp(oh * 1.1, end, k)), hh = into > 0.96 ? lerp(h, end, smooth((into - 0.96) / 0.04)) : Math.min(h, Math.max(end, oh)), w = hh * 1.5;
    g.save(); g.globalAlpha = smooth((into - 0.45) / 0.35); g.beginPath(); g.rect(cx - ow / 2, cy - oh / 2, ow, oh); g.clip(); g.drawImage(ROOM, cx - w / 2, cy - hh / 2, w, hh); g.restore();
    const glow = Math.sin(Math.PI * clamp((into - 0.4) / 0.6)) * 0.5, r = g.createRadialGradient(cx, cy, 0, cx, cy, Math.max(ow, oh) * 0.9); // lamp light on the way through
    r.addColorStop(0, `rgba(255,205,125,${glow})`); r.addColorStop(1, "rgba(255,170,80,0)"); g.fillStyle = r; g.fillRect(0, 0, W, H);
  }
  if (pl && sh.k > 0) {
    g.save(); g.translate(sh.x, sh.y); g.scale(1, 0.85); const r = g.createRadialGradient(0, 0, sh.a * 0.5, 0, 0, sh.a * 1.5);
    r.addColorStop(0, `rgba(10,14,38,${0.55 * sh.k})`); r.addColorStop(1, "rgba(10,14,38,0)"); g.fillStyle = r; g.fillRect(-sh.a * 2, -sh.a * 2, sh.a * 4, sh.a * 4); g.restore();
  }
  if (pl) drawPlane(pl);
}
function size() {
  const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); g.imageSmoothingQuality = "high";
  draw();
}

/* ---- the steps ---- */
let step: "write" | "fold" | "gone" = "write";
/** Run f(0..1) every frame for ms. Slow phones skip frames rather than playing in slow motion. */
const play = (ms: number, f: (t: number) => void) => new Promise<void>((done) => {
  const t0 = performance.now(), tick = () => { const t = clamp((performance.now() - t0) / ms); f(t); draw(); t < 1 ? requestAnimationFrame(tick) : done(); }; tick();
});

/** The paper folds itself, hangs in the air for a moment, and flies in through the window. */
async function foldAndFly() {
  step = "fold"; err.textContent = ""; word.blur(); word.readOnly = true; intro.classList.add("busy");
  await new Promise((r) => setTimeout(r, document.documentElement.clientHeight > (visualViewport?.height || 1e9) + 60 ? 300 : 0)); // let the keyboard close
  const a0 = sheet.offsetWidth / 2, x0 = sheet.offsetLeft + a0, y0 = sheet.offsetTop + sheet.offsetHeight / 2, a1 = Math.min(a0, W * 0.2) * 0.92;
  intro.classList.add("folding");
  let n = 0;
  await play(2100, (t) => {
    const f = t < 0.32 ? smooth(t / 0.32) : t < 0.64 ? 1 + smooth((t - 0.32) / 0.32) : 2 + smooth((t - 0.64) / 0.24), m = smooth((t - 0.6) / 0.4);
    if (n < 3 && f > n + 0.35) { n++; foldSnd(); }
    pl = { x: x0, y: y0 - 14 * m, a: lerp(a0, a1, m), f, pitch: lerp(TILT, 0.8, m), yaw: lerp(TURN, 0, t), roll: 0 }; sh = { x: x0 + 5, y: y0 + 8 + 10 * m, a: pl.a, k: 1 - 0.35 * m };
  });
  // the board is drawn without the word until the plane brings it
  let set = false; room.then((m) => m.prepare(word.value.trim())).catch(() => {}).finally(() => (set = true));
  const s0 = performance.now(), slow = setTimeout(() => (err.textContent = tr("iLoad")), 900), bob = () => Math.sin((performance.now() - s0) / 420);
  do await play(60, () => { pl!.y = y0 - 14 + bob() * 5; pl!.roll = bob() * 0.09; }); while (!set);
  clearTimeout(slow); err.textContent = "";
  const p0 = { ...pl! };
  await play(380, (t) => { const k = smooth(t); pl = { ...p0, y: p0.y + 26 * k, x: p0.x - 12 * k, a: p0.a * (1 + 0.1 * k), pitch: p0.pitch - 0.2 * k, yaw: 0.1 * k, roll: p0.roll * (1 - k) }; });
  whoosh();
  const p1 = { ...pl! }, at = (t: number) => { // a soft S into the opening
    const u = 1 - t, q = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t], F = focal(), tx = W / 2 - 0.08 * F, ty = H / 2 - 0.105 * F; // where the live plane starts (see the path in scene/stage.ts)
    return [q[0] * p1.x + q[1] * (p1.x + W * 0.16) + q[2] * (tx + W * 0.1) + q[3] * tx, q[0] * p1.y + q[1] * (p1.y - H * 0.14) + q[2] * (ty - H * 0.07) + q[3] * ty];
  };
  await play(1500, (t) => {
    const k = 1 - (1 - t) ** 1.5, [x, y] = at(k), [x8, y8] = at(Math.max(0, k - 0.02)), [x9, y9] = at(Math.min(1, k + 0.02)), turn = Math.atan2(x9 - x8, Math.max(1, -(y9 - y8)) + W * 0.01);
    sh.k = 0.65 * (1 - smooth(t * 5)); into = smooth((t - 0.22) / 0.78);
    pl = { x, y, a: lerp(p1.a, 0.097 * focal(), k) * (1 - 0.4 * Math.sin(Math.PI * k)), f: 3, pitch: lerp(p1.pitch, 1.15, k), yaw: lerp(p1.yaw, turn * 0.6, smooth(t * 4)), roll: turn * 0.75 * smooth(t * 4) };
  });
  arrive("plane");
}

async function arrive(how: "plane" | "walk" | "fade") {
  step = "gone";
  const slow = setTimeout(() => (err.textContent = tr("iLoad")), 600);
  try { const m = await room; err.textContent = ""; await m.lightUp(how); } catch (e) { console.error(e); intro.classList.add("busy"); err.textContent = tr("iFail"); }
  clearTimeout(slow);
}
/** Go in without a plane: straight through the window. */
async function walkIn() {
  if (step !== "write") return;
  step = "fold"; word.blur(); intro.classList.add("busy", "folding");
  if (still) return arrive("fade");
  const slow = setTimeout(() => (err.textContent = tr("iLoad")), 600); await room.catch(() => {}); clearTimeout(slow); err.textContent = "";
  await play(1500, (t) => { into = smooth(t); });
  arrive("walk");
}

intro.addEventListener("submit", async (e: Event) => {
  e.preventDefault();
  if (back) return walkIn();
  if (step !== "write") return;
  if (!word.value.trim()) { err.textContent = tr("iEmpty"); intro.classList.remove("no"); void intro.offsetWidth; intro.classList.add("no"); word.focus(); return; }
  if (still) { step = "fold"; intro.classList.add("busy"); pinSnd(true); try { (await room).prepare(word.value.trim()); } catch {} return arrive("fade"); }
  foldAndFly();
});
$("#i-skip").onclick = walkIn;
word.oninput = () => (err.textContent = "");

addEventListener("resize", () => { if (step !== "gone") size(); });
size();
