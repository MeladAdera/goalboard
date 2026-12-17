// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { blip, pinSnd } from "../audio";
import { EPH, eph } from "../board/eph";
import { itemHTML } from "../board/items";
import { TH } from "../board/themes";
import { $, $$ } from "../dom";
import { t } from "../i18n/index";
import { drawLabels, fly, updateBoardTex } from "../scene/stage";
import { S, save, removeItem } from "../state";
import { drawDock, setCur, show, toast } from "./overlays";

export let sel=null;
export const board=$("#board");
export function drawBoard(){$("#bwrap").dataset.th=S.theme||"cream";$$("#board .it").forEach(e=>e.remove());const bw=$("#bword");bw.innerHTML="";bw.append(S.word||"…");const sm=document.createElement("small");sm.textContent=t("year");bw.append(sm);
  S.items.forEach(it=>{const d=document.createElement("div");d.className="it";d.dataset.id=it.id;d.style.left=it.x+"%";d.style.top=it.y+"%";d.style.setProperty("--r",it.r+"deg");d.style.zIndex=it.z||2;d.innerHTML=itemHTML(it);
    if(it.type=="note"||it.type=="quote")d.firstElementChild.append(it.text);
    if(it.isNew){d.classList.add("drop");delete it.isNew}
    board.insertBefore(d,$("#selbar"))});
  S.items.forEach(i=>delete i.fresh);
  $("#empty").style.display=S.items.length?"none":"";markSel()}
export let nid=S.items.reduce((m,i)=>Math.max(m,i.id),0)+1;
export function add(o){const it={id:nid++,x:20+Math.random()*60,y:24+Math.random()*58,r:Math.round((Math.random()-.5)*14),z:10+nid,isNew:true,...o};S.items.push(it);sel=it.id;drawBoard();save();pinSnd()}
export function markSel(){$$("#board .it").forEach(e=>e.classList.toggle("sel",+e.dataset.id===sel));$("#selbar").classList.toggle("on",sel!=null&&S.items.some(i=>i.id===sel))}
export let drag=null;
board.addEventListener("pointerdown",e=>{if(e.target.closest("#selbar"))return; // buttons on the selection bar must not deselect
  const el=e.target.closest(".it");if(!el){sel=null;markSel();return}
  const id=+el.dataset.id,it=S.items.find(i=>i.id===id),r=board.getBoundingClientRect();sel=id;markSel();el.classList.add("drag");el.setPointerCapture(e.pointerId);
  drag={el,it,r,ox:e.clientX-(r.left+it.x/100*r.width),oy:e.clientY-(r.top+it.y/100*r.height),moved:false};blip(1400,5,.03,.1)});
board.addEventListener("pointermove",e=>{if(!drag)return;const{el,it,r}=drag;it.x=Math.min(96,Math.max(4,(e.clientX-drag.ox-r.left)/r.width*100));it.y=Math.min(96,Math.max(4,(e.clientY-drag.oy-r.top)/r.height*100));el.style.left=it.x+"%";el.style.top=it.y+"%";drag.moved=true});
export const up=()=>{if(!drag)return;drag.el.classList.remove("drag");if(drag.moved)pinSnd();drag=null;save()};
board.addEventListener("pointerup",up);board.addEventListener("pointercancel",up);
$("#rot").onclick=()=>{const it=S.items.find(i=>i.id===sel);if(!it)return;it.r=it.r>=10?-10:it.r+5;drawBoard();save();blip(1800,6,.03,.12)};
$("#front").onclick=()=>{const it=S.items.find(i=>i.id===sel);if(!it)return;it.z=10+nid++;drawBoard();save()};
$("#del").onclick=()=>{removeItem(sel);sel=null;drawBoard();save();blip(500,2,.1,.15)};
export function closeSheets(){$$(".sheet").forEach(s=>s.classList.remove("on"))}
$$("[data-sheet]").forEach(b=>b.onclick=()=>{$("#sh-"+b.dataset.sheet).classList.add("on");blip(1100,2,.06,.1)});
$$(".sheet").forEach(s=>s.addEventListener("click",e=>{if(e.target===s)closeSheets()}));
export function drawLib(){$("#lg").innerHTML=Object.keys(EPH).map(k=>`<button data-k="${k}" aria-label="${t("lib")[k]}">${eph(k)}</button>`).join("")}
$("#lg").onclick=e=>{const b=e.target.closest("[data-k]");if(!b)return;closeSheets();add({type:"lib",k:b.dataset.k})};
export function drawDeco(){$("#dg").innerHTML=Object.keys(t("deco")).map(d=>`<button data-d="${d}" aria-label="${t("deco")[d]}"><div style="pointer-events:none">${itemHTML({id:0,type:"deco",d})}</div>${t("deco")[d]}</button>`).join("")}
$("#dg").onclick=e=>{const b=e.target.closest("[data-d]");if(!b)return;closeSheets();add({type:"deco",d:b.dataset.d})};
export function drawThemes(){$("#themes").innerHTML=Object.keys(TH).map(k=>`<button class="sw" data-th="${k}" aria-pressed="${(S.theme||"cream")==k}"><i style="background:${TH[k].bg}"></i>${t("th")[k]}</button>`).join("")}
$("#themes").onclick=e=>{const b=e.target.closest("[data-th]");if(!b)return;S.theme=b.dataset.th;drawThemes();drawBoard();save();blip(1600,3,.08,.15)};
export function drawQuotes(){const q=$("#ql");q.innerHTML="";t("quotes").forEach(x=>{const b=document.createElement("button");b.textContent=x;q.append(b)})}
$("#ql").onclick=e=>{const b=e.target.closest("button");if(!b)return;closeSheets();add({type:"quote",text:b.textContent})};
$("#ntext").oninput=()=>$("#e3").textContent="";
$("#n-add").onclick=()=>{const v=$("#ntext").value.trim();if(!v){$("#e3").textContent=t("e3");return}closeSheets();$("#ntext").value="";add({type:"note",text:v})};
$("#file").onchange=e=>{[...e.target.files].slice(0,6).forEach(f=>{const img=new Image(),u=URL.createObjectURL(f);img.onload=()=>{const m=640,s=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=img.width*s;c.height=img.height*s;c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);add({type:"photo",src:c.toDataURL("image/jpeg",.8),fresh:true})};img.src=u});e.target.value=""};
$("#b-done").onclick=()=>{sel=null;markSel();S.done.board=1;save();drawDock();drawLabels();updateBoardTex().then(()=>{show(null);setCur(null);fly("boardView");toast(t("afterBoard"))})};
