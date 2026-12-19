import "./styles/main.css";
import { $ } from "./dom";
import { fillYears } from "./config";

// Each module wires its own buttons when it is imported.
import "./audio";
import "./ui/overlays";
import "./ui/farewell";
import "./ui/word";
import "./ui/editor";
import "./ui/letter";
import "./ui/midnight";
import "./ui/shot";
import { applyLang } from "./i18n";
import { boot3D } from "./scene/stage";
import { hydratePhotos } from "./state";

/** Intro line: the real time and date, e.g. "3:15 am · 19.12.2026". */
const clk = () => {
  const d = new Date(), p = (n: number) => String(n).padStart(2, "0");
  $(".clk").textContent = `${d.getHours() % 12 || 12}:${p(d.getMinutes())} ${d.getHours() < 12 ? "am" : "pm"} · ${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()}`;
};
clk(); setInterval(clk, 15000);
// Photos live in IndexedDB: load them before the first draw (gives up after 2 s).
hydratePhotos().finally(() => {
  applyLang();
  boot3D();
});
