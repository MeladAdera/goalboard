// The Christmas intro: «ضوّي الشجرة» → the camera turns to the tree and its lights come on →
// a greeting that changes with the date → «ضوّي الغرفة».
// A tap anywhere on the intro while it plays skips straight to the greeting and the button.
import { sleighBells, unlockAudio } from "../audio";
import { $ } from "../dom";
import { t } from "../i18n/index";
import { lightTree, roomUp } from "../scene/stage";
import { fromName, iso } from "./send";

/** Which greeting fits a date: before / on Christmas Eve / Christmas Day / after / first week of January. */
export function greetKind(now = new Date()): "pre" | "eve" | "day" | "post" | "ny" {
  const m = now.getMonth(), d = now.getDate();
  if (m === 0 && d <= 7) return "ny";
  if (m === 11) return d < 24 ? "pre" : d === 24 ? "eve" : d === 25 ? "day" : "post";
  return "day";
}
const daysToXmas = (now = new Date()) =>
  Math.round((new Date(now.getFullYear(), 11, 25).getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 864e5);

/** Fill the greeting in the current language (called again when the language changes). */
export function drawGreeting() {
  const g = t("gx"), k = greetKind(), e = g[k];
  $("#gt").textContent = e.t;
  const s: string = k === "pre" ? e.s(g.days(daysToXmas())) : e.s;
  /* from a greeting link: «معايدة من ميلاد…» replaces the first sentence, the «ضوّي الغرفة…» line stays */
  $("#gs").textContent = fromName ? t("fromGreet")(iso(fromName)) + "\n" + s.split("\n").pop() : s;
}
/** From a greeting link, the small line above the intro title says who sent the room. */
export function drawFrom() {
  if (!fromName) return;
  const c = $("#intro .clk"); delete c.dataset.t; c.textContent = t("fromIntro")(iso(fromName)); c.classList.add("from");
}   // called by applyLang (also at startup)

/* Timing after the camera reaches the tree (seconds): the light wave runs, the star flares at ~1.5 s,
   Santa flies across, the greeting appears as he passes the middle, then the button. */
const AT = { santa: 1.5, greet: 3.5, button: 4.7 }, FLY = 4.6;
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
let phase = 0;                 // 0 = intro, 1 = tree moment playing, 2 = waiting for «ضوّي الغرفة»
const timers: number[] = [];
const later = (s: number, f: () => void) => timers.push(window.setTimeout(f, s * 1000));

function showGreeting() { drawGreeting(); $("#intro").classList.add("greet"); }
function showButton() {
  const b = $("#light"); b.dataset.t = "b0b"; b.textContent = t("b0b"); b.classList.remove("wait"); phase = 2;
}
/* Santa's sleigh: an arc from beyond the left edge to beyond the right edge, above the tree, with a
   trail of small stars falling behind it. No flight with "reduce motion". */
let flight: Animation | null = null, trail = 0, bells: GainNode | null = null;
function santa() {
  bells = sleighBells(FLY);
  if (still) return;
  const el = $("#santa"); el.classList.add("on");
  flight = el.animate([
    { transform: "translate(calc(-100% - 20px), 17vh) rotate(-5deg)" },
    { transform: "translate(calc(50vw - 50%), 8vh) rotate(0deg)", offset: .5 },
    { transform: "translate(100vw, 13vh) rotate(4deg)" }], { duration: FLY * 1000, easing: "linear" });
  flight.onfinish = stopSanta;
  trail = window.setInterval(() => {
    const r = el.getBoundingClientRect(), d = document.createElement("i");
    d.className = "spark"; document.body.appendChild(d);
    const x = r.left + r.width * .06, y = r.top + r.height * .72;
    d.animate([{ transform: `translate(${x}px,${y}px) scale(1)`, opacity: 1 },
      { transform: `translate(${x - 14 + Math.random() * 10}px,${y + 26 + Math.random() * 24}px) scale(.2)`, opacity: 0 }],
      { duration: 1300, easing: "ease-out" }).onfinish = () => d.remove();
  }, 70);
}
function stopSanta() { bells?.gain.setTargetAtTime(0, bells.context.currentTime, .15); bells = null; clearInterval(trail); flight?.cancel(); flight = null; $("#santa").classList.remove("on"); }
function skip() { timers.forEach(clearTimeout); timers.length = 0; stopSanta(); showGreeting(); showButton(); }

$("#light").onclick = () => {
  if (phase === 0) {
    phase = 1; $("#light").classList.add("wait"); unlockAudio();
    lightTree(() => { if (phase !== 1) return;   // skipped or already in the room: no Santa, no second greeting
      later(AT.santa, santa); later(AT.greet, showGreeting); later(AT.button, showButton); });
  } else if (phase === 2) { stopSanta(); roomUp(); document.body.classList.add("lit"); }
};
$("#intro").addEventListener("click", (e) => {
  if (phase === 1 && !(e.target as HTMLElement).closest("#light")) skip();
});
