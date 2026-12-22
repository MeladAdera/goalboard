// The Christmas intro: «ضوّي الشجرة» → the camera turns to the tree and its lights come on →
// a greeting that changes with the date → «ضوّي الغرفة».
// A tap anywhere on the intro while it plays skips straight to the greeting and the button.
import { $ } from "../dom";
import { t } from "../i18n/index";
import { lightTree, roomUp } from "../scene/stage";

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
  $("#gs").textContent = k === "pre" ? e.s(g.days(daysToXmas())) : e.s;
}

/* Timing after the camera reaches the tree (seconds): the light wave runs, the star flares at ~1.5 s,
   then the greeting appears, then the button. */
const AT = { greet: 2.4, button: 3.6 };
let phase = 0;                 // 0 = intro, 1 = tree moment playing, 2 = waiting for «ضوّي الغرفة»
const timers: number[] = [];
const later = (s: number, f: () => void) => timers.push(window.setTimeout(f, s * 1000));

function showGreeting() { drawGreeting(); $("#intro").classList.add("greet"); }
function showButton() {
  const b = $("#light"); b.dataset.t = "b0b"; b.textContent = t("b0b"); b.classList.remove("wait"); phase = 2;
}
function skip() { timers.forEach(clearTimeout); timers.length = 0; showGreeting(); showButton(); }

$("#light").onclick = () => {
  if (phase === 0) {
    phase = 1; $("#light").classList.add("wait");
    lightTree(() => { later(AT.greet, showGreeting); later(AT.button, showButton); });
  } else if (phase === 2) roomUp();
};
$("#intro").addEventListener("click", (e) => {
  if (phase === 1 && !(e.target as HTMLElement).closest("#light")) skip();
});
