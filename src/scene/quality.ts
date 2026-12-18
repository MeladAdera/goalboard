/**
 * Quality for the 3D room, in two parts:
 *
 * 1. Tier (0 = low, 1 = mid, 2 = high), guessed once from the device. It decides the heavy extras:
 *    shadows and snow.
 * 2. Resolution, adjusted while the room runs, like games do. We start sharp and step the
 *    resolution down by 0.25 while the frame rate is too low. Only if it is still very slow
 *    at the lowest resolution do we drop a tier. The settled resolution is remembered, so the
 *    next visit starts close to it.
 *
 * For testing:
 *   ?q=low|mid|high  fixes the tier,
 *   ?res=1.5         fixes the resolution,
 *   ?debug           shows the numbers.
 * Fixed values are never adjusted.
 */
export type Tier = 0 | 1 | 2;
const KEY_TIER = "wr-tier2", KEY_RES = "wr-res";
const NAMES: Record<string, Tier> = { low: 0, mid: 1, high: 2 };
const MIN_RES = 1, STEP = 0.25;
const params = new URLSearchParams(location.search);

/** Read the GPU name from a throwaway WebGL context (before the real renderer exists). */
function gpuName(): string {
  try {
    const gl = document.createElement("canvas").getContext("webgl") as WebGLRenderingContext | null;
    if (!gl) return "";
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const name = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return name;
  } catch {
    return "";
  }
}

const forcedName = params.get("q");
export const forcedTier = !!forcedName && forcedName in NAMES;
const forcedRes = Number(params.get("res")) || 0;

export function detectTier(): Tier {
  if (forcedTier) return NAMES[forcedName!];
  const nav = navigator as Navigator & { deviceMemory?: number };
  const mem = nav.deviceMemory, cores = nav.hardwareConcurrency;
  const touch = matchMedia("(pointer:coarse)").matches;
  const gpu = gpuName();

  let t: Tier = touch ? 1 : 2;
  if (/Apple GPU|Apple M\d|Adreno \(TM\) (7\d\d|6[4-9]\d)|Mali-G7\d|Mali-G[1-9]\d\d|Immortalis/i.test(gpu)) t = 2;
  if ((mem && mem <= 3) || (cores && cores <= 4)) t = Math.min(t, 1) as Tier;
  if (/SwiftShader|llvmpipe|Software|Mali-[4T]|Mali-G(31|51|52|57)|Adreno \(TM\) [2-5]\d\d|PowerVR/i.test(gpu) || (mem && mem <= 2)) t = 0;

  const saved = localStorage.getItem(KEY_TIER);
  if (saved !== null && +saved >= 0 && +saved < t) t = +saved as Tier;
  return t;
}

/** Sharpest resolution we allow for a tier (never above the screen's own). */
export const maxRes = (t: Tier) => Math.min(devicePixelRatio, [1.5, 1.75, 2][t]);

/** Resolution to start with: forced, or a bit above what this device settled on last time. */
export function startRes(t: Tier): number {
  if (forcedRes) return forcedRes;
  const saved = Number(localStorage.getItem(KEY_RES));
  return saved ? Math.min(maxRes(t), saved + STEP) : maxRes(t);
}

/** Shadows and snow for a tier. Safe to call again at runtime. */
export function applyTier(R: any, G: any, t: Tier) {
  setShadowSize(G.spot, t === 2 ? 2048 : 1024);
  G.spot.castShadow = t > 0;
  G.candle.castShadow = t > 1;
  G.snow.visible = t > 0;
  // Shadows are static (only the camera moves), so render them once per change.
  R.shadowMap.autoUpdate = false;
  R.shadowMap.needsUpdate = true;
}

function setShadowSize(light: any, size: number) {
  if (light.shadow.mapSize.x === size) return;
  light.shadow.mapSize.set(size, size);
  if (light.shadow.map) { light.shadow.map.dispose(); light.shadow.map = null; }
}

/**
 * Frame-rate governor. Call tick() once per drawn frame; it measures real time itself.
 * Every 1.5 s it looks at the frame rate. After two slow windows in a row it lowers the
 * resolution one step, so a single hiccup is ignored. It only goes down, never up,
 * so the picture does not pump sharp-blurry-sharp.
 * Phones in battery-saver mode hold a steady 30 fps; that is treated as fine, not slow.
 */
export function makeGovernor(tier: Tier, res: number, on: { res(r: number): void; tier(t: Tier): void }) {
  const fixed = forcedTier || !!forcedRes;
  let warm = 2, last = 0, bad = 0, times: number[] = [];
  return {
    get tier() { return tier; },
    get res() { return res; },
    /** Call after a pause, so the pause does not count as one long frame. */
    reset() { last = 0; times = []; warm = Math.max(warm, 0.5); },
    tick() {
      const now = performance.now(), dt = last ? now - last : 0;
      last = now;
      if (fixed || dt === 0 || dt > 3000) return;           // > 3 s: tab was hidden
      if (warm > 0) { warm -= dt / 1000; return; }
      times.push(dt);
      const total = times.reduce((a, b) => a + b, 0);
      if (total < 1500) return;
      const fps = (times.length * 1000) / total;
      const sorted = [...times].sort((a, b) => a - b);
      const median = sorted[sorted.length >> 1], p90 = sorted[Math.floor(sorted.length * 0.9)];
      const capped30 = median > 31 && median < 35.5 && p90 < 38;
      times = [];
      bad = fps < 45 && !capped30 ? bad + 1 : 0;
      if (bad < 2) return;
      bad = 0; warm = 0.75;
      if (res > MIN_RES) {
        res = Math.max(MIN_RES, res - STEP);
        try { localStorage.setItem(KEY_RES, String(res)); } catch {}
        on.res(res);
      } else if (fps < 25 && tier > 0) {
        tier = (tier - 1) as Tier;
        try { localStorage.setItem(KEY_TIER, String(tier)); } catch {}
        on.tier(tier);
      }
    },
  };
}
