// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { $ } from "./dom";

export let AC,amb=null,on=false;
export const ac=()=>AC||(AC=new ((window as any).AudioContext||(window as any).webkitAudioContext)());
export function noise(sec){const c=ac(),b=c.createBuffer(1,c.sampleRate*sec,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
export function blip(f=1800,q=6,dur=.05,g=.25,force=false){if(!on&&!force)return;const c=ac(),s=c.createBufferSource(),bp=c.createBiquadFilter(),v=c.createGain();s.buffer=noise(dur);bp.type="bandpass";bp.frequency.value=f;bp.Q.value=q;v.gain.setValueAtTime(g,c.currentTime);v.gain.exponentialRampToValueAtTime(.001,c.currentTime+dur);s.connect(bp).connect(v).connect(c.destination);s.start()}
export function thump(force=false){if(!on&&!force)return;const c=ac(),o=c.createOscillator(),v=c.createGain();o.frequency.setValueAtTime(180,c.currentTime);o.frequency.exponentialRampToValueAtTime(60,c.currentTime+.12);v.gain.setValueAtTime(.25,c.currentTime);v.gain.exponentialRampToValueAtTime(.001,c.currentTime+.15);o.connect(v).connect(c.destination);o.start();o.stop(c.currentTime+.16)}
/** `force` plays it even with room sounds off (the one tap on the first screen). */
export function pinSnd(force=false){blip(2600,4,.04,.3,force);thump(force);navigator.vibrate?.(12)}
/** Paper being creased, and a paper plane leaving the hand: part of the first screen's own gestures, so they play even with room sounds off. */
export function foldSnd(){blip(3200,.8,.09,.16,true);setTimeout(()=>blip(5200,1.2,.05,.1,true),50)}
export function whoosh(){const c=ac(),s=c.createBufferSource(),f=c.createBiquadFilter(),v=c.createGain(),n=c.currentTime;s.buffer=noise(.9);f.type="bandpass";f.Q.value=.9;f.frequency.setValueAtTime(400,n);f.frequency.exponentialRampToValueAtTime(1800,n+.25);f.frequency.exponentialRampToValueAtTime(500,n+.9);v.gain.setValueAtTime(.001,n);v.gain.exponentialRampToValueAtTime(.16,n+.18);v.gain.exponentialRampToValueAtTime(.001,n+.88);s.connect(f).connect(v).connect(c.destination);s.start()}
export function chime(){if(!on)return;const c=ac();[523,659,784,1046].forEach((f,i)=>{const o=c.createOscillator(),v=c.createGain(),s=c.currentTime+i*.18;o.type="sine";o.frequency.value=f;v.gain.setValueAtTime(0,s);v.gain.linearRampToValueAtTime(.12,s+.02);v.gain.exponentialRampToValueAtTime(.001,s+1.6);o.connect(v).connect(c.destination);o.start(s);o.stop(s+1.7)})}
export function startAmb(){const c=ac(),s=c.createBufferSource(),lp=c.createBiquadFilter(),v=c.createGain();s.buffer=noise(3);s.loop=true;lp.type="lowpass";lp.frequency.value=900;v.gain.value=0;v.gain.linearRampToValueAtTime(.05,c.currentTime+2);s.connect(lp).connect(v).connect(c.destination);s.start();const tick=setInterval(()=>blip(4200,12,.015,.08),1000);amb={s,v,tick}}
export function stopAmb(){if(!amb)return;clearInterval(amb.tick);const c=ac();amb.v.gain.linearRampToValueAtTime(0,c.currentTime+.6);const s=amb.s;setTimeout(()=>s.stop(),700);amb=null}
$("#snd").onclick=()=>{on=!on;$("#snd").setAttribute("aria-pressed",on);$("#wave").setAttribute("opacity",on?1:.35);try{ac().resume();on?startAmb():stopAmb()}catch(e){}};
