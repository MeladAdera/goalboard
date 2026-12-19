import { defaultCork } from "./board/panel";
import { clearPhotos, delPhoto, getPhoto, newPid, photoKeys, putPhoto, within } from "./photos";

const KEY = "wishroom2";
export let S: any = { word: "", items: [], cork: null, letter: "", theme: "cream", done: {} };
try { const d = JSON.parse(localStorage.getItem(KEY)!); if (d && Array.isArray(d.items)) Object.assign(S, d); } catch {}
S.done = S.done || {};
if (!Array.isArray(S.cork)) S.cork = defaultCork();

/** Every item: on the board and on the cork around it. */
export const allItems = (): any[] => S.items.concat(S.cork);

/** The word card is a normal board item (id 0, type "word") whose text is S.word. Adds it if missing. */
export function ensureWordItem() {
  if (!S.word || S.items.some((i: any) => i.type === "word")) return;
  S.items.unshift({ id: 0, type: "word", x: 50, y: 10.4, r: -2, s: 1, z: 1 });
}
if (!S.wordGone) ensureWordItem();

/**
 * Save to localStorage. Photo items are saved without their image data:
 * the image goes to IndexedDB under `pid`. If IndexedDB fails, the photo is kept inline (old behaviour).
 */
export function save() {
  for (const it of allItems()) {
    if (it.type === "photo" && it.src && !it.pid && !it.inline) {
      it.pid = newPid();
      putPhoto(it.pid, it.src).catch(() => { delete it.pid; it.inline = true; save(); });
    }
  }
  const strip = (l: any[]) => l.map((it: any) => (it.pid ? { ...it, src: undefined } : it));
  const lean = { ...S, items: strip(S.items), cork: strip(S.cork) };
  try { localStorage.setItem(KEY, JSON.stringify(lean)); } catch {}
}

/** Load photo data back from IndexedDB. Also moves old inline photos over and deletes orphans. */
export async function hydratePhotos() {
  const photos = allItems().filter((it: any) => it.type === "photo");
  await within(Promise.all(photos.filter((it: any) => it.pid && !it.src)
    .map(async (it: any) => { it.src = (await getPhoto(it.pid)) || ""; })), 2000, undefined);
  if (photos.some((it: any) => it.src && !it.pid && !it.inline)) save();
  const keep = new Set(photos.map((it: any) => it.pid));
  within(photoKeys(), 2000, [] as string[]).then((keys) => keys.forEach((k) => keep.has(k) || delPhoto(k)));
}

export function removeItem(id: number) {
  const it = allItems().find((i: any) => i.id === id);
  if (it?.pid) delPhoto(it.pid);
  if (it?.type === "word") S.wordGone = true;
  S.items = S.items.filter((i: any) => i.id !== id);
  S.cork = S.cork.filter((i: any) => i.id !== id);
}

export function resetState() {
  const theme = S.theme;
  for (const k of Object.keys(S)) delete S[k];
  Object.assign(S, { word: "", items: [], cork: defaultCork(), letter: "", theme, done: {} });
  clearPhotos();
}
