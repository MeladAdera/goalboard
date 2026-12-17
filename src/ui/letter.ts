// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { blip, thump } from "../audio";
import { $ } from "../dom";
import { t } from "../i18n/index";
import { drawLabels } from "../scene/stage";
import { S, save } from "../state";
import { drawDock, toRoom } from "./overlays";

$("#letter").oninput=()=>$("#e4").textContent="";
$("#b-seal").onclick=()=>{const v=$("#letter").value.trim();if(!v){$("#e4").textContent=t("e4");return}S.letter=v;S.done.letter=1;save();$("#env").classList.add("shut");blip(700,2,.25,.2);setTimeout(thump,1000);
  setTimeout(()=>{$("#env").classList.remove("shut");drawDock();drawLabels();toRoom(t("afterLetter"))},2400)};
