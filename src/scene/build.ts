// @ts-nocheck: long procedural drawing code, typed later. Names were checked by tsc before this line was added.
// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import * as THREE from "three";
import { BufferGeometryUtils } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { on } from "../audio";
import { th } from "../board/themes";
import { YR, fillYears } from "../config";
import { en } from "../i18n/en";
import { t } from "../i18n/index";
import { R, clock } from "./stage";
import { add, board } from "../ui/editor";
import { cur } from "../ui/overlays";

export let scene:any,boardMat:any,frameMat:any;export const G:any={};
export function ctex(w:any,h:any,draw:any,rep?:any):any{const c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"),w,h);const x=new THREE.CanvasTexture(c);x.encoding=THREE.sRGBEncoding;x.anisotropy=8;if(rep){x.wrapS=x.wrapT=THREE.RepeatWrapping;x.repeat.set(rep[0],rep[1])}return x}
export const HT=[];export function htex(w:any,h:any,draw:any):any{const x=ctex(w,h,draw);x._draw=draw;HT.push(x);return x}
export function redrawHT(){for(const x of HT){const c=x.image,g=c.getContext("2d");g.clearRect(0,0,c.width,c.height);x._draw(g,c.width,c.height);x.needsUpdate=true}}
export { speck } from "../board/paint";
import { speck } from "../board/paint";
import { ageP, PHD } from "../board/examples";
export function glowTex(c1:any,c2:any):any{return ctex(128,128,(g)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,c1);r.addColorStop(.25,c2);r.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=r;g.fillRect(0,0,128,128)})}
export function mk(geo:any,mat:any,p?:any,sh=true):any{const m=new THREE.Mesh(geo,mat);if(p)m.position.set(...p);m.castShadow=sh;m.receiveShadow=true;scene.add(m);return m}
export const MATS=[];export function std(o:any):any{const m=new THREE.MeshStandardMaterial(Object.assign({roughness:.85,metalness:0},o));MATS.push(m);return m}
export function build(R:any){
  scene=new THREE.Scene();scene.background=new THREE.Color("#07050a");scene.fog=new THREE.Fog("#0a0706",6,12);
  /* textures */
  const plaster=ctex(512,512,(g,w,h)=>{g.fillStyle="#b9a48f";g.fillRect(0,0,w,h);speck(g,w,h,900,["#cdb9a3","#a8927d","#c2ad97"],.12,60);speck(g,w,h,30000,["#8f7a66","#d8c6b2"],.16,1.2)},[3,2]);
  const wood=ctex(1024,1024,(g,w,h)=>{const ph=128;for(let y=0;y<h;y+=ph){let x=-Math.random()*400;while(x<w){const len=300+Math.random()*400,l=40+Math.random()*14;g.fillStyle=`hsl(${26+Math.random()*6},${40+Math.random()*10}%,${l*.55}%)`;g.fillRect(x,y,len,ph);
      for(let k=0;k<26;k++){g.strokeStyle=`rgba(${Math.random()<.5?"30,15,5":"255,220,180"},${.04+Math.random()*.06})`;g.lineWidth=1+Math.random()*2;g.beginPath();const yy=y+Math.random()*ph;g.moveTo(x,yy);for(let s=0;s<len;s+=20)g.lineTo(x+s,yy+Math.sin(s*.02+k)*3);g.stroke()}
      g.fillStyle="rgba(10,5,2,.6)";g.fillRect(x,y,2,ph);x+=len}g.fillStyle="rgba(10,5,2,.7)";g.fillRect(0,y,w,2)}},[2.5,2.5]);
  const deskT=ctex(1024,256,(g,w,h)=>{g.fillStyle="#7a5434";g.fillRect(0,0,w,h);for(let k=0;k<160;k++){g.strokeStyle=`rgba(${Math.random()<.5?"40,20,8":"240,200,150"},${.05+Math.random()*.07})`;g.lineWidth=1+Math.random()*2;g.beginPath();const yy=Math.random()*h;g.moveTo(0,yy);for(let s=0;s<w;s+=16)g.lineTo(s,yy+Math.sin(s*.01+k)*4);g.stroke()}});
  const rugT=ctex(512,512,(g,w,h)=>{g.fillStyle="#d9cdb8";g.fillRect(0,0,w,h);for(let y=0;y<h;y+=4){g.fillStyle=`rgba(120,100,80,${.05+Math.random()*.05})`;g.fillRect(0,y,w,1)}g.strokeStyle="#a98e74";g.lineWidth=10;g.strokeRect(30,30,w-60,h-60);g.lineWidth=3;g.strokeRect(52,52,w-104,h-104);speck(g,w,h,20000,["#bfb09a","#efe6d6"],.25,1.4)});
  const sky=ctex(512,640,(g,w,h)=>{let gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,"#050a1c");gr.addColorStop(.6,"#15214a");gr.addColorStop(.9,"#3b3152");gr.addColorStop(1,"#1a1420");g.fillStyle=gr;g.fillRect(0,0,w,h);
    for(let i=0;i<140;i++){g.fillStyle=`rgba(255,255,255,${Math.random()*.7})`;g.fillRect(Math.random()*w,Math.random()*h*.6,1.4,1.4)}
    const m=g.createRadialGradient(360,140,0,360,140,120);m.addColorStop(0,"#fff9e8");m.addColorStop(.18,"#fff2cc");m.addColorStop(.22,"rgba(255,240,200,.35)");m.addColorStop(1,"rgba(255,240,200,0)");g.fillStyle=m;g.fillRect(0,0,w,h);
    for(let i=0;i<90;i++){const x=Math.random()*w,y=h*.78+Math.random()*h*.2;g.fillStyle=`rgba(${255},${170+Math.random()*60},${90+Math.random()*60},${.4+Math.random()*.6})`;g.fillRect(x,y,1.5+Math.random()*2,1.5)}});
  const curT=ctex(256,512,(g,w,h)=>{for(let x=0;x<w;x++){const v=.35+.25*Math.sin(x*.12)+.1*Math.sin(x*.47);g.fillStyle=`rgba(245,232,212,${v})`;g.fillRect(x,0,1,h)}});
  /* wall clock shows the real time; redrawn every 30s from stage.ts */
  const clockDraw=(g)=>{const d=new Date(),mi=d.getMinutes()+d.getSeconds()/60;g.clearRect(0,0,256,256);g.fillStyle="#f3ead8";g.beginPath();g.arc(128,128,124,0,7);g.fill();g.fillStyle="#2b1e15";for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.fillRect(128+Math.sin(a)*104-2,128-Math.cos(a)*104-7,4,14)}
    const hand=(a,l,wd)=>{g.save();g.translate(128,128);g.rotate(a);g.fillRect(-wd/2,-l,wd,l+14);g.restore()};hand((d.getHours()%12+mi/60)/12*Math.PI*2,58,7);hand(mi/60*Math.PI*2,90,4);g.beginPath();g.arc(128,128,7,0,7);g.fill()};
  const clockT=ctex(256,256,clockDraw);G.tickClock=()=>{clockDraw(clockT.image.getContext("2d"));clockT.needsUpdate=true};
  const envT=ctex(512,360,(g,w,h)=>{g.fillStyle="#efe3c8";g.fillRect(0,0,w,h);speck(g,w,h,8000,["#d8c7a4","#fbf4e2"],.3,1.3);g.strokeStyle="rgba(120,90,50,.35)";g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.lineTo(w/2,h*.58);g.lineTo(w,0);g.stroke();const r=g.createRadialGradient(w/2-8,h*.58-8,2,w/2,h*.58,40);r.addColorStop(0,"#d0574a");r.addColorStop(.6,"#9a2a22");r.addColorStop(1,"#6a1712");g.fillStyle=r;g.beginPath();g.arc(w/2,h*.58,38,0,7);g.fill()});
  G.warm=glowTex("rgba(255,245,220,1)","rgba(255,190,110,.55)");G.flameT=ctex(64,128,(g)=>{const r=g.createRadialGradient(32,92,2,32,80,60);r.addColorStop(0,"rgba(255,255,255,1)");r.addColorStop(.25,"rgba(255,230,160,1)");r.addColorStop(.6,"rgba(255,150,50,.8)");r.addColorStop(1,"rgba(255,100,20,0)");g.fillStyle=r;g.beginPath();g.moveTo(32,4);g.bezierCurveTo(60,60,58,120,32,122);g.bezierCurveTo(6,120,4,60,32,4);g.fill()});
  /* room shell */
  const W2=2.1,D=2,H=2.7;
  const wallM=std({map:plaster,bumpMap:plaster,bumpScale:.0025,color:"#e8dccb",roughness:.95});
  const floor=mk(new THREE.PlaneGeometry(4.2,4),std({map:wood,bumpMap:wood,bumpScale:.0015,roughness:.5,color:"#c9a27e"}),[0,0,0],false);floor.rotation.x=-Math.PI/2;
  const ceil=mk(new THREE.PlaneGeometry(4.2,4),std({color:"#2a201a"}),[0,H,0],false);ceil.rotation.x=Math.PI/2;
  mk(new THREE.PlaneGeometry(4.2,H),wallM,[0,H/2,-D],false);
  const lw=mk(new THREE.PlaneGeometry(4,H),wallM,[-W2,H/2,0],false);lw.rotation.y=Math.PI/2;
  const rw=mk(new THREE.PlaneGeometry(4,H),wallM,[W2,H/2,0],false);rw.rotation.y=-Math.PI/2;
  const bb=std({color:"#e9e0d2",roughness:.6});
  mk(new THREE.BoxGeometry(4.2,.1,.02),bb,[0,.05,-D+.01]);mk(new THREE.BoxGeometry(.02,.1,4),bb,[-W2+.01,.05,0]);mk(new THREE.BoxGeometry(.02,.1,4),bb,[W2-.01,.05,0]);
  const rugW=ctex(1024,1024,(g,w,h)=>{const cx=w/2,cy=h/2;g.fillStyle="#c9ab82";g.fillRect(0,0,w,h);
    const tones=["#c8a77c","#b8946a","#d8bf98","#a98660","#cfb38a"];let k=0;
    for(let r=500;r>6;r-=13,k++){const base=(r>430&&r<470)||(r>250&&r<275)?"#ece2cf":tones[k%tones.length];g.strokeStyle=base;g.lineWidth=12;g.beginPath();g.arc(cx,cy,r,0,7);g.stroke();
      g.lineWidth=2.2;for(let a=0;a<Math.PI*2;a+=9/r){const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r,d=(Math.floor(a*r/9)%2?1:-1);g.strokeStyle=`rgba(${d>0?"255,240,215":"70,45,25"},.28)`;g.beginPath();g.moveTo(x-Math.cos(a+d)*4,y-Math.sin(a+d)*4);g.lineTo(x+Math.cos(a+d)*4,y+Math.sin(a+d)*4);g.stroke()}}
    speck(g,w,h,30000,["#7a5a38","#f0e2c8"],.18,1.3)});
  const rug=mk(new THREE.CylinderGeometry(1.02,1.03,.012,120),[std({color:"#a88763",roughness:1}),std({map:rugW,bumpMap:rugW,bumpScale:.006,roughness:1}),std({color:"#8a6c4c"})],[0,.006,-1.18],false);rug.rotation.y=.4;
  /* desk */
  const dM=std({map:deskT,roughness:.5,color:"#d2b08c"});
  mk(new THREE.BoxGeometry(1.7,.04,.62),dM,[0,.75,-1.68]);
  for(const x of[-.8,.8])for(const z of[-1.94,-1.42])mk(new THREE.BoxGeometry(.04,.73,.04),dM,[x,.365,z]);
  mk(new THREE.BoxGeometry(.42,.72,.54),dM,[.58,.37,-1.69]);
  for(let i=0;i<3;i++){const y=.135+i*.235;mk(new THREE.BoxGeometry(.39,.215,.014),std({map:deskT,color:"#c9a27e",roughness:.55}),[.58,y,-1.415]);mk(new THREE.SphereGeometry(.011,12,10),std({color:"#c9a45a",metalness:.9,roughness:.3}),[.58,y+.04,-1.402]);mk(new THREE.BoxGeometry(.06,.008,.01),std({color:"#c9a45a",metalness:.9,roughness:.3}),[.58,y+.04,-1.404],false)}
  /* lamp */
  const brass=std({color:"#b8935a",metalness:.85,roughness:.32});
  mk(new THREE.CylinderGeometry(.075,.085,.025,32),brass,[.58,.782,-1.84]);
  const a1=mk(new THREE.CylinderGeometry(.008,.008,.42,12),brass,[.56,.98,-1.84]);a1.rotation.z=.18;
  const a2=mk(new THREE.CylinderGeometry(.008,.008,.3,12),brass,[.44,1.24,-1.8]);a2.rotation.z=1.05;
  const shade=mk(new THREE.CylinderGeometry(.045,.11,.15,32,1,true),std({color:"#2c3a2e",metalness:.4,roughness:.45,side:THREE.DoubleSide}),[.3,1.2,-1.76]);shade.rotation.z=-.75;shade.rotation.x=.25;
  G.bulb=mk(new THREE.SphereGeometry(.03,16,16),new THREE.MeshBasicMaterial({color:"#3a2c20"}),[.27,1.17,-1.75],false);
  G.bulbGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:G.warm,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:0}));G.bulbGlow.scale.set(.5,.5,1);G.bulbGlow.position.set(.26,1.16,-1.74);scene.add(G.bulbGlow);
  G.spot=new THREE.SpotLight("#ffc890",0,7,.95,.75,1.6);G.spot.position.set(.27,1.17,-1.72);G.spot.target.position.set(-.08,1.2,-2);scene.add(G.spot,G.spot.target);
  G.spot.castShadow=true;G.spot.shadow.mapSize.set(2048,2048);G.spot.shadow.bias=-.0006;G.spot.shadow.radius=4;
  G.fill=new THREE.PointLight("#ffb878",0,5,2);G.fill.position.set(.2,1.0,-1.55);scene.add(G.fill);
  G.amb=new THREE.HemisphereLight("#5a4a5a","#1a120c",.06);scene.add(G.amb);
  {const inner=mk(new THREE.CylinderGeometry(.043,.106,.145,32,1,true),new THREE.MeshBasicMaterial({color:"#3a2a1c",side:THREE.BackSide}),[.3,1.2,-1.76],false);inner.rotation.copy(shade.rotation);G.inner=inner.material;
   for(const p of[[.58,.79,-1.84],[.52,1.19,-1.82],[.37,1.24,-1.79]])mk(new THREE.SphereGeometry(.014,16,12),brass,p);}
  /* board: natural cork panel with the user's board pinned on it */
  const corkT=ctex(512,512,(g,w,h)=>{g.fillStyle="#b08259";g.fillRect(0,0,w,h);speck(g,w,h,26000,["#8a6038","#c99d6c","#6f4a2a","#d8b080"],.55,2.2)},[2,2]);
  const oak=ctex(512,128,(g,w,h)=>{g.fillStyle="#8b5e3a";g.fillRect(0,0,w,h);for(let k=0;k<60;k++){g.strokeStyle=`rgba(${Math.random()<.5?"40,20,8":"240,200,150"},${.06+Math.random()*.08})`;g.lineWidth=1+Math.random()*2;g.beginPath();const yy=Math.random()*h;g.moveTo(0,yy);for(let s=0;s<w;s+=12)g.lineTo(s,yy+Math.sin(s*.015+k)*3);g.stroke()}});
  const BX=-.05,BY=1.66,CW=1.44,CH=1.26;
  const cork=mk(new THREE.BoxGeometry(CW,CH,.025),std({map:corkT,bumpMap:corkT,bumpScale:.004,roughness:1}),[BX,BY,-1.984]);cork.userData.hs="board";
  const om2=std({map:oak,color:"#d9b48a",roughness:.55});
  for(const[w,hh,x,y]of[[CW+.08,.045,BX,BY+CH/2+.02],[CW+.08,.045,BX,BY-CH/2-.02],[.045,CH,BX-CW/2-.02,BY],[.045,CH,BX+CW/2+.02,BY]])mk(new THREE.BoxGeometry(w,hh,.04),om2,[x,y,-1.978]);
  frameMat=std({color:th().fr,roughness:.7});
  const fr=mk(new THREE.BoxGeometry(.87,1.15,.006),frameMat,[BX,BY,-1.969]);
  boardMat=std({roughness:.92,color:"#ffffff"});
  G.board=mk(new THREE.PlaneGeometry(.84,1.12),boardMat,[BX,BY,-1.965],false);G.board.userData.hs="board";fr.userData.hs="board";
  /* what is pinned on the cork (examples + the visitor's things): one transparent layer just in front of the board; its texture comes from corkLayer() */
  G.corkLay=mk(new THREE.PlaneGeometry(CW,CH),std({transparent:true,depthWrite:false,roughness:.9}),[BX,BY,-1.9625],false);G.corkLay.visible=false;G.corkLay.userData.hs="board";
  /* soft glow behind the board */
  G.halo=new THREE.Mesh(new THREE.PlaneGeometry(2.3,2),new THREE.MeshBasicMaterial({map:glowTex("rgba(255,214,160,.9)","rgba(255,180,110,.35)"),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));G.halo.position.set(BX,BY+.05,-1.995);scene.add(G.halo);
  /* wall shelf to the left of the board */
  {const sx=-1.12,sy=1.4;mk(new THREE.BoxGeometry(.44,.026,.15),om2,[sx,sy,-1.925]);for(const dx of[-.15,.15])mk(new THREE.BoxGeometry(.02,.09,.1),std({color:"#2a1d15",metalness:.5,roughness:.5}),[sx+dx,sy-.055,-1.95]);
   mk(new THREE.BoxGeometry(.032,.21,.14),std({color:"#5b6f86",roughness:.8}),[sx-.17,sy+.118,-1.93]);
   const lb=mk(new THREE.BoxGeometry(.028,.19,.13),std({color:"#c9a58a",roughness:.8}),[sx-.135,sy+.105,-1.93]);lb.rotation.z=-.32;
   mk(new THREE.CylinderGeometry(.038,.03,.065,24),std({color:"#b5653d",roughness:.85}),[sx+.03,sy+.045,-1.93]);
   for(let i=0;i<9;i++){const a=i/9*Math.PI*2,lf=mk(new THREE.SphereGeometry(1,10,8),std({color:i%2?"#4f7a4a":"#6a9461",roughness:.7}),[sx+.03+Math.cos(a)*.014,sy+.11,-1.93+Math.sin(a)*.014]);lf.scale.set(.011,.05,.006);lf.rotation.set(Math.sin(a)*.35,a,Math.cos(a)*.35)}
   mk(new THREE.CylinderGeometry(.025,.032,.012,20),brass,[sx+.15,sy+.019,-1.93]);mk(new THREE.CylinderGeometry(.007,.009,.08,12),brass,[sx+.15,sy+.065,-1.93]);mk(new THREE.CylinderGeometry(.012,.012,.055,16),std({color:"#efe4cf"}),[sx+.15,sy+.13,-1.93])}
  /* framed quote to the right of the board */
  {const qT=ctex(256,320,(g,w,h)=>{g.fillStyle="#f4ecdd";g.fillRect(0,0,w,h);speck(g,w,h,3000,["#d8c7a4","#fff"],.2,1);g.fillStyle="#3b2a1e";g.textAlign="center";g.direction="rtl";g.font='700 34px "Aref Ruqaa", serif';g.fillText("كل حلم",w/2,h*.42);g.fillText("بيبلّش بخطوة",w/2,h*.56);g.direction="ltr";g.font='italic 15px "Playfair Display", serif';g.fillStyle="#8a6a4e";g.fillText("begin where you are",w/2,h*.74)});
   mk(new THREE.BoxGeometry(.27,.34,.022),std({color:"#3a2618",roughness:.5}),[1.02,1.62,-1.988]);mk(new THREE.PlaneGeometry(.23,.3),std({map:qT,roughness:.9}),[1.02,1.62,-1.976],false)}
  /* desk life: open notebook, pen, mug, pencil holder */
  try{const pg=(doodle)=>htex(200,270,(g,w,h)=>{g.fillStyle="#f8f2e6";g.fillRect(0,0,w,h);g.strokeStyle="rgba(120,150,190,.35)";g.lineWidth=1;for(let y=30;y<h;y+=16){g.beginPath();g.moveTo(10,y);g.lineTo(w-10,y);g.stroke()}
     g.fillStyle=g.strokeStyle="rgba(40,32,28,.85)";g.lineWidth=1.6;g.lineCap="round";g.textBaseline="alphabetic";
     if(!doodle){g.direction="rtl";g.textAlign="right";g.font='17px "Aref Ruqaa", serif';[fillYears("بدي بـ {NA}…"),"- أزور البحر مع أهلي","- أتعلّم قول «لأ»","- أكتب كل يوم ولو سطر","- أرجع أرسم"].forEach((l,i)=>g.fillText(l,w-14,44+i*32-i%2));
       g.beginPath();g.moveTo(40,206);g.lineTo(150,202);g.stroke();g.font='15px "Aref Ruqaa", serif';g.fillText("أنام بكير؟ :)",w-18,204);g.beginPath();g.moveTo(w-110,198);g.lineTo(w-20,198);g.stroke()}
     else{g.beginPath();for(let i=0;i<10;i++){const rr=i%2?11:26,a=i*Math.PI/5-Math.PI/2;g.lineTo(58+Math.cos(a)*rr,72+Math.sin(a)*rr)}g.closePath();g.stroke();
       g.beginPath();g.moveTo(140,165);g.bezierCurveTo(140,145,170,145,170,165);g.bezierCurveTo(170,185,140,198,140,208);g.bezierCurveTo(140,198,110,185,110,165);g.bezierCurveTo(110,145,140,145,140,165);g.stroke();
       g.beginPath();g.moveTo(24,238);for(let x=24;x<176;x+=8)g.lineTo(x,234+Math.sin(x*.2)*4);g.stroke();g.textAlign="center";g.font="600 28px Caveat, cursive";g.fillText(String(YR.N),132,82);g.font="600 18px Caveat, cursive";g.fillText("be gentle",60,130)}});
   const nb=new THREE.Group();nb.position.set(.42,.772,-1.57);nb.rotation.y=-.34;scene.add(nb);
   const cov=new THREE.Mesh(new THREE.BoxGeometry(.42,.006,.285),std({color:"#5a3326",roughness:.6}));cov.receiveShadow=cov.castShadow=true;nb.add(cov);
   for(const s of[-1,1]){const pgm=new THREE.Mesh(new THREE.BoxGeometry(.2,.012,.27),[std({color:"#efe6d4"}),std({color:"#efe6d4"}),std({map:pg(s>0),roughness:.95}),std({color:"#efe6d4"}),std({color:"#efe6d4"}),std({color:"#efe6d4"})]);pgm.position.set(s*.101,.009,0);pgm.rotation.z=-s*.05;pgm.receiveShadow=pgm.castShadow=true;nb.add(pgm)}
   const pen=new THREE.Group();pen.position.set(.47,.792,-1.535);pen.rotation.set(.02,2.35,Math.PI/2+.03);scene.add(pen);
   const pb=new THREE.Mesh(new THREE.CylinderGeometry(.005,.005,.14,12),std({color:"#1c1c1c",roughness:.3,metalness:.3}));pb.castShadow=true;pen.add(pb);const pt=new THREE.Mesh(new THREE.ConeGeometry(.005,.018,12),brass);pt.position.y=-.079;pt.rotation.x=Math.PI;pen.add(pt);
   const mx=-.36,mz=-1.46;mk(new THREE.CylinderGeometry(.056,.056,.008,32),std({map:deskT,color:"#a87a52",roughness:.6}),[mx+.006,.774,mz-.004]);mk(new THREE.CylinderGeometry(.042,.038,.095,36,1,true),std({color:"#efe7da",roughness:.25,side:THREE.DoubleSide}),[mx,.8255,mz]);mk(new THREE.CircleGeometry(.038,32),std({color:"#efe7da"}),[mx,.779,mz]).rotation.x=-Math.PI/2;
   mk(new THREE.CircleGeometry(.039,32),std({color:"#3b2214",roughness:.15}),[mx,.858,mz],false).rotation.x=-Math.PI/2;
   const hd=mk(new THREE.TorusGeometry(.024,.0065,10,24,Math.PI*1.25),std({color:"#efe7da",roughness:.25}),[mx+.045,.828,mz]);hd.rotation.set(0,0,-Math.PI*.62);hd.parent.remove(hd);{const hg=new THREE.Group();hg.position.set(mx,0,mz);hg.rotation.y=-.9;scene.add(hg);hd.position.set(.045,.828,0);hg.add(hd)}
   G.steam=[];const stT=glowTex("rgba(255,255,255,.5)","rgba(255,255,255,.15)");for(let i=0;i<3;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:stT,transparent:true,depthWrite:false,opacity:0}));s.position.set(mx,.88,mz);scene.add(s);G.steam.push({s,o:i/3})}
   const hx=-.72,hz=-1.86;mk(new THREE.CylinderGeometry(.036,.036,.1,24),std({map:deskT,color:"#b98a5e",roughness:.6}),[hx,.82,hz]);
   [["#e2b84a",.04,-.01,.12],["#d9cbb3",-.02,.015,-.1],["#5b6f86",.0,-.02,.05]].forEach(([c,dx,dz,tl])=>{const p=new THREE.Group();p.position.set(hx+dx,.88,hz+dz);p.rotation.set(tl*.7,0,tl);scene.add(p);const b=new THREE.Mesh(new THREE.CylinderGeometry(.0045,.0045,.16,6),std({color:c,roughness:.6}));b.castShadow=true;p.add(b);const tip=new THREE.Mesh(new THREE.ConeGeometry(.0045,.014,6),std({color:"#e8cfa8"}));tip.position.y=.087;p.add(tip)})}catch(e){console.error(e)}
  /* traces of a person: loose pages, a half-open letter, a postcard, a coffee ring, a framed photo, a small gift */
  try{const flat=(w,d,tex,x,y,z,ry,opts={})=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshStandardMaterial(Object.assign({map:tex,roughness:.95,transparent:!!opts.tr,alphaTest:opts.tr?0:.5,depthWrite:!opts.tr},opts.m||{})));MATS.push(m.material);m.rotation.set(-Math.PI/2,0,ry);m.position.set(x,y,z);m.receiveShadow=true;m.castShadow=!opts.tr;scene.add(m);return m};
   const letterT=(lines)=>htex(170,220,(g,w,h)=>{g.fillStyle="#f6efe1";g.fillRect(0,0,w,h);speck(g,w,h,800,["#c9b89a","#fff"],.15,1);g.fillStyle="rgba(42,48,92,.82)";g.direction="rtl";g.textAlign="right";g.font='16px "Aref Ruqaa", serif';lines.forEach((l,i)=>g.fillText(l,w-14,30+i*24));for(let i=lines.length;i<8;i++){let x=w-14,y=30+i*24;g.strokeStyle="rgba(42,48,92,.6)";g.lineWidth=1.3;g.beginPath();g.moveTo(x,y-4);while(x>20+Math.random()*30){x-=5+Math.random()*7;g.quadraticCurveTo(x+2,y-8-Math.random()*3,x,y-4+(Math.random()-.5)*2)}g.stroke()}g.strokeStyle="rgba(120,100,70,.18)";g.lineWidth=1;g.beginPath();g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke()});
   flat(.17,.22,letterT(["حبيبتي،","اشتقتلك كتير…"]),.14,.7707,-1.63,-.42);
   const lt=new THREE.Group();lt.position.set(-.07,.7712,-1.67);lt.rotation.y=.58;scene.add(lt);
   const lp1=new THREE.Mesh(new THREE.PlaneGeometry(.15,.1),std({map:letterT(["عزيزي أنا،","إذا عم تقرا هالرسالة…"]),roughness:.95}));lp1.rotation.x=-Math.PI/2;lp1.position.z=.05;lp1.receiveShadow=lp1.castShadow=true;lt.add(lp1);
   const hinge=new THREE.Group();lt.add(hinge);hinge.rotation.x=-.55;const lp2=new THREE.Mesh(new THREE.PlaneGeometry(.15,.1),std({color:"#efe6d2",roughness:.95,side:THREE.DoubleSide}));lp2.rotation.x=-Math.PI/2;lp2.position.z=-.05;lp2.castShadow=true;hinge.add(lp2);
   const pcT=htex(210,140,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,"#e9c99a");s.addColorStop(.55,"#d9a878");s.addColorStop(.56,"#7a8c8a");s.addColorStop(1,"#4c5e60");g.fillStyle=s;g.fillRect(0,0,w,h);g.fillStyle="rgba(60,40,30,.75)";g.fillRect(0,h*.4,w*.35,h*.16);for(let x=0;x<w*.35;x+=14)g.fillRect(x,h*.3-((x*7)%20),10,h*.12+((x*7)%20));g.fillStyle="rgba(255,240,210,.25)";g.fillRect(0,0,w,h);
     g.fillStyle="#f4ecdc";g.fillRect(w-46,8,38,46);g.fillStyle="#b0473a";g.fillRect(w-42,12,30,38);g.fillStyle="#f4ecdc";g.font='600 26px Caveat, cursive';g.textAlign="left";g.fillText("Greetings from",12,h-34);g.font='700 30px "Playfair Display", serif';g.fillText("the sea",12,h-10);ageP(g,w,h)});
   flat(.14,.094,pcT,-.17,.7718,-1.62,.5);
   const ringT=ctex(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle="rgba(70,35,12,.22)";g.lineWidth=5;g.beginPath();g.arc(64,64,52,.3,5.9);g.stroke();g.lineWidth=2;g.strokeStyle="rgba(70,35,12,.14)";g.beginPath();g.arc(66,62,48,1,6.6);g.stroke()});
   flat(.1,.1,ringT,-.2,.7704,-1.43,0,{tr:1});
   const fp=new THREE.Group();fp.position.set(.17,.77,-1.9);fp.rotation.set(0,-.3,0);scene.add(fp);
   const fb=new THREE.Mesh(new THREE.BoxGeometry(.1,.13,.012),std({color:"#6b4a30",roughness:.45}));fb.position.set(0,.064,0);fb.rotation.x=-.14;fb.castShadow=fb.receiveShadow=true;fp.add(fb);
   const famT=htex(120,150,(g,w,h)=>{g.filter="blur(1.2px)";PHD[0](g,w,h);g.filter="none";g.fillStyle="#1b1410";g.beginPath();g.arc(w*.62,h*.6,6,0,7);g.fill();g.fillRect(w*.59,h*.64,8,24);g.fillStyle="rgba(255,220,170,.18)";g.fillRect(0,0,w,h)});
   const fph=new THREE.Mesh(new THREE.PlaneGeometry(.08,.105),std({map:famT,roughness:.3}));fph.position.set(0,.064,.0065);fph.rotation.x=-.14;fp.add(fph);
   const gx=-.5,gz=-1.9;const kraft=std({color:"#b38a5f",roughness:.9});const gb=mk(new THREE.BoxGeometry(.075,.06,.075),kraft,[gx,.8,gz]);gb.rotation.y=.4;
   const tw=std({color:"#e9dfc9",roughness:1});for(const r of[0,Math.PI/2]){const t=new THREE.Mesh(new THREE.BoxGeometry(.078,.062,.006),tw);t.rotation.y=r;gb.add(t)}
   const tagT=htex(80,48,(g,w,h)=>{g.fillStyle="#f4ecdc";g.fillRect(0,0,w,h);g.fillStyle="#5a3424";g.textAlign="center";g.textBaseline="middle";g.direction="rtl";g.font='22px "Aref Ruqaa", serif';g.fillText("لإلك",w/2,h/2+2)});
   const tg=new THREE.Mesh(new THREE.PlaneGeometry(.034,.02),std({map:tagT,side:THREE.DoubleSide}));tg.position.set(.03,.0,.041);tg.rotation.set(0,.1,.35);gb.add(tg)}catch(e){console.error(e)}
  /* armchair in the corner */
  try{const fab=ctex(256,256,(g,w,h)=>{g.fillStyle="#d8c9b2";g.fillRect(0,0,w,h);for(let y=0;y<h;y+=3){g.fillStyle=`rgba(90,70,50,${.08+Math.random()*.06})`;g.fillRect(0,y,w,1)}for(let x=0;x<w;x+=3){g.fillStyle=`rgba(255,250,240,${.05+Math.random()*.05})`;g.fillRect(x,0,1,h)}},[3,3]);
   const fm2=std({map:fab,bumpMap:fab,bumpScale:.003,roughness:1}),wd=std({map:oak,color:"#c9a27e",roughness:.5});
   const ch=new THREE.Group();ch.position.set(-1.5,0,-.78);ch.rotation.y=1.02;scene.add(ch);const add=(geo,mat,p,r)=>{const m=new THREE.Mesh(geo,mat);m.position.set(...p);if(r)m.rotation.set(...r);m.castShadow=m.receiveShadow=true;ch.add(m);return m};
   for(const x of[-.3,.3])for(const z of[-.28,.28])add(new THREE.CylinderGeometry(.018,.014,.26,10),wd,[x,.13,z],[z<0?.12:-.06,0,x<0?-.06:.06]);
   add(new THREE.BoxGeometry(.68,.05,.62),wd,[0,.28,0]);add(new THREE.BoxGeometry(.6,.12,.56),fm2,[0,.36,.02]);
   const bk=add(new THREE.BoxGeometry(.6,.5,.13),fm2,[0,.6,-.27],[-.16,0,0]);
   for(const x of[-.33,.33]){add(new THREE.BoxGeometry(.05,.035,.6),wd,[x,.53,0]);add(new THREE.BoxGeometry(.035,.22,.035),wd,[x,.41,.26])}
   const knit=ctex(256,256,(g,w,h)=>{g.fillStyle="#a9583c";g.fillRect(0,0,w,h);for(let y=0;y<h;y+=16)for(let x=0;x<w;x+=16){for(const s of[-1,1]){g.strokeStyle="rgba(60,20,8,.35)";g.lineWidth=5;g.beginPath();g.moveTo(x+8,y+14);g.lineTo(x+8+s*7,y+2);g.stroke();g.strokeStyle="rgba(240,180,150,.28)";g.lineWidth=2;g.beginPath();g.moveTo(x+8,y+12);g.lineTo(x+8+s*6,y+3);g.stroke()}}},[3,4]);
   {const cv=new THREE.CatmullRomCurve3([[.02,.43],[.18,.435],[.29,.48],[.345,.558],[.385,.51],[.405,.32],[.415,.08]].map(([x,y])=>new THREE.Vector3(x,y,0)));
    const bg=new THREE.PlaneGeometry(1,1,18,36),ps=bg.attributes.position,uv=bg.attributes.uv;
    for(let i=0;i<ps.count;i++){const u=uv.getX(i),s=uv.getY(i),P=cv.getPoint(s),Tn=cv.getTangent(s),f=Math.sin(u*17+s*5)*.007*(.3+s)+(s>.7?Math.sin(u*9)*.012*(s-.7)*3:0);ps.setXYZ(i,P.x-Tn.y*f,P.y+Tn.x*f,-.24+u*.47+(s>.75?(s-.75)*.06*Math.sin(u*3):0))}
    bg.computeVertexNormals();const bl=new THREE.Mesh(bg,std({map:knit,bumpMap:knit,bumpScale:.004,roughness:1,side:THREE.DoubleSide}));bl.castShadow=bl.receiveShadow=true;bl.position.y=.006;ch.add(bl)}
   {const pgm=new THREE.SphereGeometry(1,28,18),pp=pgm.attributes.position;for(let i=0;i<pp.count;i++){const x=pp.getX(i),y=pp.getY(i),z=pp.getZ(i);const d=1+Math.sin(x*4+y*3)*.04-(z>0?Math.exp(-(x*x+y*y)*3)*.35*z:0);pp.setXYZ(i,x*d,y*d*(1-Math.abs(x)*.12),z*d)}pgm.computeVertexNormals();
    const pl=add(pgm,std({color:"#efe6d6",roughness:1,map:fab,bumpMap:fab,bumpScale:.003}),[-.14,.56,-.15],[-.38,.42,.26]);pl.scale.set(.17,.145,.065)}
   {const bk2=new THREE.Group();bk2.position.set(-.04,.425,.1);bk2.rotation.set(.04,.55,0);ch.add(bk2);
    const bpg=(a)=>htex(160,220,(g,w,h)=>{g.fillStyle="#f3ead8";g.fillRect(0,0,w,h);g.fillStyle="rgba(50,40,35,.7)";for(let y=22;y<h-16;y+=9){const ww=w-28-(y%45==4?40:Math.random()*8);g.fillRect(a?14:w-14-ww,y,ww,2.2)}});
    const cv2=new THREE.Mesh(new THREE.BoxGeometry(.25,.006,.175),std({color:"#3f5a46",roughness:.7}));cv2.castShadow=cv2.receiveShadow=true;bk2.add(cv2);
    for(const s of[-1,1]){const pg2=new THREE.Mesh(new THREE.BoxGeometry(.118,.016,.168),[std({color:"#ece2cc"}),std({color:"#ece2cc"}),std({map:bpg(s>0),roughness:.95}),std({color:"#ece2cc"}),std({color:"#ece2cc"}),std({color:"#ece2cc"})]);pg2.position.set(s*.06,.011,0);pg2.rotation.z=-s*.09;pg2.castShadow=pg2.receiveShadow=true;bk2.add(pg2)}
    const mark=new THREE.Mesh(new THREE.PlaneGeometry(.022,.13),std({color:"#c86b4c",roughness:.9,side:THREE.DoubleSide}));mark.rotation.set(-Math.PI/2,0,.12);mark.position.set(.05,.021,-.04);bk2.add(mark)}}catch(e){console.error(e)}
  /* floor plant in a clay pot, and a wooden crate with books beside the desk */
  {const px=-1.82,pz=-1.74;mk(new THREE.CylinderGeometry(.15,.11,.3,32),std({color:"#b5653d",roughness:.9}),[px,.15,pz]);mk(new THREE.TorusGeometry(.148,.014,10,32),std({color:"#a85a35",roughness:.9}),[px,.3,pz]).rotation.x=Math.PI/2;mk(new THREE.CircleGeometry(.14,24),std({color:"#3a281c"}),[px,.29,pz],false).rotation.x=-Math.PI/2;
   for(let i=0;i<16;i++){const a=i*2.4,y=.42+i*.04,r=.06+Math.sin(i)*.03;const st=mk(new THREE.CylinderGeometry(.004,.005,y-.28,6),std({color:"#4c5a35"}),[px+Math.cos(a)*r*.5,.28+(y-.28)/2,pz+Math.sin(a)*r*.5],false);
     const lf=mk(new THREE.SphereGeometry(1,12,10),std({color:i%3?"#3f6b3a":"#557f47",roughness:.55}),[px+Math.cos(a)*(r+.06),y,pz+Math.sin(a)*(r+.06)]);lf.scale.set(.05,.085,.01);lf.rotation.set(.5*Math.sin(a),-a,.6*Math.cos(a))}
   const cx2=-1.08,cz2=-1.6;const crT=ctex(256,256,(g,w,h)=>{g.fillStyle="#9a6b42";g.fillRect(0,0,w,h);for(let y=0;y<h;y+=64){g.fillStyle="rgba(30,15,5,.75)";g.fillRect(0,y,w,5);for(let k=0;k<14;k++){g.strokeStyle=`rgba(${Math.random()<.5?"50,25,10":"230,190,140"},.12)`;g.beginPath();const yy=y+8+Math.random()*52;g.moveTo(0,yy);g.lineTo(w,yy+Math.random()*4);g.stroke()}}});
   mk(new THREE.BoxGeometry(.36,.26,.3),std({map:crT,roughness:.75}),[cx2,.13,cz2]).rotation.y=.12;
   [["#7a3b32",.045,.26,.19],["#d7c6a6",.035,.24,.17],["#41566b",.03,.22,.16]].reduce((y,[c,hh,w,d],i)=>{const b=mk(new THREE.BoxGeometry(w,hh,d),std({color:c,roughness:.8}),[cx2+.01*(i-1),y+hh/2,cz2]);b.rotation.y=.12+(i-1)*.12;return y+hh},.26)}

  /* fairy lights */
  G.bulbs=[];const strand=new THREE.CurvePath();
  const pts=[];for(let i=0;i<=40;i++){const x=-2.05+i/40*4.1;pts.push(new THREE.Vector3(x,2.52-.16*(1-((x/2.05)**2)),-1.97))}
  const curve=new THREE.CatmullRomCurve3(pts);mk(new THREE.TubeGeometry(curve,80,.0025,5),new THREE.MeshBasicMaterial({color:"#120b07"}),null,false);
  const bm=new THREE.MeshBasicMaterial({color:"#fff0c8"});
  for(let i=0;i<20;i++){const p=curve.getPoint((i+.5)/20);const b=mk(new THREE.SphereGeometry(.012,8,8),bm.clone(),[p.x,p.y-.02,p.z+.01],false);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:G.warm,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:0}));s.scale.set(.22,.22,1);s.position.copy(b.position);scene.add(s);G.bulbs.push({b,s,ph:Math.random()*6})}
  G.fl=[new THREE.PointLight("#ffbf7a",0,3.2,2),new THREE.PointLight("#ffbf7a",0,3.2,2)];G.fl[0].position.set(-1.1,2.3,-1.7);G.fl[1].position.set(1.1,2.3,-1.7);scene.add(...G.fl);
  /* candle */
  const cx=-.55,cz=-1.6;
  mk(new THREE.CylinderGeometry(.052,.052,.07,32),std({color:"#efe4cf",roughness:.7}),[cx,.805,cz]);
  const glass=mk(new THREE.CylinderGeometry(.06,.058,.13,32,1,true),new THREE.MeshStandardMaterial({color:"#ffffff",transparent:true,opacity:.18,roughness:.05,metalness:.1,side:THREE.DoubleSide}),[cx,.835,cz],false);glass.userData.hs="candle";
  G.flame=new THREE.Sprite(new THREE.SpriteMaterial({map:G.flameT,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));G.flame.scale.set(.022,.045,1);G.flame.position.set(cx,.862,cz);scene.add(G.flame);
  G.cGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:G.warm,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:.55,color:"#ffb060"}));G.cGlow.scale.set(.5,.5,1);G.cGlow.position.set(cx,.86,cz);scene.add(G.cGlow);
  G.candle=new THREE.PointLight("#ff9a4a",1.1,2.6,2);G.candle.position.set(cx,.92,cz);G.candle.castShadow=true;G.candle.shadow.mapSize.set(256,256);G.candle.shadow.bias=-.002;scene.add(G.candle);
  G.candleHit=mk(new THREE.BoxGeometry(.16,.2,.16),new THREE.MeshBasicMaterial({visible:false}),[cx,.85,cz],false);G.candleHit.userData.hs="candle";
  /* books */
  [["#b98d86",.03],["#8f9f86",.035],["#e7dccb",.028]].reduce((y,[c,h],i)=>{const b=mk(new THREE.BoxGeometry(.24-i*.02,h,.17),std({color:c,roughness:.8}),[-.25,y+h/2,-1.82]);b.rotation.y=.1*(i-1);return y+h},.77);
  /* envelope */
  G.env=mk(new THREE.BoxGeometry(.24,.004,.168),[std({color:"#e8dcc0"}),std({color:"#e8dcc0"}),std({map:envT,roughness:.8}),std({color:"#e8dcc0"}),std({color:"#e8dcc0"}),std({color:"#e8dcc0"})],[.05,.774,-1.52]);G.env.rotation.y=-.22;G.env.userData.hs="letter";
  /* clock */
  const ck=mk(new THREE.CylinderGeometry(.15,.15,.025,48),[std({color:"#3a2a1e",metalness:.3,roughness:.5}),std({map:clockT,roughness:.6}),std({color:"#3a2a1e"})],[-1.25,1.92,-1.985]);ck.rotation.x=Math.PI/2;ck.rotation.y=Math.PI/2;ck.rotation.order="YXZ";ck.rotation.set(Math.PI/2,0,0);ck.userData.hs="clock";
  /* window + curtain on right wall */
  const win=mk(new THREE.PlaneGeometry(1,1.25),new THREE.MeshBasicMaterial({map:sky}),[W2-.012,1.5,-.55],false);win.rotation.y=-Math.PI/2;
  const fm=std({color:"#e7ddd0",roughness:.6});
  for(const[y,h]of[[1.5+.64,.05],[1.5-.64,.07],[1.5,.035]]){const b=mk(new THREE.BoxGeometry(.06,h,1.08),fm,[W2-.03,y,-.55])}
  for(const z of[-.55-.52,-.55+.52,-.55]){mk(new THREE.BoxGeometry(.06,1.3,.035),fm,[W2-.03,1.5,z])}
  const cg=new THREE.PlaneGeometry(.7,2.3,30,1);const pa=cg.attributes.position;for(let i=0;i<pa.count;i++)pa.setZ(i,Math.sin(pa.getX(i)*28)*.025);cg.computeVertexNormals();
  const cur=mk(cg,new THREE.MeshStandardMaterial({map:curT,transparent:true,side:THREE.DoubleSide,roughness:1,color:"#f3e7d6",depthWrite:false}),[W2-.12,1.4,-.02],false);cur.rotation.y=-Math.PI/2;
  G.moon=new THREE.DirectionalLight("#7f96d0",.12);G.moon.position.set(3,2.2,-.6);G.moon.target.position.set(0,0,-.6);scene.add(G.moon,G.moon.target);
  /* christmas tree */
  const needle=ctex(256,256,(g,w,h)=>{g.fillStyle="#17321f";g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){const x=Math.random()*w,y=Math.random()*h,a=Math.PI/2+(Math.random()-.5)*1.2;g.strokeStyle=`hsl(${120+Math.random()*30},${30+Math.random()*25}%,${10+Math.random()*22}%)`;g.lineWidth=1+Math.random()*1.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*14,y+Math.sin(a)*14);g.stroke()}},[3,1]);
  const tx=1.5,tz=-1.42,tre=[];
  mk(new THREE.CylinderGeometry(.04,.05,.3,12),std({color:"#4a3020"}),[tx,.15,tz]);
  const sk=mk(new THREE.CylinderGeometry(.48,.5,.012,48),std({color:"#efe6d6",roughness:1}),[tx,.006,tz],false);
  for(let i=0;i<7;i++){const r=.52*(1-i/7.6)+.04,y=.36+i*.22;const c=mk(new THREE.ConeGeometry(r,.4,44,3),std({map:needle,color:"#7fa07a",roughness:.95}),[tx,y,tz]);c.rotation.y=i*1.3;c.scale.y=1+Math.random()*.06}
  const env=y=>.56*(1-(y-.22)/1.75)+.03;
  /* Tree decorations, "classic warm luxury": champagne gold leads, burgundy as an accent, antique
     bronze and warm ivory for variety. Everything is placed on the surface of the tree's 7 tiers
     (the tree itself is not changed), mostly on the side the camera sees, at different depths
     (some tucked into the needles, some in front) and never overlapping. All instanced: ~16 draw calls. */
  const TR=[...Array(7)].map((_,i)=>({r:.52*(1-i/7.6)+.04,b:.36+i*.22-.2}));      // radius + bottom height of each tier (0.4 tall)
  const onT=(t,y)=>t.r*(1-(y-t.b)/.4);                                              // radius of a tier's surface at height y
  const at=(a,r,y)=>new THREE.Vector3(tx+Math.cos(a)*r,y,tz+Math.sin(a)*r);
  const aF=Math.atan2(1.25-tz,-tx),rnd=(a,b)=>a+Math.random()*(b-a);                // aF: the side of the tree facing the camera
  {const CH="#c9a66b",WINE="#762d32",BRZ="#806044",IVO="#e8dcc5";
   const mt={chM:std({color:CH,metalness:.75,roughness:.32}),chS:std({color:CH,metalness:.35,roughness:.6}),wine:std({color:WINE,metalness:.3,roughness:.42}),
     brz:std({color:BRZ,metalness:.8,roughness:.45}),ivo:std({color:IVO,metalness:.1,roughness:.35}),vel:std({color:WINE,roughness:.85}),cap:std({color:"#a8875a",metalness:.85,roughness:.35})};
   /* the renderer outputs sRGB, so hex colours are read as linear and come out lighter: convert these
      so the palette looks like the given hex codes (burgundy stays deep wine, not pink) */
   Object.values(mt).forEach((m:any)=>m.color.convertSRGBToLinear());
   const U=BufferGeometryUtils;
   const lathe=(pts)=>new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),16);
   const G2={ball:new THREE.SphereGeometry(1,20,16),
     drop:lathe([...Array(13)].map((_,i)=>{const t=i/12;return[Math.max(.001,Math.sin(Math.PI*t**1.6))*.62,t*2.4-1.4]})),   // teardrop, tip down
     bell:lathe([[.001,-.85],[.95,-.85],[1,-.75],[.78,-.35],[.6,.25],[.42,.75],[.001,.85]]),
     star:(()=>{const sh=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?.42:1,a=i*Math.PI/5+Math.PI/2;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}
       const g=new THREE.ExtrudeGeometry(sh,{depth:.18,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:1});g.center();return g})(),
     bow:(()=>{const part=(g,x,y,rz,sx,sy,sz)=>{g.scale(sx,sy,sz);g.rotateZ(rz);g.translate(x,y,0);return g.toNonIndexed()};   // velvet bow: 2 loops, a knot, 2 tails
       return U.mergeBufferGeometries([part(new THREE.TorusGeometry(.42,.17,6,14),-.48,.1,.35,1,.62,.6),part(new THREE.TorusGeometry(.42,.17,6,14),.48,.1,-.35,1,.62,.6),
         part(new THREE.SphereGeometry(.2,8,6),0,.05,0,1,1,.8),part(new THREE.BoxGeometry(.2,.8,.08),-.22,-.5,-.35,1,1,1),part(new THREE.BoxGeometry(.2,.8,.08),.22,-.5,.35,1,1,1)])})()};
   const pool:any={},inst=(g,m)=>{const k=g+"|"+m;if(!pool[k]){const im=new THREE.InstancedMesh(G2[g],mt[m],40);im.count=0;im.castShadow=true;im.receiveShadow=true;scene.add(im);pool[k]=im}return pool[k]};
   /* [shape, material, how many, size from, size to, depth 0 = tucked in .. 1 = in front, has a cap] */
   const KIND=[["ball","chM",11,.022,.034,.6,1],["ball","chS",9,.02,.032,.5,1],["ball","wine",7,.018,.029,.6,1],["ball","brz",5,.016,.025,.4,1],["ball","ivo",4,.015,.023,.5,1],
     ["drop","chM",4,.016,.021,.7,1],["drop","brz",2,.015,.019,.7,1],["bell","chM",3,.017,.022,.6,0],["bell","brz",2,.016,.02,.6,0],["star","chM",6,.02,.027,.5,0],["bow","vel",10,.036,.046,.35,0]];
   const placed:any[]=[],M=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),S=new THREE.Vector3(),caps=inst("ball","cap");
   const wsum=TR.reduce((a,t)=>a+t.r,0),pickT=()=>{let x=Math.random()*wsum;for(const t of TR){x-=t.r;if(x<=0)return t}return TR[0]};
   for(const[g,m,n,s0,s1,dep,cap]of KIND)for(let c=0;c<n;c++)for(let tr=0;tr<60;tr++){
     const t=pickT(),s=rnd(s0,s1)*(.8+t.r*.45),y=rnd(t.b+.035,t.b+.17),a=Math.random()<.78?aF+rnd(-1.5,1.5):rnd(0,Math.PI*2);
     const p=at(a,onT(t,y)+s*(dep+rnd(-.25,.25)),y);if(placed.some(o=>o.p.distanceTo(p)<(o.s+s)*1.15+.012))continue;placed.push({p,s});
     e.set(rnd(-.12,.12),Math.PI/2-a,rnd(-.15,.15));q.setFromEuler(e);const im=inst(g,m);M.compose(p,q,S.set(s,s,s));im.setMatrixAt(im.count++,M);
     if(cap){const top=g=="drop"?1:.97;M.compose(p.clone().setY(p.y+s*top),q,S.set(s*.3,s*.26,s*.3));caps.setMatrixAt(caps.count++,M)}
     break}
   Object.values(pool).forEach((im:any)=>im.instanceMatrix.needsUpdate=true);
   /* delicate champagne bead garland: not on every tier the same way. Each tier gets its own number of
      swags, phase, sag and uneven anchor heights, so the swags drift a little like a real draped strand. */
   const beads:any[]=[];
   TR.slice(0,6).forEach((t,i)=>{const k=3+Math.floor(Math.random()*3),ph=rnd(0,Math.PI*2),hs=[...Array(k)].map(()=>t.b+rnd(.1,.15));
     for(let j=0;j<k;j++){const h0=hs[j],h1=hs[(j+1)%k],sag=rnd(.04,.075),len=t.r*Math.PI*2/k,nb=Math.round(len/.016);
       for(let m2=0;m2<nb;m2++){const u=m2/nb,y=h0+(h1-h0)*u-sag*Math.sin(Math.PI*u);beads.push(at(ph+(j+u)/k*Math.PI*2,onT(t,y)+.005,y))}}});
   const bm=new THREE.InstancedMesh(new THREE.SphereGeometry(.0042,6,4),std({color:new THREE.Color("#d8bd86").convertSRGBToLinear(),metalness:.7,roughness:.35}),beads.length);
   beads.forEach((p,i)=>{M.compose(p,q.identity(),S.set(1,1,1));bm.setMatrixAt(i,M)});bm.instanceMatrix.needsUpdate=true;bm.receiveShadow=true;scene.add(bm)}
  /* fairy lights: small warm bulbs spread over each tier at uneven heights, about a third tucked into
     the needles, each with its own brightness (G.tlK). Bulbs as one instanced mesh, glows as one point
     cloud whose per-point brightness (vertex colour, additive blend) twinkles: 2 draw calls. */
  {const P:any[]=[];
   TR.forEach((t,i)=>{const k=Math.round(t.r*Math.PI*2/.055);for(let j=0;j<k;j++){const y=t.b+rnd(.03,.18);P.push(at(i*.4+(j+rnd(0,.6))/k*Math.PI*2,onT(t,y)+(Math.random()<.35?-.002:.005),y))}});
   const n=P.length,bulbs=new THREE.InstancedMesh(new THREE.SphereGeometry(.0055,6,6),new THREE.MeshBasicMaterial({color:"#efcf98"}),n),M=new THREE.Matrix4(),pp=new Float32Array(n*3);
   P.forEach((p,i)=>{pp.set([p.x,p.y,p.z],i*3);M.makeTranslation(p.x,p.y,p.z);bulbs.setMatrixAt(i,M)});
   bulbs.instanceMatrix.needsUpdate=true;bulbs.receiveShadow=true;scene.add(bulbs);G.tbulbs=bulbs;
   const gg=new THREE.BufferGeometry();gg.setAttribute("position",new THREE.BufferAttribute(pp,3));gg.setAttribute("color",new THREE.BufferAttribute(new Float32Array(n*3),3));
   G.tlPts=new THREE.Points(gg,new THREE.PointsMaterial({map:G.warm,size:.045,vertexColors:true,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));scene.add(G.tlPts);
   G.tlPh=Float32Array.from({length:n},()=>Math.random()*6);G.tlK=Float32Array.from({length:n},()=>rnd(.4,.85));G.tlH=Float32Array.from(P,p=>(p.y-.16)/1.7)}
  const ss=new THREE.Shape();for(let i=0;i<10;i++){const rr=i%2?.032:.075,a=i*Math.PI/5+Math.PI/2;i?ss.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):ss.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}
  G.star=mk(new THREE.ExtrudeGeometry(ss,{depth:.012,bevelEnabled:true,bevelThickness:.004,bevelSize:.004,bevelSegments:2}),new THREE.MeshStandardMaterial({color:"#e6c06a",metalness:.8,roughness:.3,emissive:"#ffb84d",emissiveIntensity:0}),[tx,1.98,tz],false);
  G.starGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:G.warm,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:0}));G.starGlow.scale.set(.4,.4,1);G.starGlow.position.set(tx,1.99,tz+.02);scene.add(G.starGlow);
  G.treeL=new THREE.PointLight("#ffb46a",0,2.6,2);G.treeL.position.set(tx-.15,1.05,tz+.45);scene.add(G.treeL);
  /* gifts */
  const gold=std({color:"#d6b46a",metalness:.6,roughness:.35});
  [[1.18,-1.12,.24,.18,.22,"#9c1c24",.3],[1.62,-.98,.28,.14,.22,"#e9dfcf",-.2],[1.38,-.9,.16,.24,.16,"#2f4a35",.5]].forEach(([x,z,w,hh,d,c,ry])=>{const b=mk(new THREE.BoxGeometry(w,hh,d),std({color:c,roughness:.7}),[x,hh/2,z]);b.rotation.y=ry;b.userData.hs="gift";
    const r1=new THREE.Mesh(new THREE.BoxGeometry(w+.004,hh+.004,.025),gold);const r2=new THREE.Mesh(new THREE.BoxGeometry(.025,hh+.004,d+.004),gold);r1.castShadow=r2.castShadow=true;b.add(r1,r2);
    for(const s of[-1,1]){const l=new THREE.Mesh(new THREE.TorusGeometry(.03,.008,8,20),gold);l.position.set(s*.028,hh/2+.02,0);l.rotation.set(0,Math.PI/2,s*.6);b.add(l)}});
  /* snow behind the window */
  const sn=360,sp=new Float32Array(sn*3);for(let i=0;i<sn;i++){sp[i*3]=W2-.025-Math.random()*.01;sp[i*3+1]=.88+Math.random()*1.24;sp[i*3+2]=-1.05+Math.random()*1}
  const sg=new THREE.BufferGeometry();sg.setAttribute("position",new THREE.BufferAttribute(sp,3));
  G.snow=new THREE.Points(sg,new THREE.PointsMaterial({map:glowTex("rgba(255,255,255,1)","rgba(255,255,255,.6)"),size:.018,transparent:true,depthWrite:false,opacity:.9}));scene.add(G.snow);G.snowV=Float32Array.from({length:sn},()=>.05+Math.random()*.09);
  /* soft environment reflections for brass, ceramic and glass */
  {const es=new THREE.Scene();es.add(new THREE.Mesh(new THREE.BoxGeometry(10,10,10),new THREE.MeshBasicMaterial({color:"#2a1c12",side:THREE.BackSide})));
   const pl=(c,p,s)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);es.add(m)};
   pl("#ffcf99",[0,4.6,0],4);pl("#ff9e5a",[3,1,-4.6],2.4);pl("#7486b8",[4.8,1,1],2);
   try{const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(es,.04).texture;pm.dispose()}catch(e){}}
  G.hits=[];scene.traverse(o=>{if(o.userData.hs)G.hits.push(o)});
}
