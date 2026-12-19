// First screen: write a word on the paper, push the pin in, and the paper turns out to hang in the room.
// Must stay light: no import of the scene, the editor or i18n/index here (they arrive with main.ts).
import { pinSnd } from "../audio";
import { fillYears } from "../config";
import { $ } from "../dom";
import { ar } from "../i18n/ar";
import { en } from "../i18n/en";
import { S, allItems } from "../state";

type Key = "t0" | "t0b" | "b0" | "b0b" | "iPh" | "iSkip" | "iEmpty" | "iLoad" | "iFail" | "year";
const tr = (k: Key) => fillYears((document.documentElement.lang === "en" ? en : ar)[k]);
const intro = $("#intro"), word = $("#iword"), err = $("#i-e"), go = $("#light");

// Someone who already has a word on the board sees it pinned, and only has to walk in.
const card = S.word && allItems().find((i: any) => i.type === "word");
// data-t / data-tp: the language button (i18n/index) keeps these up to date once the room has loaded.
$("#i-t").dataset.t = card ? "t0b" : "t0";
go.dataset.t = card ? "b0b" : "b0";
word.dataset.tp = "iPh"; word.placeholder = tr("iPh");
for (const e of intro.querySelectorAll("[data-t]")) e.textContent = tr(e.dataset.t);
if (card) { intro.classList.add("in"); intro.style.setProperty("--r", card.r + "deg"); word.value = S.word; word.readOnly = true; }

const room = import("../main").then(async (m) => { await m.ready; return m; });
room.catch((e) => { console.error(e); });

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
let leaving = false;
async function enter(withWord: boolean) {
  if (leaving) return;
  const w = word.value.trim();
  if (withWord && !w) {
    err.textContent = tr("iEmpty"); intro.classList.remove("no"); void intro.offsetWidth; intro.classList.add("no"); word.focus();
    return;
  }
  leaving = true; err.textContent = ""; word.blur(); word.readOnly = true;
  if (withWord && !card) { intro.classList.add("in"); setTimeout(() => pinSnd(true), 110); }
  intro.classList.add("busy");
  const slow = setTimeout(() => (err.textContent = tr("iLoad")), 900);
  try {
    // let the pin land and the phone keyboard close before measuring the paper
    const [m] = await Promise.all([room, wait(withWord && !card ? 750 : 0)]);
    if (withWord && !card) m.setWord(w);
    const b = $("#ipap"); // unrotated box around the same centre
    const r = b.getBoundingClientRect(), W = b.offsetWidth, H = b.offsetHeight;
    await m.lightUp(withWord ? new DOMRect(r.left + (r.width - W) / 2, r.top + (r.height - H) / 2, W, H) : undefined);
    err.textContent = "";
  } catch (e) { console.error(e); err.textContent = tr("iFail"); }
  clearTimeout(slow);
}
intro.addEventListener("submit", (e: Event) => { e.preventDefault(); enter(true); });
$("#i-skip").onclick = () => enter(false);
word.oninput = () => (err.textContent = "");
