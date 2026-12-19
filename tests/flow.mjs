// End-to-end test of the whole ritual in a phone-sized headless Chrome.
// Usage: npm run build && npm run preview   (in one terminal)
//        npm run test:flow [url]            (in another; default http://localhost:4173/)
// Uses the system Chrome (set CHROME=/path/to/chrome to change). Software rendering is slow,
// so waits are long: a full run takes a few minutes.
import { chromium } from "playwright-core";
const url = process.argv[2] || "http://localhost:4173/";
const b = await chromium.launch({ executablePath: process.env.CHROME || "/usr/bin/google-chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"] });
const p = await b.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
const errs = [];
p.on("console", (m) => { if (m.type() === "error" && !/404/.test(m.text())) errs.push("console: " + m.text()); });
p.on("pageerror", (e) => errs.push("PAGEERROR: " + e.message));
const step = async (name, fn) => {
  try { await fn(); console.log("ok  ", name); } catch (e) { errs.push(name + ": " + e.message.split("\n")[0]); console.log("FAIL", name); }
};
const T = { timeout: 150000 };
const open = async (hs, ov) => { await p.waitForSelector("#dock.on", T); await p.click(`#dock [data-hs="${hs}"]`); await p.waitForSelector(`#${ov}.on`, T); };

// software rendering freezes the page for up to a minute while the room is prepared
p.setDefaultTimeout(150000);
await p.goto(url, { waitUntil: "domcontentloaded" });
await p.waitForSelector("#dock button", { state: "attached" });
await step("first screen: empty word is refused", async () => { await p.click("#light"); if (!(await p.textContent("#i-e")).trim()) throw new Error("no message"); });
await step("first screen: write, pin, arrive in the room", async () => { await p.fill("#iword", "نمو"); // the pin never stops bobbing, so tap its head by position like a finger would
  const h = await p.evaluate(() => { const r = document.querySelector("#ipin").getBoundingClientRect(); return [r.left + 8, r.top - 28]; }); await p.mouse.click(h[0], h[1]);
  await p.waitForSelector("#intro.in", { state: "attached", timeout: 60000 }); await p.waitForSelector("#intro.gone", { state: "attached", ...T }); await p.waitForSelector("#dock.on", T); });
if (errs.length) { console.log(errs.join("\n")); await b.close(); process.exit(1); } // nothing else can work without getting in
await step("candle", async () => { await open("candle", "o-fare"); await p.fill("#fare", "خوف"); await p.click("#burn"); await p.waitForSelector("#o-fare.on", { state: "hidden", ...T }); });
await step("board opens with the word already on it", async () => { await open("board", "o-board"); if (!(await p.textContent("#board .wcard")).includes("نمو")) throw new Error("no word card"); });
await step("board items + tilt/front/remove", async () => {
  await p.click('[data-sheet="note"]'); await p.fill("#ntext", "أمنية"); await p.click("#n-add");
  await p.click('[data-sheet="quote"]'); await p.click("#ql button");
  await p.click('[data-sheet="lib"]'); await p.click("#lg [data-k]");
  await p.click('[data-sheet="lib"]'); await p.click('#dg [data-d="stk"]');
  await p.click('[data-sheet="lib"]'); await p.click('#dg [data-d="star"]');
  await p.click('#themes [data-th="cork"]'); await p.click("#rot"); await p.click("#front"); await p.click("#del");
  const n = await p.locator("#board .it").count(); if (n !== 5) throw new Error("items (4 + word card)=" + n);
});
await step("whole panel + examples + photo", async () => {
  await p.click('#mode [data-m="1"]'); const n = await p.locator("#cork .it").count(); if (n !== 12) throw new Error("cork items=" + n);
  await p.click("#exbtn"); if (await p.locator("#cork .it").count()) throw new Error("examples not removed");
  await p.click("#exbtn"); if ((await p.locator("#cork .it").count()) !== 12) throw new Error("examples not back");
  await p.click("#snap"); await p.waitForFunction(() => !document.querySelector("#crop").classList.contains("busy") && document.querySelector("#cimg").naturalWidth > 0, null, { timeout: 180000 });
  await p.click('#cratio [data-r="0.5625"]'); await p.click("#cclose"); await p.click('#mode [data-m="0"]');
});
await step("resize with corner handle", async () => {
  await p.click("#board .it >> nth=0", { force: true }); const h = await p.locator("#rsz").boundingBox(); if (!h) throw new Error("no handle");
  await p.mouse.move(h.x + 15, h.y + 15); await p.mouse.down(); await p.mouse.move(h.x - 40, h.y + 55, { steps: 6 }); await p.mouse.up();
  const s = await p.evaluate(() => JSON.parse(localStorage.getItem("wishroom2")).items.find((i) => i.s)); if (!s || !(s.s > 1)) throw new Error("not resized");
});
// select a board item directly (items land at random places and can overlap)
const pick = (sel) => p.evaluate((q) => { const el = document.querySelector(q).closest(".it"); el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, pointerId: 9 })); dispatchEvent(new PointerEvent("pointerup", { pointerId: 9 })); }, sel);
await step("word card: edit text of a wish, remove + bring back the word", async () => {
  await pick("#board .note"); await p.click("#edit"); await p.fill("#ntext", "أمنية معدّلة"); await p.click("#n-add");
  if (!(await p.textContent("#board .note")).includes("معدّلة")) throw new Error("wish not edited");
  await pick("#board .wcard"); if (await p.locator("#edit").isHidden()) throw new Error("no edit on word");
  await p.click("#del"); if (await p.locator("#board .wcard").count()) throw new Error("word not removed");
  await p.evaluate(() => document.querySelector("#o-board").classList.remove("on")); await p.evaluate(() => document.querySelector("#o-word").classList.add("on"));
  await p.click("#w-go"); if (!(await p.locator("#board .wcard").count())) throw new Error("word not back");
});
await step("hang board", async () => { await p.click("#b-done"); await p.waitForSelector("#o-board.on", { state: "hidden", ...T }); });
await step("letter", async () => { await open("letter", "o-letter"); await p.fill("#letter", "عزيزي أنا"); await p.click("#b-seal"); await p.waitForSelector("#o-letter.on", { state: "hidden", ...T }); });
await step("clock: real time + phrase + photo", async () => { await open("clock", "o-mid"); await p.waitForSelector("#rv.on", T); if (!(await p.textContent("#hsub")).trim() || !(await p.textContent("#cdate")).trim()) throw new Error("no phrase/date"); await p.waitForFunction(() => document.querySelector("#shot").src.startsWith("data:image"), null, T); });
await step("english", async () => { await p.click("#lang"); const h = await p.textContent("#hello"); if (!/Hello/.test(h)) throw new Error(h); });
await step("saved", async () => { const s = await p.evaluate(() => JSON.parse(localStorage.getItem("wishroom2"))); if (!s.done.candle || !s.done.board || !s.done.letter || !s.done.clock || s.items.length !== 5 || s.cork.length !== 12) throw new Error(JSON.stringify(s.done) + " items=" + s.items.length); });
await step("start over", async () => { await p.click("#again"); await p.waitForTimeout(500); const s = await p.evaluate(() => JSON.parse(localStorage.getItem("wishroom2"))); if (s.items.length || s.word || s.theme !== "cork") throw new Error(JSON.stringify(s)); });
await step("skip without writing", async () => { await p.evaluate(() => localStorage.clear()); await p.reload(); await p.click("#i-skip"); await p.waitForSelector("#dock.on", T); if (await p.locator("#board .wcard").count()) throw new Error("word card without a word"); });
await step("coming back: word already pinned, walk in", async () => { await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("wishroom2") || "{}"); localStorage.setItem("wishroom2", JSON.stringify({ ...s, word: "سفر", wordGone: false, items: [{ id: 0, type: "word", x: 50, y: 10.4, r: -2, s: 1, z: 1 }] })); }); await p.reload(); if ((await p.inputValue("#iword")) !== "سفر") throw new Error("word not shown"); await p.click("#light"); await p.waitForSelector("#dock.on", T); });
console.log(errs.length ? "\nERRORS:\n" + errs.join("\n") : "\nALL GOOD, no errors");
await b.close();
process.exit(errs.length ? 1 : 0);
