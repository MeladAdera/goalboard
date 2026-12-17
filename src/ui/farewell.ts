// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { blip } from "../audio";
import { $ } from "../dom";
import { t } from "../i18n/index";
import { drawLabels, flareUp } from "../scene/stage";
import { S, save } from "../state";
import { drawDock, toRoom } from "./overlays";

$("#fare").oninput=()=>$("#e1").textContent="";
$("#burn").onclick=()=>{const tx=$("#fare").value.trim();if(!tx){$("#e1").textContent=t("e1");return}
  const r=$("#fare").getBoundingClientRect(),chars=[...tx].slice(0,90);
  chars.forEach((ch,i)=>{if(ch==" ")return;const s=document.createElement("span");s.className="ash";s.textContent=ch;s.style.left=r.left+((i*17)%(r.width-20))+"px";s.style.top=r.top+20+Math.floor(i*17/(r.width-20))*32+"px";document.body.appendChild(s);
    setTimeout(()=>{s.style.transform=`translate(${(Math.random()-.5)*160}px,${-160-Math.random()*240}px) rotate(${(Math.random()-.5)*180}deg)`;s.style.opacity="0";s.style.color="#6d5f55"},40+i*18);setTimeout(()=>s.remove(),2600+i*18)});
  $("#pap").classList.add("gone");for(let i=0;i<10;i++)setTimeout(()=>blip(600+Math.random()*900,1,.12,.12),i*120);flareUp();
  setTimeout(()=>{$("#fare").value="";$("#pap").classList.remove("gone");S.done.candle=1;save();drawDock();drawLabels();toRoom(t("afterFare"))},2400)};
