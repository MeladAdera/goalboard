// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import * as THREE from "three";
import { blip, chime, on, thump } from "../audio";
import { boardCanvas } from "../board/canvas";
import { P, corkLayer, panel2D } from "../board/cork";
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
const moving=()=>Math.abs(tzoom-zoom)>.002||!!pd||(!!flyT&&flyT.t<1)||Math.abs(tyaw-yaw)>.0008||Math.abs(tpitch-pitch)>.0008||(G.giftF||0)>0||flare>0||waving()||Object.keys(LT).some(k=>Math.abs(LT[k]-LV[k])>.03*Math.max(LT[k],.1));
function setRes(r){if(R.getPixelRatio()!==r){R.setPixelRatio(r);resize()}}
document.addEventListener("visibilitychange",()=>wd?.reset());
export function flareUp(){flare=1}
export const HAS=true;const homePos=HAS?new THREE.Vector3():null,homeLook=HAS?new THREE.Vector3(0,1.38,-2):null;
export let yaw=0,pitch=0,tyaw=0,tpitch=0,flyT=null;
/* Zoom: pinch with two fingers, mouse wheel, or +/- keys. It is a lens zoom (narrower field of view):
   the camera never moves, so it can never pass through a wall. The point under the fingers stays
   under the fingers, so people zoom toward whatever they are curious about. */
export let zoom=1,tzoom=1;let baseFov=58;const ZMAX=4,RAD=Math.PI/180;
const tanHalf=z=>Math.tan(baseFov*RAD/2)/z;                          // tan of half the vertical view angle at zoom z
const fovAt=z=>2*Math.atan(tanHalf(z))/RAD;
/* Zoomed in, you may look further, up to what the screen edges showed at zoom 1. */
const extraYaw=z=>Math.atan(tanHalf(1)*cam.aspect)-Math.atan(tanHalf(z)*cam.aspect),extraPitch=z=>Math.atan(tanHalf(1))-Math.atan(tanHalf(z));
function clampLook(){const ey=extraYaw(tzoom),ep=extraPitch(tzoom);tyaw=Math.max(-.75-ey,Math.min(.75+ey,tyaw));tpitch=Math.max(-.35-ep,Math.min(.3+ep,tpitch))}
function applyFov(){cam.fov=fovAt(zoom);cam.updateProjectionMatrix();G.tlPts&&(G.tlPts.material.size=.075/Math.tan(cam.fov*RAD/2))}
/** Zoom by factor f around the screen point (nx, ny) in -1..1. */
export function zoomAt(nx,ny,f){if(cur||!lit||(flyT&&!flyT.hold))return;const z0=tzoom,z1=Math.min(ZMAX,Math.max(1,z0*f));if(z1===z0)return;
  if(!flyT){const t0=tanHalf(z0),t1=tanHalf(z1);tyaw+=Math.atan(nx*t0*cam.aspect)-Math.atan(nx*t1*cam.aspect);tpitch+=Math.atan(ny*t0)-Math.atan(ny*t1)}
  tzoom=z1;clampLook()}
export const lookCur=HAS?new THREE.Vector3():null;
export function setCamHome(){const a=innerWidth/innerHeight;cam.aspect=a;baseFov=a<.8?66:a<1.2?58:48;applyFov();homePos.set(0,1.42,a<.8?1.55:1.25)}
export const FOCUS={candle:[[-.48,1.05,-1.05],[-.55,.86,-1.62]],board:[[-.05,1.64,-.62],[-.05,1.64,-1.97]],boardView:[[-.05,1.6,-.25],[-.05,1.55,-1.97]],letter:[[.07,1.15,-1.15],[.05,.78,-1.54]],clock:[[-1.0,1.85,-1.2],[-1.25,1.92,-1.98]]};
export function fly(k,cb?){if(!R){cb&&cb();return}tzoom=1;const p0=cam.position.clone(),l0=lookCur.clone();let p1,l1;
  if(k&&FOCUS[k]){p1=new THREE.Vector3(...FOCUS[k][0]);l1=new THREE.Vector3(...FOCUS[k][1]);if(cam.aspect<.8&&k=="board")p1.z+=.55;if(cam.aspect<.8&&k=="boardView")p1.z+=.6}else{p1=homePos.clone();l1=homeLook.clone();tyaw=tpitch=0}
  flyT={p0,l0,p1,l1,t:0,dur:k?1.4:1.2,cb,hold:k=="boardView"}}
export const ease=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2;
export async function updateBoardTex(){if(!boardMat)return;const sc=!wd?1:[.6,.8,1][wd.tier]??1;const[c,k]=await Promise.all([boardCanvas(),corkLayer(sc)]);if(boardMat.map)boardMat.map.dispose();const x=new THREE.CanvasTexture(c);x.encoding=THREE.sRGBEncoding;x.anisotropy=8;boardMat.map=x;boardMat.needsUpdate=true;frameMat.color.set(th().fr);
  const lm=G.corkLay.material;if(lm.map)lm.map.dispose();lm.map=null;if(k){const y=new THREE.CanvasTexture(k);y.encoding=THREE.sRGBEncoding;y.anisotropy=8;lm.map=y}lm.needsUpdate=true;G.corkLay.visible=!!k;invalidate()}

/* lighting state */
export const LV:any={spot:0,fill:0,amb:.06,fl:0,glow:0};export const LT:any={spot:0,fill:0,amb:.06,fl:0,glow:0};
/* lights come on one after another: lamp, then the room, then the string bulbs one by one, then the tree */
let waveT=-1;const waving=()=>waveT>=0&&!!clock&&clock.elapsedTime-waveT<3.2;
/** Camera position that shows the word card exactly where the paper of the first screen is (`r` = its box on the page). */
function wordShot(r){const inB=S.items.find(i=>i.type=="word"),it=inB||S.cork.find(i=>i.type=="word");if(!it||!r||!r.width)return null;
  const W=inB?P.BW:P.W,H=inB?P.BH:P.H,x=P.BX+(it.x/100-.5)*W,y=P.BY-(it.y/100-.5)*H,z=-1.97,th=tanHalf(1);
  const d=600/1080*P.BW*(it.s||1)*innerWidth/r.width/(2*th*cam.aspect);   // the card is 600 of the board's 1080 px
  const nx=(r.left+r.width/2)/innerWidth*2-1,ny=1-(r.top+r.height/2)/innerHeight*2,cx=x-nx*d*th*cam.aspect,cy=y-ny*d*th;
  return[new THREE.Vector3(cx,cy,z+d),new THREE.Vector3(cx,cy,z)]}
/** True while the camera pulls back from the word card: no labels over it. */
let arriving=false;
const frames=n=>new Promise<void>(r=>{const f=()=>n--?requestAnimationFrame(f):r();f()});
/**
 * Leave the first screen. With the paper's box: start close on the word card, then pull back while
 * the lights come on. Without it (skipped, or reduced motion): just fade into the room.
 */
export async function lightUp(r?){if(lit)return;
  const intro=$("#intro"),leave=()=>{intro.classList.add("gone");intro.inert=true;(document.activeElement as any)?.blur?.()},arrive=()=>{$("#dock").classList.add("on");drawLabels()};
  if(!R){lit=true;leave();arrive();toast(t("nogl"));return}
  await updateBoardTex();const sh=still?null:wordShot(r);lit=true;setPaused(false);
  Object.assign(LT,{spot:3.4,fill:.55});const late=sh?700:0;
  if(sh){LV.spot=LT.spot;LV.fill=LT.fill;LV.amb=LT.amb=.3;arriving=true;flyT={p0:sh[0],p1:sh[0],l0:sh[1],l1:sh[1],t:0,dur:1e9,hold:false}}else{blip(900,3,.08,.3);thump()}
  invalidate();await frames(3);leave();   // the room is drawn behind before the paper fades
  setTimeout(()=>{LT.amb=.32;invalidate()},450+late);
  setTimeout(()=>{LT.fl=.55;LT.glow=.9;waveT=clock?clock.elapsedTime:-1;invalidate()},900+late);
  const done=()=>{arriving=false;arrive();toast(touch?t("hintTouch"):t("hint"))};
  if(sh)setTimeout(()=>{fly(null,done);flyT.dur=2.6},550);else setTimeout(done,1600)}

/* labels */
export function drawLabels(){const el=$("#labels");el.innerHTML=HS.map(k=>`<button class="lb${lit?" on":""}${S.done[k]?" done":""}" data-hs="${k}"><i></i>${t("hs")[k]} <small>${t("hsd")[k]}</small></button>`).join("")}
export const ANCH:any={candle:[-.55,1.0,-1.6],board:[-.05,2.33,-1.95],letter:[.05,.86,-1.52],clock:[-1.25,2.13,-1.98]};
export const v3=new THREE.Vector3();
export function placeLabels(){if(!lit)return;const vis=!cur&&!arriving&&!flyT?.hold&&zoom<1.25;$$(".lb").forEach(b=>{const a=ANCH[b.dataset.hs];v3.set(a[0],a[1],a[2]).project(cam);const x=(v3.x*.5+.5)*innerWidth,y=(-v3.y*.5+.5)*innerHeight;const ok=vis&&v3.z<1&&x>30&&x<innerWidth-30&&y>60&&y<innerHeight-90;b.style.transform=`translate(${x}px,${y}px)`;b.classList.toggle("on",ok)})}

/* controls */
export let pd=null;const ray=HAS?new THREE.Raycaster():null,mv=HAS?new THREE.Vector2():null;
export function pick(e){mv.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mv,cam);const h=ray.intersectObjects(G.hits,false)[0];return h&&h.object.userData.hs}
export function initControls(){const c=$("#gl");
  /* One finger: look around (or tap an object). Two fingers: pinch to zoom.
     After a pinch, the finger left on the screen starts a fresh drag and never counts as a tap. */
  const ptrs=new Map();let pinch=null;
  const ndc=(x,y)=>[x/innerWidth*2-1,-(y/innerHeight)*2+1];
  const startDrag=(x,y,m)=>{pd={x,y,y0:tyaw,p0:tpitch,m}};
  const pinchInfo=()=>{const[a,b]=[...ptrs.values()];return{d:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2}};
  c.addEventListener("pointerdown",e=>{ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});c.setPointerCapture(e.pointerId);c.classList.add("drag");
    if(ptrs.size===2){pinch=pinchInfo();if(pd)pd.m=99}else if(ptrs.size===1)startDrag(e.clientX,e.clientY,0)});
  c.addEventListener("pointermove",e=>{
    if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pinch&&ptrs.size>=2){const n=pinchInfo();if(pinch.d>10){const[nx,ny]=ndc(n.x,n.y);zoomAt(nx,ny,n.d/pinch.d)}pinch=n;return}
    if(!pd){if(lit&&!cur&&!touch)c.classList.toggle("hov",!!pick(e));return}
    const dx=e.clientX-pd.x,dy=e.clientY-pd.y;pd.m=Math.max(pd.m,Math.abs(dx)+Math.abs(dy));if(cur)return;
    tyaw=pd.y0+dx/innerWidth*1.6/zoom;tpitch=pd.p0+dy/innerHeight/zoom;clampLook()});   // zoomed in: slower, finer panning
  const end=e=>{ptrs.delete(e.pointerId);
    if(pinch){if(ptrs.size<2)pinch=null;const r=[...ptrs.values()][0];if(r)startDrag(r.x,r.y,99);else{pd=null;c.classList.remove("drag")}return}
    c.classList.remove("drag");if(e.type==="pointerup"&&pd&&pd.m<8&&lit&&!cur){const k=pick(e);if(k=="gift")openGift();else if(k)openHS(k)}pd=null};
  c.addEventListener("pointerup",end);c.addEventListener("pointercancel",end);
  c.addEventListener("wheel",e=>{e.preventDefault();const[nx,ny]=ndc(e.clientX,e.clientY);zoomAt(nx,ny,Math.exp(-e.deltaY*.0015))},{passive:false});
  addEventListener("keydown",e=>{if(cur||!lit)return;
    if(e.key=="ArrowLeft")tyaw+=.12/zoom;if(e.key=="ArrowRight")tyaw-=.12/zoom;if(e.key=="ArrowUp")tpitch+=.08/zoom;if(e.key=="ArrowDown")tpitch-=.08/zoom;
    if(e.key=="+"||e.key=="=")zoomAt(0,0,1.25);if(e.key=="-"||e.key=="_")zoomAt(0,0,.8);clampLook()})}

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
  const treeF=waveT<0?1:Math.min(1,Math.max(0,(tm-waveT-1.5)/.8)),bulbF=i=>waveT<0?1:Math.min(1,Math.max(0,((tm-waveT)*12-i)/2.5));
  {const c=G.tlPts.geometry.attributes.color,ph=G.tlPh;for(let i=0;i<ph.length;i++){const v=treeF*LV.glow*(.55+.45*Math.max(0,Math.sin(tm*2.3+ph[i])))*(1+G.giftF);c.setXYZ(i,v,v,v)}c.needsUpdate=true}
  G.star.material.emissiveIntensity=treeF*LV.glow*.9;G.starGlow.material.opacity=treeF*LV.glow*(.7+.15*Math.sin(tm*1.4));G.treeL.intensity=treeF*LV.fl*1.25*(1+G.giftF);
  if(G.snow.visible){const a=G.snow.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)-G.snowV[i]*dt;if(y<.88)y=2.12;a.setY(i,y);a.setZ(i,a.getZ(i)+Math.sin(tm+i)*.0004)}a.needsUpdate=true}
  G.bulbs.forEach((o,i)=>{const v=bulbF(i)*LV.glow*(.75+.25*Math.sin(tm*1.7+o.ph));o.s.material.opacity=v;o.b.material.color.setRGB(.3+v*.7,.25+v*.65,.18+v*.5)});
  flare=Math.max(0,flare-dt*.5);const n=still?1:.85+Math.sin(tm*9)*.06+Math.sin(tm*23)*.04+(Math.random()-.5)*.08;
  G.candle.intensity=(1.1+flare*2.5)*n;G.flame.scale.set(.022*(1+flare),.045*n*(1+flare*1.4),1);G.cGlow.material.opacity=.5*n+flare*.4;
  if(Math.abs(tzoom-zoom)>1e-4){zoom+=(tzoom-zoom)*Math.min(1,Math.min(.25,raw)*8);if(Math.abs(tzoom-zoom)<1e-4)zoom=tzoom;applyFov()}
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

/* photos of the 3D wall: render with an extra camera at a fixed size, then put the renderer back */
function shoot(c2,W,H){const old=new THREE.Vector2();R.getSize(old);const pr=R.getPixelRatio(),ex=R.toneMappingExposure;R.setPixelRatio(1);R.setSize(W,H,false);R.toneMappingExposure=ex*1.15;G.bulbs.forEach(o=>o.s.material.opacity=1);R.render(scene,c2);const u=R.domElement.toDataURL("image/jpeg",.92);R.toneMappingExposure=ex;R.setPixelRatio(pr);R.setSize(old.x,old.y,false);invalidate();return u}
/** Story-sized photo of the board only (9:16). The near plane clips the desk lamp out, like panelShot. */
export async function wallpaper(){await updateBoardTex();if(!R){return(await boardCanvas()).toDataURL("image/jpeg",.85)}
  const W=1080,H=1920,c2=new THREE.PerspectiveCamera(40,W/H,2.22-.08,20);c2.position.set(-.05,1.6,.25);c2.lookAt(-.05,1.6,-1.97);return shoot(c2,W,H)}
/** Photo of the whole cork panel with its frame. Anything more than 8cm in front of the wall (the desk lamp…) is clipped by the near plane. */
export async function panelShot(){await updateBoardTex();if(!R)return panel2D();
  const W=2048,H=1808,fov=30,ph=1.43,d=ph/2/Math.tan(fov/2*Math.PI/180),c2=new THREE.PerspectiveCamera(fov,W/H,d-.08,d+.6);
  c2.position.set(P.BX,P.BY,-1.984+d);c2.lookAt(P.BX,P.BY,-1.984);return shoot(c2,W,H)}
export function resize(){if(R){R.setSize(innerWidth,innerHeight,false);setCamHome();invalidate()}}
addEventListener("resize",resize);
/** Draw a few frames behind the first screen (so everything is compiled), then rest until the visitor comes in. */
async function warmUp(){await updateBoardTex();await frames(3);if(!lit)setPaused(true)}
export function boot3D(){
const tier0=detectTier();document.documentElement.dataset.q=String(tier0);
try{R=new THREE.WebGLRenderer({canvas:$("#gl"),antialias:true,preserveDrawingBuffer:false});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputEncoding=THREE.sRGBEncoding;
  cam=new THREE.PerspectiveCamera(55,1,.05,30);build(R);applyTier(R,G,tier0);
  const res0=startRes(tier0);R.setPixelRatio(res0);resize();
  wd=makeGovernor(tier0,res0,{res:r=>{R.setPixelRatio(r);resize()},tier:q=>{document.documentElement.dataset.q=String(q);applyTier(R,G,q);invalidate()}});
  startDebug(()=>({R,scene,tier:wd.tier,ratio:R.getPixelRatio(),note:(lazy()?(sharp?"still, sharp":"moving"):"live")+"  zoom×"+zoom.toFixed(2)}));cam.position.copy(homePos);lookCur.copy(homeLook);initControls();loop();warmUp();setInterval(()=>{G.tickClock?.();invalidate()},30000);try{document.fonts.ready.then(()=>{redrawHT();updateBoardTex()})}catch(e){}}
catch(e){console.error(e);R=null;document.body.style.background="radial-gradient(ellipse at 50% 0%,#4b3829,#0c0806 70%)"}
}
