// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { $ } from "./dom";

export let AC,amb=null,on=false;
export const ac=()=>AC||(AC=new ((window as any).AudioContext||(window as any).webkitAudioContext)());
export function noise(sec){const c=ac(),b=c.createBuffer(1,c.sampleRate*sec,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
export function blip(f=1800,q=6,dur=.05,g=.25){if(!on)return;const c=ac(),s=c.createBufferSource(),bp=c.createBiquadFilter(),v=c.createGain();s.buffer=noise(dur);bp.type="bandpass";bp.frequency.value=f;bp.Q.value=q;v.gain.setValueAtTime(g,c.currentTime);v.gain.exponentialRampToValueAtTime(.001,c.currentTime+dur);s.connect(bp).connect(v).connect(c.destination);s.start()}
export function thump(){if(!on)return;const c=ac(),o=c.createOscillator(),v=c.createGain();o.frequency.setValueAtTime(180,c.currentTime);o.frequency.exponentialRampToValueAtTime(60,c.currentTime+.12);v.gain.setValueAtTime(.25,c.currentTime);v.gain.exponentialRampToValueAtTime(.001,c.currentTime+.15);o.connect(v).connect(c.destination);o.start();o.stop(c.currentTime+.16)}
export function pinSnd(){blip(2600,4,.04,.3);thump();navigator.vibrate?.(12)}
export function chime(){if(!on)return;const c=ac();[523,659,784,1046].forEach((f,i)=>{const o=c.createOscillator(),v=c.createGain(),s=c.currentTime+i*.18;o.type="sine";o.frequency.value=f;v.gain.setValueAtTime(0,s);v.gain.linearRampToValueAtTime(.12,s+.02);v.gain.exponentialRampToValueAtTime(.001,s+1.6);o.connect(v).connect(c.destination);o.start(s);o.stop(s+1.7)})}
export function startAmb(){const c=ac(),s=c.createBufferSource(),lp=c.createBiquadFilter(),v=c.createGain();s.buffer=noise(3);s.loop=true;lp.type="lowpass";lp.frequency.value=900;v.gain.value=0;v.gain.linearRampToValueAtTime(.05,c.currentTime+2);s.connect(lp).connect(v).connect(c.destination);s.start();const tick=setInterval(()=>blip(4200,12,.015,.08),1000);amb={s,v,tick}}
export function stopAmb(){if(!amb)return;clearInterval(amb.tick);const c=ac();amb.v.gain.linearRampToValueAtTime(0,c.currentTime+.6);const s=amb.s;setTimeout(()=>s.stop(),700);amb=null}
$("#snd").onclick=()=>{on=!on;$("#snd").setAttribute("aria-pressed",on);$("#wave").setAttribute("opacity",on?1:.35);try{ac().resume();on?startAmb():stopAmb()}catch(e){}};

/** Wake the audio up inside a tap, so a sound scheduled a few seconds later is allowed to play. */
export function unlockAudio(){try{const c=ac();if(c.state==="suspended")c.resume()}catch(e){}}
/** Sleigh bells passing from left to right with Santa (dur seconds). Synthesized: each shake is 1-3 small
    bells, each bell three inharmonic partials with a quick decay. Louder in the middle of the flight.
    It plays even when room sounds are off: a single soft answer to the visitor's own tap (decided 2026-12-22). */
export function sleighBells(dur=4.6){try{const c=ac(),t0=c.currentTime+.05,out=c.createGain();out.gain.value=.5;
  const pan=c.createStereoPanner?c.createStereoPanner():null;
  if(pan){pan.pan.setValueAtTime(-.85,t0);pan.pan.linearRampToValueAtTime(.85,t0+dur);out.connect(pan).connect(c.destination)}else out.connect(c.destination);
  for(let t=0;t<dur;t+=.09+Math.random()*.07){const env=.25+.75*Math.sin(Math.PI*t/dur)**1.5,n=1+Math.floor(Math.random()*3);
    for(let k=0;k<n;k++){const s=t0+t+k*.017+Math.random()*.01,f=2500+Math.random()*1900;
      for(const[r,g]of[[1,1],[2.76,.45],[5.4,.2]]){const o=c.createOscillator(),v=c.createGain();o.type="sine";o.frequency.value=f*r;
        v.gain.setValueAtTime(0,s);v.gain.linearRampToValueAtTime(.05*g*env,s+.004);v.gain.exponentialRampToValueAtTime(.0001,s+.24/Math.sqrt(r));
        o.connect(v).connect(out);o.start(s);o.stop(s+.3)}}}return out}catch(e){return null}}
