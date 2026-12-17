// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { blip, chime } from "../audio";
import { $ } from "../dom";
import { t } from "../i18n/index";
import { LT, drawLabels, updateBoardTex, wallpaper } from "../scene/stage";
import { S, resetState, save } from "../state";
import { drawBoard } from "./editor";
import { drawDock, toRoom } from "./overlays";

export const fxc=$("#fx"),fx=fxc.getContext("2d");let sparks=[],fxOn=false;
export function fxResize(){fxc.width=innerWidth;fxc.height=innerHeight}
addEventListener("resize",fxResize);fxResize();
export function burst(){for(let i=0;i<90;i++){const a=Math.random()*7,v=Math.random()*3+1;sparks.push({x:innerWidth/2,y:innerHeight*.3,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5,l:1,c:Math.random()<.5?"246,197,127":"226,128,108"})}if(!fxOn){fxOn=true;fxLoop()}}
export function fxLoop(){fx.clearRect(0,0,fxc.width,fxc.height);sparks=sparks.filter(p=>p.l>0);for(const p of sparks){p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.l-=.009;fx.fillStyle=`rgba(${p.c},${p.l})`;fx.beginPath();fx.arc(p.x,p.y,1.8,0,7);fx.fill()}if(sparks.length)requestAnimationFrame(fxLoop);else fxOn=false}
export let mi;export function midnight(){clearInterval(mi);$("#rv").classList.remove("on");let s=55;const cd=$("#cd");cd.textContent="11:59:55";
  mi=setInterval(()=>{s++;blip(4200,12,.02,.15);if(s<60){cd.textContent="11:59:"+s;return}clearInterval(mi);cd.textContent="12:00";chime();burst();setTimeout(burst,700);LT.fl=1.1;LT.glow=1.4;S.done.clock=1;save();drawDock();
    $("#hsub").textContent=t("hsub")(S.word||"…");$("#rv").classList.add("on");wallpaper().then(u=>$("#shot").src=u)},1000)}
$("#again").onclick=()=>{resetState();save();$("#letter").value="";drawBoard();updateBoardTex();drawDock();drawLabels();toRoom()};
