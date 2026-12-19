// Letter to yourself. With an email it is saved on the server (/api/letter) and sent back in a year;
// without one it stays on this device only. The text is never lost: if saving fails, nothing is sealed.
import { blip, thump } from "../audio";
import { $ } from "../dom";
import { L, t } from "../i18n/index";
import { drawLabels } from "../scene/stage";
import { S, save } from "../state";
import { drawDock, toRoom } from "./overlays";

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;
let busy = false;

/** "Saved for you@… · Delete it" line, and the email field filled with the saved address. */
export function drawLetterStat() {
  const st = $("#lstat"); st.textContent = "";
  if (S.letterTo && !$("#lemail").value) $("#lemail").value = S.letterTo;
  if (!S.letterDel) return;
  st.append(t("saved")(S.letterTo) + " ");
  const a = document.createElement("a");
  a.href = "/api/letter-delete?t=" + encodeURIComponent(S.letterDel); a.target = "_blank"; a.rel = "noopener"; a.textContent = t("delLink");
  st.append(a);
}

async function saveRemote(email: string, body: string) {
  const r = await fetch("/api/letter", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, body, lang: L, hp: $("#lhp").value, replace: S.letterDel || "" }),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.ok) throw new Error(d.err || "server");
  if (d.del) { S.letterTo = email; S.letterDel = d.del; }
}

$("#letter").oninput = $("#lemail").oninput = () => ($("#e4").textContent = "");
$("#b-seal").onclick = async () => {
  if (busy) return;
  $("#e4").textContent = "";
  const v = $("#letter").value.trim(), email = $("#lemail").value.trim();
  if (!v) { $("#e4").textContent = t("e4"); return; }
  if (email && !EMAIL.test(email)) { $("#e4").textContent = t("eMail"); return; }
  if (email) {
    const b = $("#b-seal"); busy = true; b.disabled = true; b.textContent = t("sealing");
    try { await saveRemote(email, v); }
    catch (e: any) { $("#e4").textContent = t(e.message == "email" ? "eMail" : e.message == "slow" ? "eSlow" : "eServer"); return; }
    finally { busy = false; b.disabled = false; b.textContent = t("b4"); }
  }
  S.letter = v; S.done.letter = 1; save(); drawLetterStat();
  $("#env").classList.add("shut"); blip(700, 2, .25, .2); setTimeout(thump, 1000);
  setTimeout(() => { $("#env").classList.remove("shut"); drawDock(); drawLabels(); toRoom(t("afterLetter")); }, 2400);
};
