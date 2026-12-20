// The room itself. Loaded by entry.ts after the first screen is up.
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

// Photos live in IndexedDB: load them before the first draw (gives up after 2 s).
export const ready = hydratePhotos().catch(() => {}).then(() => {
  applyLang();
  return boot3D(); // resolves once the room has been drawn behind the first screen
});
export { lightUp, prepare } from "./scene/stage";
