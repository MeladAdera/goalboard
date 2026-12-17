/**
 * Quality tiers for the 3D room: 0 = low, 1 = mid, 2 = high.
 * We guess a starting tier from the device, then watch the real frame rate
 * and step down if the phone struggles. A step down is remembered for the next visit.
 * Test any tier with ?q=low | ?q=mid | ?q=high in the URL (a forced tier is never stepped down).
 */
export type Tier = 0 | 1 | 2;
const KEY = "wr-tier";
const NAMES: Record<string, Tier> = { low: 0, mid: 1, high: 2 };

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

const forcedName = new URLSearchParams(location.search).get("q");
export const forced = !!forcedName && forcedName in NAMES;

export function detectTier(): Tier {
  if (forced) return NAMES[forcedName!];

  const nav = navigator as Navigator & { deviceMemory?: number };
  const mem = nav.deviceMemory, cores = nav.hardwareConcurrency;
  const touch = matchMedia("(pointer:coarse)").matches;
  const gpu = gpuName();

  let t: Tier = touch ? 1 : 2;
  if (/Apple GPU|Apple M\d|Adreno \(TM\) (7\d\d|6[4-9]\d)|Mali-G7\d|Mali-G[1-9]\d\d|Immortalis/i.test(gpu)) t = 2;
  if ((mem && mem <= 3) || (cores && cores <= 4)) t = Math.min(t, 1) as Tier;
  if (/SwiftShader|llvmpipe|Software|Mali-[4T]|Mali-G(31|51|52|57)|Adreno \(TM\) [2-5]\d\d|PowerVR/i.test(gpu) || (mem && mem <= 2)) t = 0;

  const saved = Number(localStorage.getItem(KEY));
  if (localStorage.getItem(KEY) !== null && saved >= 0 && saved < t) t = saved as Tier;
  return t;
}

/** Apply a tier to a live renderer + scene. Safe to call again at runtime. */
export function applyTier(R: any, G: any, t: Tier, resize: () => void) {
  R.setPixelRatio(Math.min(devicePixelRatio, [1, 1.5, 2][t]));
  resize();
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
 * Frame-rate watchdog. Call tick() once per rendered frame (it measures real time itself).
 * After a warm-up it measures 2.5 s; under 25 fps it steps the tier down.
 * (25, not 40: phones in battery-saver mode cap at 30 fps and should not be punished.)
 */
export function makeWatchdog(start: Tier, onChange: (t: Tier) => void) {
  let tier = start, warm = 1.5, time = 0, frames = 0, last = 0;
  return {
    get tier() { return tier; },
    /** Call after a pause so the paused time is not counted as one slow frame. */
    reset() { last = 0; },
    tick() {
      const now = performance.now(), dt = last ? (now - last) / 1000 : 0;
      last = now;
      if (tier === 0 || dt === 0 || dt > 3) return; // > 3 s = tab was hidden
      if (warm > 0) { warm -= dt; return; }
      time += dt; frames++;
      if (time < 2.5) return;
      const fps = frames / time;
      time = 0; frames = 0;
      if (fps < 25) {
        tier = (tier - 1) as Tier;
        warm = 1;
        try { localStorage.setItem(KEY, String(tier)); } catch {}
        onChange(tier);
      }
    },
  };
}
