// @ts-nocheck: procedural drawing moved from scene/build.ts, typed later.
// The 12 ready-made "example" papers on the cork panel around the board.
// They used to be 3D meshes; now they are drawn into the cork texture and the visitor can move or remove them.
import { speck } from "./paint";

const cv=(w,h,draw)=>{const c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"),w,h);return c};

  const ink=(old)=>old?"rgba(92,62,40,.78)":"rgba(36,30,28,.88)";
export const ageP=(g,w,h)=>{const v=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.25,w/2,h/2,Math.max(w,h)*.75);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(120,80,30,.32)");g.fillStyle=v;g.fillRect(0,0,w,h);speck(g,w,h,900,["#8a6a3a","#fff"],.12,1.4)};
  const fold=(g,w,h,s)=>{g.save();g.globalCompositeOperation="destination-out";g.beginPath();g.moveTo(w,h-s);g.lineTo(w,h);g.lineTo(w-s,h);g.fill();g.restore();g.fillStyle="rgba(0,0,0,.14)";g.beginPath();g.moveTo(w-s,h);g.lineTo(w,h-s);g.lineTo(w-s-3,h-s-3);g.fill();g.fillStyle="#efe4cc";g.beginPath();g.moveTo(w-s,h);g.lineTo(w,h-s);g.lineTo(w-s,h-s);g.fill()};
  const SK={house:(g,x,y)=>{g.beginPath();g.moveTo(x-22,y);g.lineTo(x,y-20);g.lineTo(x+22,y);g.moveTo(x-17,y-3);g.lineTo(x-17,y+20);g.lineTo(x+17,y+20);g.lineTo(x+17,y-3);g.moveTo(x-4,y+20);g.lineTo(x-4,y+8);g.lineTo(x+5,y+8);g.lineTo(x+5,y+20);g.stroke()},
    heart:(g,x,y)=>{g.beginPath();g.moveTo(x,y+12);g.bezierCurveTo(x-22,y-4,x-10,y-18,x,y-6);g.bezierCurveTo(x+10,y-18,x+22,y-4,x,y+12);g.stroke()},
    sun:(g,x,y)=>{g.beginPath();g.arc(x,y,8,0,7);g.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(x+Math.cos(a)*12,y+Math.sin(a)*12);g.lineTo(x+Math.cos(a)*17,y+Math.sin(a)*17);g.stroke()}g.beginPath();g.moveTo(x-30,y+30);g.lineTo(x-12,y+14);g.lineTo(x,y+24);g.lineTo(x+14,y+10);g.lineTo(x+32,y+30);g.stroke()}};
  const paper=(o)=>cv(160,Math.round(160*o.r),(g,w,h)=>{g.fillStyle=o.bg;g.fillRect(0,0,w,h);if(o.lined){g.strokeStyle="rgba(110,140,180,.28)";g.lineWidth=1;for(let y=26;y<h;y+=17){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}}
    o.old?ageP(g,w,h):speck(g,w,h,600,["#000","#fff"],.05,1);
    g.fillStyle=ink(o.old);g.strokeStyle=ink(o.old);g.lineWidth=1.8;g.lineCap=g.lineJoin="round";g.textAlign="center";g.textBaseline="middle";
    if(o.sk)SK[o.sk](g,w/2+(o.skx||0),h*(o.sky||.38));
    if(o.t){g.direction=o.en?"ltr":"rtl";g.font=o.en?`600 ${o.fs||30}px Caveat, cursive`:`${o.fs||26}px "Aref Ruqaa", serif`;o.t.split("\n").forEach((l,i,a)=>g.fillText(l,w/2,h*(o.ty||.5)+(i-(a.length-1)/2)*(o.fs||26)*1.15))}
    if(o.fold)fold(g,w,h,22)});
  const ticket=(o)=>cv(220,96,(g,w,h)=>{g.fillStyle=o.bg;g.fillRect(0,0,w,h);ageP(g,w,h);g.save();g.globalCompositeOperation="destination-out";for(const x of[0,w])g.beginPath(),g.arc(x,h/2,10,0,7),g.fill();g.restore();
    g.strokeStyle="rgba(90,50,30,.5)";g.setLineDash([3,4]);g.beginPath();g.moveTo(w*.72,6);g.lineTo(w*.72,h-6);g.stroke();g.setLineDash([]);g.fillStyle=o.ink;g.textBaseline="middle";g.textAlign="center";
    g.font='500 11px "IBM Plex Mono", monospace';g.fillText(o.top,w*.36,20);g.font='700 22px "Playfair Display", serif';g.fillText(o.mid,w*.36,h/2+2);g.font='500 10px "IBM Plex Mono", monospace';g.fillText(o.bot,w*.36,h-18);g.save();g.translate(w*.86,h/2);g.rotate(-Math.PI/2);g.font='500 11px "IBM Plex Mono", monospace';g.fillText(o.stub,0,0);g.restore()});
export const PHD=[(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,"#f4b183");s.addColorStop(.45,"#f6d2a8");s.addColorStop(.55,"#5d7fa3");s.addColorStop(1,"#22344d");g.fillStyle=s;g.fillRect(0,0,w,h);g.fillStyle="#fff1d0";g.beginPath();g.arc(w*.6,h*.47,12,0,7);g.fill();g.fillStyle="#1b1410";g.beginPath();g.arc(w*.3,h*.68,5,0,7);g.arc(w*.38,h*.69,5,0,7);g.fill();g.fillRect(w*.27,h*.72,7,20);g.fillRect(w*.355,h*.73,7,19)},
    (g,w,h)=>{g.fillStyle="#1d130d";g.fillRect(0,0,w,h);for(let i=0;i<22;i++){g.fillStyle=`rgba(255,${170+Math.random()*70},${80+Math.random()*80},${.35+Math.random()*.4})`;g.beginPath();g.arc(Math.random()*w,Math.random()*h,6+Math.random()*16,0,7);g.fill()}},
    (g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,"#c9d9e6");s.addColorStop(1,"#f0e6d6");g.fillStyle=s;g.fillRect(0,0,w,h);for(const[c,y]of[["#8aa0b8",.55],["#5f7690",.68],["#3c4f63",.82]]){g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=10)g.lineTo(x,h*y-Math.sin(x*.05+y*9)*12);g.lineTo(w,h);g.fill()}},
    (g,w,h)=>{g.fillStyle="#e8d6bd";g.fillRect(0,0,w,h);g.fillStyle="#c49a6c";g.fillRect(0,h*.62,w,h);g.fillStyle="#f6efe4";g.beginPath();g.ellipse(w*.5,h*.62,30,9,0,0,7);g.fill();g.fillStyle="#6b3e22";g.beginPath();g.ellipse(w*.5,h*.6,22,6,0,0,7);g.fill();g.fillStyle="rgba(255,245,225,.6)";g.fillRect(w*.7,0,w*.3,h*.6)}];
  const pola=(i,cap,old)=>cv(160,190,(g,w,h)=>{g.fillStyle=old?"#efe6d2":"#faf8f3";g.fillRect(0,0,w,h);g.save();g.translate(10,10);g.beginPath();g.rect(0,0,140,140);g.clip();g.filter="blur(1.5px)";PHD[i](g,140,140);g.filter="none";if(old){g.fillStyle="rgba(200,150,80,.22)";g.fillRect(0,0,140,140)}g.restore();old&&ageP(g,w,h);
    g.fillStyle=ink(old);g.textAlign="center";g.textBaseline="middle";const en=/^[A-Za-z0-9 .'’]+$/.test(cap);g.direction=en?"ltr":"rtl";g.font=en?"600 24px Caveat, cursive":'20px "Aref Ruqaa", serif';g.fillText(cap,w/2,170)});

export interface Example { k:number; w:number; h:number; x:number; y:number; rz:number; c:HTMLCanvasElement; hold:"pin"|"tape"; pc:string }

/** Draw the example canvases (call after fonts load). Positions are in metres on the wall, like the old meshes. */
export function makeExamples():Example[]{
  const EXS:Example[]=[];
  const pinCols=["#c0392b","#e6b84a","#3f7a8c","#7ea36b","#e8e2d6"];
  const deco=(w,hh,x,y,rz,c,hold)=>{const k=EXS.length;EXS.push({k,w,h:hh,x,y,rz,c,hold:hold=="tape"?"tape":"pin",pc:pinCols[(k*3)%pinCols.length]})};
  const R0=Math.random;Math.random=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();
  try{
  deco(.14,.166,-.665,2.07,.12,pola(0,"البحر ٢٠٢٤",true));
  deco(.12,.105,-.585,1.86,-.17,paper({bg:"#f1e2b0",r:.875,old:true,t:"أتعلّم\nبيانو",fs:24,fold:true}));
  deco(.155,.068,-.655,1.66,.23,ticket({bg:"#e9dcc0",ink:"#5a3424",top:"DAMASCUS → BEIRUT",mid:"Train 07",bot:"14 AUG 2019 · SEAT 12",stub:"No. 0457"}),"tape");
  deco(.122,.145,-.575,1.43,-.05,pola(2,"يوماً ما",false));
  deco(.105,.1,-.67,1.18,.11,paper({bg:"#fbf8f1",r:.95,lined:true,sk:"house",sky:.42,t:"بيتنا",ty:.82,fs:20}),"tape");
  deco(.07,.065,-.44,2.21,.32,paper({bg:"#f6d97a",r:.93,t:"لا تنسى\nتتنفّس",fs:22}));
  deco(.125,.1,.49,2.11,-.1,paper({bg:"#f4ecdc",r:.8,t:"ضحكة أمي",fs:26,fold:true}));
  deco(.132,.157,.575,1.885,.15,pola(1,"ليلة العيد",false));
  deco(.145,.064,.47,1.655,-.19,ticket({bg:"#efd7c4",ink:"#6b2a22",top:"CINEMA · ADMIT ONE",mid:"Row F · 9",bot:"SAT 21:30 · 2021",stub:"№ 118"}),"tape");
  deco(.11,.11,.565,1.42,.06,paper({bg:"#f2d0c8",r:1,sk:"heart",sky:.36,t:"أسافر لحالي",ty:.75,fs:20}));
  deco(.12,.142,.495,1.17,-.13,pola(3,"Sunday mornings",true));
  deco(.1,.12,.605,1.19,.2,paper({bg:"#ece4d0",r:1.2,old:true,lined:true,sk:"sun",sky:.42,fold:true}));
  }finally{Math.random=R0}
  return EXS;
}

/** Size and place of each example without drawing it: [w, h, x, y, rz, tape?] in metres/radians on the wall. */
export const EX_POS=[[.14,.166,-.665,2.07,.12,0],[.12,.105,-.585,1.86,-.17,0],[.155,.068,-.655,1.66,.23,1],[.122,.145,-.575,1.43,-.05,0],[.105,.1,-.67,1.18,.11,1],[.07,.065,-.44,2.21,.32,0],[.125,.1,.49,2.11,-.1,0],[.132,.157,.575,1.885,.15,0],[.145,.064,.47,1.655,-.19,1],[.11,.11,.565,1.42,.06,0],[.12,.142,.495,1.17,-.13,0],[.1,.12,.605,1.19,.2,0]];
const PIN_COLS=["#c0392b","#e6b84a","#3f7a8c","#7ea36b","#e8e2d6"];
export const exMeta=(k:number)=>({w:EX_POS[k][0],h:EX_POS[k][1],hold:EX_POS[k][5]?"tape":"pin",pc:PIN_COLS[(k*3)%5]});

let urls:string[]|null=null;
/** PNG data URLs of the examples for the HTML editor (rebuilt once fonts have loaded). */
export function exURL(k:number){if(!urls)urls=makeExamples().map(e=>e.c.toDataURL("image/png"));return urls[k]}
try{document.fonts.ready.then(()=>{urls=null})}catch(e){}

/** Pairs of examples joined by red twine (by index). */
export const TWINE=[[0,1],[7,9],[6,7]];
