/**
 * Photo storage in IndexedDB (room for hundreds of MB, versus about 5 MB in localStorage).
 * Board items keep only a `pid`; the image data lives here under that key.
 * Every function fails soft: if IndexedDB is unavailable, the caller keeps the photo inline.
 */
const DB = "wishroom", STORE = "photos";
let dbp: Promise<IDBDatabase> | null = null;

function db(): Promise<IDBDatabase> {
  return (dbp ??= new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  }));
}

function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest): Promise<T> {
  return db().then((d) => new Promise<T>((res, rej) => {
    const tx = d.transaction(STORE, mode), req = fn(tx.objectStore(STORE));
    tx.oncomplete = () => res(req.result as T);
    tx.onerror = tx.onabort = () => rej(tx.error);
  }));
}

export const putPhoto = (pid: string, src: string) => run<void>("readwrite", (s) => s.put(src, pid));
export const getPhoto = (pid: string) => run<string | undefined>("readonly", (s) => s.get(pid));
export const delPhoto = (pid: string) => run<void>("readwrite", (s) => s.delete(pid)).catch(() => {});
export const photoKeys = () => run<string[]>("readonly", (s) => s.getAllKeys());
export const clearPhotos = () => run<void>("readwrite", (s) => s.clear()).catch(() => {});

export const newPid = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

/** Resolve within `ms`, so a stuck IndexedDB (some private modes) never blocks the page. */
export const within = <T>(p: Promise<T>, ms: number, fallback: T) =>
  Promise.race([p.catch(() => fallback), new Promise<T>((r) => setTimeout(() => r(fallback), ms))]);
