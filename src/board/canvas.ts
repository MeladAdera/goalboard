// @ts-nocheck: long procedural drawing code, typed later. Names were checked by tsc before this line was added.
// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { CARD, EPH } from "./eph";
import { makeExamples } from "./examples";
const PXM=1080/.84; // px per metre, same as cork.ts
import { pinC, th } from "./themes";
import { YR } from "../config";
import { L, t } from "../i18n/index";
import { S } from "../state";
import { tt } from "../ui/overlays";

export function loadImg(src){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src})}
export function wrap(c,tx,max,lh,x,y){const w=tx.split(" "),ls=[];let l="";for(const x2 of w){const tt=l?l+" "+x2:x2;if(c.measureText(tt).width>max&&l){ls.push(l);l=x2}else l=tt}ls.push(l);const h=ls.length*lh;ls.forEach((s,i)=>c.fillText(s,x,y-h/2+lh*(i+.5)));return h}
export function pin(g,y,id){g.fillStyle=pinC(id);g.beginPath();g.arc(0,y+4,20,0,7);g.fill();g.fillStyle="rgba(255,255,255,.5)";g.beginPath();g.arc(-6,y-2,6,0,7);g.fill()}
export function tape(g,y){g.save();g.rotate(-.07);g.fillStyle="rgba(240,215,160,.75)";g.fillRect(-90,y-24,180,46);g.restore()}
export async function boardCanvas(){try{await document.fonts.ready}catch(e){}const W=1080,H=1440,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d"),TT=th();
  g.fillStyle=TT.bg;g.fillRect(0,0,W,H);for(let i=0;i<14000;i++){g.fillStyle=Math.random()<.5?TT.dot[0]:TT.dot[1];g.fillRect(Math.random()*W,Math.random()*H,3,3)}
  g.direction=L=="ar"?"rtl":"ltr";g.textAlign="center";g.textBaseline="middle";
  const hand=L=="ar"?'"Aref Ruqaa"':"Caveat";
  await drawItems(g,S.items,W,H,S.items.some(i=>i.type=="ex")?makeExamples():null);
  return c}
/** Draw board items (positions in % of W×H). `ex` = example canvases from makeExamples(), needed for type "ex". */
export async function drawItems(g,list,W,H,ex){const TT=th(),hand=L=="ar"?'"Aref Ruqaa"':"Caveat";g.direction=L=="ar"?"rtl":"ltr";g.textAlign="center";g.textBaseline="middle";
  const items=[...list].sort((a,b)=>(a.z||0)-(b.z||0));
  for(const it of items){g.save();g.translate(it.x/100*W,it.y/100*H);g.rotate(it.r*Math.PI/180);if(it.s&&it.s!=1)g.scale(it.s,it.s);g.shadowColor="rgba(0,0,0,.3)";g.shadowBlur=24;g.shadowOffsetY=12;
    if(it.type=="ex"){const e=ex&&ex[it.k];if(e){const w=e.w*PXM,h=e.h*PXM;g.shadowBlur=14;g.shadowOffsetY=7;g.drawImage(e.c,-w/2,-h/2,w,h);g.shadowColor="transparent";
      if(e.hold=="tape"){g.save();g.rotate(-.1);g.fillStyle="rgba(239,224,184,.78)";g.fillRect(-32,-h/2-12,64,22);g.restore()}
      else{g.shadowColor="rgba(0,0,0,.4)";g.shadowBlur=5;g.shadowOffsetY=4;g.fillStyle=e.pc;g.beginPath();g.arc(0,-h/2+20,11,0,7);g.fill();g.shadowColor="transparent";g.fillStyle="rgba(255,255,255,.5)";g.beginPath();g.arc(-3.5,-h/2+16.5,3.5,0,7);g.fill()}}}
    else if(it.type=="word"){g.shadowColor="rgba(0,0,0,.25)";g.shadowBlur=18;g.shadowOffsetY=8;g.fillStyle="#f7eedd";g.fillRect(-300,-85,600,165);g.shadowColor="transparent";g.fillStyle="#2b1e15";g.font=`700 92px ${hand}`;g.fillText(S.word||"…",0,-14);g.font="500 34px Tajawal";g.fillStyle="#b98a86";g.fillText(t("year"),0,56)}
    else if(it.type=="deco"&&["bauble","cane","flake","star","holly","lights","merry"].includes(it.d)){const sc={bauble:.8,cane:.6,flake:.55,star:.6,holly:.5,lights:1,merry:.7}[it.d];g.scale(sc,sc);
      if(it.d=="bauble"){const gr=g.createRadialGradient(-30,-30,6,0,0,110);gr.addColorStop(0,"#ffd0d0");gr.addColorStop(.12,"#d1222f");gr.addColorStop(.6,"#a3111d");gr.addColorStop(1,"#4e050b");g.fillStyle=gr;g.beginPath();g.arc(0,20,100,0,7);g.fill();g.shadowColor="transparent";g.fillStyle="#d8b45e";g.fillRect(-24,-100,48,30);g.strokeStyle="#c9a24a";g.lineWidth=5;g.beginPath();g.arc(0,-104,16,Math.PI,0);g.stroke()}
      else if(it.d=="cane"){g.lineCap="round";g.lineWidth=70;g.strokeStyle="#fbf6ee";g.beginPath();g.moveTo(60,260);g.lineTo(60,-120);g.arc(-30,-120,90,0,Math.PI,true);g.lineTo(-120,-90);g.stroke();g.shadowColor="transparent";g.setLineDash([28,34]);g.lineWidth=70;g.strokeStyle="#c4161f";g.stroke();g.setLineDash([])}
      else if(it.d=="flake"){g.strokeStyle="#fdfdfb";g.lineWidth=22;g.lineCap="round";for(let a=0;a<6;a++){g.save();g.rotate(a*Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-190);g.moveTo(0,-70);g.lineTo(-40,-110);g.moveTo(0,-70);g.lineTo(40,-110);g.moveTo(0,-130);g.lineTo(-30,-160);g.moveTo(0,-130);g.lineTo(30,-160);g.stroke();g.restore()}}
      else if(it.d=="star"){const gr=g.createLinearGradient(-150,-150,150,150);gr.addColorStop(0,"#fff3c4");gr.addColorStop(.4,"#e3b85a");gr.addColorStop(.6,"#fbe7a6");gr.addColorStop(1,"#a6772a");g.fillStyle=gr;g.beginPath();for(let i=0;i<10;i++){const rr=i%2?65:150,a=i*Math.PI/5-Math.PI/2;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill()}
      else if(it.d=="holly"){g.fillStyle="#2c5e36";for(const s of[-1,1]){g.save();g.scale(s,1);g.beginPath();g.ellipse(-110,-10,120,48,.35,0,7);g.fill();g.restore()}g.shadowColor="transparent";for(const[x,y]of[[-24,24],[24,30],[0,-8]]){const gr=g.createRadialGradient(x-10,y-10,2,x,y,32);gr.addColorStop(0,"#ffb3a8");gr.addColorStop(.3,"#d1222f");gr.addColorStop(1,"#5a0710");g.fillStyle=gr;g.beginPath();g.arc(x,y,30,0,7);g.fill()}}
      else if(it.d=="lights"){g.shadowColor="transparent";g.strokeStyle="#1a120c";g.lineWidth=5;g.beginPath();g.moveTo(-280,-20);g.quadraticCurveTo(-140,60,0,0);g.quadraticCurveTo(140,-50,280,-20);g.stroke();for(let i=0;i<7;i++){const x=-240+i*80,y=10+Math.sin(i*.9)*14;const gr=g.createRadialGradient(x,y+24,0,x,y+24,50);gr.addColorStop(0,"rgba(255,246,216,1)");gr.addColorStop(.4,"rgba(255,210,122,.8)");gr.addColorStop(1,"rgba(255,176,74,0)");g.fillStyle=gr;g.fillRect(x-50,y-26,100,100);g.fillStyle="#fff4d0";g.beginPath();g.ellipse(x,y+24,12,20,0,0,7);g.fill()}}
      else{g.font=L=="ar"?'700 120px "Aref Ruqaa"':'italic 600 100px "Playfair Display"';g.lineJoin="round";g.lineWidth=30;g.strokeStyle="#fff";g.strokeText(t("merry"),0,0);g.shadowColor="transparent";const gr=g.createLinearGradient(0,-60,0,60);gr.addColorStop(0,"#fff1c2");gr.addColorStop(.5,"#e2b85a");gr.addColorStop(1,"#a9782a");g.fillStyle=gr;g.fillText(t("merry"),0,0)}}
    else if(it.type=="deco"){const r=it.d=="rbow"?["#d8434a","#9c1620","#55070d"]:TT.rb;if(it.d=="bow"||it.d=="rbow"){for(const s of[-1,1]){g.save();g.scale(s,1);g.fillStyle=r[2];g.beginPath();g.moveTo(-14,20);g.lineTo(-60,140);g.lineTo(-30,126);g.lineTo(-10,150);g.lineTo(12,26);g.fill();g.fillStyle=r[1];g.beginPath();g.ellipse(-70,-10,72,46,-.25,0,7);g.fill();g.fillStyle=r[0];g.beginPath();g.ellipse(-80,-24,34,14,-.3,0,7);g.fill();g.restore()}g.fillStyle=r[1];g.beginPath();g.ellipse(0,-8,30,36,0,0,7);g.fill()}
      else if(it.d=="stk"){g.font="700 190px Fredoka";g.direction="ltr";g.lineJoin="round";g.lineWidth=34;g.strokeStyle="#fff";g.strokeText(String(YR.N),0,0);g.shadowColor="transparent";const gr=g.createLinearGradient(0,-90,0,90);gr.addColorStop(0,"#ffe3ee");gr.addColorStop(.5,"#f7a6c4");gr.addColorStop(1,"#e47aa2");g.fillStyle=gr;g.fillText(String(YR.N),0,0);g.direction=L=="ar"?"rtl":"ltr"}
      else{g.fillStyle="rgba(242,169,191,.9)";g.fillRect(-230,-34,460,68);g.shadowColor="transparent";g.fillStyle="rgba(255,255,255,.85)";for(let x=-220;x<230;x+=40)for(const y of[-14,14]){g.beginPath();g.arc(x+(y>0?20:0),y,6,0,7);g.fill()}}}
    else if(it.type=="lib"){const[,f,bg,ink,sub]=EPH[it.k],w=380,h=230;g.fillStyle=bg;g.fillRect(-w/2,-h/2,w,h);g.shadowColor="transparent";g.fillStyle=ink;if(sub){g.font="500 20px 'IBM Plex Mono'";g.direction="ltr";g.fillText(sub,0,-h/2+36);g.direction=L=="ar"?"rtl":"ltr"}
      g.font=f=="f-mono"?"500 52px 'IBM Plex Mono', Tajawal":f=="f-serif"?"800 66px 'Playfair Display', Amiri":f=="f-sans"?"700 64px Tajawal":`64px ${hand}`;g.fillText(t("lib")[it.k],0,18);pin(g,-h/2,it.id)}
    else if(it.type=="card"){const[,f,bg,ink,sub]=CARD[it.k]||CARD.card,w=380,n=[...it.text].length,fs=n<=10?60:n<=22?46:36,h=Math.max(230,fs*1.3*Math.ceil(n*fs*.5/330)+120);g.fillStyle=bg;g.fillRect(-w/2,-h/2,w,h);g.shadowColor="transparent";g.fillStyle=ink;if(sub){g.font="500 20px 'IBM Plex Mono'";g.direction="ltr";g.fillText(sub,0,-h/2+36);g.direction=L=="ar"?"rtl":"ltr"}
      g.font=f=="f-mono"?`500 ${fs}px 'IBM Plex Mono', Tajawal`:f=="f-serif"?`800 ${fs}px 'Playfair Display', Amiri`:f=="f-sans"?`700 ${fs}px Tajawal`:`${fs}px ${hand}`;wrap(g,it.text,330,fs*1.3,0,sub?16:4);pin(g,-h/2,it.id)}
    else if(it.type=="photo"){const w=300,h=330,iw=276;g.fillStyle="#f8f6f0";g.fillRect(-w/2,-h/2,w,h);g.shadowColor="transparent";const im=await loadImg(it.src);if(im){const s=Math.max(iw/im.width,iw/im.height),sw=iw/s,sh=iw/s;g.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,-iw/2,-h/2+12,iw,iw)}tape(g,-h/2)}
    else if(it.type=="note"){g.font=`48px ${hand}`;g.fillStyle="#f3e9bb";g.fillRect(-170,-130,340,260);g.shadowColor="transparent";g.fillStyle="#3b2d1c";wrap(g,it.text,290,58,0,0);pin(g,-130,it.id)}
    else{g.font="italic 40px Amiri";const hh=Math.max(120,Math.ceil(g.measureText(it.text).width/430)*56+70);g.fillStyle=it.id%2?"#f4ead6":"#211b17";g.fillRect(-260,-hh/2,520,hh);g.shadowColor="transparent";g.fillStyle=it.id%2?"#2b1e15":"#f1e3c8";wrap(g,it.text,450,56,0,0);tape(g,-hh/2)}
    g.restore()}}
