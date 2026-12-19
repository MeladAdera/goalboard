// The clock: shows the real date and time, then the board photo with a random year-end phrase written on it.
// (It used to count down to a fake midnight; the site is about the year ending, not a set moment.)
import { blip, chime } from "../audio";
import { captionize } from "../board/caption";
import { $ } from "../dom";
import { L, t } from "../i18n/index";
import { LT, drawLabels, updateBoardTex, wallpaper } from "../scene/stage";
import { S, resetState, save } from "../state";
import { drawBoard } from "./editor";
import { drawDock, toRoom } from "./overlays";

export const fxc=$("#fx"),fx=fxc.getContext("2d");let sparks=[],fxOn=false;
export function fxResize(){fxc.width=innerWidth;fxc.height=innerHeight}
addEventListener("resize",fxResize);fxResize();
export function burst(){for(let i=0;i<90;i++){const a=Math.random()*7,v=Math.random()*3+1;sparks.push({x:innerWidth/2,y:innerHeight*.3,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5,l:1,c:Math.random()<.5?"246,197,127":"226,128,108"})}if(!fxOn){fxOn=true;fxLoop()}}
export function fxLoop(){fx.clearRect(0,0,fxc.width,fxc.height);sparks=sparks.filter(p=>p.l>0);for(const p of sparks){p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.l-=.009;fx.fillStyle=`rgba(${p.c},${p.l})`;fx.beginPath();fx.arc(p.x,p.y,1.8,0,7);fx.fill()}if(sparks.length)requestAnimationFrame(fxLoop);else fxOn=false}

/** Index of the phrase shown now (kept across language switches). */
let pi=-1;
const loc=()=>L=="ar"?"ar-SY":"en-GB";
/** The phrase and the "your word" line (only while the word card is still on the board). */
export function caption(){const word=S.items.some(i=>i.type=="word")&&S.word?t("wline")(S.word):undefined;return{phrase:t("phrases")[Math.max(0,pi)],word}}
function tickNow(){if(!$("#o-mid").classList.contains("on")){clearInterval(mi);return}const d=new Date();
  const z=n=>String(n).padStart(2,"0");$("#cd").textContent=`${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}`;
  $("#cdate").textContent=d.toLocaleDateString(loc(),{weekday:"long",day:"numeric",month:"long",year:"numeric"})}
/** Fill the phrase lines on the screen (also called when the language changes). */
export function drawCaption(){if(pi<0)return;const c=caption();$("#hsub").textContent=c.phrase;$("#hword").textContent=c.word||""}

export let mi;export function midnight(){clearInterval(mi);$("#rv").classList.remove("on");$("#shot").removeAttribute("src");
  const n=t("phrases").length;let k=Math.floor(Math.random()*n);if(n>1&&k==pi)k=(k+1)%n;pi=k;
  setTimeout(()=>{tickNow();mi=setInterval(tickNow,1000)},0);blip(4200,12,.02,.15);
  setTimeout(()=>{if(!$("#o-mid").classList.contains("on"))return;chime();burst();LT.fl=1.1;LT.glow=1.4;S.done.clock=1;save();drawDock();
    drawCaption();$("#rv").classList.add("on");wallpaper().then(u=>captionize(u,caption())).then(u=>$("#shot").src=u)},1800)}
$("#again").onclick=()=>{resetState();save();$("#letter").value="";drawBoard();updateBoardTex();drawDock();drawLabels();toRoom()};
