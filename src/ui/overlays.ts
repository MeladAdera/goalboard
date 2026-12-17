// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { blip } from "../audio";
import { $, $$ } from "../dom";
import { t } from "../i18n/index";
import { fly, lit, setPaused, updateBoardTex } from "../scene/stage";
import { S } from "../state";
import { closeSheets, drawBoard } from "./editor";
import { midnight } from "./midnight";

export let cur=null;export function setCur(v){cur=v}
export const HS=["candle","board","letter","clock"];
export const ICON={candle:'<path d="M12 3c2 3-1 4 0 6M9 10h6v11H9z"/>',board:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 8h4M8 12h8M8 16h5"/>',letter:'<rect x="3" y="6" width="18" height="12" rx="1"/><path d="m3 7 9 6 9-6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'};
export function drawDock(){$("#dock").innerHTML=HS.map(k=>`<button data-hs="${k}" class="${S.done[k]?"done":""}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${ICON[k]}</svg><span>${t("hs")[k]}</span></button>`).join("")}
export function show(id){setPaused(!!id);$$(".ov").forEach(o=>o.classList.remove("on"));if(id){$("#"+id).classList.add("on");$("#back").classList.add("on")}else $("#back").classList.remove("on");$("#dock").classList.toggle("on",!id&&lit);$("#hint").classList.remove("on")}
export function openHS(k){if(cur)return;cur=k;blip(1100,2,.06,.1);
  fly(k,()=>{if(k=="candle")show("o-fare");else if(k=="board")show(S.word?"o-board":"o-word"),drawBoard();else if(k=="letter")show("o-letter");else{show("o-mid");midnight()}})}
export function toRoom(msg?:string){show(null);cur=null;fly(null);if(msg)toast(msg)}
document.addEventListener("click",e=>{const b=(e.target as any).closest("[data-hs]");if(b)openHS(b.dataset.hs);if((e.target as any).closest("[data-close]"))closeSheets()});
$("#back").onclick=()=>{if(cur=="board"&&$("#o-board").classList.contains("on"))updateBoardTex();toRoom()};
addEventListener("keydown",e=>{if(e.key=="Escape"){if($(".sheet.on"))closeSheets();else if(cur)$("#back").click()}});
export let tt;export function toast(m){const h=$("#hint");h.textContent=m;h.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>h.classList.remove("on"),5200)}
