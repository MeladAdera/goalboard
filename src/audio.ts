// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { $ } from "./dom";

export let AC,amb=null,on=false;
export const ac=()=>AC||(AC=new ((window as any).AudioContext||(window as any).webkitAudioContext)());
export function noise(sec){const c=ac(),b=c.createBuffer(1,c.sampleRate*sec,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
export function blip(f=1800,q=6,dur=.05,g=.25){if(!on)return;const c=ac(),s=c.createBufferSource(),bp=c.createBiquadFilter(),v=c.createGain();s.buffer=noise(dur);bp.type="bandpass";bp.frequency.value=f;bp.Q.value=q;v.gain.setValueAtTime(g,c.currentTime);v.gain.exponentialRampToValueAtTime(.001,c.currentTime+dur);s.connect(bp).connect(v).connect(c.destination);s.start()}
export function thump(){if(!on)return;const c=ac(),o=c.createOscillator(),v=c.createGain();o.frequency.setValueAtTime(180,c.currentTime);o.frequency.exponentialRampToValueAtTime(60,c.currentTime+.12);v.gain.setValueAtTime(.25,c.currentTime);v.gain.exponentialRampToValueAtTime(.001,c.currentTime+.15);o.connect(v).connect(c.destination);o.start();o.stop(c.currentTime+.16)}
export function pinSnd(){blip(2600,4,.04,.3);thump();navigator.vibrate?.(12)}
export function chime(){if(!on)return;const c=ac();[523,659,784,1046].forEach((f,i)=>{const o=c.createOscillator(),v=c.createGain(),s=c.currentTime+i*.18;o.type="sine";o.frequency.value=f;v.gain.setValueAtTime(0,s);v.gain.linearRampToValueAtTime(.12,s+.02);v.gain.exponentialRampToValueAtTime(.001,s+1.6);o.connect(v).connect(c.destination);o.start(s);o.stop(s+1.7)})}
/* background music: a soft, original bell melody (music-box bells + a light sleigh-bell jingle), made live with Web Audio.
   Notes are scheduled a little ahead of time so the rhythm stays steady even when the page is busy. */
const N:any={G4:392,A4:440,C5:523.25,D5:587.33,E5:659.25,G5:783.99,A5:880,C6:1046.5,C4:261.63,A3:220,F3:174.61,G3:196};
// phrases of 8 eighth notes ("-" = rest) and the soft low note under each
const PH:[string[],string][]=[[["E5","G5","A5","G5","E5","-","D5","-"],"C4"],[["C5","E5","G5","C6","-","A5","G5","-"],"A3"],
  [["A4","C5","E5","D5","C5","-","G4","-"],"F3"],[["G5","E5","D5","E5","G5","-","-","-"],"G3"],
  [["D5","E5","G5","E5","D5","C5","-","-"],"F3"],[["C5","-","E5","-","G5","A5","G5","-"],"C4"]];
const EIGHTH=.36;
function bell(c,out,f,t,g){for(const[m,k,d]of[[1,1,2.4],[2,.28,1.1],[3,.07,.6],[4.2,.03,.35]]){const o=c.createOscillator(),v=c.createGain();o.type="sine";o.frequency.value=f*m;
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g*k,t+.006);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(out);o.start(t);o.stop(t+d+.05)}}
function jingle(c,out,t,g){const s=c.createBufferSource(),hp=c.createBiquadFilter(),v=c.createGain();s.buffer=noise(.12);hp.type="bandpass";hp.frequency.value=7000+Math.random()*1500;hp.Q.value=3;
  v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+.1);s.connect(hp).connect(v).connect(out);s.start(t);s.stop(t+.12)}
export function startAmb(){const c=ac(),master=c.createGain(),dl=c.createDelay(),fb=c.createGain(),lp=c.createBiquadFilter();
  master.gain.value=0;master.gain.linearRampToValueAtTime(.55,c.currentTime+2);
  dl.delayTime.value=EIGHTH*1.5;fb.gain.value=.28;lp.type="lowpass";lp.frequency.value=2800; // a little echo for space
  master.connect(c.destination);master.connect(dl);dl.connect(lp).connect(fb).connect(dl);lp.connect(c.destination);
  let next=c.currentTime+.3,last=-1;
  const plan=()=>{while(next<c.currentTime+1.2){let k=Math.floor(Math.random()*PH.length);if(k==last)k=(k+1)%PH.length;last=k;const[notes,low]=PH[k];
      bell(c,master,N[low],next,.05);
      notes.forEach((n,i)=>{const t=next+i*EIGHTH;if(n!="-")bell(c,master,N[n],t,.075+Math.random()*.02);if(i%2==1)jingle(c,master,t,.012)});
      next+=notes.length*EIGHTH+(Math.random()<.35?EIGHTH*4:0)}}; // sometimes a short pause between phrases
  plan();const tick=setInterval(plan,250);amb={v:master,tick}}
export function stopAmb(){if(!amb)return;clearInterval(amb.tick);const c=ac(),v=amb.v;v.gain.cancelScheduledValues(c.currentTime);v.gain.setValueAtTime(v.gain.value,c.currentTime);v.gain.linearRampToValueAtTime(0,c.currentTime+.6);setTimeout(()=>v.disconnect(),2500);amb=null}
$("#snd").onclick=()=>{on=!on;$("#snd").setAttribute("aria-pressed",on);$("#wave").setAttribute("opacity",on?1:.35);try{ac().resume();on?startAmb():stopAmb()}catch(e){}};
