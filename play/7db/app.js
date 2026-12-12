/* Talk to Celly · 7Db Adaptations · "The Case of the Rabbit That Never Drinks" — Celly School
   Story: Celly is a detective at her Adaptation Agency. Jax the jack rabbit lives in the desert and never drinks. */
"use strict";
const $=s=>document.querySelector(s);
const card=$("#card");
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const S={mode:SR?"talk":"tap",mute:false,results:[],last:[],speaking:false,praise:0,token:0};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function rec(act,item,first,said){S.results.push({act,item,first,said});try{sessionStorage.setItem("cs7db_res",JSON.stringify(S.results));}catch(e){}}
try{const r=JSON.parse(sessionStorage.getItem("cs7db_res")||"[]");if(new URLSearchParams(location.search).get("room"))S.results=r;else sessionStorage.removeItem("cs7db_res");}catch(e){}

/* ================= Celly ================= */
const BODY="M200,64 C280,60 352,112 356,206 C360,296 290,362 200,362 C110,364 42,298 44,208 C46,114 120,68 200,64Z";
const CELLY_SVG=`<svg class="rig idle" id="cellyRig" viewBox="0 0 400 400" role="img" aria-label="Celly the cell">
<ellipse cx="200" cy="384" rx="120" ry="12" fill="#1F2A44" opacity=".08"/>
<g class="whole">
 <g class="armL"><ellipse cx="54" cy="268" rx="21" ry="44" transform="rotate(38 54 268)" class="limb" fill="#FBE7A1" stroke="#2E3F6E" stroke-width="10"/></g>
 <g class="armR"><ellipse cx="346" cy="268" rx="21" ry="44" transform="rotate(-38 346 268)" class="limb" fill="#FBE7A1" stroke="#2E3F6E" stroke-width="10"/></g>
 <path id="cBody" class="tgt" data-part="cytoplasm" d="${BODY}" fill="#FBE7A1"/>
 <path id="cMem" d="${BODY}" fill="none" stroke="#2E3F6E" stroke-width="12" stroke-linejoin="round" pointer-events="none"/>
 <path class="tgt" data-part="membrane" d="${BODY}" fill="none" stroke="transparent" stroke-width="36" pointer-events="stroke"/>
 <path d="M110,190 q8,-78 72,-98 q-48,32 -60,98z" fill="#fff" opacity=".45" pointer-events="none"/>
 <g class="part nuc tgt" id="cNuc" data-part="nucleus"><circle cx="122" cy="140" r="36" fill="#8E6CC9" stroke="#6B4FA6" stroke-width="8"/><circle cx="130" cy="133" r="12" fill="#6B4FA6"/></g>
 <g class="part mito tgt" data-part="mito" transform="translate(292,128) rotate(30)"><rect x="-30" y="-14" width="60" height="28" rx="14" fill="#F29E4C" stroke="#C8742A" stroke-width="6"/><path d="M-17,0 L-10,-6 L-3,6 L3,-6 L10,6 L17,-6" fill="none" stroke="#C8742A" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g>
 <g class="part mito tgt" data-part="mito" transform="translate(118,300) rotate(-20)"><rect x="-28" y="-13" width="56" height="26" rx="13" fill="#F29E4C" stroke="#C8742A" stroke-width="6"/><path d="M-16,0 L-9,-6 L-2,6 L4,-6 L11,6 L17,-5" fill="none" stroke="#C8742A" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g>
  <g class="band"><path d="M70,96 C70,80 330,80 330,96 C330,110 70,110 70,96Z" fill="#C9A86A" stroke="#2E3F6E" stroke-width="8"/><path d="M118,92 C116,30 284,30 282,92Z" fill="#D8BC80" stroke="#2E3F6E" stroke-width="8" stroke-linejoin="round"/><path d="M120,80 C170,72 230,72 280,80 L282,92 C230,86 170,86 118,92Z" fill="#5D7A3A"/><path d="M150,52 q20,-14 50,-12" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"/></g>
 <g pointer-events="none">
  <g class="eye" id="eyeL"><ellipse cx="166" cy="206" rx="23" ry="27" fill="#fff" stroke="#2E3F6E" stroke-width="6"/><g class="pupil"><circle cx="169" cy="210" r="14" fill="#1F2A44"/><circle cx="174" cy="203" r="5" fill="#fff"/></g></g>
  <g class="eye" id="eyeR"><ellipse cx="236" cy="206" rx="23" ry="27" fill="#fff" stroke="#2E3F6E" stroke-width="6"/><g class="pupil"><circle cx="239" cy="210" r="14" fill="#1F2A44"/><circle cx="244" cy="203" r="5" fill="#fff"/></g></g>
  <path id="browL" d="" fill="none" stroke="#2E3F6E" stroke-width="6" stroke-linecap="round"/>
  <path id="browR" d="" fill="none" stroke="#2E3F6E" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="136" cy="252" rx="19" ry="12" fill="#F6B8C6"/><ellipse cx="266" cy="252" rx="19" ry="12" fill="#F6B8C6"/>
  <path id="mouth" d="" fill="#7A3550" stroke="#2E3F6E" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
 </g>
</g></svg>`;
$("#celly").innerHTML=CELLY_SVG;
const rig=$("#cellyRig");
const Celly={
  have:{nucleus:true,cytoplasm:true,membrane:true,mito:true},
  setPose(p){rig.classList.remove("idle","talk","happy","dance","shiver","spin","wiggle","breath","wave","pump");if(p)p.split(" ").forEach(c=>rig.classList.add(c));},
  pose(p,ms){this.setPose(p);if(ms)setTimeout(()=>{if(!S.speaking)this.setPose("idle")},ms);},
  mouthOpen:0,expr:"smile",
  mouth(open){this.mouthOpen=open;const m=$("#mouth");const e=this.expr;
    m.setAttribute("fill",e==="wavy"||e==="flat"?"none":"#7A3550");
    if(e==="wavy")m.setAttribute("d","M176,262 q8,-9 16,0 t16,0 t16,0");
    else if(e==="flat"&&open<.15)m.setAttribute("d","M184,262 Q200,266 216,259");
    else if(e==="o"){const r=9+open*9;m.setAttribute("d",`M${200-r},260 a${r},${r+2} 0 1,0 ${2*r},0 a${r},${r+2} 0 1,0 ${-2*r},0Z`);}
    else m.setAttribute("d",`M170,250 Q200,${270+open*26} 230,250 Q200,${256+open*6} 170,250Z`);},
  face(e){this.expr=e==="happy"||e==="normal"?"smile":e==="worried"||e==="surprised"?"o":e==="oops"?"wavy":e==="think"?"flat":"smile";
    const bl=$("#browL"),br=$("#browR");
    const B={worried:["M146,172 L182,164","M218,164 L254,172"],oops:["M148,168 L182,170","M218,170 L252,168"],think:["M148,172 L182,172","M220,160 L252,166"],surprised:["M146,162 Q164,152 184,160","M216,160 Q236,152 254,162"]}[e];
    bl.setAttribute("d",B?B[0]:"");br.setAttribute("d",B?B[1]:"");
    if(e==="think")this.look(5,-6);else if(e!=="keep")this.look(0,0);
    this.mouth(0);},
  look(dx,dy){document.querySelectorAll("#cellyRig .pupil").forEach(p=>p.setAttribute("transform",`translate(${dx},${dy})`));},
  part(name,on){const el=name==="nucleus"?[$("#cNuc")]:name==="mito"?[...document.querySelectorAll("#cellyRig .mito")]:[];
    el.forEach(x=>x.classList.toggle("gone",!on));
    if(name==="cytoplasm"){$("#cBody").setAttribute("fill",on?"#FBE7A1":"#F4F0E4");document.querySelectorAll("#cellyRig .limb").forEach(l=>l.setAttribute("fill",on?"#FBE7A1":"#F4F0E4"));}
    if(name==="membrane"){const m=$("#cMem");m.setAttribute("stroke",on?"#2E3F6E":"#BDB6A6");m.setAttribute("stroke-width",on?"12":"5");m.setAttribute("stroke-dasharray",on?"":"14 10");}
    this.have[name]=on;},
  target(name){return name==="nucleus"?$("#cNuc"):name==="mito"?document.querySelector("#cellyRig .mito"):$("#cBody");}
};
Celly.face("normal");
(function blink(){document.querySelectorAll("#cellyRig .eye").forEach(e=>{e.classList.remove("blink");void e.getBBox;requestAnimationFrame(()=>e.classList.add("blink"));});setTimeout(blink,2600+Math.random()*2600);})();
/* ================= sounds: the same warm kalimba as the videos ================= */
let AC=null;
function ac(){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();}catch(e){}return AC;}
function tone(f,t0,amp,dec,type="sine"){const c=ac();if(!c)return;const t=c.currentTime+t0,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+.018);g.gain.exponentialRampToValueAtTime(.0001,t+dec*4);o.connect(g).connect(c.destination);o.start(t);o.stop(t+dec*4+.05);}
const SFX={
  kal(f=440,t=0,a=.16){tone(f,t,a,.45);tone(2*f,t,a*.06,.12);tone(f/2,t,a*.15,.36);},
  chime(){[392,493.9,587.3].forEach((f,i)=>SFX.kal(f,i*.1,.14));},
  sparkle(){[1568,1976,2349,3136].forEach((f,i)=>{tone(f,i*.07,.04,.4);tone(f*2.01,i*.07,.015,.12);});},
  tap(){SFX.kal(440,0,.12);},
  drum(){SFX.kal(220,0,.22);tone(110,0,.12,.12,"triangle");},
  oops(){SFX.kal(330,0,.1);SFX.kal(294,.12,.1);},
  pop(){const c=ac();if(!c)return;const t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(320,t);o.frequency.exponentialRampToValueAtTime(960,t+.09);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.16);},
  tickle(){[0,.55,1.1].forEach((t,i)=>{const f=[523.3,659.3,784][i];SFX.kal(f,t,.12);tone(f*1.5,t+.08,.05,.18);tone(f*2,t+.16,.03,.12);});},
  whoosh(){const c=ac();if(!c)return;const n=c.sampleRate*.6,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);
    const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type="bandpass";f.frequency.setValueAtTime(400,c.currentTime);f.frequency.exponentialRampToValueAtTime(2400,c.currentTime+.5);g.gain.value=.25;s.connect(f).connect(g).connect(c.destination);s.start();}
};

/* ================= confetti and flying parts ================= */
const fx=$("#fx"),fxc=fx.getContext("2d");let bits=[],fxOn=false;
function confetti(x,y,n=60){const W=innerWidth,H=innerHeight;fx.width=W;fx.height=H;const cols=["#8E6CC9","#FBE7A1","#F27BA0","#F29E4C","#81A63C","#6FA8DC"];
  for(let i=0;i<n;i++)bits.push({x:x??W/2,y:y??H/3,vx:(Math.random()-.5)*12,vy:-Math.random()*12-3,r:4+Math.random()*6,c:cols[i%cols.length],a:Math.random()*6,life:90+Math.random()*40});
  if(!fxOn){fxOn=true;requestAnimationFrame(fxLoop);}}
function fxLoop(){fxc.clearRect(0,0,fx.width,fx.height);bits=bits.filter(b=>b.life-->0);
  for(const b of bits){b.vy+=.35;b.x+=b.vx;b.y+=b.vy;b.a+=.2;fxc.save();fxc.translate(b.x,b.y);fxc.rotate(b.a);fxc.fillStyle=b.c;fxc.fillRect(-b.r/2,-b.r/4,b.r,b.r/2);fxc.restore();}
  if(bits.length)requestAnimationFrame(fxLoop);else{fxOn=false;fxc.clearRect(0,0,fx.width,fx.height);}}
function centre(el){const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};}
/* ================= Celly's voice ================= */
let voice=null;
function pickVoice(){if(!("speechSynthesis" in window))return null;const vs=speechSynthesis.getVoices();
  return vs.find(v=>/natural/i.test(v.name)&&/en[-_]GB/i.test(v.lang)&&/sonia|libby|maisie|female/i.test(v.name))||vs.find(v=>/natural/i.test(v.name)&&/en[-_]GB/i.test(v.lang))
   ||vs.find(v=>v.name.indexOf("Google UK English Female")===0)||vs.find(v=>/Libby|Sonia|Hazel|Susan|Serena|Kate|Stephanie/i.test(v.name)&&/en[-_]GB/i.test(v.lang))
   ||vs.find(v=>/en[-_]GB/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang))||null;}
if("speechSynthesis" in window){speechSynthesis.onvoiceschanged=()=>{voice=pickVoice();};voice=pickVoice();}
let curAudio=null;
function stopVoice(){S.token++;try{speechSynthesis.cancel();}catch(e){}if(curSrc){try{curSrc.stop();}catch(e){}curSrc=null;}curAudio=null;}
function ttsLine(text,tok){return new Promise(res=>{
  if(!("speechSynthesis" in window)){setTimeout(res,600+text.length*45);return;}
  const parts=text.split(/(?<=[.!?])\s+/).filter(Boolean);let i=0;
  const next=()=>{if(tok!==S.token||i>=parts.length){res();return;}
    const t=parts[i++];const u=new SpeechSynthesisUtterance(t);if(voice){u.voice=voice;u.lang=voice.lang;}else u.lang="en-GB";
    const q=/\?$/.test(t),ex=/!$/.test(t);u.rate=voice&&/natural/i.test(voice.name)?.92:.88;u.pitch=q?1.28:ex?1.22:1.08+Math.random()*.08;
    let done=false;const fin=()=>{if(!done){done=true;next();}};u.onend=fin;u.onerror=fin;setTimeout(fin,1800+t.split(/\s+/).length*560);
    speechSynthesis.speak(u);};
  next();});}
/* recorded voice: one sprite file, decoded once, each line played by its start and length */
let spriteBuf=null,spriteLoading=null,curSrc=null;
function loadSprite(){if(spriteBuf||spriteLoading||!window.VOICE.ready)return spriteLoading;const c=ac();if(!c)return null;
  spriteLoading=fetch(window.VOICE.sprite).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(b=>new Promise((ok,no)=>c.decodeAudioData(b,ok,no))).then(buf=>{spriteBuf=buf;return buf;}).catch(()=>{window.VOICE.ready=false;return null;});
  return spriteLoading;}
async function clipLine(id,tok){
  const seg=window.VOICE.seg[id];if(!seg)return false;
  if(!spriteBuf){await loadSprite();if(!spriteBuf)return false;}
  if(tok!==S.token)return true;
  const c=ac();return new Promise(res=>{const src=c.createBufferSource();src.buffer=spriteBuf;src.connect(c.destination);curSrc=src;curAudio=src;
    const env=window.VOICE.env[id]||[],t0=c.currentTime+.02;let raf=0,done=false;
    const step=()=>{const k=Math.floor((c.currentTime-t0)/.04);Celly.mouth(k>=0&&k<env.length?env[k]/9:0);if(!done)raf=requestAnimationFrame(step);};
    src.onended=()=>{done=true;cancelAnimationFrame(raf);Celly.mouth(0);curSrc=null;res(true);};
    src.start(t0,seg[0],seg[1]);raf=requestAnimationFrame(step);});}
function textOf(ids){return ids.map(i=>window.LINES[i]||i).join(" ");}
async function say(ids,{face=null,pose=null}={}){
  ids=[].concat(ids);stopVoice();const tok=S.token;S.last=ids;
  $("#say").textContent=textOf(ids);if(face)Celly.face(face);
  S.speaking=true;Mic.pause();Celly.setPose(pose||"talk");
  let flap=0;const flapper=()=>{if(!S.speaking)return;if(!curAudio){const t=performance.now()/1000;Celly.mouth(Math.max(0,.15+.55*Math.abs(Math.sin(t*13))*Math.abs(Math.sin(t*3.1))));}flap=requestAnimationFrame(flapper);};
  for(const id of ids){if(tok!==S.token)break;const text=window.LINES[id]||id;
    if(S.mute){await sleep(Math.min(2400,500+text.length*30));continue;}
    let ok=false;if(window.VOICE.ready&&window.LINES[id]){curAudio=null;ok=await clipLine(id,tok);curAudio=null;}
    if(!ok&&tok===S.token){cancelAnimationFrame(flap);flap=requestAnimationFrame(flapper);await ttsLine(text,tok);cancelAnimationFrame(flap);}
    await sleep(120);}
  if(tok===S.token){S.speaking=false;Mic.muteUntil=performance.now()+700;Mic.resume();Celly.mouth(0);if(!pose||pose==="talk")Celly.setPose("idle");}
}
function praise(){S.praise=(S.praise%7)+1;return "p"+S.praise;}
$("#again").onclick=async()=>{if(!S.last.length)return;const L=S.lastOpts,k=S.last.join("|");await say(S.last);if(L&&L.key===k&&L.btns[0]&&L.btns[0].isConnected)await readOpts(L.btns,L.texts);};

/* ================= Celly listens (one microphone session for the whole game) ================= */
const Mic={sr:null,want:false,blocked:false,cb:null,muteUntil:0,paused:false,rt:0};
Mic.start=function(){if(!SR||Mic.sr||Mic.blocked||Mic.paused)return;const r=new SR();r.lang="en-GB";r.continuous=true;r.interimResults=true;r.maxAlternatives=3;
  const echo=new Set();
  r.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){const res=e.results[i];
    // a phrase that started while Celly was talking is Celly's own voice (echo from the speakers): ignore it, even when it finishes later
    if(S.speaking||performance.now()<Mic.muteUntil){echo.add(i);continue;}
    if(echo.has(i))continue;
    const alts=[];for(let k=0;k<res.length;k++)alts.push(res[k].transcript.toLowerCase().trim());if(Mic.cb&&alts[0])Mic.cb(alts,res.isFinal);}};
  r.onerror=e=>{if(e.error==="not-allowed"||e.error==="service-not-allowed"){Mic.blocked=true;Mic.want=false;micBlocked();}};
  r.onend=()=>{Mic.sr=null;if(Mic.want&&!Mic.paused&&!Mic.blocked&&S.mode==="talk")setTimeout(()=>{if(!Mic.paused)Mic.start();},250);};
  r.onstart=()=>echo.clear();
  Mic.want=true;Mic.sr=r;try{r.start();}catch(e){Mic.sr=null;}};
// Celly's own voice must never be heard as the child's answer: the microphone is switched off while she talks (aborting throws away anything it already heard) and back on just after
Mic.pause=function(){if(Mic.paused)return;Mic.paused=true;clearTimeout(Mic.rt);if(Mic.sr)try{Mic.sr.abort();}catch(e){}};
Mic.resume=function(){if(!Mic.paused)return;Mic.paused=false;clearTimeout(Mic.rt);Mic.rt=setTimeout(()=>{if(!Mic.paused&&!Mic.sr&&Mic.want!==false&&canHear())Mic.start();},350);};
Mic.stop=function(){Mic.want=false;if(Mic.sr)try{Mic.sr.stop();}catch(e){}};
function micBlocked(){setMode("tap");$("#live").textContent="The microphone is off, so we'll tap. A grown-up can allow the microphone and switch talk mode back on.";}
function canHear(){return S.mode==="talk"&&!!SR&&!Mic.blocked;}
function hear(ms,test){return new Promise(res=>{
  if(!canHear()){res({ok:false,text:null,skipped:true});return;}
  if(!Mic.sr)Mic.start();document.body.classList.add("listening");$("#live").textContent="Your turn. Celly is listening…";
  let last=null,quiet=0,timer=0,done=false;
  const finish=v=>{if(done)return;done=true;clearTimeout(timer);clearTimeout(quiet);Mic.cb=null;document.body.classList.remove("listening");
    $("#live").textContent=v.text?`Celly heard: “${v.text}”`:"";res(v);};
  Mic.cb=(alts,fin)=>{last=alts[0];$("#live").textContent=`I hear: “${alts[0]}”`;const v=test(alts,fin);
    if(v!=null&&v!==false)finish({ok:true,val:v,text:alts[0]});else if(fin){clearTimeout(quiet);quiet=setTimeout(()=>finish({ok:false,text:last}),1300);}};
  timer=setTimeout(()=>finish({ok:false,text:last}),ms);
  S.cancelHear=()=>finish({ok:false,text:last,skipped:true});});}
const norm=s=>s.toLowerCase().replace(/[^a-z ]/g," ").replace(/\s+/g," ").trim();
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,i)=>i);
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return p[n];}
function skel(w){return w.replace(/gh/g,"").replace(/ph/g,"f").replace(/ch/g,"k").replace(/c(?=[eiy])/g,"s").replace(/[cq]/g,"k").replace(/z/g,"s").replace(/[aeiouyhw]/g,"").replace(/(.)\1+/g,"$1");}
function heardWord(alts,word,extra=[]){
  if(!alts)return false;const target=norm(word).replace(/ /g,"");
  for(const a of alts){const t=norm(a);if(!t)continue;
    for(const v of [word,...extra])if(t.includes(norm(v)))return true;
    const ws=t.split(" ");
    for(let i=0;i<ws.length;i++)for(let k=1;k<=4&&i+k<=ws.length;k++){const chunk=ws.slice(i,i+k).join("");
      if(Math.abs(chunk.length-target.length)>4)continue;
      if(1-lev(chunk,target)/Math.max(chunk.length,target.length)>=.72)return true;
      const x=skel(chunk),y=skel(target);if(x.length>=3&&y.length>=3&&1-lev(x,y)/Math.max(x.length,y.length)>=.7)return true;}}
  return false;}
const heardAny=(alts,keys)=>!!alts&&alts.some(a=>{const t=" "+norm(a)+" ";return keys.some(k=>t.includes(" "+k));});

/* ================= shell ================= */
function setMode(m){S.mode=m;$("#modeTalk").setAttribute("aria-pressed",m==="talk");$("#modeTap").setAttribute("aria-pressed",m==="tap");if(m==="tap"){Mic.stop();if(S.cancelHear)S.cancelHear();}else if(S.started)Mic.start();}
$("#modeTalk").onclick=()=>{if(!SR){$("#live").textContent="This browser can't listen. Please use Chrome or Edge for talk mode.";return;}Mic.blocked=false;setMode("talk");};
$("#modeTap").onclick=()=>setMode("tap");
$("#muteBtn").onclick=()=>{S.mute=!S.mute;$("#muteBtn").setAttribute("aria-pressed",S.mute);$("#muteBtn").textContent=S.mute?"🔇 Celly's voice off":"🔈 Celly's voice on";if(S.mute)stopVoice();};
const TRAIL=["The thirsty mystery","Build the words","Environment lab","Adaptation lab","Brain break","River lab","Family lab","Beak lab","Habitat detective","Teach Celly","Certificate"];
function trail(n){S.room=n;$("#trail").innerHTML=`<button class="step nav" data-go="${n-1}" ${n<=0?"disabled":""} aria-label="Previous room">◀ back</button>`+
  TRAIL.map((t,i)=>`<button class="step ${i<n?"done":i===n?"now":""}" data-go="${i}" ${i===n?'aria-current="step"':""} title="Go to ${t}">${i<n?"✓ ":""}${t}</button>`).join("")+
  `<button class="step nav" data-go="${n+1}" ${n>=TRAIL.length-1?"disabled":""} aria-label="Next room">next ▶</button>`;}
/* jump to any room: reload the page at that room, so nothing from the old room keeps running */
function goRoom(i){i=Math.max(0,Math.min(TRAIL.length-1,i));if(i===S.room)return;
  try{sessionStorage.setItem("cs7db_prefs",JSON.stringify({mode:S.mode,mute:S.mute}));}catch(e){}
  stopVoice();location.href=location.pathname+(i?"?room="+i:"");}
$("#trail").addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b&&!b.disabled)goRoom(+b.dataset.go);});
function show(html,n){card.innerHTML=html;if(n!=null)trail(n);if(innerWidth<=820)$("#stage").scrollIntoView({behavior:"smooth",block:"start"});}
function waitClick(sel){return new Promise(r=>{const b=$(sel);if(b)b.onclick=()=>{ac();r();};});}
function bigStage(on){$("#stage").classList.toggle("bigstage",on);}
async function watch(src,label){
  card.insertAdjacentHTML("beforeend",`<video class="clip" id="clip" src="${src}" playsinline controls preload="auto" aria-label="${label}"></video><div class="row"><button class="tbtn" id="skipClip">skip the clip</button></div>`);
  const v=$("#clip");v.volume=1;let skipped=false;
  const ended=new Promise(r=>{let done=false;const fin=()=>{if(!done){done=true;r();}};v.onended=fin;v.onerror=fin;$("#skipClip").onclick=()=>{skipped=true;stopVoice();v.pause();fin();};});
  await say("watch",{face:"happy"});
  if(!skipped)v.play().catch(()=>{});
  await ended;
  v.remove();$("#skipClip").parentElement.remove();Celly.pose("happy",900);SFX.pop();}
/* ================= lab sounds: all synthesised, no audio files ================= */
function noise(t0,dur,{type="bandpass",f0=1000,f1=f0,q=1,g=.2,attack=.01}={}){const c=ac();if(!c)return;const n=Math.ceil(c.sampleRate*dur),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  const s=c.createBufferSource(),f=c.createBiquadFilter(),gn=c.createGain(),t=c.currentTime+t0;s.buffer=b;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);
  gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(g,t+attack);gn.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f).connect(gn).connect(c.destination);s.start(t);s.stop(t+dur+.02);}
Object.assign(SFX,{
  rustle(){[0,.11,.2,.34].forEach((t,i)=>noise(t,.09,{f0:2600+i*300,f1:3400,q:.7,g:.09}));},
  sneeze(){noise(0,.6,{f0:500,f1:2600,q:1.2,g:.16,attack:.5});noise(.56,.22,{type:"highpass",f0:1600,f1:4200,g:.32});tone(196,.56,.1,.07,"triangle");},
  flump(){const c=ac();if(!c)return;const t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type="triangle";o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(70,t+.3);g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.34);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.36);noise(0,.2,{type:"lowpass",f0:600,f1:200,g:.08});},
  chop(){noise(0,.06,{type:"highpass",f0:2200,f1:3000,g:.3});tone(110,0,.22,.06,"triangle");tone(80,.02,.15,.08);},
  crunch(){for(let i=0;i<9;i++)noise(i*.035+Math.random()*.02,.05,{f0:900+Math.random()*2400,q:.6,g:.22});tone(70,0,.25,.12,"triangle");},
  knock(){[0,.18,.36].forEach(d=>{tone(140,d,.25,.05,"triangle");tone(90,d,.2,.06);});},
  tick(){SFX.kal(784,0,.12);SFX.kal(1047,.08,.08);},
  cross(){tone(196,0,.1,.08,"triangle");}
});

/* ================= helpers ================= */
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function kmatch(alts,keys){if(!alts||!keys)return false;if(heardAny(alts,keys))return true;
  return alts.some(a=>keys.some(k=>/^\d+$/.test(k)&&new RegExp("(^|\\D)"+k+"(\\D|$)").test(a)));}
function micRow(){return canHear()?`<div class="row"><button class="tbtn" id="noMic">Celly can't hear me</button></div>`:"";}
/* one question, several answers. Tap, or say a key word. Returns true if right first time. */
/* Celly reads the answer choices aloud (recorded lines in window.OPTV), each button lights up as she reads it */
function optKey(h){const d=document.createElement("div");d.innerHTML=h;return d.textContent.replace(/^[^A-Za-z0-9]+/,"").replace(/\s+/g," ").trim();}
async function readOpts(btns,texts){if(S.mute||!window.OPTV)return;const tok=S.token;S.speaking=true;Mic.pause();Celly.setPose("talk");
  for(let k=0;k<btns.length;k++){if(tok!==S.token||!btns[k].isConnected||btns[k].onclick===null)break;const id=window.OPTV[optKey(texts[k])];if(!id)continue;
    btns[k].classList.add("reading");await clipLine(id,tok);btns[k].classList.remove("reading");if(tok===S.token)await sleep(250);}
  if(tok===S.token){S.speaking=false;Mic.muteUntil=performance.now()+700;Mic.resume();Celly.mouth(0);Celly.setPose("idle");}}
function remember(ask,btns,texts){S.lastOpts={key:[].concat(ask||[]).join("|"),btns,texts};}
function choose(opts,{ask=null,wrong="wrong",into="#opts",grid=false,onRight=null}={}){return new Promise(async res=>{
  const box=$(into);box.innerHTML=grid?`<div class="pick">${opts.map((o,k)=>`<button data-k="${k}"><span class="e">${o.e||""}</span>${o.t}</button>`).join("")}</div>`
    :`<div class="opts">${opts.map((o,k)=>`<button class="opt" data-k="${k}">${o.e?o.e+" ":""}${o.t}</button>`).join("")}</div>`;
  const btns=[...box.querySelectorAll("button")];let wrongN=0,settled=false;
  const pickK=async k=>{if(settled)return;ac();const o=opts[k],b=btns[k];
    if(o.ok){settled=true;if(S.cancelHear)S.cancelHear();btns.forEach(x=>x.onclick=null);b.classList.add("right");SFX.sparkle();if(onRight)await onRight(o);res(wrongN===0);}
    else{wrongN++;b.classList.remove("wrong");void b.offsetWidth;b.classList.add("wrong");SFX.oops();if(o.no)await o.no(wrongN);else await say(wrong,{face:"oops"});listen();}};
  btns.forEach((b,k)=>b.onclick=()=>pickK(k));
  const order=opts.map((o,k)=>k).sort((a,b)=>(opts[b].neg?1:0)-(opts[a].neg?1:0));
  const listen=async()=>{if(settled||!canHear()||!opts.some(o=>o.keys))return;
    const got=await hear(10000,a=>{for(const k of order)if(kmatch(a,opts[k].keys))return k+1;return null;});
    if(settled)return;if(got.ok)pickK(got.val-1);};
  if(ask)await say(ask,{face:"normal"});remember(S.last,btns,opts.map(o=>o.t));if(!settled)await readOpts(btns,opts.map(o=>o.t));listen();});}
const YES=["yes","yeah","yep","tick","right","correct","of course"],NO=["no","nope","cross","wrong","not","never","don't","dont"];
async function yesNo(q,isYes,{wrong="wrong",yesT="✅ Tick: that's right",noT="❌ Cross: that's wrong"}={}){
  return choose([{t:yesT,ok:isYes,keys:YES},{t:noT,ok:!isYes,keys:NO,neg:true}],{ask:q,wrong});}
/* one big button the child taps (or a key phrase they say) to move on */
function act(sel,keys=null,ms=8000){return new Promise(res=>{let done=false;const fin=v=>{if(done)return;done=true;if(S.cancelHear)S.cancelHear();res(v);};
  const b=$(sel);if(b)b.onclick=()=>{ac();fin("tap");};
  if(keys&&canHear())hear(ms,a=>kmatch(a,keys)||null).then(g=>{if(g.ok)fin("said");});});}
/* tap the right part of a picture. Each tappable group has data-part. Wrong taps shake. */
function tapPart(box,want,{wrong="wrong",mark=true}={}){return new Promise(res=>{
  const wants=[].concat(want);let mistakes=0,busy=false;const els=[...box.querySelectorAll("[data-part]")];
  const off=()=>els.forEach(e=>e.onclick=null);
  els.forEach(e=>e.onclick=async ev=>{ev.stopPropagation();ac();const p=e.dataset.part;
    if(wants.includes(p)){off();if(mark)box.querySelectorAll(`[data-part="${p}"]`).forEach(x=>x.classList.add("found"));SFX.sparkle();res({mistakes,part:p});}
    else{mistakes++;e.classList.remove("nope");void e.getBoundingClientRect();e.classList.add("nope");SFX.oops();
      if(!busy){busy=true;await say(wrong,{face:"oops"});busy=false;}}});});}
function chip(into,text,col){$(into).insertAdjacentHTML("beforeend",`<span class="lab"><i style="background:${col}"></i>${text}</span>`);}
/* put wide step cards in order (like Mrs Gren's tiles). Returns the number of wrong taps. */
async function orderCards(C,{labels,wrong,onPlace,fingers=false}){
  let order;do{order=shuffle(C.map((c,k)=>k));}while(order.every((v,k)=>v===k));
  $("#order").innerHTML=`${fingers?`<div class="row fingers"><span aria-hidden="true">✋</span><div class="beats" id="fing">${C.map(()=>"<i></i>").join("")}</div></div>`:""}
   <ol class="oslots" id="oslots">${C.map((c,k)=>`<li class="oslot"><span class="on">${labels[k]}</span><span class="ot"></span></li>`).join("")}</ol>
   <div class="ocards" id="ocards">${order.map(k=>`<button class="ocard" data-k="${k}"><span class="oi">${C[k].ic}</span><span>${C[k].t}</span></button>`).join("")}</div>`;
  let pos=0,mistakes=0,busy=false;
  await new Promise(done=>$("#ocards").querySelectorAll(".ocard").forEach(b=>b.onclick=async()=>{if(busy||b.classList.contains("used"))return;ac();const k=+b.dataset.k;
    if(k===pos){busy=true;b.classList.add("used");const s=$("#oslots").children[pos];s.querySelector(".ot").innerHTML=`<span class="oi">${C[k].ic}</span><span>${C[k].t}</span>`;s.classList.add("filled");SFX.tap();
      if(fingers)$("#fing").children[pos].classList.add("on");
      pos++;await onPlace(k);busy=false;if(pos===C.length)done();}
    else{mistakes++;b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake");SFX.oops();say(wrong,{face:"oops"});}}));
  return mistakes;}
/* ================= Jax the jack rabbit (on screen only: text + synthesised sounds) ================= */
const JAX_SVG=`<svg class="rig guest jax idle" viewBox="0 0 300 360" role="img" aria-label="Jax, a jack rabbit with huge ears">
<ellipse cx="150" cy="348" rx="90" ry="9" fill="#1F2A44" opacity=".08"/>
<g class="whole">
 <g class="ears">
  <g class="earL"><path d="M112,120 C84,70 76,10 96,4 C120,-2 136,58 134,116Z" fill="#C9A36E" stroke="#2E3F6E" stroke-width="7" stroke-linejoin="round"/><path d="M114,104 C98,70 94,30 102,22 C114,26 122,66 124,102Z" fill="#F2B8B0"/></g>
  <g class="earR"><path d="M188,120 C216,70 224,10 204,4 C180,-2 164,58 166,116Z" fill="#C9A36E" stroke="#2E3F6E" stroke-width="7" stroke-linejoin="round"/><path d="M186,104 C202,70 206,30 198,22 C186,26 178,66 176,102Z" fill="#F2B8B0"/></g>
 </g>
 <path d="M226,300 C262,296 270,330 238,338 L200,338Z" fill="#C9A36E" stroke="#2E3F6E" stroke-width="7" stroke-linejoin="round"/>
 <path d="M150,178 C212,178 236,236 228,284 C222,322 190,340 150,340 C110,340 78,322 72,284 C64,236 88,178 150,178Z" fill="#D4B07A" stroke="#2E3F6E" stroke-width="8" stroke-linejoin="round"/>
 <ellipse cx="150" cy="282" rx="42" ry="46" fill="#F1E2C4"/>
 <circle cx="70" cy="300" r="18" fill="#fff" stroke="#2E3F6E" stroke-width="6"/>
 <path d="M98,334 q-6,10 10,10 h34 q8,-6 2,-12 M202,334 q6,10 -10,10 h-34 q-8,-6 -2,-12" fill="#C9A36E" stroke="#2E3F6E" stroke-width="6" stroke-linejoin="round"/>
 <g class="head">
  <ellipse cx="150" cy="150" rx="70" ry="60" fill="#D4B07A" stroke="#2E3F6E" stroke-width="8"/>
  <ellipse cx="150" cy="172" rx="34" ry="24" fill="#F1E2C4"/>
  <g class="eyes"><ellipse cx="122" cy="142" rx="15" ry="18" fill="#fff" stroke="#2E3F6E" stroke-width="6"/><circle cx="125" cy="146" r="9" fill="#1F2A44"/><circle cx="128" cy="141" r="3" fill="#fff"/>
   <ellipse cx="178" cy="142" rx="15" ry="18" fill="#fff" stroke="#2E3F6E" stroke-width="6"/><circle cx="181" cy="146" r="9" fill="#1F2A44"/><circle cx="184" cy="141" r="3" fill="#fff"/></g>
  <path d="M142,164 h16 l-8,8Z" fill="#E07A8A" stroke="#2E3F6E" stroke-width="3" stroke-linejoin="round"/>
  <path d="M150,172 v6 M150,178 q-8,8 -16,2 M150,178 q8,8 16,2" stroke="#2E3F6E" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M120,170 h-34 M120,176 l-30,8 M180,170 h34 M180,176 l30,8" stroke="#2E3F6E" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  <ellipse cx="108" cy="176" rx="9" ry="6" fill="#F27BA0" opacity=".5"/><ellipse cx="192" cy="176" rx="9" ry="6" fill="#F27BA0" opacity=".5"/>
 </g>
</g></svg>`;
const Guest={kind:null,t:0,
  show(){this.kind="jax";$("#guestArt").innerHTML=JAX_SVG;$("#actors").classList.add("withGuest");this.pose("popin",800);},
  hide(){this.kind=null;$("#actors").classList.remove("withGuest");$("#gsay").classList.remove("on");},
  el(){return $("#guestArt svg");},
  /* puzzled (head tilt), happy (hop), ears (ears flop down), wobble, popin */
  pose(p,ms){const g=this.el();if(!g)return;g.classList.remove("idle","puzzled","happy","ears","wobble","popin");void g.getBoundingClientRect();g.classList.add(p);
    if(ms)setTimeout(()=>{const x=this.el();if(x&&x.classList.contains(p)){x.classList.remove(p);x.classList.add("idle");}},ms);},
  say(text,{sfx="thump",ms=3200,pose="wobble"}={}){if(!this.kind)return Promise.resolve();const b=$("#gsay");b.textContent=text;b.classList.add("on");clearTimeout(this.t);this.t=setTimeout(()=>b.classList.remove("on"),ms);
    if(sfx&&SFX[sfx])SFX[sfx]();if(pose)this.pose(pose,pose==="happy"?2000:pose==="ears"?1600:900);return sleep(Math.min(ms,1400));}
};
function slide(f0,f1,dur,{type="sine",g=.12,t0=0}={}){const c=ac();if(!c)return;const t=c.currentTime+t0,o=c.createOscillator(),gn=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(g,t+.02);gn.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(gn).connect(c.destination);o.start(t);o.stop(t+dur+.05);}
Object.assign(SFX,{
  thump(){slide(160,60,.12,{type:"sine",g:.22});slide(160,60,.12,{type:"sine",g:.22,t0:.16});},
  sniff(){noise(0,.12,{f0:2500,f1:4000,q:2,g:.05,attack:.03});noise(.16,.12,{f0:2500,f1:4000,q:2,g:.05,attack:.03});},
  squeak(){slide(900,1500,.12,{type:"triangle",g:.1});slide(1400,1000,.1,{type:"triangle",g:.07,t0:.13});},
  glass(){slide(1800,1790,.4,{type:"sine",g:.06});slide(2400,2380,.35,{type:"sine",g:.03,t0:.02});}
});
/* the running joke: a glass of water slides in, Jax pushes it away */
async function waterGag(line,jaxLine){
  card.insertAdjacentHTML("beforeend",`<div class="glass" id="glass">🥛</div>`);SFX.glass();
  await say(line,{face:"happy"});
  const g=$("#glass");if(g)g.classList.add("away");await Guest.say(jaxLine,{sfx:"sniff",pose:"ears",ms:2800});
  setTimeout(()=>{const x=$("#glass");if(x)x.remove();},900);
}

/* ================= pictures (inline SVG, the same pastel style) ================= */
function tapBox(svg,small=false){return `<div class="labbox tapzone${small?" small":""}">${svg}</div>`;}
const T=`font-family="Lexend,Arial" fill="#2E3F6E"`;
const ST=`stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"`;
/* a fish: tap the gills or the fins */
const FISH_SVG=`<svg viewBox="0 0 420 230" role="img" aria-label="A fish in water, with gills and fins">
 <rect x="4" y="4" width="412" height="222" rx="26" fill="#DDEFF8" stroke="#BFDDEB" stroke-width="3"/>
 <path d="M70,118 C110,60 260,52 330,104 C344,114 344,126 330,134 C260,180 110,176 70,118Z" fill="#F29E4C" ${ST}/>
 <path d="M80,118 C140,100 260,96 334,116" stroke="#fff" stroke-width="8" fill="none" opacity=".35"/>
 <circle cx="306" cy="108" r="8" fill="#1F2A44"/><path d="M334,122 q-8,6 -18,4" stroke="#2E3F6E" stroke-width="4" fill="none"/>
 <g class="hit" data-part="fins"><path d="M72,118 L22,74 C18,96 18,140 22,162Z" fill="#E07A4C" ${ST}/>
  <path d="M170,72 C180,40 214,34 230,38 C216,52 210,64 214,78Z" fill="#E07A4C" ${ST}/>
  <path d="M190,160 C186,182 172,194 160,198 C182,200 206,186 214,164Z" fill="#E07A4C" ${ST}/></g>
 <g class="hit" data-part="gills"><rect x="250" y="84" width="40" height="66" fill="transparent"/><path d="M280,90 q-14,28 0,56" stroke="#C0506A" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M266,96 q-10,22 0,44" stroke="#C0506A" stroke-width="5" fill="none" stroke-linecap="round"/></g>
 <path d="M370,60 q6,-10 0,-20 M386,80 q6,-10 0,-20" stroke="#6FA8DC" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg>`;
/* a polar bear on ice: five parts to tap */
const BEAR_SVG=`<svg viewBox="0 0 420 250" role="img" aria-label="A polar bear on the ice. Tap its fur, ears, soles and feet.">
 <rect x="4" y="4" width="412" height="242" rx="26" fill="#E3F1FA" stroke="#C6E0EF" stroke-width="3"/>
 <path d="M4,200 H416 V220 a26,26 0 0 1 -26,26 H30 a26,26 0 0 1 -26,-26Z" fill="#fff"/>
 <g class="hit" data-part="thick"><path d="M90,120 C110,70 250,64 300,100 C320,116 318,170 296,186 H110 C88,176 80,146 90,120Z" fill="#FBFBF6" ${ST}/>
  <path d="M120,104 q10,-8 22,-6 M160,92 q10,-8 22,-6 M210,90 q10,-8 22,-6 M136,140 q10,-8 22,-6 M196,130 q10,-8 22,-6" stroke="#B8C6D6" stroke-width="4" fill="none" stroke-linecap="round"/></g>
 <g class="hit" data-part="white"><path d="M292,100 C310,74 352,70 372,92 C388,110 382,132 360,138 C334,144 306,132 292,118Z" fill="#FBFBF6" ${ST}/>
  <circle cx="352" cy="100" r="5" fill="#1F2A44"/><ellipse cx="378" cy="114" rx="7" ry="5" fill="#1F2A44"/>
</g>
 <g class="hit" data-part="ears"><circle cx="314" cy="84" r="12" fill="#FBFBF6" ${ST}/><circle cx="334" cy="78" r="11" fill="#FBFBF6" ${ST}/><circle cx="324" cy="80" r="26" fill="transparent"/></g>
 <path d="M116,160 h34 v26 h-34Z M160,166 h28 v20 h-28Z M226,166 h28 v20 h-28Z M256,160 h34 v26 h-34Z" fill="#F2F2EA" stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"/>
 <g class="hit" data-part="feet"><path d="M110,180 h40 v20 c0,8 -6,12 -14,12 h-34 c-8,0 -10,-8 -4,-14Z" fill="#FBFBF6" ${ST}/><path d="M250,180 h40 v20 c0,8 -6,12 -14,12 h-34 c-8,0 -10,-8 -4,-14Z" fill="#FBFBF6" ${ST}/></g>
 <g class="hit" data-part="soles"><path d="M98,212 h52 M238,212 h52" stroke="#5B6B80" stroke-width="7" stroke-linecap="round" stroke-dasharray="3 5"/><rect x="90" y="204" width="210" height="20" fill="transparent"/></g>
 <text x="210" y="240" ${T} font-size="14" text-anchor="middle" opacity=".7">the Arctic: cold and snowy</text>
</svg>`;
/* a saguaro cactus in the desert: roots, stem, spines */
const CACTUS_SVG=`<svg viewBox="0 0 420 260" role="img" aria-label="A saguaro cactus in the desert, with wide roots, a thick stem and spines">
 <rect x="4" y="4" width="412" height="252" rx="26" fill="#FBE7C6" stroke="#EED3A4" stroke-width="3"/>
 <circle cx="360" cy="46" r="24" fill="#F8C24C"/>
 <path d="M4,190 H416 V230 a26,26 0 0 1 -26,26 H30 a26,26 0 0 1 -26,-26Z" fill="#E8C896"/>
 <g class="hit" data-part="roots"><path d="M210,196 C170,206 110,210 50,214 M210,196 C250,206 310,210 370,214 M210,196 C180,214 140,226 96,236 M210,196 C240,214 280,226 324,236" stroke="#9A6B3A" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="40" y="194" width="340" height="48" fill="transparent"/></g>
 <g class="hit" data-part="stem"><path d="M184,196 V70 C184,40 236,40 236,70 V196Z" fill="#7FAF4E" ${ST}/>
  <path d="M184,130 H156 C140,130 136,120 136,108 V84 C136,70 156,70 156,84 V110 H184" fill="#7FAF4E" ${ST}/>
  <path d="M236,150 H264 C280,150 284,140 284,128 V96 C284,82 264,82 264,96 V130 H236" fill="#7FAF4E" ${ST}/>
  <path d="M200,60 V190 M220,60 V190" stroke="#5E8A36" stroke-width="4"/></g>
 <g class="hit" data-part="spines">${[[184,90],[236,100],[184,150],[236,170],[136,96],[284,110],[196,58],[224,58]].map(([x,y])=>`<path d="M${x},${y} l${x<210?-12:12},-6 M${x},${y} l${x<210?-12:12},6" stroke="#2E3F6E" stroke-width="3" stroke-linecap="round"/>`).join("")}<circle cx="210" cy="56" r="30" fill="transparent"/><circle cx="136" cy="96" r="18" fill="transparent"/><circle cx="284" cy="110" r="18" fill="transparent"/></g>
 <text x="210" y="250" ${T} font-size="14" text-anchor="middle" opacity=".7">the desert: hot and dry</text>
</svg>`;
/* Jax in the desert: big ears, big back legs */
const JAXPARTS_SVG=`<svg viewBox="0 0 420 250" role="img" aria-label="Jax the jack rabbit: tap his large ears and his large back legs">
 <rect x="4" y="4" width="412" height="242" rx="26" fill="#FBE7C6" stroke="#EED3A4" stroke-width="3"/>
 <path d="M4,200 H416 V220 a26,26 0 0 1 -26,26 H30 a26,26 0 0 1 -26,-26Z" fill="#E8C896"/>
 <path d="M150,180 C150,124 240,116 262,150 C276,172 268,196 240,200 H170 C156,200 150,192 150,180Z" fill="#D4B07A" ${ST}/>
 <ellipse cx="282" cy="132" rx="32" ry="28" fill="#D4B07A" ${ST}/><circle cx="292" cy="126" r="5" fill="#1F2A44"/><path d="M310,138 h8" stroke="#2E3F6E" stroke-width="4" stroke-linecap="round"/>
 <g class="hit" data-part="ears"><path d="M268,112 C250,60 254,20 266,18 C282,16 290,64 284,110Z" fill="#C9A36E" ${ST}/><path d="M286,110 C290,58 304,22 316,26 C328,32 314,80 298,114Z" fill="#C9A36E" ${ST}/>
  <path d="M270,100 C262,66 264,36 268,32 C276,40 280,72 280,100Z" fill="#F2B8B0"/></g>
 <g class="hit" data-part="legs"><path d="M160,170 C120,176 96,196 92,206 H186 C190,190 184,174 172,168Z" fill="#C9A36E" ${ST}/><path d="M92,206 h-20 c-8,0 -8,-10 0,-10 h22" fill="#C9A36E" ${ST}/></g>
 <path d="M246,196 v8 h-14 M266,190 v14 h-14" stroke="#2E3F6E" stroke-width="5" fill="none" stroke-linecap="round"/>
 <circle cx="148" cy="166" r="12" fill="#fff" ${ST}/>
</svg>`;
/* the hogsucker fish on a river rock */
const HOG_SVG=`<svg viewBox="0 0 420 220" role="img" aria-label="A hogsucker fish holding on to a rock in a fast river">
 <rect x="4" y="4" width="412" height="212" rx="26" fill="#CFE6F2" stroke="#AFD2E6" stroke-width="3"/>
 ${[40,80,120].map(y=>`<path d="M20,${y} q40,-12 80,0 t80,0 t80,0 t80,0 t80,0" stroke="#8DBEDB" stroke-width="4" fill="none" opacity=".7"/>`).join("")}
 <path d="M20,196 C60,150 140,140 220,150 C300,160 370,170 400,196Z" fill="#9AA3AE" ${ST}/>
 <path d="M90,138 C120,108 260,104 320,124 C334,130 334,140 320,144 C260,160 120,160 90,138Z" fill="#B89B6A" ${ST}/>
 <path d="M90,138 L50,112 C46,128 46,148 50,162Z" fill="#A6865A" ${ST}/>
 <path d="M150,118 q8,-4 16,0 M190,114 q8,-4 16,0 M230,114 q8,-4 16,0 M270,118 q8,-4 16,0" stroke="#6E5530" stroke-width="5" fill="none" stroke-linecap="round"/>
 <circle cx="300" cy="126" r="5" fill="#1F2A44"/>
 <g class="hit" data-part="sucker"><ellipse cx="318" cy="150" rx="18" ry="9" fill="#E07A8A" ${ST}/><circle cx="318" cy="150" r="26" fill="transparent"/></g>
 <text x="96" y="30" ${T} font-size="14">→ → fast water → →</text>
</svg>`;
/* the river plant designer */
function plantSvg(stem,roots){
  return `<svg viewBox="0 0 300 210" role="img" aria-label="A river plant">
 <rect x="2" y="2" width="296" height="206" rx="22" fill="#CFE6F2" stroke="#AFD2E6" stroke-width="3"/>
 ${[30,64].map(y=>`<path d="M14,${y} q30,-10 60,0 t60,0 t60,0 t60,0" stroke="#8DBEDB" stroke-width="4" fill="none" opacity=".7"/>`).join("")}
 <path d="M2,170 H298 V186 a22,22 0 0 1 -22,22 H24 a22,22 0 0 1 -22,-22Z" fill="#9A7B55"/>
 ${roots?`<path d="M150,170 c-10,12 -30,20 -50,26 M150,170 c10,12 30,20 50,26 M150,170 v30" stroke="#5E4325" stroke-width="5" fill="none" stroke-linecap="round"/>`:""}
 ${stem?`<path class="sway" d="M150,170 C150,130 176,110 200,70" stroke="#5E8A36" stroke-width="8" fill="none" stroke-linecap="round"/><path class="sway" d="M200,70 c16,-6 26,0 30,8 c-14,4 -24,2 -30,-8Z M180,104 c16,-6 26,0 30,8 c-14,4 -24,2 -30,-8Z" fill="#7FAF4E" stroke="#2E3F6E" stroke-width="3"/>`:`<path d="M150,170 V110" stroke="#C9D7C0" stroke-width="6" stroke-dasharray="6 6" fill="none"/>`}
 <text x="150" y="204" ${T} font-size="13" text-anchor="middle" fill="#fff">riverbed</text></svg>`;}

/* ================= helpers ================= */
/* tap every part of a picture (any order); each tap plays its line and adds a label */
function tapAll(box,parts){return new Promise(res=>{const left=new Set(Object.keys(parts));let busy=false;
  box.querySelectorAll("[data-part]").forEach(e=>e.onclick=async ev=>{ev.stopPropagation();ac();const p=e.dataset.part;if(!left.has(p)||busy)return;
    busy=true;left.delete(p);box.querySelectorAll(`[data-part="${p}"]`).forEach(x=>x.classList.add("found"));SFX.sparkle();
    chip("#labs",parts[p].lab,parts[p].col||"#B5D27E");await say(parts[p].line,{face:"happy"});for(const x of parts[p].more||[])await say(x,{face:"happy"});busy=false;
    if(!left.size)res();});});}
/* tap several right answers (each lights up). Returns true if no wrong taps. */
function pickMany(opts,{ask=null,need,wrong="wrong"}={}){return new Promise(async res=>{
  const box=$("#opts");box.innerHTML=`<div class="opts">${opts.map((o,k)=>`<button class="opt" data-k="${k}">${o.e?o.e+" ":""}${o.t}</button>`).join("")}</div>`;
  const btns=[...box.querySelectorAll("button")];let got=0,wrongN=0,settled=false;need=need||opts.filter(o=>o.ok).length;
  const pickK=async k=>{if(settled)return;ac();const o=opts[k],b=btns[k];
    if(o.ok){if(b.classList.contains("right"))return;b.classList.add("right");b.onclick=null;SFX.sparkle();got++;
      if(got>=need){settled=true;if(S.cancelHear)S.cancelHear();btns.forEach(x=>x.onclick=null);res(wrongN===0);}else listen();}
    else{wrongN++;b.classList.remove("wrong");void b.offsetWidth;b.classList.add("wrong");SFX.oops();if(o.no)await o.no(wrongN);else await say(wrongN%2?wrong:"wrong2",{face:"oops"});listen();}};
  btns.forEach((b,k)=>b.onclick=()=>pickK(k));
  const listen=async()=>{if(settled||!canHear())return;
    const g=await hear(10000,a=>{for(let k=0;k<opts.length;k++)if(!btns[k].classList.contains("right")&&opts[k].keys&&kmatch(a,opts[k].keys))return k+1;return null;});
    if(settled)return;if(g.ok)pickK(g.val-1);};
  if(ask)await say(ask,{face:"normal"});remember(S.last,btns,opts.map(o=>o.t));if(!settled)await readOpts(btns,opts.map(o=>o.t));listen();});}
/* sort cards into bins (tap a bin or say its name) */
async function sortCards(bins,cards,{act,wrongLine="wrong",sum}={}){
  $("#sort").innerHTML=`<div class="sortcard" id="sc"></div><div class="bins n${bins.length}">${bins.map(b=>`<button class="bin" id="b-${b.id}"><span class="bl"><span class="be">${b.e}</span> ${b.label}</span><small>${b.small}</small><span class="got" id="g-${b.id}"></span></button>`).join("")}</div>`;
  let all=0;
  for(const C of cards){
    $("#sc").innerHTML=`<span class="ce">${C.e}</span><span>${C.n}</span>`;$("#sc").style.animation="none";void $("#sc").offsetWidth;$("#sc").style.animation="";
    let wrong=0,settled=false;
    const ans=await new Promise(done=>{
      const tryBin=async b=>{if(settled)return;ac();
        if(b===C.bin){settled=true;if(S.cancelHear)S.cancelHear();bins.forEach(x=>$("#b-"+x.id).onclick=null);done(b);}
        else{wrong++;SFX.oops();const el=$("#b-"+b);el.classList.remove("wrong");void el.offsetWidth;el.classList.add("wrong");await say(wrong%2?wrongLine:"wrong2",{face:"oops"});listenLoop();}};
      bins.forEach(x=>$("#b-"+x.id).onclick=()=>tryBin(x.id));
      const listenLoop=async()=>{if(settled||!canHear())return;
        const got=await hear(9000,a=>{for(const x of bins)if(kmatch(a,x.keys))return x.id;return null;});
        if(settled)return;if(got.ok)tryBin(got.val);};
      listenLoop();});
    $("#g-"+ans).insertAdjacentHTML("beforeend",`<span>${C.e} ${C.n}</span>`);
    const bb=$("#b-"+ans);bb.classList.remove("hit");void bb.offsetWidth;bb.classList.add("hit");SFX.sparkle();
    if(C.line)await say(C.line,{face:"happy"});all+=wrong;
    rec(act,`${C.n}: ${sum?sum(C):C.bin}`,wrong===0,null);
  }return all;}

/* ================= 0 · the thirsty mystery ================= */
function start(){
  trail(0);
  show(`<h1>The Case of the Rabbit That Never Drinks</h1><p>Celly is a detective at her Adaptation Agency today. Her guest, Jax the jack rabbit, lives in a hot desert and never drinks. How does he stay alive? Talk to her, or tap. It goes with the 7Db Adaptations video.</p>
  <div class="row"><button class="big go" id="go">Open the agency</button></div>
  <details class="note"><summary>For the grown-up</summary><p>Use Chrome or Edge. When the browser asks for the microphone, choose “Allow while visiting the site”. It asks once.
  Your child's voice is turned into text by the browser (Google in Chrome, Microsoft in Edge). This page does not record or keep anything. It takes about 18 minutes, with a brain break in the middle. There is some gentle moving: swaying, swimming arms and pecking fingers.</p></details>`,0);
  $("#say").textContent="Hello, detective! Press the button to open my Adaptation Agency.";
  Celly.pose("wave",1800);
  $("#go").onclick=async()=>{ac();loadSprite();S.started=true;if(canHear())Mic.start();
    show(`<h2>The Adaptation Agency</h2><p class="muted">🔍 Habitats, adaptations and inheritance.</p>`,0);
    await say("hello",{face:"happy",pose:"talk wave"});
    show(`<h2>A mystery</h2><div class="patient"><span class="e">🏜</span><div>A rabbit lives in a <b>hot, dry desert</b>.<br>It <b>never</b> drinks water. Not one drop.</div></div>`,0);
    await say("mystery",{face:"think"});await say("mystery2",{face:"think"});
    Guest.show();SFX.thump();await sleep(500);
    await say("jax_in",{face:"happy"});
    await Guest.say("Hello! I'm Jax. Fastest ears in the desert.",{ms:3000});
    if(canHear()){
      show(`<h2>Mic check</h2><p>Say: <b>“Hello, Jax!”</b></p>${micRow()}`,0);
      let noMic=false;const skip=new Promise(r=>$("#noMic").onclick=()=>{noMic=true;stopVoice();if(S.cancelHear)S.cancelHear();r();});
      await say("miccheck");
      const got=noMic?{ok:false}:await Promise.race([hear(7000,a=>a[0].length>0),skip.then(()=>({ok:false}))]);
      if(got&&got.ok){SFX.sparkle();Guest.pose("happy",1600);await say("heardyou",{face:"happy"});}
      else await say("nohear",{face:"normal"});
    }else await say("tapmode",{face:"happy"});
    show(`<h2>Hello, Jax</h2>`,0);
    await waterGag("water_offer","Water? No thanks! I'm good.");
    show(`<h2>Detective warm-up</h2><div class="patient small"><span class="e">📏</span><div>Height can be any value.</div></div><div id="opts"></div>`,0);
    const first=await choose([{t:"Continuous",e:"📏",ok:1,keys:["continuous","any"]},{t:"Discontinuous",e:"🗂",keys:["discontinuous","groups"]}],{ask:["recap_q"]});
    await say("recap_ans",{face:"happy"});rec("The thirsty mystery","recap: height is continuous",first,null);
    show(`<h2>Today's big question</h2><div class="move">❓ How are living things <b>adapted</b> to where they live?</div>`,0);
    await say("case",{face:"happy"});await say("bigq",{face:"think"});
    rec("The thirsty mystery","the mystery: a desert rabbit that never drinks",true,null);
    words();};
}

/* ================= 1 · build the words ================= */
const WORDS={
  environment:{w:"environment",syl:["en","vi","ron","ment"],ids:["en","vy","ron","ment"],mean:"w_environment",col:"#6FA8DC",ok:["environment","environments","environmental","enviroment"]},
  abiotic:{w:"abiotic",syl:["a","bi","ot","ic"],ids:["ay","by","ot","ik"],mean:"w_abiotic",col:"#C9A36E",after:["bio_clue"],ok:["abiotic","a biotic","abiotics","biotic"]},
  adaptation:{w:"adaptation",syl:["ad","ap","ta","tion"],ids:["ad","ap","tay","tion"],mean:"w_adaptation",col:"#81A63C",ok:["adaptation","adaptations","adaption","adaptions"]},
  ecosystem:{w:"ecosystem",syl:["e","co","sys","tem"],ids:["ee","koh","sis","tum"],mean:"w_ecosystem",col:"var(--mito)",ok:["ecosystem","ecosystems","eco system","echo system"]},
  inherited:{w:"inherited",syl:["in","her","it","ed"],ids:["in","her","it","id"],mean:"w_inherited",col:"#E07A78",ok:["inherited","inherit","inheritted","in herited"]}
};
let wordN=0;
async function buildWord(W,step,total){wordN++;
  let order;do{order=W.syl.map((s,k)=>k).sort(()=>Math.random()-.5);}while(order.every((v,k)=>v===k));
  const sid=k=>"s_"+W.ids[k];
  show(`<h2>Build the word${total?` · ${wordN} of ${total}`:""}</h2>
   <div class="meaning"><span class="swatch" style="background:${W.col}"></span><p>${window.LINES[W.mean]}</p></div>
   <div class="slots" id="slots">${W.syl.map(()=>'<div class="slot"></div>').join("")}</div>
   <div class="tiles" id="tiles">${order.map(k=>`<button class="tile" data-k="${k}">${W.syl[k]}</button>`).join("")}</div><div id="more"></div>`,step);
  say([W.mean,"tapbeats"],{face:"normal"});
  let pos=0,mistakes=0;
  await new Promise(done=>card.querySelectorAll(".tile").forEach(b=>b.onclick=()=>{ac();const k=+b.dataset.k;
    if(W.syl[k]===W.syl[pos]&&!b.classList.contains("used")){b.classList.add("used");const s=$("#slots").children[pos];s.textContent=W.syl[pos];s.classList.add("filled");SFX.tap();say(sid(pos),{face:"keep"});pos++;if(pos===W.syl.length)done();}
    else{mistakes++;b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake");SFX.oops();say("notyet",{face:"oops"});}}));
  Celly.face("happy");Celly.pose("happy",900);SFX.chime();
  $("#tiles").outerHTML=`<div class="wordshow">${W.w}</div>`;
  await say(["built","n_"+W.w],{face:"happy"});
  $("#more").innerHTML=`<div class="row"><button class="drum" id="drum">tap!</button><div class="beats" id="beats">${W.syl.map(()=>"<i></i>").join("")}</div></div>`;
  const drummed=new Promise(done=>{let n=0;$("#drum").onclick=()=>{ac();const d=$("#beats").children;if(n<d.length){d[n].classList.add("on");SFX.drum();say(sid(n),{face:"keep"});n++;if(n===d.length)setTimeout(done,900);}};});
  say("drum");await drummed;
  let said=null;
  if(canHear()){
    $("#more").innerHTML=micRow();
    const test=a=>heardWord(a,W.w,W.ok);
    for(let attempt=0;attempt<2&&said===null;attempt++){
      await say(attempt===0?"sayword":["again",...W.syl.map((s,k)=>sid(k)),"n_"+W.w,"yousay"],{face:"normal"});
      const skip=new Promise(r=>$("#noMic").onclick=()=>{if(S.cancelHear)S.cancelHear();r({skip:true});});
      const got=await Promise.race([hear(7000,test),skip]);
      if(got.skip){said=undefined;break;}
      if(got.ok)said=true;else if(attempt===1)said=false;
    }
    if(said===true){SFX.sparkle();await say(praise(),{face:"happy"});}
    else if(said===false)await say("goodtry",{face:"normal"});
    if(said===undefined)said=null;
  }else{
    $("#more").innerHTML=`<div class="row"><button class="big" id="saidIt">I said it out loud</button></div>`;
    const saidC=waitClick("#saidIt");await say("sayword");await saidC;await say(praise(),{face:"happy"});
  }
  const c=centre($(".wordshow"));confetti(c.x,c.y,40);
  for(const a of W.after||[])await say(a,{face:"happy"});
  rec("Build the words",W.w,mistakes===0,said);
}
async function words(){
  show(`<h2>Build the words</h2><p class="muted">🔍 Detective words, beat by beat.</p>`,1);
  await say("buildintro",{face:"happy"});
  await buildWord(WORDS.environment,1,5);
  await buildWord(WORDS.abiotic,1,5);
  await Guest.say("Ab-i-ot-ic. I'm NOT abiotic. I'm very alive!",{pose:"happy",ms:3200});
  await buildWord(WORDS.adaptation,1,5);
  await buildWord(WORDS.ecosystem,1,5);
  await buildWord(WORDS.inherited,1,5);
  await say("wordsdone",{face:"happy"});
  envLab();
}

/* ================= 2 · environment lab ================= */
const ENV={desert:{label:"desert",e:"🏜",keys:["desert"]},arctic:{label:"Arctic",e:"❄️",keys:["arctic"]},savanna:{label:"savanna",e:"🌾",keys:["savanna","savannah","grass"]},seashore:{label:"seashore",e:"🏖",keys:["seashore","beach","sea","shore"]}};
async function envLab(){
  show(`<h2>Environment lab</h2><div class="patient"><span class="e">🏡</span><div><b>habitat</b> = the place where an organism lives<br><b>environment</b> = the conditions in a habitat</div></div>`,2);
  await say("hab_recap",{face:"normal"});await say("env_def",{face:"normal"});
  show(`<h2>Physical factors</h2><div class="names"><span>💡 light</span><span>💧 how wet it is</span><span>🌬 wind</span><span>🌡 temperature</span><span>🪨 soil</span><span>⛰ how high up</span></div>`,2);
  await say("factors",{face:"normal"});await say("factors2",{face:"normal"});
  show(`<h2>Alive, or a physical factor?</h2><div id="sort"></div>`,2);
  await say("sort_q",{face:"normal"});
  const bins=[{id:"alive",label:"alive",e:"🐸",small:"a living thing",keys:["alive","living","live"]},{id:"phys",label:"physical factor",e:"🌡",small:"not alive: abiotic",keys:["physical","factor","abiotic","not alive"]}];
  const cards=[{n:"ant",e:"🐜",bin:"alive"},{n:"light",e:"💡",bin:"phys"},{n:"frog",e:"🐸",bin:"alive"},{n:"wind",e:"🌬",bin:"phys"},{n:"tree",e:"🌳",bin:"alive"},{n:"temperature",e:"🌡",bin:"phys"},{n:"bird",e:"🐦",bin:"alive"},{n:"fungus",e:"🍄",bin:"alive"}];
  await sortCards(bins,shuffle(cards),{act:"Environment lab",wrongLine:"sort_wrong",sum:C=>C.bin==="phys"?"physical factor":"alive"});
  await say("sort_ans",{face:"happy"});
  show(`<h2>Match the environment</h2><div id="sort"></div>`,2);
  await say("envmatch_q",{face:"normal"});
  const ebins=Object.entries(ENV).map(([id,h])=>({id,label:h.label,e:h.e,small:"",keys:h.keys}));
  await sortCards(ebins,shuffle([{n:"dry, and hot in the day",e:"☀️",bin:"desert",line:"e_desert"},{n:"cold and snowy",e:"🌨",bin:"arctic",line:"e_arctic"},{n:"sunny and hot, with grass",e:"🌾",bin:"savanna",line:"e_savanna"},{n:"salty and windy",e:"🌊",bin:"seashore",line:"e_seashore"}]),{act:"Environment lab",wrongLine:"wrong",sum:C=>ENV[C.bin].label});
  await Guest.say("My environment: hot. Very hot. Next question.",{ms:3000});
  show(`<h2>Your environment</h2><p class="muted">Look around your room. Any answer is right.</p><div id="opts"></div>`,2);
  await choose(shuffle([{t:"Light and warm",e:"☀️",ok:1,keys:["light","warm"]},{t:"Light and cool",e:"🌤",ok:1,keys:["cool"]},{t:"Dark and warm",e:"🌙",ok:1,keys:["dark"]},{t:"Dark and cool",e:"🌑",ok:1,keys:["cold"]}]),{ask:["room_q"]});
  await say("room_ans",{face:"happy"});
  adaptLab();
}

/* ================= 3 · adaptation lab ================= */
async function adaptLab(){
  show(`<h2>Adaptation lab</h2><div class="patient"><span class="e">🛠</span><div><b>adaptation</b> = a feature that helps an organism survive in its habitat</div></div>`,3);
  await say("adapted",{face:"normal"});await say("adapt_def",{face:"normal"});
  show(`<h2>A fish</h2>${tapBox(FISH_SVG)}<p class="taphint">👆 Tap the part it uses to get oxygen from the water.</p><div class="labels" id="labs"></div>`,3);
  say("fish_q",{face:"normal"});
  let r=await tapPart($(".tapzone"),"gills",{wrong:"adapt_wrong"});chip("#labs","<b>gills</b>: oxygen from the water","#C0506A");
  await say("fish_gills",{face:"happy"});$(".tapzone").querySelectorAll('[data-part="fins"]').forEach(x=>x.classList.add("found"));chip("#labs","<b>fins</b>: to swim · a streamlined shape","#E07A4C");
  await say("fish_fins",{face:"happy"});rec("Adaptation lab","fish: gills take oxygen from water",r.mistakes===0,null);
  show(`<h2>A fish on land?</h2><div id="opts"></div>`,3);
  let first=await choose(shuffle([{t:"Its gills can't breathe air, and its fins can't walk",e:"🐟",ok:1,keys:["gills","breathe","walk","fins"]},{t:"It is too heavy",e:"⚖️",keys:["heavy"]},{t:"It doesn't like the sun",e:"☀️",keys:["sun"]}]),{ask:["land_q"]});
  await say("land_ans",{face:"happy"});rec("Adaptation lab","a fish is adapted to water, not land",first,null);
  show(`<h2>The Arctic: a polar bear</h2>${tapBox(BEAR_SVG)}<p class="taphint">👆 Tap each part: fur, ears, feet and soles.</p><div class="labels" id="labs"></div>`,3);
  await say("bear_intro",{face:"normal"});
  await tapAll($(".tapzone"),{white:{line:"b_white",lab:"<b>white fur</b>: camouflage",col:"#DDE7F0"},thick:{line:"b_thick",lab:"<b>thick fur</b>: keeps it warm",col:"#B8C6D6"},ears:{line:"b_ears",lab:"<b>small ears</b>: lose less heat",col:"#F29E4C"},
    soles:{line:"b_soles",lab:"<b>rough soles</b>: grip the ice",col:"#5B6B80"},feet:{line:"b_feet",lab:"<b>large feet</b>: spread its weight, help it swim",col:"#81A63C"}});
  $(".taphint").remove();rec("Adaptation lab","polar bear adaptations: tapped all 5",true,null);
  await watch("media/clip_bear.mp4","The polar bear, from the 7Db Adaptations video");
  show(`<h2>The trick</h2><div class="move chant"><b>S</b>mall ears <b>s</b>ave heat.</div><div class="row"><button class="big act" id="chantBtn">🗣 I said it!</button></div>`,3);
  say("trick_ears",{face:"happy"});await act("#chantBtn",["small ears","save heat","ears"],10000);SFX.sparkle();
  await Guest.say("Small ears? Not me. Big ears, cool head!",{pose:"ears",ms:3000});
  show(`<h2>Adapted to the cold</h2><p class="muted">Pick <b>two</b>.</p><div id="opts"></div>`,3);
  first=await pickMany(shuffle([{t:"thick fur",e:"🧥",ok:1,keys:["thick","fur"]},{t:"small ears",e:"👂",ok:1,keys:["small","ears"]},{t:"big ears",e:"🐰",keys:["big ears","big"]},{t:"no fur",e:"🫥",keys:["no fur","none"]}]),{ask:["bear_q"],need:2});
  await say("bear_ans",{face:"happy"});rec("Adaptation lab","polar bear: thick fur, small ears save heat",first,null);
  show(`<h2>The desert: a saguaro cactus</h2>${tapBox(CACTUS_SVG)}<p class="taphint">👆 Tap the roots, the stem and the spines.</p><div class="labels" id="labs"></div>`,3);
  await say("cactus_intro",{face:"normal"});await say("cactus_say",{face:"normal"});
  await tapAll($(".tapzone"),{roots:{line:"c_roots",more:["c_tonne"],lab:"<b>wide roots</b>: soak up rain",col:"#9A6B3A"},stem:{line:"c_stem",lab:"<b>thick stem</b>: stores water",col:"#7FAF4E"},spines:{line:"c_spines",lab:"<b>spines, not leaves</b>: lose less water",col:"#2E3F6E"}});
  $(".taphint").remove();rec("Adaptation lab","cactus: roots, stem, spines",true,null);
  await watch("media/clip_cactus.mp4","The saguaro cactus, from the 7Db Adaptations video");
  show(`<h2>The trick</h2><div class="move chant"><b>S</b>pines <b>s</b>ave water.</div>`,3);
  await say("trick_spines",{face:"happy"});
  show(`<h2>Spines, not leaves</h2><div id="opts"></div>`,3);
  first=await choose(shuffle([{t:"To reduce water loss",e:"💧",ok:1,keys:["water","loss","save","reduce"]},{t:"To look pretty",e:"🌸",keys:["pretty"]},{t:"To catch insects",e:"🐞",keys:["insects","catch"]}]),{ask:["spines_q"]});
  await say("spines_ans",{face:"happy"});rec("Adaptation lab","cactus spines reduce water loss",first,null);
  show(`<h2>The desert: Jax</h2>${tapBox(JAXPARTS_SVG)}<p class="taphint">👆 Tap his ears, then his legs.</p><div class="labels" id="labs"></div>`,3);
  await say("jax_parts",{face:"happy"});
  await tapAll($(".tapzone"),{ears:{line:"j_ears",lab:"<b>large ears</b>: let heat escape, hear well",col:"#F2B8B0"},legs:{line:"j_legs",lab:"<b>large back legs</b>: run away fast",col:"#C9A36E"}});
  $(".taphint").remove();rec("Adaptation lab","jack rabbit: big ears, big back legs",true,null);
  show(`<h2>Short hair or thick hair?</h2><div class="pair2"><span>🏜 meerkat<br><small>the desert</small></span><span>❄️ wolverine<br><small>the cold</small></span></div><div id="opts"></div>`,3);
  first=await choose(shuffle([{t:"The meerkat",e:"🏜",ok:1,keys:["meerkat"]},{t:"The wolverine",e:"❄️",keys:["wolverine"]}]),{ask:["hair_q"]});
  await say("hair_ans",{face:"happy"});rec("Adaptation lab","meerkat: short hair loses heat; wolverine: thick hair keeps heat",first,null);
  show(`<h2>Behaviour</h2><div class="patient"><span class="e">🦅</span><div>Some adaptations are things an animal <b>does</b>: its <b>behaviour</b>.</div></div>`,3);
  await say("behaviour",{face:"normal"});await say("vulture",{face:"happy"});
  show(`<h2>Which habitat?</h2><div id="sort"></div>`,3);
  await say("where_q",{face:"normal"});
  await sortCards([{id:"arctic",label:"Arctic",e:"❄️",small:"cold and snowy",keys:["arctic","cold","snow"]},{id:"desert",label:"desert",e:"🏜",small:"hot and dry",keys:["desert","hot","dry"]}],
    shuffle([{n:"polar bear",e:"🐻‍❄️",bin:"arctic"},{n:"saguaro cactus",e:"🌵",bin:"desert"},{n:"jack rabbit",e:"🐇",bin:"desert"}]),{act:"Adaptation lab",sum:C=>C.bin});
  await say("where_ans",{face:"happy"});
  show(`<h2>A detective clue</h2><div class="patient"><span class="e">🕵️</span><div>Jax eats lots of desert plants. 🌿</div></div>`,3);
  await say("clue_water",{face:"think"});
  await waterGag("water_offer2","Water? Nope. Still good.");
  await say("adapt_done",{face:"happy"});
  brainBreak();
}

/* ================= 4 · brain break: animal workout ================= */
async function brainBreak(){
  show(`<h2>Brain break: animal workout</h2><div class="move" id="move">Stand up!</div><div class="row" id="bbrow"><button class="tbtn" id="skipBB">skip the brain break</button></div>`,4);
  let skipped=false;$("#skipBB").onclick=()=>{skipped=true;stopVoice();if(S.cancelHear)S.cancelHear();};
  await say("bb_intro",{face:"happy",pose:"wave"});
  const moves=[["bb_ears","🐰 Big rabbit ears. Listen!","wiggle",2600],["bb_fish","🐟 Swim like a fish. Swish, swish!","wiggle",2400],["bb_paws","🐾 Big bear paws. Press down.","pump",2200],
    ["bb_sway","🌿 Sway like a river plant. Feet stuck down!","breath",3000],["bb_beak","🐦 Peck, peck, peck!","happy",2200]];
  for(const [id,text,pose,ms] of moves){if(skipped)break;$("#move").textContent=text;
    await say(id,{face:"happy",pose});Celly.setPose(pose);await sleep(ms);Celly.setPose("idle");
    if(id==="bb_ears"&&!skipped)Guest.pose("ears",1600);}
  if(!skipped){$("#move").textContent="🌬 Hands on your tummy. Breathe in… and out.";await say("bb_breathe",{face:"normal",pose:"breath"});await sleep(2000);}
  if(!skipped){$("#move").textContent="🙂 Sit down. Ready!";await say("bb_done",{face:"happy"});}
  Celly.setPose("idle");
  river();
}

/* ================= 5 · river lab and ecosystems ================= */
const PLANT=[{id:"stem",t:"a bendy stem",e:"〰️",ok:1,keys:["bendy","stem","flexible"]},{id:"roots",t:"strong roots",e:"🌱",ok:1,keys:["roots","root","strong"]},{id:"leaves",t:"big flat leaves",e:"🍃",keys:["leaves","flat"]},{id:"stiff",t:"a heavy, stiff stem",e:"🪵",keys:["stiff","heavy"]}];
async function plantDesigner(){
  show(`<h2>Design a river plant</h2><div class="labbox" id="plant">${plantSvg(false,false)}</div><p class="muted">Pick <b>two</b> parts that keep it safe in fast water.</p><div id="opts"></div>`,5);
  let have={stem:false,roots:false};
  const opts=shuffle(PLANT).map(p=>({...p,no:async()=>{$("#plant").classList.remove("wash");void $("#plant").offsetWidth;$("#plant").classList.add("wash");await say("plant_wrong",{face:"oops"});}}));
  const watcher=setInterval(()=>{const b=[...document.querySelectorAll("#opts .opt.right")].map(x=>x.textContent);const s=b.some(t=>t.includes("bendy")),r=b.some(t=>t.includes("roots"));
    if(s!==have.stem||r!==have.roots){have={stem:s,roots:r};const el=$("#plant");if(el)el.innerHTML=plantSvg(s,r);}},150);
  const first=await pickMany(opts,{ask:["plant_q"],need:2});
  clearInterval(watcher);$("#plant").innerHTML=plantSvg(true,true);
  await say("plant_ans",{face:"happy"});rec("River lab","river plant: bendy stem, strong roots",first,null);
}
async function river(){
  show(`<h2>River lab</h2><div class="patient"><span class="e">🌿🐟🐸</span><div><b>community</b> = all the plants and animals in a habitat</div></div>`,5);
  await say("community",{face:"normal"});await say("similar",{face:"normal"});await say("river",{face:"normal"});
  show(`<h2>The hogsucker</h2>${tapBox(HOG_SVG)}<p class="taphint">👆 Tap the part that grips the rocks.</p><div class="labels" id="labs"></div>`,5);
  say("hog_q",{face:"normal"});
  const r=await tapPart($(".tapzone"),"sucker",{wrong:"wrong"});chip("#labs","<b>a sucker</b>: grips the rocks · a bendy, streamlined body","#E07A8A");$(".taphint").remove();
  await say("hog_ans",{face:"happy"});rec("River lab","hogsucker: a sucker to grip rocks",r.mistakes===0,null);
  await Guest.say("Give me a sucker! And white fur! And a beak!",{pose:"happy",ms:3200});
  await plantDesigner();
  show(`<h2>Pond plants</h2><div class="patient"><span class="e">🪷</span><div><b>long leaf stems</b>: the leaves float<br><b>roots in the pond soil</b>: for nutrients</div></div>`,5);
  await say("pond",{face:"normal"});await say("pond2",{face:"normal"});
  show(`<h2>Ecosystem</h2><div class="patient"><span class="e">🌍</span><div><b>ecosystem</b> = the community + all the physical factors</div></div>`,5);
  await say("eco_def",{face:"normal"});await say("arctic_eco",{face:"normal"});
  show(`<h2>Which is bigger?</h2><div id="opts"></div>`,5);
  let first=await choose(shuffle([{t:"An ecosystem",e:"🌍",ok:1,keys:["ecosystem","eco"]},{t:"A community",e:"🌿",keys:["community"]}]),{ask:["eco_q"],wrong:"eco_wrong"});
  await say("eco_ans",{face:"happy"});rec("River lab","an ecosystem is bigger than a community",first,null);
  await watch("media/clip_eco.mp4","Happy Cats Eat: habitat, community and ecosystem, from the 7Db Adaptations video");
  show(`<h2>Smallest to biggest</h2><div class="move chant small"><b>H</b>appy <b>C</b>ats <b>E</b>at</div><div id="order"></div>`,5);
  say("order_q",{face:"normal"});
  const mis=await orderCards([{t:"habitat: the place",ic:"🏡"},{t:"community: the living things",ic:"🌿"},{t:"ecosystem: everything together",ic:"🌍"}],{labels:["smallest","→","biggest"],wrong:"wrong",onPlace:async()=>{}});
  await say("trick_hce",{face:"happy"});await say("order_ans",{face:"happy"});rec("River lab","habitat → community → ecosystem",mis===0,null);
  await say("river_done",{face:"happy"});
  family();
}

/* ================= 6 · family lab ================= */
async function family(){
  show(`<h2>Family lab</h2><div class="patient"><span class="e">👪</span><div>Many features come from your parents. They are <b>inherited</b>.</div></div>`,6);
  await say("inh_def",{face:"normal"});
  show(`<h2>The polar bear's white fur</h2><div id="opts"></div>`,6);
  let first=await choose(shuffle([{t:"No, it inherited it from its parents",e:"👪",ok:1,neg:1,keys:["no","parents","inherited"]},{t:"Yes, it chose white",e:"🎨",keys:["yes","chose"]}]),{ask:["choose_q"]});
  await say("choose_ans",{face:"happy"});rec("Family lab","adaptations are inherited, not chosen",first,null);
  await Guest.say("I got my ears from my mum. And my speed from my dad!",{pose:"happy",ms:3200});
  show(`<h2>Genes and gametes</h2><div class="names"><span>🧬 genes: instructions, in the <b>nucleus</b></span><span>🥚 + 🏊 one <b>gamete</b> from each parent</span><span>🔀 each gamete: a slightly different mix</span></div>`,6);
  await say("genes",{face:"normal"});await say("gametes",{face:"normal"});await say("mix",{face:"normal"});await say("mix2",{face:"normal"});
  await say("twins",{face:"normal"});
  show(`<h2>Kim's eyes</h2><div class="family"><span>👩 mum<br><b>blue</b> eyes</span><span>👨 dad<br><b>brown</b> eyes</span><span>👧 Kim<br><b>blue</b> eyes</span></div><div id="opts"></div>`,6);
  first=await choose(shuffle([{t:"Her mother",e:"👩",ok:1,keys:["mother","mum","mom"]},{t:"Her father",e:"👨",keys:["father","dad"]}]),{ask:["kim_q"]});
  await say("kim_ans",{face:"happy"});rec("Family lab","Kim's blue eyes came from her mother",first,null);
  show(`<h2>Harry's eyes</h2><div class="family"><span>👧 Kim<br><b>blue</b> eyes</span><span>👦 Harry<br><b>brown</b> eyes</span></div><div id="opts"></div>`,6);
  first=await choose(shuffle([{t:"They came from different gametes",e:"🔀",ok:1,keys:["gametes","gamete","different"]},{t:"Harry chose brown",e:"🎨",keys:["chose"]},{t:"Harry ate more carrots",e:"🥕",keys:["carrots","ate"]}]),{ask:["harry_q"],wrong:"harry_wrong"});
  await say("harry_ans",{face:"happy"});rec("Family lab","brothers and sisters differ: different gametes",first,null);
  show(`<h2>Inherited features</h2><p class="muted">Pick <b>three</b> features you inherited.</p><div id="opts"></div>`,6);
  first=await pickMany(shuffle([{t:"eye colour",e:"👁",ok:1,keys:["eye","eyes"]},{t:"hair colour",e:"💇",ok:1,keys:["hair"]},{t:"nose shape",e:"👃",ok:1,keys:["nose"]},
    {t:"a scar",e:"🩹",keys:["scar"],no:async()=>{await say("feat_trap",{face:"normal"});}},{t:"a haircut",e:"✂️",keys:["haircut","cut"],no:async()=>{await say("feat_trap2",{face:"happy"});}}]),{ask:["feat_q"],need:3});
  await say("feat_ans",{face:"happy"});rec("Family lab","inherited: eye colour, hair colour, nose shape",first,null);
  beaks();
}

/* ================= 7 · beak lab ================= */
const BEAKS=[{n:"sparrow",e:"🐦",food:"seeds",fe:"🌾",line:"k_sparrow"},{n:"eagle",e:"🦅",food:"meat",fe:"🍖",line:"k_eagle"},{n:"hummingbird",e:"🐦",food:"nectar in flowers",fe:"🌺",line:"k_humming"},{n:"woodpecker",e:"🐦",food:"insects in wood",fe:"🪵",line:"k_wood"},{n:"duck",e:"🦆",food:"tiny food in water",fe:"💧",line:"k_duck"}];
async function beaks(){
  show(`<h2>Beak lab</h2><p class="muted">Match each bird to its food.</p><div id="sort"></div>`,7);
  await say("beak_intro",{face:"normal"});
  const bins=BEAKS.map(b=>({id:b.n.replace(/\s/g,""),label:b.food,e:b.fe,small:"",keys:b.food.split(" ").filter(w=>w.length>3)}));
  await sortCards(bins,shuffle(BEAKS.map(b=>({n:b.n,e:b.e,bin:b.n.replace(/\s/g,""),line:b.line}))),{act:"Beak lab",wrongLine:"beak_wrong",sum:C=>BEAKS.find(b=>b.n===C.n).food});
  show(`<h2>Hares</h2><div class="pair2"><span>🤎🐇 brown hare<br><small>farmland</small></span><span>🤍🐇 white hare<br><small>?</small></span></div><div id="opts"></div>`,7);
  const first=await choose(shuffle([{t:"The white hare",e:"🤍",ok:1,keys:["white"]},{t:"The brown hare",e:"🤎",keys:["brown"]}]),{ask:["hare_q"]});
  await say("hare_ans",{face:"happy"});await say("hare_brown",{face:"normal"});rec("Beak lab","the Arctic hare: thick white fur, small ears, wide feet",first,null);
  await Guest.say("That Arctic hare is my cousin. Same family, warmer coat.",{ms:3200});
  show(`<h2>The deep ocean</h2><div class="patient"><span class="e">🌊🐟</span><div>Very cold and very dark.<br>The <b>coelacanth</b> has antifreeze in its blood.</div></div>`,7);
  await say("deep",{face:"normal"});await say("coelacanth",{face:"surprised"});
  detective();
}

/* ================= 8 · habitat detective ================= */
const CLUES=[{q:"det1",a:"det1_ans",bin:"arctic",clue:"white fur · small ears · wide feet",e:"🔎"},{q:"det2",a:"det2_ans",bin:"desert",clue:"spines · a thick stem · wide roots",e:"🔎"},{q:"det3",a:"det3_ans",bin:"river",clue:"a sucker · a streamlined body",e:"🔎"}];
async function detective(){
  show(`<h2>Habitat detective</h2><div id="opts"></div>`,8);
  await say("det_intro",{face:"happy"});
  const H=[{t:"the Arctic",e:"❄️",id:"arctic",keys:["arctic","cold","snow"]},{t:"the desert",e:"🏜",id:"desert",keys:["desert","hot","dry"]},{t:"a fast river",e:"🏞",id:"river",keys:["river","water"]}];
  for(let i=0;i<CLUES.length;i++){const C=CLUES[i];
    show(`<h2>Clue ${i+1} of 3</h2><div class="patient"><span class="e">${C.e}</span><div>${C.clue}</div></div><div id="opts"></div>`,8);
    const first=await choose(H.map(h=>({t:h.t,e:h.e,ok:h.id===C.bin?1:0,keys:h.keys})),{ask:[C.q],wrong:"det_wrong"});
    await say(C.a,{face:"happy"});rec("Habitat detective",`clue ${i+1}: ${C.bin}`,first,null);}
  show(`<h2>Bonus!</h2><div id="opts"></div>`,8);
  const first=await choose(shuffle([{t:"The duck",e:"🦆",ok:1,keys:["duck"]},{t:"The eagle",e:"🦅",keys:["eagle"]},{t:"The sparrow",e:"🐦",keys:["sparrow"]}]),{ask:["bonus"]});
  await say("bonus_ans",{face:"happy"});rec("Habitat detective","the duck's beak works like a sieve",first,null);
  confetti(undefined,undefined,60);
  teach();
}

/* ================= 9 · teach Celly (she gets muddled) ================= */
const MUDDLE=[
  {m:"m1",f:"m1_fix",item:"small ears save heat",fix:"No! Small ears save heat."},
  {m:"m2",f:"m2_fix",item:"temperature is a physical factor",fix:"No! Temperature is not alive. It's abiotic."},
  {m:"m3",f:"m3_fix",item:"adaptations are inherited, not chosen",fix:"No! Adaptations are inherited."},
  {m:"m4",f:"m4_fix",item:"an ecosystem is bigger than a community",fix:"No! The ecosystem is the biggest."},
  {m:"m5",f:"m5_fix",item:"cacti have spines to save water",fix:"No! Cacti have spines, not leaves."}];
async function teach(){
  show(`<h2>Teach Celly</h2><p>Oh dear. Celly is sleepy and muddled. Help her!</p>`,9);
  Celly.face("worried");await say("teach_intro",{face:"worried",pose:"shiver"});Celly.setPose("idle");
  for(let i=0;i<MUDDLE.length;i++){const M=MUDDLE[i];
    show(`<h2>Teach Celly · ${i+1} of ${MUDDLE.length}</h2><div class="patient"><span class="e">🤔</span><div>“${window.LINES[M.m]}”</div></div><p class="muted">${canHear()?"Say “no” or “yes”, or tap.":"Tap your answer."}</p><div id="opts"></div>`,9);
    const first=await choose([{t:"Yes, that's right.",keys:["yes","yeah","right","correct"]},{t:M.fix,ok:1,neg:1,keys:["no","nope","wrong","not","never"]}],{ask:[M.m],wrong:"teach_wrong"});
    Celly.face("happy");await say(M.f,{face:"happy",pose:"happy"});
    rec("Teach Celly",M.item,first,null);}
  await say("teach_done",{face:"happy",pose:"dance"});Celly.setPose("idle");
  finish();
}

/* ================= the end: certificate and grown-up summary ================= */
const CERT_T="Adaptation Detective";
async function finish(){
  const total=S.results.length,first=S.results.filter(r=>r.first).length;
  const again=[...new Set(S.results.filter(r=>!r.first||r.said===false).map(r=>r.item))];
  const acts=[...new Set(S.results.map(r=>r.act))];
  const rows=acts.map(a=>`<tr><th>${a}</th><td>${S.results.filter(r=>r.act===a).map(r=>`<div>${r.item} ${r.first&&r.said!==false?'<span class="tag ok">secure</span>':'<span class="tag help">needs another go</span>'}</div>`).join("")}</td></tr>`).join("");
  const date=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
  show(`<div class="cert" id="cert"><div class="t">Celly School certificate</div><h1>${CERT_T}</h1>
   <p>This is to say that</p><div class="n" id="certName">a brilliant detective</div>
   <p>solved the case of the rabbit that never drinks.<br>7D Ecosystems · 7Db Adaptations · ${date}</p>
   <label class="muted" for="nameIn">Your name (a grown-up can help):</label><input id="nameIn" autocomplete="off" maxlength="30">
   <div class="row"><button class="big" id="saveCert">Save my certificate</button></div></div>
   <div class="move rule">❓ How are living things adapted to where they live?<br><span class="muted">They have inherited features, adaptations, that help them survive the physical factors in their habitat.</span></div>
   <details class="note"><summary>For the grown-up: how it went</summary>
   <p>${first} of ${total} right first time. “Needs another go” means your child got there with help, or Celly couldn't hear the word clearly. It is not a mark.
   ${again.length?`Practise these next, with the 7Db workbook pages: <b>${again.join(", ")}</b>.`:"Everything looks secure. Next: the 7Dc video."}</p>
   <div class="tablebox"><table>${rows}</table></div></details>
   <div class="row"><button class="big plain" id="restart">Play again</button></div>`,10);
  $("#nameIn").oninput=e=>{$("#certName").textContent=e.target.value.trim()||"a brilliant detective";};
  $("#saveCert").onclick=saveCert;$("#restart").onclick=()=>location.reload();
  Celly.face("happy");Celly.setPose("dance");SFX.chime();confetti(undefined,undefined,120);setTimeout(()=>{SFX.sparkle();confetti(undefined,undefined,80);},700);Guest.pose("happy",2400);
  await say("case_solved",{face:"happy",pose:"dance"});await say("case_solved2",{face:"happy"});
  await say("bigideas1",{face:"normal"});await say("bigideas2",{face:"normal"});await say("bigideas3",{face:"normal"});
  await Guest.say("Told you I didn't need water!",{sfx:"squeak",pose:"happy",ms:3000});
  await say("jax_bye",{face:"happy"});
  await say("cert",{face:"happy"});await say("next",{face:"happy",pose:"wave"});Celly.setPose("idle");Mic.stop();
}
function saveCert(){
  const W=1400,H=990,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");
  g.fillStyle="#FAF6E9";g.fillRect(0,0,W,H);g.strokeStyle="#81A63C";g.lineWidth=16;g.strokeRect(30,30,W-60,H-60);g.lineWidth=4;g.strokeRect(58,58,W-116,H-116);
  const F='"Lexend", "Segoe UI", Arial, sans-serif';g.fillStyle="#1F2A44";g.textAlign="center";
  g.font=`600 30px ${F}`;g.fillText("CELLY SCHOOL CERTIFICATE",W/2,150);g.font=`600 80px ${F}`;g.fillText(CERT_T,W/2,260);
  g.font=`400 34px ${F}`;g.fillText("This is to say that",W/2,340);g.font=`600 64px ${F}`;g.fillText($("#certName").textContent,W/2,430);
  g.font=`400 34px ${F}`;g.fillText("solved the case of the rabbit that never drinks.",W/2,500);g.fillStyle="#56607A";g.font=`400 28px ${F}`;g.fillText("7D Ecosystems · 7Db Adaptations · "+new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),W/2,556);
  g.font=`400 26px ${F}`;g.fillText("www.cellyschool.com",W/2,H-80);
  const name="Celly School certificate - "+CERT_T+".png";
  const save=()=>{const a=document.createElement("a");a.download=name;a.href=c.toDataURL("image/png");document.body.appendChild(a);a.click();a.remove();};
  const toImg=(svgEl,x,y,w,h,next)=>{if(!svgEl){next();return;}const s=new XMLSerializer().serializeToString(svgEl).replace(/class="rig[^"]*"/,'class="rig"');
    const img=new Image();img.onload=()=>{g.drawImage(img,x,y,w,h);next();};img.onerror=next;img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s.includes("xmlns=")?s:s.replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"'));};
  toImg(rig,W/2-250,590,260,260,()=>toImg(Guest.el(),W/2+30,590,220,264,save));
}

/* ================= go ================= */
const STEPS=[start,words,envLab,adaptLab,brainBreak,river,family,beaks,detective,teach,finish];
try{const pr=JSON.parse(sessionStorage.getItem("cs7db_prefs")||"null");if(pr){S.mode=(pr.mode==="tap"||!SR)?"tap":"talk";if(pr.mute)$("#muteBtn").click();}}catch(e){}
setMode(S.mode);
const R0=+(new URLSearchParams(location.search).get("room")||0);
if(R0>0&&R0<STEPS.length){trail(R0);
  show(`<h2>${TRAIL[R0]}</h2><p>Ready when you are.</p><div class="row"><button class="big go" id="go">Go to ${TRAIL[R0]}</button></div>`,R0);
  $("#say").textContent="Let's go to "+TRAIL[R0]+"!";
  $("#go").onclick=()=>{ac();loadSprite();S.started=true;if(canHear())Mic.start();Guest.show();STEPS[R0]();};
}else{trail(0);start();}
