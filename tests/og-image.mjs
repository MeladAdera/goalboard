// Renders public/og.jpg (the 1200x630 link-preview card) from the real scene.
// Usage: npm run build && npm run preview, then: node tests/og-image.mjs public/og.jpg
// Uses the system Chrome. Optional 2nd argument: the site URL (default http://localhost:4173/).
import { chromium } from "playwright-core";
const out = process.argv[2] || "public/og.jpg", url = process.argv[3] || "http://localhost:4173/";
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--use-angle=swiftshader","--enable-unsafe-swiftshader","--no-sandbox"] });
const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
p.on("pageerror", e => console.log("PAGEERROR", e.message));
await p.goto(url + "?q=high", { waitUntil: "load", timeout: 120000 });
await p.waitForTimeout(4000);
await p.click("#light");
await p.waitForSelector("#light:not(.wait)", { timeout: 200000 });
await p.waitForTimeout(6000);                       // santa gone, star settled
await p.addStyleTag({ content: `
  .top,.tag,#light,#hint,#santa,.spark{display:none!important}
  #intro{background:linear-gradient(270deg,rgba(8,5,3,.78),rgba(8,5,3,.35) 34%,transparent 52%)!important;justify-content:center!important}
  #intro .greet{position:absolute;right:56px;top:50%;transform:translateY(-50%);width:400px;margin:0;text-align:center}
  .gt,.gs{animation:none!important}
  .gt{font-size:64px!important;line-height:1.25!important}
  .gs{font-size:22px!important;max-width:none!important;margin-top:14px!important}
  .ey{display:block;font:700 26px Tajawal,sans-serif;color:#e2c48d;letter-spacing:.14em;margin-bottom:12px;text-shadow:0 1px 10px rgba(0,0,0,.6)}` });
await p.evaluate(() => {
  document.querySelector("#gt").textContent = "ودّع سنتك بطريقة بتليق فيك";
  document.querySelector("#gs").textContent = "شجرة، شمعة، بورد أحلام،\nورسالة لإلك بتوصلك بعد سنة 🎄";
  const e = document.createElement("span"); e.className = "ey"; e.textContent = "Hang It"; document.querySelector("#intro .greet").prepend(e);
});
await p.waitForTimeout(1500);
await p.screenshot({ path: out, type: "jpeg", quality: 86 });
await b.close();
