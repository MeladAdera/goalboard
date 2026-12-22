// Ported from the single-file prototype (prototype/index.html). Typing is loose for now.
import { $ } from "./dom";

export let AC,amb=null,on=false;
export const ac=()=>AC||(AC=new ((window as any).AudioContext||(window as any).webkitAudioContext)());
export function noise(sec){const c=ac(),b=c.createBuffer(1,c.sampleRate*sec,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
export function blip(f=1800,q=6,dur=.05,g=.25){if(!on)return;const c=ac(),s=c.createBufferSource(),bp=c.createBiquadFilter(),v=c.createGain();s.buffer=noise(dur);bp.type="bandpass";bp.frequency.value=f;bp.Q.value=q;v.gain.setValueAtTime(g,c.currentTime);v.gain.exponentialRampToValueAtTime(.001,c.currentTime+dur);s.connect(bp).connect(v).connect(c.destination);s.start()}
export function thump(){if(!on)return;const c=ac(),o=c.createOscillator(),v=c.createGain();o.frequency.setValueAtTime(180,c.currentTime);o.frequency.exponentialRampToValueAtTime(60,c.currentTime+.12);v.gain.setValueAtTime(.25,c.currentTime);v.gain.exponentialRampToValueAtTime(.001,c.currentTime+.15);o.connect(v).connect(c.destination);o.start();o.stop(c.currentTime+.16)}
export function pinSnd(){blip(2600,4,.04,.3);thump();navigator.vibrate?.(12)}
export function chime(){if(!on)return;const c=ac();[523,659,784,1046].forEach((f,i)=>{const o=c.createOscillator(),v=c.createGain(),s=c.currentTime+i*.18;o.type="sine";o.frequency.value=f;v.gain.setValueAtTime(0,s);v.gain.linearRampToValueAtTime(.12,s+.02);v.gain.exponentialRampToValueAtTime(.001,s+1.6);o.connect(v).connect(c.destination);o.start(s);o.stop(s+1.7)})}
/* Room sound: «Jingle Bells» (J. L. Pierpont, 1857, public domain), chorus only, played by a soft music box
   with a quiet bass on beats 1 and 3 and a light shaker on 2 and 4. Synthesized, no audio files.
   A small scheduler queues notes about a second ahead on the audio clock, so timing stays exact even
   when the page is busy drawing the room. */
const BPM=112,BEAT=60/BPM,LOOP=68;                                       // 64 beats of chorus + 4 beats of rest
const NT={C:523.25,D:587.33,E:659.25,F:698.46,G:783.99};
const MEL="E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2 E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1 F1 F1 E1 E1 E.5 E.5 G1 G1 F1 D1 C4";
const BF={C:[130.81,196],F:[174.61,261.63],D:[146.83,220],G:[196,293.66]};
const EV:number[][]=[];{let b=0;for(const n of MEL.split(" ")){const d=parseFloat(n.slice(1));EV.push([b,0,NT[n[0]],d]);b+=d}
  "CCCCFCDGCCCCFCGC".split("").forEach((k,i)=>EV.push([i*4,1,BF[k][0]],[i*4+2,1,BF[k][1]],[i*4+1,2],[i*4+3,2]));EV.sort((a,b)=>a[0]-b[0])}
let shk=null;
function voice(out,e,at){const c=ac();
  if(e[1]==2){shk=shk||noise(.08);const s=c.createBufferSource(),bp=c.createBiquadFilter(),v=c.createGain();s.buffer=shk;bp.type="bandpass";bp.frequency.value=7000;bp.Q.value=.8;
    v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(.05,at+.005);v.gain.exponentialRampToValueAtTime(.0001,at+.07);s.connect(bp).connect(v).connect(out);s.start(at);return}
  const bass=e[1]==1,len=bass?1.1:Math.max(.9,e[3]*BEAT*1.3);
  const parts:[number,number,OscillatorType][]=bass?[[1,1,"triangle"]]:[[1,1,"sine"],[2,.28,"sine"],[3,.08,"sine"]];
  for(const[r,g,type]of parts){const o=c.createOscillator(),v=c.createGain();o.type=type;o.frequency.value=e[2]*r;
    v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime((bass?.07:.1)*g,at+.006);v.gain.exponentialRampToValueAtTime(.0001,at+len/r**.3);o.connect(v).connect(out);o.start(at);o.stop(at+len+.05)}}
export function startAmb(){if(amb)return;const c=ac(),out=c.createGain();out.gain.setValueAtTime(0,c.currentTime);out.gain.linearRampToValueAtTime(.55,c.currentTime+1.5);out.connect(c.destination);
  const st={out,start:c.currentTime+.15,i:0,timer:0};
  const tick=()=>{const now=c.currentTime;for(;;){if(st.i>=EV.length){st.start+=LOOP*BEAT;st.i=0}const e=EV[st.i],at=st.start+e[0]*BEAT;if(at>now+1.2)break;if(at>=now-.05)voice(out,e,at);st.i++}};
  tick();st.timer=window.setInterval(tick,250);amb=st}
export function stopAmb(){if(!amb)return;clearInterval(amb.timer);const c=ac(),out=amb.out;out.gain.cancelScheduledValues(c.currentTime);out.gain.setValueAtTime(out.gain.value,c.currentTime);out.gain.linearRampToValueAtTime(0,c.currentTime+.6);setTimeout(()=>out.disconnect(),2600);amb=null}
/** Turn room sounds on or off (the chip, or the tree tap). */
let touched=false;
export function setSound(v:boolean){on=v;$("#snd").setAttribute("aria-pressed",String(on));$("#wave").setAttribute("opacity",on?1:.35);try{ac().resume();on?startAmb():stopAmb()}catch(e){}}
/** «ضوّي الشجرة»: the music starts with the tree, unless the visitor already chose with the chip. */
export function autoSound(){if(!touched&&!on)setSound(true);else unlockAudio()}
$("#snd").onclick=()=>{touched=true;setSound(!on)};
/* hidden tab: pause the audio clock (the music and its scheduler pause with it), resume on return */
document.addEventListener("visibilitychange",()=>{try{if(!AC)return;if(document.hidden)AC.suspend();else if(on)AC.resume()}catch(e){}});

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
