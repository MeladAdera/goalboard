// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { fillDeep } from "../config";
import { t } from "../i18n/index";

export const EPH:any=fillDeep({travel:["ticket","f-mono","#e6ecee","#1d3340","BOARDING PASS · DAM → ∞ · {N}"],family:["card","f-hand","#fbf8ef","#26284a",""],health:["cut","f-serif","#ebe6da","#111","PAGE {n2} · WELLNESS"],study:["receipt","f-mono","#f1ece0","#333","LIBRARY CARD · DUE 31.12.{n2}"],love:["cut","f-serif","#efc6c0","#5b1d24","VOL. {n2} · ISSUE 01"],money:["receipt","f-mono","#f7f4ec","#2a2a2a","RECEIPT #{N} · PAID IN FULL"],faith:["","f-hand","#efe4c6","#6d4a12","· {HA} ·"],home:["ktag","f-hand","#c49b6b","#3a2412",""],self:["cut","f-sans","#171512","#f4efe6","MAKE YOURSELF A PRIORITY"]});
export const eph=k=>{const[c,f,bg,ink,sub]=EPH[k];return`<div class="eph ${c} ${f}" style="--bg:${bg};--ink2:${ink}">${sub?`<small>${sub}</small>`:""}<b>${t("lib")[k]}</b></div>`};
