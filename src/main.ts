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
import "./ui/xmas";
import { applyLang } from "./i18n";
import { boot3D } from "./scene/stage";
import { hydratePhotos } from "./state";

$(".clk").textContent = fillYears("11:42 pm · 31.12.{Y}");
// Photos live in IndexedDB: load them before the first draw (gives up after 2 s).
hydratePhotos().finally(() => {
  applyLang();
  boot3D();
});
