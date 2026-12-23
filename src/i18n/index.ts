// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { fillDeep } from "../config";
import { $, $$ } from "../dom";
import { ar } from "./ar";
import { en } from "./en";
import { drawLabels, updateBoardTex } from "../scene/stage";
import { drawBoard, drawCards, drawDeco, drawLib, drawQuotes, drawThemes } from "../ui/editor";
import { drawDock } from "../ui/overlays";
import { drawWords } from "../ui/word";
import { drawLetterStat } from "../ui/letter";
import { drawFrom, drawGreeting } from "../ui/xmas";
import { drawCaption } from "../ui/midnight";

export const T={ar:fillDeep(ar),en:fillDeep(en)};
export let L=new URLSearchParams(location.search).get("l")==="en"?"en":"ar";   // a greeting link keeps the sender's language
export function t(k:string):any{return T[L][k]}
export function applyLang(){
  document.documentElement.lang=L;document.documentElement.dir=L=="ar"?"rtl":"ltr";
  $$("[data-t]").forEach(e=>{const v=t(e.dataset.t);if(typeof v=="string")e.textContent=v});
  $$("[data-tp]").forEach(e=>e.placeholder=t(e.dataset.tp));
  $("#lang").textContent=L=="ar"?"English":"عربي";
  $("#sealc").textContent=t("seal");$("#hello").textContent=t("hello");
  drawWords();drawLib();drawCards();drawQuotes();drawThemes();drawDeco();drawBoard();drawDock();drawLabels();drawLetterStat();if(document.querySelector("#intro.greet"))drawGreeting();drawFrom();drawCaption();
}
$("#lang").onclick=()=>{L=L=="ar"?"en":"ar";applyLang();updateBoardTex()};
