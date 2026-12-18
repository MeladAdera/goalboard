/**
 * ?debug in the URL shows a small panel: quality tier, resolution, frames per second, draw calls.
 * It also exposes the renderer on window.__wr for tests. Does nothing without ?debug.
 */
export const DEBUG = new URLSearchParams(location.search).has("debug");

export function startDebug(get: () => { R: any; scene: any; tier: number; ratio: number; note: string }) {
  if (!DEBUG) return;
  const el = document.createElement("div");
  el.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:99;font:12px/1.4 monospace;color:#9f9;background:rgba(0,0,0,.7);padding:4px 8px;border-radius:6px;pointer-events:none;direction:ltr;white-space:pre";
  document.body.append(el);
  let f0 = 0, t0 = performance.now();
  const tick = () => {
    const now = performance.now();
    if (now - t0 >= 1000) {
      const { R, tier, ratio, scene, note } = get();
      const drawn = R ? R.info.render.frame : 0, frames = drawn - f0; f0 = drawn;
      (window as any).__wr = { R, scene };
      el.textContent = `q=${["low", "mid", "high"][tier]}  res×${ratio.toFixed(2)}  ${Math.round((frames * 1000) / (now - t0))} fps  ${R?.info.render.calls ?? "-"} calls  ${note}`;
      t0 = now;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
