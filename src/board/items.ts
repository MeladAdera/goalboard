// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { DSVG } from "./deco";
import { card, eph } from "./eph";
import { pinC, th } from "./themes";
import { YR } from "../config";
import { t } from "../i18n/index";

export function itemHTML(it){const pc=`--pc:${pinC(it.id)}`;
  if(it.type=="deco"){const r=it.d=="rbow"?["#d8434a","#9c1620","#55070d"]:th().rb;if(DSVG[it.d])return DSVG[it.d]();if(it.d=="bauble")return`<div class="bbl"></div>`;if(it.d=="merry")return`<div class="mer"><span class="o">${t("merry")}</span><span class="f">${t("merry")}</span></div>`;if(it.d=="bow"||it.d=="rbow")return`<div class="bow" style="--rb1:${r[0]};--rb2:${r[1]};--rb3:${r[2]}"><span class="lp"></span><span class="lp"></span><span class="tl"></span><span class="tl"></span><span class="kn"></span></div>`;if(it.d=="stk")return`<div class="stk"><span class="o">${YR.N}</span><span class="f">${YR.N}</span></div>`;return`<div class="washi"></div>`}
  if(it.type=="photo")return`<div class="pol${it.fresh?" dev":""}"><span class="tape"></span><div class="im" style="background-image:url(${it.src||""})"></div></div>`;
  if(it.type=="lib")return eph(it.k).replace('">',`"><span class="pin" style="${pc}"></span>`);
  if(it.type=="card")return card(it.k).replace('">',`"><span class="pin" style="${pc}"></span>`);
  if(it.type=="note")return`<div class="note"><span class="pin" style="${pc}"></span></div>`;
  return`<div class="quo${it.id%2?" lt":""}"><span class="tape"></span></div>`}
