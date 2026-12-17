{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const T=WR.fillDeep({ar:{sound:"أصوات الغرفة",t0:"الليلة الأخيرة من {YA}",p0:"غرفة صغيرة، وشجرة عيد، وشمعة، وسنة عم تخلص. ضوّيها، وخود وقتك.",b0:"ضوّي الغرفة",hint:"اسحب لتتفرّج حواليك، واضغط على أي غرض بيلمع",hintTouch:"اسحب بإصبعك لتتفرّج، واضغط على أي غرض بيلمع",
t1:"شو بدك تترك ورا ضهرك؟",p1:"خوف، عادة، زعل، أو شي ما عاد يشبهك. اكتبه، وخلّي الشمعة تاخده.",ph1:"بترك ورايي…",b1:"خلّيه يروح",afterFare:"خفّ الحِمل. هلق دور البورد على الحيط",
t2:"كلمة وحدة لـ{NA}",p2:"الكلمة يلي بدك ترجعلها كل ما تضيع. رح تنزل على راس البورد.",ph2:"أو اكتب كلمتك",b2:"علّقها على البورد",
empty:"ضيف أول صورة أو أمنية من تحت، واسحبها لوين ما بدك",rot:"لفّ",front:"لقدّام",del:"شيل",tphoto:"صورك",tlib:"مكتبة",tnote:"أمنية",tquote:"عبارة",b3:"علّقها على الحيط",afterBoard:"شوف بوردك عالحيط. لمّا تخلص، الظرف ناطرك",
slib:"اختار من المكتبة",snote:"اكتب أمنيتك بخط إيدك",ph3:"أزور جدّتي كل جمعة",pin:"ثبّتها",squote:"عبارات تحطّها قدّام عينك",close:"سكّر",sdeco:"زينة صغيرة",
t4:"رسالة لإلك، بعد سنة",p4:"رح نرجّعلك ياها بكانون الأول {NA}. احكيلو شو بتتمنالو، وشو بدك تتذكّر.",ph4:"عزيزي أنا بـ{NA}…",b4:"اختم الرسالة",afterLetter:"الرسالة مختومة. الساعة قرّبت على ١٢",
long:"اضغط مطوّلاً على الصورة لتحفظها كخلفية",again:"ابدأ من جديد",back:"رجوع للغرفة",tag:"نموذج أولي للتجربة · الصور والعبارات أمثلة",
e1:"اكتب شي صغير أول",e2:"اختار كلمة أو اكتب وحدة",e3:"اكتب أمنيتك أول",e4:"اكتب سطر واحد على الأقل",hello:"أهلاً {NA}",hsub:w=>`سنتك عنوانها «${w}». هيك رح تضل بوردك قدّام عينك كل يوم.`,year:"{NA}",seal:"{n2A}",nogl:"جهازك ما بيدعم الغرفة الثلاثية الأبعاد، بس فيك تكمّل من الأزرار تحت",
hs:{candle:"الشمعة",board:"البورد",letter:"الظرف",clock:"الساعة"},hsd:{candle:"ودّع {YA}",board:"علّق أحلامك",letter:"رسالة لإلك",clock:"منتصف الليل"},
th:{cream:"كريمي",blush:"وردي",xmas:"أحمر العيد",cork:"فلين",navy:"كحلي"},deco:{rbow:"فيونكة مخمل",bow:"فيونكة ساتان",bauble:"كرة زينة",cane:"عصاية سكاكر",flake:"ندفة تلج",star:"نجمة دهبية",holly:"ورق هولي",lights:"أضواء صغيرة",merry:"ستيكر العيد",stk:"ستيكر {NA}",washi:"شريط بقلوب"},merry:"ميلاد مجيد",gift:["فتحت هدية: ستيكر العيد صار بمكتبتك","فتحت هدية: هالسنة إلك، ما تستعجل","فتحت هدية: يلي جاي أحلى، صدّق"],
words:["سلام","نمو","شجاعة","توازن","حب","بداية","صبر","امتنان"],
lib:{travel:"سفر",family:"العائلة",health:"صحة",study:"علم",love:"حب",money:"رزق",faith:"إيمان",home:"بيت",self:"أنا أولاً"},
quotes:["ستأتيك الأشياء على قدر سعيك","Make yourself a priority","لا تستعجل، كل شي بوقته حلو","هالسنة رح أكون ألطف مع حالي","الحلم الكبير بيبلّش بخطوة صغيرة","سنة البيت الدافي والقلب الهادي"]},
en:{sound:"Room sounds",t0:"The last night of {Y}",p0:"A small room, a Christmas tree, a candle, and a year coming to an end. Turn on the light, and take your time.",b0:"Turn on the light",hint:"Drag to look around, click anything that glows",hintTouch:"Swipe to look around, tap anything that glows",
t1:"What will you leave behind?",p1:"A fear, a habit, a hurt, something that no longer fits you. Write it, and let the candle take it.",ph1:"I'm leaving behind…",b1:"Let it go",afterFare:"Lighter already. The board on the wall is next",
t2:"One word for {N}",p2:"The word you'll come back to when you feel lost. It goes at the top of your board.",ph2:"Or write your own",b2:"Pin it to the board",
empty:"Add your first photo or wish below, then drag it anywhere",rot:"Tilt",front:"To front",del:"Remove",tphoto:"Photos",tlib:"Library",tnote:"Wish",tquote:"Quote",b3:"Hang it on the wall",afterBoard:"There it is on the wall. The envelope is waiting when you're ready",
slib:"Pick from the library",snote:"Write your wish by hand",ph3:"Visit grandma every Friday",pin:"Pin it",squote:"Words to keep in sight",close:"Close",sdeco:"Little touches",
t4:"A letter to you, a year from now",p4:"We'll send it back to you in December {N}. Tell yourself what you hope for and what to remember.",ph4:"Dear me in {N}…",b4:"Seal the letter",afterLetter:"Sealed. The clock is close to midnight",
long:"Long-press the image to save it as your wallpaper",again:"Start over",back:"Back to the room",tag:"Prototype to try · photos and quotes are samples",
e1:"Write something small first",e2:"Pick a word or write one",e3:"Write your wish first",e4:"Write at least one line",hello:"Hello {N}",hsub:w=>`Your year is called “${w}”. This is how your board stays in sight every day.`,year:"{N}",seal:"{n2}",nogl:"Your device can't show the 3D room, but you can continue with the buttons below",
hs:{candle:"The candle",board:"The board",letter:"The envelope",clock:"The clock"},hsd:{candle:"Let go of {Y}",board:"Pin your dreams",letter:"A letter to you",clock:"Midnight"},
th:{cream:"Cream",blush:"Blush",xmas:"Festive red",cork:"Cork",navy:"Navy"},deco:{rbow:"Velvet bow",bow:"Satin bow",bauble:"Bauble",cane:"Candy cane",flake:"Snowflake",star:"Gold star",holly:"Holly",lights:"Tiny lights",merry:"Festive sticker",stk:"{N} sticker",washi:"Heart tape"},merry:"Merry & Bright",gift:["You opened a gift: the festive sticker is in your library","You opened a gift: this year is yours, no rush","You opened a gift: the best is still coming"],
words:["Peace","Growth","Courage","Balance","Love","Begin","Patience","Gratitude"],
lib:{travel:"Travel",family:"Family",health:"Health",study:"Learning",love:"Love",money:"Abundance",faith:"Faith",home:"Home",self:"Me first"},
quotes:["What's meant for you will find you","Make yourself a priority","Slow down, everything blooms on time","This year I'll be gentler with myself","Big dreams start with small steps","A warm home and a quiet heart"]}});
const EPH=WR.fillDeep({travel:["ticket","f-mono","#e6ecee","#1d3340","BOARDING PASS · DAM → ∞ · {N}"],family:["card","f-hand","#fbf8ef","#26284a",""],health:["cut","f-serif","#ebe6da","#111","PAGE {n2} · WELLNESS"],study:["receipt","f-mono","#f1ece0","#333","LIBRARY CARD · DUE 31.12.{n2}"],love:["cut","f-serif","#efc6c0","#5b1d24","VOL. {n2} · ISSUE 01"],money:["receipt","f-mono","#f7f4ec","#2a2a2a","RECEIPT #{N} · PAID IN FULL"],faith:["","f-hand","#efe4c6","#6d4a12","· {HA} ·"],home:["ktag","f-hand","#c49b6b","#3a2412",""],self:["cut","f-sans","#171512","#f4efe6","MAKE YOURSELF A PRIORITY"]});
const TH={cream:{bg:"#e9dfcf",dot:["#d8ccb6","#f5eee2"],fr:"#c9b08a",pins:["#f6f1e7","#c9a24a","#d99aa6","#8fa58a"],rb:["#fbd3de","#eba3b8","#c27088"]},
blush:{bg:"#e8c8c4",dot:["#d9b3ae","#f3dcd8"],fr:"#eadad2",pins:["#fbf6f2","#d4af5a","#c76f86"],rb:["#fff3f6","#f4c9d6","#d796ab"]},
cork:{bg:"#b4875a",dot:["#9b7148","#c79a6a"],fr:"#5a3a22",pins:["#b8392e","#e9b44c","#5f8fb0","#7ea36b"],rb:["#d8574f","#a3241f","#6e1411"]},
xmas:{bg:"#7a1d22",dot:["#651619","#8e2a2e"],fr:"#2f4a35",pins:["#e2c27a","#f6f1e7","#c9a24a"],rb:["#f7e2a6","#d6b05a","#8f6a22"]},
navy:{bg:"#1f2b45",dot:["#18223a","#2b3959"],fr:"#c9a45a",pins:["#e2c27a","#f6f1e7","#c9a24a"],rb:["#f7e2a6","#d6b05a","#8f6a22"]}};
let L="ar",S={word:"",items:[],letter:"",theme:"cream",done:{}},sel=null;
try{const d=JSON.parse(localStorage.getItem("wishroom2"));if(d&&Array.isArray(d.items))S=Object.assign(S,d)}catch(e){}
S.done=S.done||{};
const save=()=>{try{localStorage.setItem("wishroom2",JSON.stringify(S))}catch(e){}};
const t=k=>T[L][k];
const th=()=>TH[S.theme]||TH.cream;
const pinC=id=>{const p=th().pins;return p[id%p.length]};
const eph=k=>{const[c,f,bg,ink,sub]=EPH[k];return`<div class="eph ${c} ${f}" style="--bg:${bg};--ink2:${ink}">${sub?`<small>${sub}</small>`:""}<b>${t("lib")[k]}</b></div>`};
const DSVG={
cane:()=>`<svg class="xs" style="--w:13cqw" viewBox="0 0 60 130"><defs><pattern id="cs" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="14" height="14" fill="#fbf6ee"/><rect width="6" height="14" fill="#c4161f"/></pattern><linearGradient id="csh" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".35" stop-color="#fff" stop-opacity=".45"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs><path d="M40 125V35a16 16 0 0 0-32 0v6" fill="none" stroke="url(#cs)" stroke-width="13" stroke-linecap="round"/><path d="M40 125V35a16 16 0 0 0-32 0v6" fill="none" stroke="url(#csh)" stroke-width="13" stroke-linecap="round" opacity=".7"/></svg>`,
flake:()=>`<svg class="xs" style="--w:20cqw" viewBox="-50 -50 100 100"><g stroke="#fdfdfb" stroke-width="4.5" stroke-linecap="round" fill="none">${[0,60,120,180,240,300].map(a=>`<g transform="rotate(${a})"><path d="M0 0V-44M0-16l-9-9M0-16l9-9M0-30l-7-7M0-30l7-7"/></g>`).join("")}</g><circle r="5" fill="#fdfdfb"/></svg>`,
star:()=>`<svg class="xs" style="--w:17cqw" viewBox="-50 -50 100 100"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".35" stop-color="#e3b85a"/><stop offset=".55" stop-color="#fbe7a6"/><stop offset=".8" stop-color="#a6772a"/><stop offset="1" stop-color="#e7c878"/></linearGradient></defs><path d="M0-46 13-15 46-14 20 7 29 40 0 21-29 40-20 7-46-14-13-15z" fill="url(#sg)" stroke="#8a6224" stroke-width="1"/><path d="M0-46 0 21M-46-14 20 7M46-14-20 7" stroke="#fff" stroke-opacity=".25"/></svg>`,
holly:()=>`<svg class="xs" style="--w:22cqw" viewBox="0 0 120 80"><defs><linearGradient id="hg" x1="0" x2="1"><stop offset="0" stop-color="#1f4a2a"/><stop offset=".5" stop-color="#3f7a45"/><stop offset="1" stop-color="#173a20"/></linearGradient><radialGradient id="bg" cx=".35" cy=".3"><stop offset="0" stop-color="#ffb3a8"/><stop offset=".3" stop-color="#d1222f"/><stop offset="1" stop-color="#5a0710"/></radialGradient></defs><path d="M58 42C44 22 22 14 4 18l6 7-8 6 9 4-5 8 10 1-2 9 10-4 2 9 8-6 5 7 5-8 6 4z" fill="url(#hg)"/><path d="M62 42c14-20 36-28 54-24l-6 7 8 6-9 4 5 8-10 1 2 9-10-4-2 9-8-6-5 7-5-8-6 4z" fill="url(#hg)"/><path d="M58 42 12 24M62 42l46-18" stroke="#9ccf8e" stroke-opacity=".5" stroke-width="1.2"/><circle cx="54" cy="48" r="8" fill="url(#bg)"/><circle cx="68" cy="50" r="8" fill="url(#bg)"/><circle cx="61" cy="38" r="8" fill="url(#bg)"/></svg>`,
lights:()=>`<svg class="lts" viewBox="0 0 260 46" style="overflow:visible"><defs><radialGradient id="lg1"><stop offset="0" stop-color="#fff6d8"/><stop offset=".4" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient></defs><path d="M0 6Q65 34 130 14T260 8" fill="none" stroke="#1a120c" stroke-width="1.6"/>${[18,52,88,124,160,196,232].map((x,i)=>{const y=6+Math.sin(i*.9)*5+14;return`<circle cx="${x}" cy="${y+8}" r="15" fill="url(#lg1)"/><rect x="${x-3}" y="${y-2}" width="6" height="5" rx="1" fill="#2a2a2a"/><ellipse cx="${x}" cy="${y+8}" rx="4.5" ry="7" fill="#fff4d0"/>`}).join("")}</svg>`};
const touch=matchMedia("(pointer:coarse)").matches;

/* ---------- audio ---------- */
let AC,amb=null,on=false;
const ac=()=>AC||(AC=new (window.AudioContext||window.webkitAudioContext)());
function noise(sec){const c=ac(),b=c.createBuffer(1,c.sampleRate*sec,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
function blip(f=1800,q=6,dur=.05,g=.25){if(!on)return;const c=ac(),s=c.createBufferSource(),bp=c.createBiquadFilter(),v=c.createGain();s.buffer=noise(dur);bp.type="bandpass";bp.frequency.value=f;bp.Q.value=q;v.gain.setValueAtTime(g,c.currentTime);v.gain.exponentialRampToValueAtTime(.001,c.currentTime+dur);s.connect(bp).connect(v).connect(c.destination);s.start()}
function thump(){if(!on)return;const c=ac(),o=c.createOscillator(),v=c.createGain();o.frequency.setValueAtTime(180,c.currentTime);o.frequency.exponentialRampToValueAtTime(60,c.currentTime+.12);v.gain.setValueAtTime(.25,c.currentTime);v.gain.exponentialRampToValueAtTime(.001,c.currentTime+.15);o.connect(v).connect(c.destination);o.start();o.stop(c.currentTime+.16)}
function pinSnd(){blip(2600,4,.04,.3);thump();navigator.vibrate?.(12)}
function chime(){if(!on)return;const c=ac();[523,659,784,1046].forEach((f,i)=>{const o=c.createOscillator(),v=c.createGain(),s=c.currentTime+i*.18;o.type="sine";o.frequency.value=f;v.gain.setValueAtTime(0,s);v.gain.linearRampToValueAtTime(.12,s+.02);v.gain.exponentialRampToValueAtTime(.001,s+1.6);o.connect(v).connect(c.destination);o.start(s);o.stop(s+1.7)})}
function startAmb(){const c=ac(),s=c.createBufferSource(),lp=c.createBiquadFilter(),v=c.createGain();s.buffer=noise(3);s.loop=true;lp.type="lowpass";lp.frequency.value=900;v.gain.value=0;v.gain.linearRampToValueAtTime(.05,c.currentTime+2);s.connect(lp).connect(v).connect(c.destination);s.start();const tick=setInterval(()=>blip(4200,12,.015,.08),1000);amb={s,v,tick}}
function stopAmb(){if(!amb)return;clearInterval(amb.tick);const c=ac();amb.v.gain.linearRampToValueAtTime(0,c.currentTime+.6);const s=amb.s;setTimeout(()=>s.stop(),700);amb=null}
$("#snd").onclick=()=>{on=!on;$("#snd").setAttribute("aria-pressed",on);$("#wave").setAttribute("opacity",on?1:.35);try{ac().resume();on?startAmb():stopAmb()}catch(e){}};

/* ---------- i18n ---------- */
function applyLang(){
  document.documentElement.lang=L;document.documentElement.dir=L=="ar"?"rtl":"ltr";
  $$("[data-t]").forEach(e=>{const v=t(e.dataset.t);if(typeof v=="string")e.textContent=v});
  $$("[data-tp]").forEach(e=>e.placeholder=t(e.dataset.tp));
  $("#lang").textContent=L=="ar"?"English":"عربي";
  $("#sealc").textContent=t("seal");$("#hello").textContent=t("hello");
  drawWords();drawLib();drawQuotes();drawThemes();drawDeco();drawBoard();drawDock();drawLabels();
}
$("#lang").onclick=()=>{L=L=="ar"?"en":"ar";applyLang();updateBoardTex()};

/* ---------- overlays ---------- */
let cur=null;
const HS=["candle","board","letter","clock"];
const ICON={candle:'<path d="M12 3c2 3-1 4 0 6M9 10h6v11H9z"/>',board:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 8h4M8 12h8M8 16h5"/>',letter:'<rect x="3" y="6" width="18" height="12" rx="1"/><path d="m3 7 9 6 9-6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'};
function drawDock(){$("#dock").innerHTML=HS.map(k=>`<button data-hs="${k}" class="${S.done[k]?"done":""}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${ICON[k]}</svg><span>${t("hs")[k]}</span></button>`).join("")}
function show(id){$$(".ov").forEach(o=>o.classList.remove("on"));if(id){$("#"+id).classList.add("on");$("#back").classList.add("on")}else $("#back").classList.remove("on");$("#dock").classList.toggle("on",!id&&lit);$("#hint").classList.remove("on")}
function openHS(k){if(cur)return;cur=k;blip(1100,2,.06,.1);
  fly(k,()=>{if(k=="candle")show("o-fare");else if(k=="board")show(S.word?"o-board":"o-word"),drawBoard();else if(k=="letter")show("o-letter");else{show("o-mid");midnight()}})}
function toRoom(msg){show(null);cur=null;fly(null);if(msg)toast(msg)}
document.addEventListener("click",e=>{const b=e.target.closest("[data-hs]");if(b)openHS(b.dataset.hs);if(e.target.closest("[data-close]"))closeSheets()});
$("#back").onclick=()=>{if(cur=="board"&&$("#o-board").classList.contains("on"))updateBoardTex();toRoom()};
addEventListener("keydown",e=>{if(e.key=="Escape"){if($(".sheet.on"))closeSheets();else if(cur)$("#back").click()}});
let tt;function toast(m){const h=$("#hint");h.textContent=m;h.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>h.classList.remove("on"),5200)}

/* ---------- farewell ---------- */
$("#fare").oninput=()=>$("#e1").textContent="";
$("#burn").onclick=()=>{const tx=$("#fare").value.trim();if(!tx){$("#e1").textContent=t("e1");return}
  const r=$("#fare").getBoundingClientRect(),chars=[...tx].slice(0,90);
  chars.forEach((ch,i)=>{if(ch==" ")return;const s=document.createElement("span");s.className="ash";s.textContent=ch;s.style.left=r.left+((i*17)%(r.width-20))+"px";s.style.top=r.top+20+Math.floor(i*17/(r.width-20))*32+"px";document.body.appendChild(s);
    setTimeout(()=>{s.style.transform=`translate(${(Math.random()-.5)*160}px,${-160-Math.random()*240}px) rotate(${(Math.random()-.5)*180}deg)`;s.style.opacity=0;s.style.color="#6d5f55"},40+i*18);setTimeout(()=>s.remove(),2600+i*18)});
  $("#pap").classList.add("gone");for(let i=0;i<10;i++)setTimeout(()=>blip(600+Math.random()*900,1,.12,.12),i*120);flare=1;
  setTimeout(()=>{$("#fare").value="";$("#pap").classList.remove("gone");S.done.candle=1;save();drawDock();drawLabels();toRoom(t("afterFare"))},2400)};

/* ---------- word ---------- */
function drawWords(){$("#words").innerHTML=t("words").map(w=>`<button class="w" aria-pressed="${S.word==w}">${w}</button>`).join("");$("#bigw").textContent=S.word}
$("#words").onclick=e=>{const b=e.target.closest(".w");if(!b)return;S.word=b.textContent;$("#own").value="";drawWords();blip(2200,8,.03,.15);$("#e2").textContent=""};
$("#own").oninput=e=>{S.word=e.target.value.trim();$("#bigw").textContent=S.word;$$(".w").forEach(b=>b.setAttribute("aria-pressed",false));$("#e2").textContent=""};
$("#w-go").onclick=()=>{if(!S.word){$("#e2").textContent=t("e2");return}save();drawBoard();show("o-board");pinSnd()};

/* ---------- board editor ---------- */
const board=$("#board");
function itemHTML(it){const pc=`--pc:${pinC(it.id)}`;
  if(it.type=="deco"){const r=it.d=="rbow"?["#d8434a","#9c1620","#55070d"]:th().rb;if(DSVG[it.d])return DSVG[it.d]();if(it.d=="bauble")return`<div class="bbl"></div>`;if(it.d=="merry")return`<div class="mer"><span class="o">${t("merry")}</span><span class="f">${t("merry")}</span></div>`;if(it.d=="bow"||it.d=="rbow")return`<div class="bow" style="--rb1:${r[0]};--rb2:${r[1]};--rb3:${r[2]}"><span class="lp"></span><span class="lp"></span><span class="tl"></span><span class="tl"></span><span class="kn"></span></div>`;if(it.d=="stk")return`<div class="stk"><span class="o">${WR.y.N}</span><span class="f">${WR.y.N}</span></div>`;return`<div class="washi"></div>`}
  if(it.type=="photo")return`<div class="pol${it.fresh?" dev":""}"><span class="tape"></span><div class="im" style="background-image:url(${it.src})"></div></div>`;
  if(it.type=="lib")return eph(it.k).replace('">',`"><span class="pin" style="${pc}"></span>`);
  if(it.type=="note")return`<div class="note"><span class="pin" style="${pc}"></span></div>`;
  return`<div class="quo${it.id%2?" lt":""}"><span class="tape"></span></div>`}
function drawBoard(){$("#bwrap").dataset.th=S.theme||"cream";$$("#board .it").forEach(e=>e.remove());const bw=$("#bword");bw.innerHTML="";bw.append(S.word||"…");const sm=document.createElement("small");sm.textContent=t("year");bw.append(sm);
  S.items.forEach(it=>{const d=document.createElement("div");d.className="it";d.dataset.id=it.id;d.style.left=it.x+"%";d.style.top=it.y+"%";d.style.setProperty("--r",it.r+"deg");d.style.zIndex=it.z||2;d.innerHTML=itemHTML(it);
    if(it.type=="note"||it.type=="quote")d.firstElementChild.append(it.text);
    if(it.isNew){d.classList.add("drop");delete it.isNew}
    board.insertBefore(d,$("#selbar"))});
  S.items.forEach(i=>delete i.fresh);
  $("#empty").style.display=S.items.length?"none":"";markSel()}
let nid=S.items.reduce((m,i)=>Math.max(m,i.id),0)+1;
function add(o){const it={id:nid++,x:20+Math.random()*60,y:24+Math.random()*58,r:Math.round((Math.random()-.5)*14),z:10+nid,isNew:true,...o};S.items.push(it);sel=it.id;drawBoard();save();pinSnd()}
function markSel(){$$("#board .it").forEach(e=>e.classList.toggle("sel",+e.dataset.id===sel));$("#selbar").classList.toggle("on",sel!=null&&S.items.some(i=>i.id===sel))}
let drag=null;
board.addEventListener("pointerdown",e=>{const el=e.target.closest(".it");if(!el){sel=null;markSel();return}
  const id=+el.dataset.id,it=S.items.find(i=>i.id===id),r=board.getBoundingClientRect();sel=id;markSel();el.classList.add("drag");el.setPointerCapture(e.pointerId);
  drag={el,it,r,ox:e.clientX-(r.left+it.x/100*r.width),oy:e.clientY-(r.top+it.y/100*r.height),moved:false};blip(1400,5,.03,.1)});
board.addEventListener("pointermove",e=>{if(!drag)return;const{el,it,r}=drag;it.x=Math.min(96,Math.max(4,(e.clientX-drag.ox-r.left)/r.width*100));it.y=Math.min(96,Math.max(4,(e.clientY-drag.oy-r.top)/r.height*100));el.style.left=it.x+"%";el.style.top=it.y+"%";drag.moved=true});
const up=()=>{if(!drag)return;drag.el.classList.remove("drag");if(drag.moved)pinSnd();drag=null;save()};
board.addEventListener("pointerup",up);board.addEventListener("pointercancel",up);
$("#rot").onclick=()=>{const it=S.items.find(i=>i.id===sel);if(!it)return;it.r=it.r>=10?-10:it.r+5;drawBoard();save();blip(1800,6,.03,.12)};
$("#front").onclick=()=>{const it=S.items.find(i=>i.id===sel);if(!it)return;it.z=10+nid++;drawBoard();save()};
$("#del").onclick=()=>{S.items=S.items.filter(i=>i.id!==sel);sel=null;drawBoard();save();blip(500,2,.1,.15)};
function closeSheets(){$$(".sheet").forEach(s=>s.classList.remove("on"))}
$$("[data-sheet]").forEach(b=>b.onclick=()=>{$("#sh-"+b.dataset.sheet).classList.add("on");blip(1100,2,.06,.1)});
$$(".sheet").forEach(s=>s.addEventListener("click",e=>{if(e.target===s)closeSheets()}));
function drawLib(){$("#lg").innerHTML=Object.keys(EPH).map(k=>`<button data-k="${k}" aria-label="${t("lib")[k]}">${eph(k)}</button>`).join("")}
$("#lg").onclick=e=>{const b=e.target.closest("[data-k]");if(!b)return;closeSheets();add({type:"lib",k:b.dataset.k})};
function drawDeco(){$("#dg").innerHTML=Object.keys(t("deco")).map(d=>`<button data-d="${d}" aria-label="${t("deco")[d]}"><div style="pointer-events:none">${itemHTML({id:0,type:"deco",d})}</div>${t("deco")[d]}</button>`).join("")}
$("#dg").onclick=e=>{const b=e.target.closest("[data-d]");if(!b)return;closeSheets();add({type:"deco",d:b.dataset.d})};
function drawThemes(){$("#themes").innerHTML=Object.keys(TH).map(k=>`<button class="sw" data-th="${k}" aria-pressed="${(S.theme||"cream")==k}"><i style="background:${TH[k].bg}"></i>${t("th")[k]}</button>`).join("")}
$("#themes").onclick=e=>{const b=e.target.closest("[data-th]");if(!b)return;S.theme=b.dataset.th;drawThemes();drawBoard();save();blip(1600,3,.08,.15)};
function drawQuotes(){const q=$("#ql");q.innerHTML="";t("quotes").forEach(x=>{const b=document.createElement("button");b.textContent=x;q.append(b)})}
$("#ql").onclick=e=>{const b=e.target.closest("button");if(!b)return;closeSheets();add({type:"quote",text:b.textContent})};
$("#ntext").oninput=()=>$("#e3").textContent="";
$("#n-add").onclick=()=>{const v=$("#ntext").value.trim();if(!v){$("#e3").textContent=t("e3");return}closeSheets();$("#ntext").value="";add({type:"note",text:v})};
$("#file").onchange=e=>{[...e.target.files].slice(0,6).forEach(f=>{const img=new Image(),u=URL.createObjectURL(f);img.onload=()=>{const m=640,s=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=img.width*s;c.height=img.height*s;c.getContext("2d").drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);add({type:"photo",src:c.toDataURL("image/jpeg",.8),fresh:true})};img.src=u});e.target.value=""};
$("#b-done").onclick=()=>{sel=null;markSel();S.done.board=1;save();drawDock();drawLabels();updateBoardTex().then(()=>{show(null);cur=null;fly("boardView");toast(t("afterBoard"))})};

/* ---------- letter ---------- */
$("#letter").oninput=()=>$("#e4").textContent="";
$("#b-seal").onclick=()=>{const v=$("#letter").value.trim();if(!v){$("#e4").textContent=t("e4");return}S.letter=v;S.done.letter=1;save();$("#env").classList.add("shut");blip(700,2,.25,.2);setTimeout(thump,1000);
  setTimeout(()=>{$("#env").classList.remove("shut");drawDock();drawLabels();toRoom(t("afterLetter"))},2400)};

/* ---------- board → canvas ---------- */
function loadImg(src){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src})}
function wrap(c,tx,max,lh,x,y){const w=tx.split(" "),ls=[];let l="";for(const x2 of w){const tt=l?l+" "+x2:x2;if(c.measureText(tt).width>max&&l){ls.push(l);l=x2}else l=tt}ls.push(l);const h=ls.length*lh;ls.forEach((s,i)=>c.fillText(s,x,y-h/2+lh*(i+.5)));return h}
function pin(g,y,id){g.fillStyle=pinC(id);g.beginPath();g.arc(0,y+4,20,0,7);g.fill();g.fillStyle="rgba(255,255,255,.5)";g.beginPath();g.arc(-6,y-2,6,0,7);g.fill()}
function tape(g,y){g.save();g.rotate(-.07);g.fillStyle="rgba(240,215,160,.75)";g.fillRect(-90,y-24,180,46);g.restore()}
async function boardCanvas(){try{await document.fonts.ready}catch(e){}const W=1080,H=1440,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d"),TT=th();
  g.fillStyle=TT.bg;g.fillRect(0,0,W,H);for(let i=0;i<14000;i++){g.fillStyle=Math.random()<.5?TT.dot[0]:TT.dot[1];g.fillRect(Math.random()*W,Math.random()*H,3,3)}
  g.direction=L=="ar"?"rtl":"ltr";g.textAlign="center";g.textBaseline="middle";
  const hand=L=="ar"?'"Aref Ruqaa"':"Caveat";
  g.save();g.translate(W/2,150);g.rotate(-.035);g.shadowColor="rgba(0,0,0,.25)";g.shadowBlur=18;g.shadowOffsetY=8;g.fillStyle="#f7eedd";g.fillRect(-300,-85,600,165);g.shadowColor="transparent";g.fillStyle="#2b1e15";g.font=`700 92px ${hand}`;g.fillText(S.word||"…",0,-14);g.font="500 34px Tajawal";g.fillStyle="#b98a86";g.fillText(t("year"),0,56);g.restore();
  const items=[...S.items].sort((a,b)=>(a.z||0)-(b.z||0));
  for(const it of items){g.save();g.translate(it.x/100*W,it.y/100*H);g.rotate(it.r*Math.PI/180);g.shadowColor="rgba(0,0,0,.3)";g.shadowBlur=24;g.shadowOffsetY=12;
    if(it.type=="deco"&&["bauble","cane","flake","star","holly","lights","merry"].includes(it.d)){const sc={bauble:.8,cane:.6,flake:.55,star:.6,holly:.5,lights:1,merry:.7}[it.d];g.scale(sc,sc);
      if(it.d=="bauble"){const gr=g.createRadialGradient(-30,-30,6,0,0,110);gr.addColorStop(0,"#ffd0d0");gr.addColorStop(.12,"#d1222f");gr.addColorStop(.6,"#a3111d");gr.addColorStop(1,"#4e050b");g.fillStyle=gr;g.beginPath();g.arc(0,20,100,0,7);g.fill();g.shadowColor="transparent";g.fillStyle="#d8b45e";g.fillRect(-24,-100,48,30);g.strokeStyle="#c9a24a";g.lineWidth=5;g.beginPath();g.arc(0,-104,16,Math.PI,0);g.stroke()}
      else if(it.d=="cane"){g.lineCap="round";g.lineWidth=70;g.strokeStyle="#fbf6ee";g.beginPath();g.moveTo(60,260);g.lineTo(60,-120);g.arc(-30,-120,90,0,Math.PI,true);g.lineTo(-120,-90);g.stroke();g.shadowColor="transparent";g.setLineDash([28,34]);g.lineWidth=70;g.strokeStyle="#c4161f";g.stroke();g.setLineDash([])}
      else if(it.d=="flake"){g.strokeStyle="#fdfdfb";g.lineWidth=22;g.lineCap="round";for(let a=0;a<6;a++){g.save();g.rotate(a*Math.PI/3);g.beginPath();g.moveTo(0,0);g.lineTo(0,-190);g.moveTo(0,-70);g.lineTo(-40,-110);g.moveTo(0,-70);g.lineTo(40,-110);g.moveTo(0,-130);g.lineTo(-30,-160);g.moveTo(0,-130);g.lineTo(30,-160);g.stroke();g.restore()}}
      else if(it.d=="star"){const gr=g.createLinearGradient(-150,-150,150,150);gr.addColorStop(0,"#fff3c4");gr.addColorStop(.4,"#e3b85a");gr.addColorStop(.6,"#fbe7a6");gr.addColorStop(1,"#a6772a");g.fillStyle=gr;g.beginPath();for(let i=0;i<10;i++){const rr=i%2?65:150,a=i*Math.PI/5-Math.PI/2;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill()}
      else if(it.d=="holly"){g.fillStyle="#2c5e36";for(const s of[-1,1]){g.save();g.scale(s,1);g.beginPath();g.ellipse(-110,-10,120,48,.35,0,7);g.fill();g.restore()}g.shadowColor="transparent";for(const[x,y]of[[-24,24],[24,30],[0,-8]]){const gr=g.createRadialGradient(x-10,y-10,2,x,y,32);gr.addColorStop(0,"#ffb3a8");gr.addColorStop(.3,"#d1222f");gr.addColorStop(1,"#5a0710");g.fillStyle=gr;g.beginPath();g.arc(x,y,30,0,7);g.fill()}}
      else if(it.d=="lights"){g.shadowColor="transparent";g.strokeStyle="#1a120c";g.lineWidth=5;g.beginPath();g.moveTo(-280,-20);g.quadraticCurveTo(-140,60,0,0);g.quadraticCurveTo(140,-50,280,-20);g.stroke();for(let i=0;i<7;i++){const x=-240+i*80,y=10+Math.sin(i*.9)*14;const gr=g.createRadialGradient(x,y+24,0,x,y+24,50);gr.addColorStop(0,"rgba(255,246,216,1)");gr.addColorStop(.4,"rgba(255,210,122,.8)");gr.addColorStop(1,"rgba(255,176,74,0)");g.fillStyle=gr;g.fillRect(x-50,y-26,100,100);g.fillStyle="#fff4d0";g.beginPath();g.ellipse(x,y+24,12,20,0,0,7);g.fill()}}
      else{g.font=L=="ar"?'700 120px "Aref Ruqaa"':'italic 600 100px "Playfair Display"';g.lineJoin="round";g.lineWidth=30;g.strokeStyle="#fff";g.strokeText(t("merry"),0,0);g.shadowColor="transparent";const gr=g.createLinearGradient(0,-60,0,60);gr.addColorStop(0,"#fff1c2");gr.addColorStop(.5,"#e2b85a");gr.addColorStop(1,"#a9782a");g.fillStyle=gr;g.fillText(t("merry"),0,0)}}
    else if(it.type=="deco"){const r=it.d=="rbow"?["#d8434a","#9c1620","#55070d"]:TT.rb;if(it.d=="bow"||it.d=="rbow"){for(const s of[-1,1]){g.save();g.scale(s,1);g.fillStyle=r[2];g.beginPath();g.moveTo(-14,20);g.lineTo(-60,140);g.lineTo(-30,126);g.lineTo(-10,150);g.lineTo(12,26);g.fill();g.fillStyle=r[1];g.beginPath();g.ellipse(-70,-10,72,46,-.25,0,7);g.fill();g.fillStyle=r[0];g.beginPath();g.ellipse(-80,-24,34,14,-.3,0,7);g.fill();g.restore()}g.fillStyle=r[1];g.beginPath();g.ellipse(0,-8,30,36,0,0,7);g.fill()}
      else if(it.d=="stk"){g.font="700 190px Fredoka";g.direction="ltr";g.lineJoin="round";g.lineWidth=34;g.strokeStyle="#fff";g.strokeText(String(WR.y.N),0,0);g.shadowColor="transparent";const gr=g.createLinearGradient(0,-90,0,90);gr.addColorStop(0,"#ffe3ee");gr.addColorStop(.5,"#f7a6c4");gr.addColorStop(1,"#e47aa2");g.fillStyle=gr;g.fillText(String(WR.y.N),0,0);g.direction=L=="ar"?"rtl":"ltr"}
      else{g.fillStyle="rgba(242,169,191,.9)";g.fillRect(-230,-34,460,68);g.shadowColor="transparent";g.fillStyle="rgba(255,255,255,.85)";for(let x=-220;x<230;x+=40)for(const y of[-14,14]){g.beginPath();g.arc(x+(y>0?20:0),y,6,0,7);g.fill()}}}
    else if(it.type=="lib"){const[,f,bg,ink,sub]=EPH[it.k],w=380,h=230;g.fillStyle=bg;g.fillRect(-w/2,-h/2,w,h);g.shadowColor="transparent";g.fillStyle=ink;if(sub){g.font="500 20px 'IBM Plex Mono'";g.direction="ltr";g.fillText(sub,0,-h/2+36);g.direction=L=="ar"?"rtl":"ltr"}
      g.font=f=="f-mono"?"500 52px 'IBM Plex Mono', Tajawal":f=="f-serif"?"800 66px 'Playfair Display', Amiri":f=="f-sans"?"700 64px Tajawal":`64px ${hand}`;g.fillText(t("lib")[it.k],0,18);pin(g,-h/2,it.id)}
    else if(it.type=="photo"){const w=300,h=330,iw=276;g.fillStyle="#f8f6f0";g.fillRect(-w/2,-h/2,w,h);g.shadowColor="transparent";const im=await loadImg(it.src);if(im){const s=Math.max(iw/im.width,iw/im.height),sw=iw/s,sh=iw/s;g.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,-iw/2,-h/2+12,iw,iw)}tape(g,-h/2)}
    else if(it.type=="note"){g.font=`48px ${hand}`;g.fillStyle="#f3e9bb";g.fillRect(-170,-130,340,260);g.shadowColor="transparent";g.fillStyle="#3b2d1c";wrap(g,it.text,290,58,0,0);pin(g,-130,it.id)}
    else{g.font="italic 40px Amiri";const hh=Math.max(120,Math.ceil(g.measureText(it.text).width/430)*56+70);g.fillStyle=it.id%2?"#f4ead6":"#211b17";g.fillRect(-260,-hh/2,520,hh);g.shadowColor="transparent";g.fillStyle=it.id%2?"#2b1e15":"#f1e3c8";wrap(g,it.text,450,56,0,0);tape(g,-hh/2)}
    g.restore()}
  return c}

/* ---------- 3D room ---------- */
let R,scene,cam,boardMat,frameMat,lit=false,flare=0,G={};
const HAS=!!window.THREE;const homePos=HAS?new THREE.Vector3():null,homeLook=HAS?new THREE.Vector3(0,1.38,-2):null;
let yaw=0,pitch=0,tyaw=0,tpitch=0,flyT=null;
const lookCur=HAS?new THREE.Vector3():null;
function ctex(w,h,draw,rep){const c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"),w,h);const x=new THREE.CanvasTexture(c);x.encoding=THREE.sRGBEncoding;x.anisotropy=8;if(rep){x.wrapS=x.wrapT=THREE.RepeatWrapping;x.repeat.set(rep[0],rep[1])}return x}
const HT=[];function htex(w,h,draw){const x=ctex(w,h,draw);x._draw=draw;HT.push(x);return x}
function redrawHT(){for(const x of HT){const c=x.image,g=c.getContext("2d");g.clearRect(0,0,c.width,c.height);x._draw(g,c.width,c.height);x.needsUpdate=true}}
function speck(g,w,h,n,cols,a,s){for(let i=0;i<n;i++){g.globalAlpha=a*Math.random();g.fillStyle=cols[i%cols.length];const r=s*Math.random();g.beginPath();g.arc(Math.random()*w,Math.random()*h,r,0,7);g.fill()}g.globalAlpha=1}
function glowTex(c1,c2){return ctex(128,128,(g)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,c1);r.addColorStop(.25,c2);r.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=r;g.fillRect(0,0,128,128)})}
function mk(geo,mat,p,sh=true){const m=new THREE.Mesh(geo,mat);if(p)m.position.set(...p);m.castShadow=sh;m.receiveShadow=true;scene.add(m);return m}
const MATS=[];function std(o){const m=new THREE.MeshStandardMaterial(Object.assign({roughness:.85,metalness:0},o));MATS.push(m);return m}

function build(){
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
  const clockT=ctex(256,256,(g)=>{g.fillStyle="#f3ead8";g.beginPath();g.arc(128,128,124,0,7);g.fill();g.fillStyle="#2b1e15";for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.fillRect(128+Math.sin(a)*104-2,128-Math.cos(a)*104-7,4,14)}
    const hand=(a,l,wd)=>{g.save();g.translate(128,128);g.rotate(a);g.fillRect(-wd/2,-l,wd,l+14);g.restore()};hand((11+42/60)/12*Math.PI*2,58,7);hand(42/60*Math.PI*2,90,4);g.beginPath();g.arc(128,128,7,0,7);g.fill()});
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
  /* soft glow behind the board */
  G.halo=new THREE.Mesh(new THREE.PlaneGeometry(2.3,2),new THREE.MeshBasicMaterial({map:glowTex("rgba(255,214,160,.9)","rgba(255,180,110,.35)"),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));G.halo.position.set(BX,BY+.05,-1.995);scene.add(G.halo);
  /* decorative paper, polaroids, pins and string around the board */
  /* a lived-in wish wall: handwritten notes old and new, tickets, sketches, polaroids with captions */
  const ink=(old)=>old?"rgba(92,62,40,.78)":"rgba(36,30,28,.88)";
  const ageP=(g,w,h)=>{const v=g.createRadialGradient(w/2,h/2,Math.min(w,h)*.25,w/2,h/2,Math.max(w,h)*.75);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(120,80,30,.32)");g.fillStyle=v;g.fillRect(0,0,w,h);speck(g,w,h,900,["#8a6a3a","#fff"],.12,1.4)};
  const fold=(g,w,h,s)=>{g.save();g.globalCompositeOperation="destination-out";g.beginPath();g.moveTo(w,h-s);g.lineTo(w,h);g.lineTo(w-s,h);g.fill();g.restore();g.fillStyle="rgba(0,0,0,.14)";g.beginPath();g.moveTo(w-s,h);g.lineTo(w,h-s);g.lineTo(w-s-3,h-s-3);g.fill();g.fillStyle="#efe4cc";g.beginPath();g.moveTo(w-s,h);g.lineTo(w,h-s);g.lineTo(w-s,h-s);g.fill()};
  const SK={house:(g,x,y)=>{g.beginPath();g.moveTo(x-22,y);g.lineTo(x,y-20);g.lineTo(x+22,y);g.moveTo(x-17,y-3);g.lineTo(x-17,y+20);g.lineTo(x+17,y+20);g.lineTo(x+17,y-3);g.moveTo(x-4,y+20);g.lineTo(x-4,y+8);g.lineTo(x+5,y+8);g.lineTo(x+5,y+20);g.stroke()},
    heart:(g,x,y)=>{g.beginPath();g.moveTo(x,y+12);g.bezierCurveTo(x-22,y-4,x-10,y-18,x,y-6);g.bezierCurveTo(x+10,y-18,x+22,y-4,x,y+12);g.stroke()},
    sun:(g,x,y)=>{g.beginPath();g.arc(x,y,8,0,7);g.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(x+Math.cos(a)*12,y+Math.sin(a)*12);g.lineTo(x+Math.cos(a)*17,y+Math.sin(a)*17);g.stroke()}g.beginPath();g.moveTo(x-30,y+30);g.lineTo(x-12,y+14);g.lineTo(x,y+24);g.lineTo(x+14,y+10);g.lineTo(x+32,y+30);g.stroke()}};
  const paper=(o)=>htex(160,Math.round(160*o.r),(g,w,h)=>{g.fillStyle=o.bg;g.fillRect(0,0,w,h);if(o.lined){g.strokeStyle="rgba(110,140,180,.28)";g.lineWidth=1;for(let y=26;y<h;y+=17){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}}
    o.old?ageP(g,w,h):speck(g,w,h,600,["#000","#fff"],.05,1);
    g.fillStyle=ink(o.old);g.strokeStyle=ink(o.old);g.lineWidth=1.8;g.lineCap=g.lineJoin="round";g.textAlign="center";g.textBaseline="middle";
    if(o.sk)SK[o.sk](g,w/2+(o.skx||0),h*(o.sky||.38));
    if(o.t){g.direction=o.en?"ltr":"rtl";g.font=o.en?`600 ${o.fs||30}px Caveat, cursive`:`${o.fs||26}px "Aref Ruqaa", serif`;o.t.split("\n").forEach((l,i,a)=>g.fillText(l,w/2,h*(o.ty||.5)+(i-(a.length-1)/2)*(o.fs||26)*1.15))}
    if(o.fold)fold(g,w,h,22)});
  const ticket=(o)=>htex(220,96,(g,w,h)=>{g.fillStyle=o.bg;g.fillRect(0,0,w,h);ageP(g,w,h);g.save();g.globalCompositeOperation="destination-out";for(const x of[0,w])g.beginPath(),g.arc(x,h/2,10,0,7),g.fill();g.restore();
    g.strokeStyle="rgba(90,50,30,.5)";g.setLineDash([3,4]);g.beginPath();g.moveTo(w*.72,6);g.lineTo(w*.72,h-6);g.stroke();g.setLineDash([]);g.fillStyle=o.ink;g.textBaseline="middle";g.textAlign="center";
    g.font='500 11px "IBM Plex Mono", monospace';g.fillText(o.top,w*.36,20);g.font='700 22px "Playfair Display", serif';g.fillText(o.mid,w*.36,h/2+2);g.font='500 10px "IBM Plex Mono", monospace';g.fillText(o.bot,w*.36,h-18);g.save();g.translate(w*.86,h/2);g.rotate(-Math.PI/2);g.font='500 11px "IBM Plex Mono", monospace';g.fillText(o.stub,0,0);g.restore()});
  const PHD=[(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,"#f4b183");s.addColorStop(.45,"#f6d2a8");s.addColorStop(.55,"#5d7fa3");s.addColorStop(1,"#22344d");g.fillStyle=s;g.fillRect(0,0,w,h);g.fillStyle="#fff1d0";g.beginPath();g.arc(w*.6,h*.47,12,0,7);g.fill();g.fillStyle="#1b1410";g.beginPath();g.arc(w*.3,h*.68,5,0,7);g.arc(w*.38,h*.69,5,0,7);g.fill();g.fillRect(w*.27,h*.72,7,20);g.fillRect(w*.355,h*.73,7,19)},
    (g,w,h)=>{g.fillStyle="#1d130d";g.fillRect(0,0,w,h);for(let i=0;i<22;i++){g.fillStyle=`rgba(255,${170+Math.random()*70},${80+Math.random()*80},${.35+Math.random()*.4})`;g.beginPath();g.arc(Math.random()*w,Math.random()*h,6+Math.random()*16,0,7);g.fill()}},
    (g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,"#c9d9e6");s.addColorStop(1,"#f0e6d6");g.fillStyle=s;g.fillRect(0,0,w,h);for(const[c,y]of[["#8aa0b8",.55],["#5f7690",.68],["#3c4f63",.82]]){g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=10)g.lineTo(x,h*y-Math.sin(x*.05+y*9)*12);g.lineTo(w,h);g.fill()}},
    (g,w,h)=>{g.fillStyle="#e8d6bd";g.fillRect(0,0,w,h);g.fillStyle="#c49a6c";g.fillRect(0,h*.62,w,h);g.fillStyle="#f6efe4";g.beginPath();g.ellipse(w*.5,h*.62,30,9,0,0,7);g.fill();g.fillStyle="#6b3e22";g.beginPath();g.ellipse(w*.5,h*.6,22,6,0,0,7);g.fill();g.fillStyle="rgba(255,245,225,.6)";g.fillRect(w*.7,0,w*.3,h*.6)}];
  const pola=(i,cap,old)=>htex(160,190,(g,w,h)=>{g.fillStyle=old?"#efe6d2":"#faf8f3";g.fillRect(0,0,w,h);g.save();g.translate(10,10);g.beginPath();g.rect(0,0,140,140);g.clip();g.filter="blur(1.5px)";PHD[i](g,140,140);g.filter="none";if(old){g.fillStyle="rgba(200,150,80,.22)";g.fillRect(0,0,140,140)}g.restore();old&&ageP(g,w,h);
    g.fillStyle=ink(old);g.textAlign="center";g.textBaseline="middle";const en=/^[A-Za-z0-9 .'’]+$/.test(cap);g.direction=en?"ltr":"rtl";g.font=en?"600 24px Caveat, cursive":'20px "Aref Ruqaa", serif';g.fillText(cap,w/2,170)});
  const pinCols=["#c0392b","#e6b84a","#3f7a8c","#7ea36b","#e8e2d6"];const pins=[];let lay=0;
  const tapeM=std({color:"#efe0b8",transparent:true,opacity:.7,roughness:.9});
  const deco=(w,hh,x,y,rz,tex,hold)=>{const grp=new THREE.Group();grp.position.set(x,y,-1.9625+(lay++)*.0007);grp.rotation.set(-.02+Math.random()*.04,(Math.random()-.5)*.08,rz);scene.add(grp);
    const f=new THREE.Mesh(new THREE.PlaneGeometry(w,hh),new THREE.MeshStandardMaterial({map:tex,roughness:.9,transparent:true,alphaTest:.5}));MATS.push(f.material);f.castShadow=f.receiveShadow=true;grp.add(f);
    if(hold=="tape"){const t=new THREE.Mesh(new THREE.PlaneGeometry(.05,.016),tapeM);t.position.set(0,hh/2-.002,.0008);t.rotation.z=(Math.random()-.5)*.4;grp.add(t);pins.push(null)}
    else{const pc=pinCols[(pins.length*3)%pinCols.length];const pn=new THREE.Mesh(new THREE.SphereGeometry(.0085,14,10),std({color:pc,roughness:.35,metalness:.1}));pn.position.set((Math.random()-.5)*.02,hh/2-.016,.008);pn.castShadow=true;grp.add(pn);const wp=new THREE.Vector3();grp.updateMatrixWorld();pn.getWorldPosition(wp);pins.push(wp)}
    return grp};
  const R0=Math.random;Math.random=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();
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
  Math.random=R0;
  const twine=std({color:"#b5302c",roughness:.8});
  for(const[a,b]of[[0,1],[7,9],[6,7]]){const A=pins[a],B=pins[b];if(!A||!B)continue;const M=A.clone().lerp(B,.5);M.z+=.004;M.y-=.03;const c=new THREE.CatmullRomCurve3([A,M,B]);const tb=new THREE.Mesh(new THREE.TubeGeometry(c,20,.0012,5),twine);tb.castShadow=true;scene.add(tb)}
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
     if(!doodle){g.direction="rtl";g.textAlign="right";g.font='17px "Aref Ruqaa", serif';[WR.fill("بدي بـ {NA}…"),"- أزور البحر مع أهلي","- أتعلّم قول «لأ»","- أكتب كل يوم ولو سطر","- أرجع أرسم"].forEach((l,i)=>g.fillText(l,w-14,44+i*32-i%2));
       g.beginPath();g.moveTo(40,206);g.lineTo(150,202);g.stroke();g.font='15px "Aref Ruqaa", serif';g.fillText("أنام بكير؟ :)",w-18,204);g.beginPath();g.moveTo(w-110,198);g.lineTo(w-20,198);g.stroke()}
     else{g.beginPath();for(let i=0;i<10;i++){const rr=i%2?11:26,a=i*Math.PI/5-Math.PI/2;g.lineTo(58+Math.cos(a)*rr,72+Math.sin(a)*rr)}g.closePath();g.stroke();
       g.beginPath();g.moveTo(140,165);g.bezierCurveTo(140,145,170,145,170,165);g.bezierCurveTo(170,185,140,198,140,208);g.bezierCurveTo(140,198,110,185,110,165);g.bezierCurveTo(110,145,140,145,140,165);g.stroke();
       g.beginPath();g.moveTo(24,238);for(let x=24;x<176;x+=8)g.lineTo(x,234+Math.sin(x*.2)*4);g.stroke();g.textAlign="center";g.font="600 28px Caveat, cursive";g.fillText(String(WR.y.N),132,82);g.font="600 18px Caveat, cursive";g.fillText("be gentle",60,130)}});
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
  const om=[std({color:"#b3141f",metalness:.55,roughness:.22}),std({color:"#d4af5a",metalness:.9,roughness:.25}),std({color:"#efe9dc",metalness:.5,roughness:.2})];
  for(let i=0;i<36;i++){const y=.3+Math.random()*1.45,a=Math.random()*Math.PI*2,r=env(y)*.9;mk(new THREE.SphereGeometry(.022+Math.random()*.014,20,16),om[i%3],[tx+Math.cos(a)*r,y-.03,tz+Math.sin(a)*r])}
  G.tl=[];const tlm=new THREE.MeshBasicMaterial({color:"#fff1c8"});
  for(let i=0;i<80;i++){const k=i/80,y=.3+k*1.48,a=k*Math.PI*2*9,r=env(y)*.97;const pos=[tx+Math.cos(a)*r,y,tz+Math.sin(a)*r];mk(new THREE.SphereGeometry(.0075,6,6),tlm,pos,false);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:G.warm,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:0}));s.scale.set(.075,.075,1);s.position.set(...pos);scene.add(s);G.tl.push({s,ph:Math.random()*6})}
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
function setCamHome(){const a=innerWidth/innerHeight;cam.aspect=a;cam.fov=a<.8?66:a<1.2?58:48;cam.updateProjectionMatrix();homePos.set(0,1.42,a<.8?1.55:1.25)}
const FOCUS={candle:[[-.48,1.05,-1.05],[-.55,.86,-1.62]],board:[[-.05,1.64,-.62],[-.05,1.64,-1.97]],boardView:[[-.05,1.6,-.25],[-.05,1.55,-1.97]],letter:[[.07,1.15,-1.15],[.05,.78,-1.54]],clock:[[-1.0,1.85,-1.2],[-1.25,1.92,-1.98]]};
function fly(k,cb){if(!R){cb&&cb();return}const p0=cam.position.clone(),l0=lookCur.clone();let p1,l1;
  if(k&&FOCUS[k]){p1=new THREE.Vector3(...FOCUS[k][0]);l1=new THREE.Vector3(...FOCUS[k][1]);if(cam.aspect<.8&&k=="board")p1.z+=.55;if(cam.aspect<.8&&k=="boardView")p1.z+=.6}else{p1=homePos.clone();l1=homeLook.clone();tyaw=tpitch=0}
  flyT={p0,l0,p1,l1,t:0,dur:k?1.4:1.2,cb,hold:k=="boardView"}}
const ease=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2;
async function updateBoardTex(){if(!boardMat)return;const c=await boardCanvas();if(boardMat.map)boardMat.map.dispose();const x=new THREE.CanvasTexture(c);x.encoding=THREE.sRGBEncoding;x.anisotropy=8;boardMat.map=x;boardMat.needsUpdate=true;frameMat.color.set(th().fr)}

/* lighting state */
const LV={spot:0,fill:0,amb:.06,fl:0,glow:0};const LT={spot:0,fill:0,amb:.06,fl:0,glow:0};
function lightUp(){lit=true;Object.assign(LT,{spot:3.4,fill:.55,amb:.32,fl:.55,glow:.9});blip(900,3,.08,.3);thump();
  $("#intro").classList.add("gone");setTimeout(()=>{$("#dock").classList.add("on");drawLabels();toast(touch?t("hintTouch"):t("hint"))},1600)}
$("#light").onclick=lightUp;

/* labels */
function drawLabels(){const el=$("#labels");el.innerHTML=HS.map(k=>`<button class="lb${lit?" on":""}${S.done[k]?" done":""}" data-hs="${k}"><i></i>${t("hs")[k]} <small>${t("hsd")[k]}</small></button>`).join("")}
const ANCH={candle:[-.55,1.0,-1.6],board:[-.05,2.33,-1.95],letter:[.05,.86,-1.52],clock:[-1.25,2.13,-1.98]};
const v3=new (window.THREE?THREE.Vector3:Object)();
function placeLabels(){if(!lit)return;const vis=!cur&&!flyT?.hold;$$(".lb").forEach(b=>{const a=ANCH[b.dataset.hs];v3.set(...a).project(cam);const x=(v3.x*.5+.5)*innerWidth,y=(-v3.y*.5+.5)*innerHeight;const ok=vis&&v3.z<1&&x>30&&x<innerWidth-30&&y>60&&y<innerHeight-90;b.style.transform=`translate(${x}px,${y}px)`;b.classList.toggle("on",ok)})}

/* controls */
let pd=null;const ray=HAS?new THREE.Raycaster():null,mv=HAS?new THREE.Vector2():null;
function pick(e){mv.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mv,cam);const h=ray.intersectObjects(G.hits,false)[0];return h&&h.object.userData.hs}
function initControls(){const c=$("#gl");
  c.addEventListener("pointerdown",e=>{pd={x:e.clientX,y:e.clientY,y0:tyaw,p0:tpitch,m:0};c.setPointerCapture(e.pointerId);c.classList.add("drag")});
  c.addEventListener("pointermove",e=>{if(!pd){if(lit&&!cur&&!touch)c.classList.toggle("hov",!!pick(e));return}const dx=e.clientX-pd.x,dy=e.clientY-pd.y;pd.m=Math.max(pd.m,Math.abs(dx)+Math.abs(dy));if(cur)return;tyaw=Math.max(-.75,Math.min(.75,pd.y0+dx/innerWidth*1.6));tpitch=Math.max(-.35,Math.min(.3,pd.p0+dy/innerHeight*1.0))});
  c.addEventListener("pointerup",e=>{c.classList.remove("drag");if(pd&&pd.m<8&&lit&&!cur){const k=pick(e);if(k=="gift")openGift();else if(k)openHS(k)}pd=null});
  addEventListener("keydown",e=>{if(cur||!lit)return;if(e.key=="ArrowLeft")tyaw=Math.min(.75,tyaw+.12);if(e.key=="ArrowRight")tyaw=Math.max(-.75,tyaw-.12);if(e.key=="ArrowUp")tpitch=Math.min(.3,tpitch+.08);if(e.key=="ArrowDown")tpitch=Math.max(-.35,tpitch-.08)})}

let gi=0;function openGift(){const m=t("gift");toast(m[gi++%m.length]);G.giftF=1.2;chime();navigator.vibrate?.(20)}
/* loop */
const clock=HAS?new THREE.Clock():null;const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
function loop(){const dt=Math.min(.05,clock.getDelta()),tm=clock.elapsedTime;
  for(const k in LT){const sp=k=="spot"?1.1:.7;LV[k]+=(LT[k]-LV[k])*Math.min(1,dt*sp)}
  const fk=lit&&tm<99?1:1;const flick=LV.spot>.2&&LV.spot<4.5?(Math.random()<.12?.55:1):1;
  G.spot.intensity=LV.spot*flick;G.fill.intensity=LV.fill*flick;G.amb.intensity=LV.amb;G.fl.forEach(l=>l.intensity=LV.fl);
  G.bulbGlow.material.opacity=Math.min(1,LV.spot/5)*flick;G.bulb.material.color.set(LV.spot>1?"#fff3d6":"#3a2c20");
  G.giftF=Math.max(0,(G.giftF||0)-dt*.4);
  {const ei=.04+LV.amb*1.1;for(const m of MATS)m.envMapIntensity=ei}
  G.halo.material.opacity=LV.glow*.42;{const k=Math.min(1,LV.spot/3);G.inner.color.setRGB(.23+k*.77,.17+k*.67,.11+k*.45)}
  (G.steam||[]).forEach(o=>{const f=(tm*.18+o.o)%1;o.s.position.y=.878+f*.16;o.s.position.x=-.36+Math.sin(tm+o.o*6)*.012*f;o.s.scale.setScalar(.04+f*.07);o.s.material.opacity=Math.sin(f*Math.PI)*.16*Math.min(1,LV.amb*4)});
  G.tl.forEach(o=>{o.s.material.opacity=LV.glow*(.55+.45*Math.max(0,Math.sin(tm*2.3+o.ph)))*(1+G.giftF)});
  G.star.material.emissiveIntensity=LV.glow*.9;G.starGlow.material.opacity=LV.glow*(.7+.15*Math.sin(tm*1.4));G.treeL.intensity=LV.fl*1.25*(1+G.giftF);
  {const a=G.snow.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)-G.snowV[i]*dt;if(y<.88)y=2.12;a.setY(i,y);a.setZ(i,a.getZ(i)+Math.sin(tm+i)*.0004)}a.needsUpdate=true}
  G.bulbs.forEach(o=>{const v=LV.glow*(.75+.25*Math.sin(tm*1.7+o.ph));o.s.material.opacity=v;o.b.material.color.setRGB(.3+v*.7,.25+v*.65,.18+v*.5)});
  flare=Math.max(0,flare-dt*.5);const n=still?1:.85+Math.sin(tm*9)*.06+Math.sin(tm*23)*.04+(Math.random()-.5)*.08;
  G.candle.intensity=(1.1+flare*2.5)*n;G.flame.scale.set(.022*(1+flare),.045*n*(1+flare*1.4),1);G.cGlow.material.opacity=.5*n+flare*.4;
  if(flyT){flyT.t+=dt/flyT.dur;const e=ease(Math.min(1,flyT.t));cam.position.lerpVectors(flyT.p0,flyT.p1,e);lookCur.lerpVectors(flyT.l0,flyT.l1,e);if(flyT.t>=1){const cb=flyT.cb;if(!flyT.hold)flyT=null;else flyT.t=1;cb&&cb()}}
  else if(!cur){yaw+=(tyaw-yaw)*Math.min(1,dt*5);pitch+=(tpitch-pitch)*Math.min(1,dt*5);const br=still?0:Math.sin(tm*.4)*.01;
    cam.position.copy(homePos);cam.position.y+=br;const d=new THREE.Vector3().subVectors(homeLook,homePos);const len=d.length();const base=Math.atan2(d.x,-d.z),bp=Math.asin(d.y/len);
    lookCur.set(homePos.x+Math.sin(base+yaw)*Math.cos(bp+pitch)*len,homePos.y+Math.sin(bp+pitch)*len,homePos.z-Math.cos(base+yaw)*Math.cos(bp+pitch)*len)}
  if(flyT&&flyT.hold&&Math.abs(tyaw)>.01)fly(null);
  cam.lookAt(lookCur);placeLabels();R.render(scene,cam);requestAnimationFrame(loop)}

/* wallpaper photo of the 3D board */
async function wallpaper(){await updateBoardTex();if(!R){return(await boardCanvas()).toDataURL("image/jpeg",.85)}
  const W=720,H=1280,c2=new THREE.PerspectiveCamera(40,W/H,.05,20);c2.position.set(-.05,1.6,.25);c2.lookAt(-.05,1.6,-1.97);
  const old=new THREE.Vector2();R.getSize(old);const pr=R.getPixelRatio();R.setPixelRatio(1);R.setSize(W,H,false);G.bulbs.forEach(o=>o.s.material.opacity=1);R.render(scene,c2);const u=R.domElement.toDataURL("image/jpeg",.9);R.setPixelRatio(pr);R.setSize(old.x,old.y,false);return u}

/* midnight */
const fxc=$("#fx"),fx=fxc.getContext("2d");let sparks=[],fxOn=false;
function rsz(){fxc.width=innerWidth;fxc.height=innerHeight;if(R){R.setSize(innerWidth,innerHeight,false);setCamHome()}}
function burst(){for(let i=0;i<90;i++){const a=Math.random()*7,v=Math.random()*3+1;sparks.push({x:innerWidth/2,y:innerHeight*.3,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5,l:1,c:Math.random()<.5?"246,197,127":"226,128,108"})}if(!fxOn){fxOn=true;fxLoop()}}
function fxLoop(){fx.clearRect(0,0,fxc.width,fxc.height);sparks=sparks.filter(p=>p.l>0);for(const p of sparks){p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.l-=.009;fx.fillStyle=`rgba(${p.c},${p.l})`;fx.beginPath();fx.arc(p.x,p.y,1.8,0,7);fx.fill()}if(sparks.length)requestAnimationFrame(fxLoop);else fxOn=false}
let mi;function midnight(){clearInterval(mi);$("#rv").classList.remove("on");let s=55;const cd=$("#cd");cd.textContent="11:59:55";
  mi=setInterval(()=>{s++;blip(4200,12,.02,.15);if(s<60){cd.textContent="11:59:"+s;return}clearInterval(mi);cd.textContent="12:00";chime();burst();setTimeout(burst,700);LT.fl=1.1;LT.glow=1.4;S.done.clock=1;save();drawDock();
    $("#hsub").textContent=t("hsub")(S.word||"…");$("#rv").classList.add("on");wallpaper().then(u=>$("#shot").src=u)},1000)}
$("#again").onclick=()=>{S={word:"",items:[],letter:"",theme:S.theme,done:{}};save();$("#letter").value="";drawBoard();updateBoardTex();drawDock();drawLabels();toRoom()};

/* boot */
addEventListener("resize",rsz);
$(".clk").textContent=WR.fill("11:42 pm · 31.12.{Y}");
applyLang();
try{if(!window.THREE)throw 0;R=new THREE.WebGLRenderer({canvas:$("#gl"),antialias:true,preserveDrawingBuffer:false});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputEncoding=THREE.sRGBEncoding;
  cam=new THREE.PerspectiveCamera(55,1,.05,30);build();rsz();cam.position.copy(homePos);lookCur.copy(homeLook);initControls();updateBoardTex();loop();try{document.fonts.ready.then(()=>{redrawHT();updateBoardTex()})}catch(e){}}
catch(e){console.error(e);R=null;$("#light").onclick=()=>{lit=true;$("#intro").classList.add("gone");$("#dock").classList.add("on");toast(t("nogl"))};document.body.style.background="radial-gradient(ellipse at 50% 0%,#4b3829,#0c0806 70%)"}
}

export {};
