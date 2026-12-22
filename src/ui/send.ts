// «ابعت معايدة»: the visitor writes their name and gets a link (?from=name) that opens the room for a
// friend with a greeting from them. No server: the name only lives in the link.
import { $ } from "../dom";
import { L, t } from "../i18n/index";
import { toast } from "./overlays";

/**
 * Make a name safe to show and to put in a link: no control characters, no invisible direction
 * marks / overrides (they could flip the text around it), single spaces, 24 characters at most.
 * It is only ever shown with textContent, never as HTML.
 */
export function cleanName(raw: string | null | undefined): string {
  return [...String(raw ?? "")
    .replace(/[\u0000-\u001f\u007f-\u009f\u061c\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, "")
    .replace(/\s+/g, " ").trim()].slice(0, 24).join("").trim();
}
/** The sender's name from this page's link, or "" when there is none. */
export const fromName = cleanName(new URLSearchParams(location.search).get("from"));
/** Keeps a name in its own direction inside the sentence (an English name in Arabic text, or the reverse). */
export const iso = (n: string) => `\u2068${n}\u2069`;

const KEY = "wr-name";
function link(name: string) {
  const u = new URL(location.pathname, location.origin);
  if (name) u.searchParams.set("from", name);
  if (L === "en") u.searchParams.set("l", "en");
  return u.toString();
}

export function openSend() {
  try { $("#sname").value = localStorage.getItem(KEY) || ""; } catch {}
  $("#slink").hidden = true; $("#sh-send").classList.add("on");
}
$("#send").onclick = openSend;
$("#msend").onclick = openSend;

$("#sgo").onclick = async () => {
  const name = cleanName($("#sname").value);
  try { localStorage.setItem(KEY, name); } catch {}
  const url = link(name), text = t("shareText")(name ? iso(name) : "");
  const done = (m?: string) => { $("#sh-send").classList.remove("on"); if (m) toast(m); };
  if (navigator.share) {
    try { await navigator.share({ text, url }); done(); return; }
    catch (e: any) { if (e?.name === "AbortError") return; }
  }
  try { await navigator.clipboard.writeText(`${text}\n${url}`); done(t("copied")); return; } catch {}
  /* no share sheet and no clipboard: show the link so it can be copied by hand */
  const f = $("#slink"); f.value = url; f.hidden = false; f.focus(); f.select(); toast(t("copyHint"));
};
