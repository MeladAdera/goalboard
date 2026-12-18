// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import * as THREE from "three";
import { blip, chime, on, thump } from "../audio";
import { boardCanvas } from "../board/canvas";
import { th } from "../board/themes";
import { $, $$, touch } from "../dom";
import { t } from "../i18n/index";
import { G, MATS, boardMat, build, frameMat, redrawHT, scene } from "./build";
import { applyTier, detectTier, makeGovernor, maxRes, startRes } from "./quality";
import { startDebug } from "./debug";
import { S } from "../state";
import { board } from "../ui/editor";
import { HS, cur, openHS, toast } from "../ui/overlays";

export let R:any,cam:any,lit=false,flare=0;
export function setLit(v){lit=v}
/** True while a full-screen overlay covers the room: we stop drawing it to save battery. */
let paused=false,wd:any=null;
export function setPaused(v:boolean){paused=v;wd?.reset();invalidate()}
/* Sharp when still: on phones that had to lower the resolution (or start on low), we draw at the
   lowered resolution only while something moves. A quarter second after it stops, we draw ONE frame at
   full sharpness (x2) and then stop drawing until the next movement. Strong phones keep drawing
   every frame as before. */
let sharp=false,lastMove=0;const SHARP=Math.min(devicePixelRatio,2);
/** Something changed the picture (resize, board, overlay closed...): draw a fresh frame. */
export function invalidate(){sharp=false}
const lazy=()=>!!wd&&(wd.tier===0||wd.res<maxRes(wd.tier));
const moving=()=>!!pd||(!!flyT&&flyT.t<1)||Math.abs(tyaw-yaw)>.0008||Math.abs(tpitch-pitch)>.0008||(G.giftF||0)>0||flare>0||Object.keys(LT).some(k=>Math.abs(LT[k]-LV[k])>.03*Math.max(LT[k],.1));
function setRes(r){if(R.getPixelRatio()!==r){R.setPixelRatio(r);resize()}}
document.addEventListener("visibilitychange",()=>wd?.reset());
export function flareUp(){flare=1}
export const HAS=true;const homePos=HAS?new THREE.Vector3():null,homeLook=HAS?new THREE.Vector3(0,1.38,-2):null;
export let yaw=0,pitch=0,tyaw=0,tpitch=0,flyT=null;
export const lookCur=HAS?new THREE.Vector3():null;
export function setCamHome(){const a=innerWidth/innerHeight;cam.aspect=a;cam.fov=a<.8?66:a<1.2?58:48;cam.updateProjectionMatrix();G.tlPts&&(G.tlPts.material.size=.075/Math.tan(cam.fov*Math.PI/360));homePos.set(0,1.42,a<.8?1.55:1.25)}
export const FOCUS={candle:[[-.48,1.05,-1.05],[-.55,.86,-1.62]],board:[[-.05,1.64,-.62],[-.05,1.64,-1.97]],boardView:[[-.05,1.6,-.25],[-.05,1.55,-1.97]],letter:[[.07,1.15,-1.15],[.05,.78,-1.54]],clock:[[-1.0,1.85,-1.2],[-1.25,1.92,-1.98]]};
export function fly(k,cb?){if(!R){cb&&cb();return}const p0=cam.position.clone(),l0=lookCur.clone();let p1,l1;
  if(k&&FOCUS[k]){p1=new THREE.Vector3(...FOCUS[k][0]);l1=new THREE.Vector3(...FOCUS[k][1]);if(cam.aspect<.8&&k=="board")p1.z+=.55;if(cam.aspect<.8&&k=="boardView")p1.z+=.6}else{p1=homePos.clone();l1=homeLook.clone();tyaw=tpitch=0}
  flyT={p0,l0,p1,l1,t:0,dur:k?1.4:1.2,cb,hold:k=="boardView"}}
export const ease=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2;
export async function updateBoardTex(){if(!boardMat)return;const c=await boardCanvas();if(boardMat.map)boardMat.map.dispose();const x=new THREE.CanvasTexture(c);x.encoding=THREE.sRGBEncoding;x.anisotropy=8;boardMat.map=x;boardMat.needsUpdate=true;frameMat.color.set(th().fr);invalidate()}

/* lighting state */
export const LV:any={spot:0,fill:0,amb:.06,fl:0,glow:0};export const LT:any={spot:0,fill:0,amb:.06,fl:0,glow:0};
export function lightUp(){lit=true;Object.assign(LT,{spot:3.4,fill:.55,amb:.32,fl:.55,glow:.9});blip(900,3,.08,.3);thump();
  $("#intro").classList.add("gone");setTimeout(()=>{$("#dock").classList.add("on");drawLabels();toast(touch?t("hintTouch"):t("hint"))},1600)}
$("#light").onclick=lightUp;

/* labels */
export function drawLabels(){const el=$("#labels");el.innerHTML=HS.map(k=>`<button class="lb${lit?" on":""}${S.done[k]?" done":""}" data-hs="${k}"><i></i>${t("hs")[k]} <small>${t("hsd")[k]}</small></button>`).join("")}
export const ANCH:any={candle:[-.55,1.0,-1.6],board:[-.05,2.33,-1.95],letter:[.05,.86,-1.52],clock:[-1.25,2.13,-1.98]};
export const v3=new THREE.Vector3();
export function placeLabels(){if(!lit)return;const vis=!cur&&!flyT?.hold;$$(".lb").forEach(b=>{const a=ANCH[b.dataset.hs];v3.set(a[0],a[1],a[2]).project(cam);const x=(v3.x*.5+.5)*innerWidth,y=(-v3.y*.5+.5)*innerHeight;const ok=vis&&v3.z<1&&x>30&&x<innerWidth-30&&y>60&&y<innerHeight-90;b.style.transform=`translate(${x}px,${y}px)`;b.classList.toggle("on",ok)})}

/* controls */
export let pd=null;const ray=HAS?new THREE.Raycaster():null,mv=HAS?new THREE.Vector2():null;
export function pick(e){mv.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mv,cam);const h=ray.intersectObjects(G.hits,false)[0];return h&&h.object.userData.hs}
export function initControls(){const c=$("#gl");
  c.addEventListener("pointerdown",e=>{pd={x:e.clientX,y:e.clientY,y0:tyaw,p0:tpitch,m:0};c.setPointerCapture(e.pointerId);c.classList.add("drag")});
  c.addEventListener("pointermove",e=>{if(!pd){if(lit&&!cur&&!touch)c.classList.toggle("hov",!!pick(e));return}const dx=e.clientX-pd.x,dy=e.clientY-pd.y;pd.m=Math.max(pd.m,Math.abs(dx)+Math.abs(dy));if(cur)return;tyaw=Math.max(-.75,Math.min(.75,pd.y0+dx/innerWidth*1.6));tpitch=Math.max(-.35,Math.min(.3,pd.p0+dy/innerHeight*1.0))});
  c.addEventListener("pointerup",e=>{c.classList.remove("drag");if(pd&&pd.m<8&&lit&&!cur){const k=pick(e);if(k=="gift")openGift();else if(k)openHS(k)}pd=null});
  addEventListener("keydown",e=>{if(cur||!lit)return;if(e.key=="ArrowLeft")tyaw=Math.min(.75,tyaw+.12);if(e.key=="ArrowRight")tyaw=Math.max(-.75,tyaw-.12);if(e.key=="ArrowUp")tpitch=Math.min(.3,tpitch+.08);if(e.key=="ArrowDown")tpitch=Math.max(-.35,tpitch-.08)})}

export let gi=0;export function openGift(){const m=t("gift");toast(m[gi++%m.length]);G.giftF=1.2;chime();navigator.vibrate?.(20)}
/* loop */
export const clock=HAS?new THREE.Clock():null;const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
export function loop(){requestAnimationFrame(loop);if(paused&&!flyT){clock.getDelta();return}
  const raw=clock.getDelta(),dt=Math.min(.05,raw),tm=clock.elapsedTime,lz=lazy(),mv=moving();
  for(const k in LT){const sp=k=="spot"?1.1:.7;LV[k]+=(LT[k]-LV[k])*Math.min(1,Math.min(.25,raw)*sp)} // real time: slow phones fade in at the intended speed
  const fk=lit&&tm<99?1:1;const flick=(!lz||mv)&&LV.spot>.2&&LV.spot<4.5?(Math.random()<.12?.55:1):1;
  G.spot.intensity=LV.spot*flick;G.fill.intensity=LV.fill*flick;G.amb.intensity=LV.amb;G.fl.forEach(l=>l.intensity=LV.fl);
  G.bulbGlow.material.opacity=Math.min(1,LV.spot/5)*flick;G.bulb.material.color.set(LV.spot>1?"#fff3d6":"#3a2c20");
  G.giftF=Math.max(0,(G.giftF||0)-dt*.4);
  {const ei=.04+LV.amb*1.1;for(const m of MATS)m.envMapIntensity=ei}
  G.halo.material.opacity=LV.glow*.42;{const k=Math.min(1,LV.spot/3);G.inner.color.setRGB(.23+k*.77,.17+k*.67,.11+k*.45)}
  (G.steam||[]).forEach(o=>{const f=(tm*.18+o.o)%1;o.s.position.y=.878+f*.16;o.s.position.x=-.36+Math.sin(tm+o.o*6)*.012*f;o.s.scale.setScalar(.04+f*.07);o.s.material.opacity=Math.sin(f*Math.PI)*.16*Math.min(1,LV.amb*4)});
  {const c=G.tlPts.geometry.attributes.color,ph=G.tlPh;for(let i=0;i<ph.length;i++){const v=LV.glow*(.55+.45*Math.max(0,Math.sin(tm*2.3+ph[i])))*(1+G.giftF);c.setXYZ(i,v,v,v)}c.needsUpdate=true}
  G.star.material.emissiveIntensity=LV.glow*.9;G.starGlow.material.opacity=LV.glow*(.7+.15*Math.sin(tm*1.4));G.treeL.intensity=LV.fl*1.25*(1+G.giftF);
  if(G.snow.visible){const a=G.snow.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)-G.snowV[i]*dt;if(y<.88)y=2.12;a.setY(i,y);a.setZ(i,a.getZ(i)+Math.sin(tm+i)*.0004)}a.needsUpdate=true}
  G.bulbs.forEach(o=>{const v=LV.glow*(.75+.25*Math.sin(tm*1.7+o.ph));o.s.material.opacity=v;o.b.material.color.setRGB(.3+v*.7,.25+v*.65,.18+v*.5)});
  flare=Math.max(0,flare-dt*.5);const n=still?1:.85+Math.sin(tm*9)*.06+Math.sin(tm*23)*.04+(Math.random()-.5)*.08;
  G.candle.intensity=(1.1+flare*2.5)*n;G.flame.scale.set(.022*(1+flare),.045*n*(1+flare*1.4),1);G.cGlow.material.opacity=.5*n+flare*.4;
  if(flyT){flyT.t+=dt/flyT.dur;const e=ease(Math.min(1,flyT.t));cam.position.lerpVectors(flyT.p0,flyT.p1,e);lookCur.lerpVectors(flyT.l0,flyT.l1,e);if(flyT.t>=1){const cb=flyT.cb;if(!flyT.hold)flyT=null;else flyT.t=1;cb&&cb()}}
  else if(!cur){yaw+=(tyaw-yaw)*Math.min(1,dt*5);pitch+=(tpitch-pitch)*Math.min(1,dt*5);const br=still||lz?0:Math.sin(tm*.4)*.01;
    cam.position.copy(homePos);cam.position.y+=br;const d=new THREE.Vector3().subVectors(homeLook,homePos);const len=d.length();const base=Math.atan2(d.x,-d.z),bp=Math.asin(d.y/len);
    lookCur.set(homePos.x+Math.sin(base+yaw)*Math.cos(bp+pitch)*len,homePos.y+Math.sin(bp+pitch)*len,homePos.z-Math.cos(base+yaw)*Math.cos(bp+pitch)*len)}
  if(flyT&&flyT.hold&&Math.abs(tyaw)>.01)fly(null);
  cam.lookAt(lookCur);placeLabels();
  if(!lz){R.render(scene,cam);wd?.tick();return}
  const now=performance.now();
  if(mv){lastMove=now;setRes(wd.res);R.render(scene,cam);sharp=false;wd.tick()}
  else if(!sharp&&now-lastMove>250){setRes(SHARP);R.render(scene,cam);sharp=true;wd.reset()}}

/* wallpaper photo of the 3D board */
export async function wallpaper(){await updateBoardTex();if(!R){return(await boardCanvas()).toDataURL("image/jpeg",.85)}
  const W=720,H=1280,c2=new THREE.PerspectiveCamera(40,W/H,.05,20);c2.position.set(-.05,1.6,.25);c2.lookAt(-.05,1.6,-1.97);
  const old=new THREE.Vector2();R.getSize(old);const pr=R.getPixelRatio();R.setPixelRatio(1);R.setSize(W,H,false);G.bulbs.forEach(o=>o.s.material.opacity=1);R.render(scene,c2);const u=R.domElement.toDataURL("image/jpeg",.9);R.setPixelRatio(pr);R.setSize(old.x,old.y,false);return u}
export function resize(){if(R){R.setSize(innerWidth,innerHeight,false);setCamHome();invalidate()}}
addEventListener("resize",resize);
export function boot3D(){
const tier0=detectTier();document.documentElement.dataset.q=String(tier0);
try{R=new THREE.WebGLRenderer({canvas:$("#gl"),antialias:true,preserveDrawingBuffer:false});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputEncoding=THREE.sRGBEncoding;
  cam=new THREE.PerspectiveCamera(55,1,.05,30);build(R);applyTier(R,G,tier0);
  const res0=startRes(tier0);R.setPixelRatio(res0);resize();
  wd=makeGovernor(tier0,res0,{res:r=>{R.setPixelRatio(r);resize()},tier:q=>{document.documentElement.dataset.q=String(q);applyTier(R,G,q);invalidate()}});
  startDebug(()=>({R,scene,tier:wd.tier,ratio:R.getPixelRatio(),note:lazy()?(sharp?"still, sharp":"moving"):"live"}));cam.position.copy(homePos);lookCur.copy(homeLook);initControls();updateBoardTex();loop();try{document.fonts.ready.then(()=>{redrawHT();updateBoardTex()})}catch(e){}}
catch(e){console.error(e);R=null;$("#light").onclick=()=>{lit=true;$("#intro").classList.add("gone");$("#dock").classList.add("on");toast(t("nogl"))};document.body.style.background="radial-gradient(ellipse at 50% 0%,#4b3829,#0c0806 70%)"}
}
