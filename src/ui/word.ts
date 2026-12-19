// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { blip, pinSnd } from "../audio";
import { $, $$ } from "../dom";
import { t } from "../i18n/index";
import { S, ensureWordItem, save } from "../state";
import { drawBoard } from "./editor";
import { show } from "./overlays";

export function drawWords(){$("#words").innerHTML=t("words").map(w=>`<button class="w" aria-pressed="${S.word==w}">${w}</button>`).join("");$("#bigw").textContent=S.word}
$("#words").onclick=e=>{const b=e.target.closest(".w");if(!b)return;S.word=b.textContent;$("#own").value="";drawWords();blip(2200,8,.03,.15);$("#e2").textContent=""};
$("#own").oninput=e=>{S.word=e.target.value.trim();$("#bigw").textContent=S.word;$$(".w").forEach(b=>b.setAttribute("aria-pressed",false));$("#e2").textContent=""};
$("#w-go").onclick=()=>{if(!S.word){$("#e2").textContent=t("e2");return}S.wordGone=false;ensureWordItem();save();drawBoard();show("o-board");pinSnd()};

/** Put a word on the board from the first screen. */
export function setWord(w:string){S.word=w;S.wordGone=false;ensureWordItem();save();drawWords();drawBoard()}
