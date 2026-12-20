// Takes the picture of the room seen through the first screen's window.
// npx vite --port 5199   then   node tools/room-shot.mjs out.png
import { writeFileSync } from "node:fs";
import { chromium } from "playwright-core";
const b = await chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"] });
const p = await b.newPage({ viewport: { width: 1620, height: 1080 } }); p.setDefaultTimeout(240000);
await p.goto("http://localhost:5199/", { waitUntil: "domcontentloaded" });
await p.waitForSelector("#dock button", { state: "attached" });
await p.waitForFunction(() => window.__roomShot);
await p.evaluate(() => document.fonts.ready.then(() => 1));
writeFileSync(process.argv[2], Buffer.from((await p.evaluate(() => window.__roomShot())).split(",")[1], "base64"));
await b.close();
