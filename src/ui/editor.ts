// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { blip, pinSnd } from "../audio";
import { CARD, EPH, card, eph } from "../board/eph";
import { itemHTML } from "../board/items";
import { TH } from "../board/themes";
import { $, $$ } from "../dom";
import { t } from "../i18n/index";
import { drawLabels, fly, updateBoardTex } from "../scene/stage";
import { S, allItems, save, removeItem } from "../state";
import { defaultCork } from "../board/panel";
import { exMeta, exURL } from "../board/examples";
import { drawDock, setCur, show, toast } from "./overlays";

export let sel=null;
export const board=$("#board");
const corkEl=$("#cork"),panel=$("#panel");
/** Editor view: false = the board alone (big), true = the whole cork panel around it. */
let full=false;
export function setFull(v){full=!!v;panel.classList.toggle("full",full);$("#o-board").classList.toggle("pfull",full);$$("#mode button").forEach(b=>b.setAttribute("aria-pressed",String((b.dataset.m=="1")==full)));drawBoard()}
/** Find an item and the list it lives in (S.items = on the board, S.cork = on the cork around it). */
export function findIt(id){for(const l of[S.items,S.cork]){const it=l.find(i=>i.id===id);if(it)return{it,l}}return null}
function exHTML(it){const m=exMeta(it.k);return`<div class="ex ${m.hold}" style="--pc:${m.pc};width:calc(var(--u)*${(m.w/.0084).toFixed(2)})"><img src="${exURL(it.k)}" alt="" draggable="false"></div>`}
function itemEl(it){const d=document.createElement("div");d.className="it";d.dataset.id=it.id;d.style.left=it.x+"%";d.style.top=it.y+"%";d.style.setProperty("--r",it.r+"deg");d.style.setProperty("--s",String(it.s||1));d.style.zIndex=it.z||2;if(it.type=="word"){d.innerHTML='<div class="wcard ruqaa"></div>';const w=d.firstElementChild,sm=document.createElement("small");w.append(S.word||"…");sm.textContent=t("year");w.append(sm)}else d.innerHTML=it.type=="ex"?exHTML(it):itemHTML(it);
  if(it.type=="note"||it.type=="quote")d.firstElementChild.append(it.text);
  if(it.type=="card"){const b=d.querySelector("b"),n=[...it.text].length;b.append(it.text);if(n>10)b.style.fontSize=`calc(var(--u)*${n>22?3.4:4.4})`}
  if(it.isNew){d.classList.add("drop");delete it.isNew}
  return d}
export function drawBoard(){$("#bwrap").dataset.th=S.theme||"cream";$$("#board .it,#cork .it").forEach(e=>e.remove());
  S.items.forEach(it=>board.append(itemEl(it)));
  if(full)S.cork.forEach(it=>corkEl.append(itemEl(it)));
  allItems().forEach(i=>delete i.fresh);
  $("#empty").style.display=S.items.some(i=>i.type!="word")?"none":"";
  $("#exbtn").textContent=t(allItems().some(i=>i.type=="ex")?"exHide":"exShow");markSel()}
export let nid=allItems().reduce((m,i)=>Math.max(m,i.id),0)+1;
export function add(o){const it={id:nid++,x:20+Math.random()*60,y:24+Math.random()*58,r:Math.round((Math.random()-.5)*14),z:10+nid,isNew:true,...o};S.items.push(it);sel=it.id;drawBoard();save();pinSnd()}
export function markSel(){$$("#panel .it").forEach(e=>e.classList.toggle("sel",+e.dataset.id===sel));$("#selbar").classList.toggle("on",sel!=null&&!!findIt(sel));const ft=sel!=null&&findIt(sel);$("#edit").hidden=!(ft&&["word","note","quote","card"].includes(ft.it.type));placeHandle()}
/* resize handle: a round tab on the bottom corner of the selected item; drag it out to grow, in to shrink */
const rsz=$("#rsz"),SMIN=.5,SMAX=2.2;let sizing=null;
const elOf=id=>$(`#panel .it[data-id="${id}"]`);
/** Centre of an item on the page (from its saved position, not its box, so rotation doesn't matter). */
function centre(f){const r=(f.l===S.items?board:corkEl).getBoundingClientRect();return[r.left+f.it.x/100*r.width,r.top+f.it.y/100*r.height]}
export function placeHandle(){const f=sel!=null&&findIt(sel),el=f&&elOf(sel);if(!el||!el.offsetWidth){rsz.classList.remove("on");return}
  const[cx,cy]=centre(f),s=f.it.s||1,a=f.it.r*Math.PI/180,sx=document.documentElement.dir=="rtl"?-1:1,x=sx*el.offsetWidth/2*s,y=el.offsetHeight/2*s,p=panel.getBoundingClientRect();
  rsz.style.left=(cx+x*Math.cos(a)-y*Math.sin(a)-p.left)+"px";rsz.style.top=(cy+x*Math.sin(a)+y*Math.cos(a)-p.top)+"px";rsz.classList.add("on")}
rsz.addEventListener("pointerdown",e=>{const f=findIt(sel);if(!f)return;e.preventDefault();e.stopPropagation();const[cx,cy]=centre(f);
  sizing={f,el:elOf(sel),cx,cy,d0:Math.max(8,Math.hypot(e.clientX-cx,e.clientY-cy)),s0:f.it.s||1,pid:e.pointerId};rsz.setPointerCapture(e.pointerId);blip(1500,4,.03,.1)});
rsz.addEventListener("pointermove",e=>{if(!sizing||e.pointerId!==sizing.pid)return;const{f,el,cx,cy,d0,s0}=sizing;
  f.it.s=Math.round(Math.min(SMAX,Math.max(SMIN,s0*Math.hypot(e.clientX-cx,e.clientY-cy)/d0))*100)/100;el.style.setProperty("--s",String(f.it.s));placeHandle()});
const sizeEnd=e=>{if(!sizing||e.pointerId!==sizing.pid)return;sizing=null;save();pinSnd()};
rsz.addEventListener("pointerup",sizeEnd);rsz.addEventListener("pointercancel",sizeEnd);
addEventListener("resize",placeHandle);
export let drag=null;
const inside=(x,y,r)=>x>r.left&&x<r.right&&y>r.top&&y<r.bottom;
/** Move an item between the board and the cork while it is being dragged (whole-panel view only). */
function moveArea(it,el,toBoard){const from=toBoard?S.cork:S.items,to=toBoard?S.items:S.cork;from.splice(from.indexOf(it),1);it.z=10+nid++;to.push(it);el.style.zIndex=it.z;(toBoard?board:corkEl).append(el)}
panel.addEventListener("pointerdown",e=>{if(e.target.closest("#selbar,#rsz"))return; // buttons on the selection bar must not deselect
  const el=e.target.closest(".it");if(!el){sel=null;markSel();return}
  const f=findIt(+el.dataset.id);if(!f)return;e.preventDefault();
  const r=(f.l===S.items?board:corkEl).getBoundingClientRect();sel=f.it.id;markSel();el.classList.add("drag");
  drag={el,it:f.it,pid:e.pointerId,ox:e.clientX-(r.left+f.it.x/100*r.width),oy:e.clientY-(r.top+f.it.y/100*r.height),moved:false};blip(1400,5,.03,.1)});
addEventListener("pointermove",e=>{if(!drag||e.pointerId!==drag.pid)return;const{el,it}=drag,cx=e.clientX-drag.ox,cy=e.clientY-drag.oy;
  if(full){const onB=S.items.includes(it),inB=inside(cx,cy,board.getBoundingClientRect());if(inB!==onB)moveArea(it,el,inB)}
  const onB=S.items.includes(it),r=(onB?board:corkEl).getBoundingClientRect(),e2=el.getBoundingClientRect();
  // board: centre stays 4% from the edge (as before). cork: the whole item stays on the cork, since the room cuts off anything past its edge
  const lx=onB?4:Math.min(50,e2.width/2/r.width*100),ly=onB?4:Math.min(50,e2.height/2/r.height*100);
  it.x=Math.min(100-lx,Math.max(lx,(cx-r.left)/r.width*100));it.y=Math.min(100-ly,Math.max(ly,(cy-r.top)/r.height*100));el.style.left=it.x+"%";el.style.top=it.y+"%";drag.moved=true;placeHandle()});
export const up=e=>{if(!drag||(e&&e.pointerId!==drag.pid))return;drag.el.classList.remove("drag");if(drag.moved)pinSnd();drag=null;save()};
addEventListener("pointerup",up);addEventListener("pointercancel",up);
$("#rot").onclick=()=>{const f=findIt(sel);if(!f)return;f.it.r=f.it.r>=10?-10:f.it.r+5;drawBoard();save();blip(1800,6,.03,.12)};
$("#front").onclick=()=>{const f=findIt(sel);if(!f)return;f.it.z=10+nid++;drawBoard();save()};
$("#del").onclick=()=>{removeItem(sel);sel=null;drawBoard();save();blip(500,2,.1,.15)};
/* edit: the word goes back to the word screen; a wish or quote opens its sheet and replaces the text */
let editing=null;
$("#edit").onclick=()=>{const f=findIt(sel);if(!f)return;blip(1100,2,.06,.1);
  if(f.it.type=="word"){show("o-word");return}
  editing=f.it.id;if(f.it.type=="note"||f.it.type=="card"){openWrite(f.it.type=="card"?f.it.k:null);$("#ntext").value=f.it.text}else{$("#qtext").value=f.it.text;$("#e5").textContent="";$("#sh-quote").classList.add("on")}};
/** The write sheet serves a wish (cardK null) or a blank card of shape cardK. */
let cardK=null;
function openWrite(k){cardK=k;$("#sh-note h3").textContent=t(k?"scard":"snote");$("#ntext").placeholder=t(k?"phCard":"ph3");$("#ntext").maxLength=k?40:60;$("#ntext").value="";$("#e3").textContent="";$("#sh-note").classList.add("on")}
function replaceText(v){const f=findIt(editing);editing=null;if(!f)return false;f.it.text=v;drawBoard();save();pinSnd();return true}
$("#mode").onclick=e=>{const b=e.target.closest("[data-m]");if(!b)return;sel=null;setFull(b.dataset.m=="1");blip(1300,3,.05,.1)};
/** Remove all the ready-made examples, or bring them back at their places. */
$("#exbtn").onclick=()=>{if(allItems().some(i=>i.type=="ex")){S.items=S.items.filter(i=>i.type!="ex");S.cork=S.cork.filter(i=>i.type!="ex")}else S.cork=defaultCork().concat(S.cork);sel=null;drawBoard();save();blip(900,3,.06,.12)};
export function closeSheets(){$$(".sheet").forEach(s=>s.classList.remove("on"))}
$$("[data-sheet]").forEach(b=>b.onclick=()=>{editing=null;const k=b.dataset.sheet;if(k=="note")openWrite(null);else{if(k=="quote"){$("#qtext").value="";$("#e5").textContent=""}$("#sh-"+k).classList.add("on")}blip(1100,2,.06,.1)});
$$(".sheet").forEach(s=>s.addEventListener("click",e=>{if(e.target===s)closeSheets()}));
export function drawLib(){$("#lg").innerHTML=Object.keys(EPH).map(k=>`<button data-k="${k}" aria-label="${t("lib")[k]}">${eph(k)}</button>`).join("")}
$("#lg").onclick=e=>{const b=e.target.closest("[data-k]");if(!b)return;closeSheets();add({type:"lib",k:b.dataset.k})};
export function drawCards(){$("#cg").innerHTML=Object.keys(CARD).map(k=>`<button data-c="${k}" aria-label="${t("scard")}">${card(k,t("cardPh"))}</button>`).join("")}
$("#cg").onclick=e=>{const b=e.target.closest("[data-c]");if(!b)return;closeSheets();editing=null;openWrite(b.dataset.c)};
export function drawDeco(){$("#dg").innerHTML=Object.keys(t("deco")).map(d=>`<button data-d="${d}" aria-label="${t("deco")[d]}"><div style="pointer-events:none">${itemHTML({id:0,type:"deco",d})}</div>${t("deco")[d]}</button>`).join("")}
$("#dg").onclick=e=>{const b=e.target.closest("[data-d]");if(!b)return;closeSheets();add({type:"deco",d:b.dataset.d})};
export function drawThemes(){$("#themes").innerHTML=Object.keys(TH).map(k=>`<button class="sw" data-th="${k}" aria-pressed="${(S.theme||"cream")==k}"><i style="background:${TH[k].bg}"></i>${t("th")[k]}</button>`).join("")}
$("#themes").onclick=e=>{const b=e.target.closest("[data-th]");if(!b)return;S.theme=b.dataset.th;drawThemes();drawBoard();save();blip(1600,3,.08,.15)};
export function drawQuotes(){const q=$("#ql");q.innerHTML="";t("quotes").forEach(x=>{const b=document.createElement("button");b.textContent=x;q.append(b)})}
$("#ql").onclick=e=>{const b=e.target.closest("button");if(!b)return;closeSheets();if(!replaceText(b.textContent))add({type:"quote",text:b.textContent})};
$("#qtext").oninput=()=>$("#e5").textContent="";
$("#q-add").onclick=()=>{const v=$("#qtext").value.trim();if(!v){$("#e5").textContent=t("e5");return}closeSheets();$("#qtext").value="";if(!replaceText(v))add({type:"quote",text:v})};
$("#ntext").oninput=()=>$("#e3").textContent="";
$("#n-add").onclick=()=>{const v=$("#ntext").value.trim();if(!v){$("#e3").textContent=t(cardK?"e5":"e3");return}closeSheets();$("#ntext").value="";if(!replaceText(v))add(cardK?{type:"card",k:cardK,text:v}:{type:"note",text:v})};
$("#file").onchange=e=>{[...e.target.files].slice(0,6).forEach(f=>{const img=new Image(),u=URL.createObjectURL(f);img.onload=()=>{const m=640,s=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=img.width*s;c.height=img.height*s;c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);add({type:"photo",src:c.toDataURL("image/jpeg",.8),fresh:true})};img.src=u});e.target.value=""};
$("#b-done").onclick=()=>{sel=null;markSel();S.done.board=1;save();drawDock();drawLabels();updateBoardTex().then(()=>{show(null);setCur(null);fly("boardView");toast(t("afterBoard"))})};
