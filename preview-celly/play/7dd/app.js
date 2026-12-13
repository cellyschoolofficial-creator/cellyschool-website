/* Talk to Celly · 7Dd Effects on the environment · "The Case of the Island With No Trees" — Celly School
   Story: Celly is a detective at her Island Lab. Snowy the snowshoe hare helps with food webs. */
"use strict";
const $=s=>document.querySelector(s);
const card=$("#card");
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const S={mode:SR?"talk":"tap",mute:false,results:[],last:[],speaking:false,praise:0,token:0};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function rec(act,item,first,said){S.results.push({act,item,first,said});try{sessionStorage.setItem("cs7dd_res",JSON.stringify(S.results));}catch(e){}}
try{const r=JSON.parse(sessionStorage.getItem("cs7dd_res")||"[]");if(new URLSearchParams(location.search).get("room"))S.results=r;else sessionStorage.removeItem("cs7dd_res");}catch(e){}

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
const TRAIL=["The island mystery","Build the words","Resources lab","The island","Competition lab","Brain break","Food web lab","Population lab","City lab","Competition detective","Teach Celly","Certificate"];
function trail(n){S.room=n;$("#trail").innerHTML=`<button class="step nav" data-go="${n-1}" ${n<=0?"disabled":""} aria-label="Previous room">◀ back</button>`+
  TRAIL.map((t,i)=>`<button class="step ${i<n?"done":i===n?"now":""}" data-go="${i}" ${i===n?'aria-current="step"':""} title="Go to ${t}">${i<n?"✓ ":""}${t}</button>`).join("")+
  `<button class="step nav" data-go="${n+1}" ${n>=TRAIL.length-1?"disabled":""} aria-label="Next room">next ▶</button>`;}
/* jump to any room: reload the page at that room, so nothing from the old room keeps running */
function goRoom(i){i=Math.max(0,Math.min(TRAIL.length-1,i));if(i===S.room)return;
  try{sessionStorage.setItem("cs7dd_prefs",JSON.stringify({mode:S.mode,mute:S.mute}));}catch(e){}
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
function slide(f0,f1,dur,{type="sine",g=.12,t0=0}={}){const c=ac();if(!c)return;const t=c.currentTime+t0,o=c.createOscillator(),gn=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(g,t+.02);gn.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(gn).connect(c.destination);o.start(t);o.stop(t+dur+.05);}
function tapBox(svg,small=false){return `<div class="labbox tapzone${small?" small":""}">${svg}</div>`;}
const T=`font-family="Lexend,Arial" fill="#2E3F6E"`;
const ST=`stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"`;

/* ================= Snowy the snowshoe hare (on screen only: text + synthesised sounds) ================= */
const SNOWY_SVG=`<svg class="rig guest snowy idle" viewBox="0 0 300 360" role="img" aria-label="Snowy, a round white snowshoe hare with very big back feet">
<ellipse cx="150" cy="350" rx="100" ry="8" fill="#1F2A44" opacity=".08"/>
<g class="whole">
 <g class="ears"><path class="earL" d="M118,120 C96,60 92,20 108,14 C126,10 136,60 136,118Z" fill="#FBFBF6" stroke="#2E3F6E" stroke-width="7" stroke-linejoin="round"/>
  <path d="M116,96 C108,60 108,34 114,30 C122,34 126,70 128,98Z" fill="#F6C7D2"/>
  <path class="earR" d="M164,118 C168,60 182,12 198,16 C212,22 198,70 182,122Z" fill="#FBFBF6" stroke="#2E3F6E" stroke-width="7" stroke-linejoin="round"/>
  <path d="M172,98 C176,66 186,36 192,34 C198,40 188,72 180,100Z" fill="#F6C7D2"/>
  <path d="M110,22 q8,-8 16,0 M190,20 q8,-6 14,2" stroke="#3B4A6B" stroke-width="5" fill="none" stroke-linecap="round"/></g>
 <ellipse cx="150" cy="250" rx="92" ry="84" fill="#FBFBF6" stroke="#2E3F6E" stroke-width="7"/>
 <ellipse cx="150" cy="166" rx="62" ry="54" fill="#FBFBF6" stroke="#2E3F6E" stroke-width="7"/>
 <g class="face"><g class="eyes"><ellipse cx="128" cy="160" rx="9" ry="12" fill="#1F2A44"/><ellipse cx="172" cy="160" rx="9" ry="12" fill="#1F2A44"/>
  <circle cx="131" cy="155" r="3.5" fill="#fff"/><circle cx="175" cy="155" r="3.5" fill="#fff"/></g>
  <path d="M144,180 l6,6 l6,-6Z" fill="#E07A8A" stroke="#2E3F6E" stroke-width="3" stroke-linejoin="round"/>
  <path class="smouth" d="M150,186 v6 M150,192 q-8,8 -14,2 M150,192 q8,8 14,2" stroke="#2E3F6E" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M122,184 h-30 M122,190 l-28,6 M178,184 h30 M178,190 l28,6" stroke="#9AA3AE" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="112" cy="178" rx="8" ry="5" fill="#F27BA0" opacity=".45"/><ellipse cx="188" cy="178" rx="8" ry="5" fill="#F27BA0" opacity=".45"/></g>
 <path d="M118,262 q-8,24 6,32 M182,262 q8,24 -6,32" stroke="#2E3F6E" stroke-width="5" fill="none" stroke-linecap="round"/>
 <g class="feet"><ellipse cx="96" cy="330" rx="56" ry="18" fill="#FBFBF6" stroke="#2E3F6E" stroke-width="7"/><ellipse cx="204" cy="330" rx="56" ry="18" fill="#FBFBF6" stroke="#2E3F6E" stroke-width="7"/>
  <path d="M52,330 h10 M200,330 h10 M150,330" stroke="#9AA3AE" stroke-width="3"/></g>
 <circle cx="236" cy="268" r="18" fill="#FBFBF6" stroke="#2E3F6E" stroke-width="6"/>
</g></svg>`;
const Guest={kind:null,t:0,
  show(){this.kind="snowy";$("#guestArt").innerHTML=SNOWY_SVG;$("#actors").classList.add("withGuest");this.pose("popin",800);},
  hide(){this.kind=null;$("#actors").classList.remove("withGuest");$("#gsay").classList.remove("on");},
  el(){return $("#guestArt svg");},
  pose(p,ms){const g=this.el();if(!g)return;g.classList.remove("idle","nervous","happy","wobble","popin","hide");void g.getBoundingClientRect();g.classList.add(p);
    if(ms)setTimeout(()=>{const x=this.el();if(x&&x.classList.contains(p)){x.classList.remove(p);x.classList.add("idle");}},ms);},
  bud(){this.pose("happy",2400);},
  say(text,{sfx="thump",ms=3200,pose="wobble"}={}){if(!this.kind)return Promise.resolve();const b=$("#gsay");b.textContent=text;b.classList.add("on");clearTimeout(this.t);this.t=setTimeout(()=>b.classList.remove("on"),ms);
    if(sfx&&SFX[sfx])SFX[sfx]();if(pose)this.pose(pose,pose==="happy"?2000:pose==="hide"?2600:1200);return sleep(Math.min(ms,1400));}
};
Object.assign(SFX,{
  thump(){slide(140,60,.12,{type:"sine",g:.22});slide(140,60,.12,{type:"sine",g:.2,t0:.18});},
  squeak(){slide(1400,2200,.09,{type:"sine",g:.06});slide(1500,2400,.09,{type:"sine",g:.05,t0:.12});},
  hop(){slide(300,700,.12,{type:"triangle",g:.08});slide(350,800,.12,{type:"triangle",g:.07,t0:.2});}
});

/* ================= pictures ================= */
const ISLAND_SVG=`<svg viewBox="0 0 420 220" role="img" aria-label="An island with grass and big stone statues, but no trees">
 <rect x="4" y="4" width="412" height="212" rx="24" fill="#DDEFF8"/>
 <path d="M4,170 H416 V192 a24,24 0 0 1 -24,24 H28 a24,24 0 0 1 -24,-24Z" fill="#6FA8DC"/>
 <path d="M40,176 C90,110 170,96 230,104 C300,112 360,140 390,176Z" fill="#B5C27E" stroke="#2E3F6E" stroke-width="5"/>
 ${[[150,120],[190,112],[230,114],[270,122]].map(([x,y])=>`<g><rect x="${x-11}" y="${y-36}" width="22" height="42" rx="6" fill="#8D8F96" stroke="#2E3F6E" stroke-width="4"/><path d="M${x-7},${y-20} h14 M${x-4},${y-10} h8" stroke="#2E3F6E" stroke-width="3"/></g>`).join("")}
 <text x="210" y="34" ${T} font-size="15" text-anchor="middle">no trees!</text></svg>`;
/* the food web from the book (northern Canada): arrows point from the food to the eater */
const WEB_NODES={owl:[60,38,"🦉","great horned owl"],wolverine:[270,38,"🦡","wolverine"],wolf:[395,38,"🐺","wolf"],
  goshawk:[60,128,"🦅","goshawk"],thrush:[150,128,"🐦","thrush"],lynx:[310,128,"🐈","lynx"],
  vole:[30,215,"🐭","vole"],hare:[100,215,"🐇","snowshoe hare"],beetle:[195,215,"🪲","beetle"],moose:[340,215,"🦌","moose"],
  grass:[65,300,"🌾","grass"],aspen:[265,300,"🌳","aspen"]};
const WEB_EDGES=[["grass","vole"],["grass","hare"],["aspen","moose"],["aspen","beetle"],["beetle","thrush"],["thrush","goshawk"],["vole","goshawk"],["hare","goshawk"],
  ["hare","lynx"],["hare","wolverine"],["moose","wolf"],["lynx","wolf"],["goshawk","owl"]];
function WEB_SVG(){const N=WEB_NODES;
  const ar=WEB_EDGES.map(([a,b])=>{const [x1,y1]=N[a],[x2,y2]=N[b],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),s=26/L;
    return `<line x1="${x1+dx*s}" y1="${y1+dy*s}" x2="${x2-dx*s*1.15}" y2="${y2-dy*s*1.15}" stroke="#56607A" stroke-width="3.5" marker-end="url(#ah)"/>`;}).join("");
  const nd=Object.entries(N).map(([k,[x,y,e,n]])=>`<g class="hit" data-part="${k}"><circle cx="${x}" cy="${y}" r="24" fill="#FFFDF6" stroke="#2E3F6E" stroke-width="3.5"/><text x="${x}" y="${y+9}" font-size="24" text-anchor="middle">${e}</text><text x="${x}" y="${y+40}" ${T} font-size="11.5" text-anchor="middle" stroke="#EEF4FA" stroke-width="4" paint-order="stroke">${n}</text><circle cx="${x}" cy="${y+6}" r="34" fill="transparent"/></g>`).join("");
  return `<svg viewBox="0 0 430 345" role="img" aria-label="A food web from a cold forest in northern Canada"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10Z" fill="#56607A"/></marker></defs>
   <rect x="2" y="2" width="426" height="341" rx="22" fill="#EEF4FA"/><rect x="2" y="258" width="426" height="85" rx="22" fill="#E8F4D8"/>${ar}${nd}</svg>`;}
/* lynx and hare populations, 1900–1940 (read from the graph in the book, in thousands) */
const GY=[1900,1903,1905,1907,1909,1911,1913,1915,1917,1919,1921,1923,1925,1927,1929,1931,1933,1935,1937];
const HARE=[10,65,45,30,25,27,77,25,10,10,45,80,20,8,60,5,20,83,12],LYNX=[12,25,62,48,7,7,20,42,12,7,20,37,43,50,30,15,18,40,48];
function GRAPH_SVG(){const X=y=>50+(y-1900)*9,Y=v=>200-v*2;const pl=a=>a.map((v,i)=>`${X(GY[i])},${Y(v)}`).join(" ");
  return `<svg viewBox="0 0 430 240" role="img" aria-label="A graph of snowshoe hare and lynx populations from 1900 to 1940">
   <rect x="2" y="2" width="426" height="236" rx="20" fill="#FFFDF6"/>
   <path d="M50,20 V200 H410" stroke="#2E3F6E" stroke-width="3" fill="none"/>
   ${[1900,1910,1920,1930,1940].map(y=>`<text x="${X(y)}" y="222" ${T} font-size="12" text-anchor="middle">${y}</text>`).join("")}
   <text x="14" y="110" ${T} font-size="12" transform="rotate(-90 14 110)" text-anchor="middle">how many</text>
   <polyline class="gline hare" points="${pl(HARE)}" fill="none" stroke="#3A7BC8" stroke-width="4" stroke-linejoin="round"/>
   <polyline class="gline lynx" points="${pl(LYNX)}" fill="none" stroke="#D2463C" stroke-width="4" stroke-linejoin="round"/>
   <text x="330" y="30" font-size="13" font-family="Lexend,Arial" fill="#3A7BC8">— hares</text><text x="330" y="48" font-size="13" font-family="Lexend,Arial" fill="#D2463C">— lynxes</text></svg>`;}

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

/* ================= 0 · the island mystery ================= */
function start(){
  trail(0);
  show(`<h1>The Case of the Island With No Trees</h1><p>Celly is a detective at her Island Lab today. An island has giant stone statues, but no trees at all, and long ago its people started to starve. Why? Talk to her, or tap. It goes with the 7Dd Effects on the environment video.</p>
  <div class="row"><button class="big go" id="go">Open the lab</button></div>
  <details class="note"><summary>For the grown-up</summary><p>Use Chrome or Edge. When the browser asks for the microphone, choose “Allow while visiting the site”. It asks once.
  Your child's voice is turned into text by the browser (Google in Chrome, Microsoft in Edge). This page does not record or keep anything. It takes about 18 minutes, with a brain break in the middle. At the end there is a short mission to do together outside.</p></details>`,0);
  $("#say").textContent="Hello, detective! Press the button to open my Island Lab.";
  Celly.pose("wave",1800);
  $("#go").onclick=async()=>{ac();loadSprite();S.started=true;if(canHear())Mic.start();
    show(`<h2>The Island Lab</h2><p class="muted">🏝 Resources, competition and food webs.</p>`,0);
    await say("hello",{face:"happy",pose:"talk wave"});
    show(`<h2>A mystery</h2><div class="labbox">${ISLAND_SVG}</div><p class="center">Giant stone statues. <b>No trees.</b> Long ago, the people started to starve.</p>`,0);
    await say("mystery",{face:"think"});await say("mystery2",{face:"think"});
    Guest.show();SFX.hop();await sleep(500);
    await say("snowy_in",{face:"happy"});
    await Guest.say("Hi! I'm Snowy. Snowshoes! Built in!",{sfx:"thump",pose:"happy",ms:3000});
    if(canHear()){
      show(`<h2>Mic check</h2><p>Say: <b>“Hello, Snowy!”</b></p>${micRow()}`,0);
      let noMic=false;const skip=new Promise(r=>$("#noMic").onclick=()=>{noMic=true;stopVoice();if(S.cancelHear)S.cancelHear();r();});
      await say("miccheck");
      const got=noMic?{ok:false}:await Promise.race([hear(7000,a=>a[0].length>0),skip.then(()=>({ok:false}))]);
      if(got&&got.ok){SFX.thump();Guest.pose("happy",1600);await say("heardyou",{face:"happy"});}
      else await say("nohear",{face:"normal"});
    }else await say("tapmode",{face:"happy"});
    await Guest.say("Is that a lynx? Oh. It's a bush.",{sfx:"squeak",pose:"nervous",ms:3000});
    show(`<h2>Detective warm-up</h2><div class="patient small"><span class="e">🦉</span><div>Owls hunt at night. What do we call animals that are active at night?</div></div><div id="opts"></div>`,0);
    const first=await choose(shuffle([{t:"Nocturnal",e:"🌙",ok:1,keys:["nocturnal"]},{t:"Deciduous",e:"🍂",keys:["deciduous"]},{t:"Evergreen",e:"🌲",keys:["evergreen"]}]),{ask:["recap_q"]});
    await say("recap_ans",{face:"happy"});rec("The island mystery","recap: nocturnal",first,null);
    show(`<h2>Remember?</h2><div class="move chant"><b>H</b>ibernate <b>h</b>ides. <b>M</b>igrate <b>m</b>oves.</div>`,0);
    await say("recap2",{face:"happy"});
    show(`<h2>Today's big question</h2><div class="move">❓ How do living things affect their environment?</div>`,0);
    await say("case",{face:"happy"});await say("bigq",{face:"think"});await say("go",{face:"happy"});
    rec("The island mystery","the mystery: an island with no trees",true,null);
    words();};
}

/* ================= 1 · build the words ================= */
const WORDS={
  resources:{w:"resources",syl:["re","sour","ces"],ids:["ree","sor","siz"],mean:"w_resources",col:"#81A63C",ok:["resources","resource","re sources","resorces"]},
  population:{w:"population",syl:["pop","u","la","tion"],ids:["pop","yoo","lay","tion"],mean:"w_population",col:"#6FA8DC",ok:["population","populations","pop ulation"]},
  extinct:{w:"extinct",syl:["ex","tinct"],ids:["ex","tinkt"],mean:"w_extinct",col:"#8D8F96",ok:["extinct","extinction","ex tinct","extinked"]},
  competition:{w:"competition",syl:["com","pe","ti","tion"],ids:["com","puh","tih","tion"],mean:"w_competition",col:"#F29E4C",ok:["competition","competitions","compete","competing"]},
  predator:{w:"predator",syl:["pred","a","tor"],ids:["pred","uh","tor"],mean:"w_predator",col:"#D2463C",ok:["predator","predators","preditor","predater"]}
};
async function words(){
  show(`<h2>Build the words</h2><p class="muted">🏝 Detective words, beat by beat.</p>`,1);
  await say("buildintro",{face:"happy"});
  await buildWord(WORDS.resources,1,5);
  await buildWord(WORDS.population,1,5);
  await buildWord(WORDS.extinct,1,5);
  await buildWord(WORDS.competition,1,5);
  await buildWord(WORDS.predator,1,5);
  await Guest.say("Predator? Where?!",{sfx:"squeak",pose:"nervous",ms:2400});
  await say("wordsdone",{face:"happy"});
  resLab();
}

/* ================= 2 · resources lab ================= */
async function resLab(){
  show(`<h2>Resources lab</h2><div class="patient"><span class="e">🧺</span><div><b>resources</b> = the things living things need from their habitat, to survive and grow</div></div>`,2);
  await say("res_def",{face:"normal"});
  show(`<h2>What do animals need?</h2><p class="muted">Tap all six.</p><div id="opts"></div>`,2);
  let ok=await pickMany(shuffle([{t:"Shelter",e:"🏠",ok:1,keys:["shelter","home"]},{t:"Food",e:"🥕",ok:1,keys:["food","eat"]},{t:"Space",e:"↔️",ok:1,keys:["space"]},{t:"Water",e:"💧",ok:1,keys:["water","drink"]},
    {t:"Mates",e:"💞",ok:1,keys:["mates","mate","partner"]},{t:"Oxygen",e:"🫧",ok:1,keys:["oxygen","air"]},{t:"A phone",e:"📱",keys:["phone"],no:async()=>{await say("animal_trap",{face:"oops"});}}]),{ask:["animal_q"]});
  await say("animal_ans",{face:"happy"});rec("Resources lab","what animals need: shelter, food, space, water, mates, oxygen",ok,null);
  show(`<h2>The trick</h2><div class="move chant small"><b>S</b>illy <b>F</b>rogs <b>S</b>ing <b>W</b>ith <b>M</b>y <b>O</b>wl.<br><small>shelter · food · space · water · mates · oxygen</small></div>`,2);
  await say("trick_sf",{face:"happy"});
  await Guest.say("My resources: grass, a burrow, and NO lynxes.",{ms:3200});
  show(`<h2>What do plants need?</h2><div class="names"><span>☀️ light</span><span>🌬 air</span><span>💧 water</span><span>🌡 warmth</span><span>↔️ space</span><span>🧂 mineral salts</span></div>`,2);
  await say("plants",{face:"normal"});
  show(`<h2>Plants only, or animals too?</h2><div id="sort"></div>`,2);
  await say("needs_q",{face:"normal"});
  await sortCards([{id:"pl",label:"only plants",e:"🌱",small:"plants need it",keys:["plants","plant","only"]},{id:"both",label:"animals too",e:"🐇",small:"animals need it too",keys:["animals","both","too"]}],
    shuffle([{n:"light",e:"☀️",bin:"pl"},{n:"mineral salts",e:"🧂",bin:"pl"},{n:"water",e:"💧",bin:"both"},{n:"space",e:"↔️",bin:"both"}]),{act:"Resources lab",wrongLine:"needs_wrong",sum:C=>C.bin==="pl"?"a plant resource":"plants and animals both need it"});
  await say("needs_done",{face:"happy"});
  show(`<h2>Populations</h2><div class="patient"><span class="e">🐇🐇🐇</span><div><b>population</b> = all the members of one species, living in one area<br>If any resource is missing, the population goes <b>down</b>.</div></div>`,2);
  await say("pop_def",{face:"normal"});await say("pop_down",{face:"normal"});
  show(`<h2>Desert trip</h2><div class="bagrow"><span class="bag">🎒</span><span class="desert">🏜</span></div><p class="muted">Pick three resources.</p><div id="opts"></div>`,2);
  ok=await pickMany(shuffle([{t:"Water",e:"💧",ok:1,keys:["water"]},{t:"Food",e:"🥪",ok:1,keys:["food"]},{t:"A tent",e:"⛺",ok:1,keys:["tent","shelter"]},
    {t:"A sledge",e:"🛷",keys:["sledge","sled"],no:async()=>{await say("desert_trap",{face:"oops"});}},{t:"A swimsuit",e:"🩱",keys:["swimsuit","swimming"],no:async()=>{await say("desert_trap2",{face:"oops"});}}]),{ask:["desert_q"]});
  await say("desert_ans",{face:"happy"});rec("Resources lab","desert trip: water, food and shelter",ok,null);
  islandLab();
}

/* ================= 3 · the island ================= */
async function islandLab(){
  show(`<h2>Easter Island</h2><div class="labbox">${ISLAND_SVG}</div><p class="center">🌏 In the Pacific Ocean. Long ago, it was covered in trees.</p>`,3);
  await say("island",{face:"normal"});await say("island2",{face:"normal"});await say("clues",{face:"normal"});
  show(`<h2>Put the story in order</h2><div id="order"></div>`,3);
  say("story_q",{face:"normal"});
  const steps=[{t:"People cut the trees down for building, fires and boats",ic:"🪓"},{t:"By about 1600, all the trees were gone",ic:"🏝"},{t:"No wood for boats, so no fishing",ic:"🛶"},{t:"The people started to starve",ic:"🍽"}];
  const mis=await orderCards(steps,{labels:["1","2","3","4"],wrong:"story_wrong",onPlace:async()=>{}});
  await say("story_ans",{face:"happy"});rec("The island","the Easter Island story in order",mis===0,null);
  await watch("media/clip_island.mp4","What happened on Easter Island, from the 7Dd video");
  show(`<h2>Extinct</h2><div class="patient"><span class="e">🌴❌</span><div>The Easter Island palm died out completely.<br><b>extinct</b> = none of that species left. Gone for ever.</div></div>`,3);
  await say("extinct",{face:"normal"});await say("extinct2",{face:"normal"});
  show(`<h2>Who did it?</h2><div class="patient small"><span class="e">🌴</span><div>Which organism made the Easter Island palm extinct?</div></div><div id="opts"></div>`,3);
  let first=await choose(shuffle([{t:"Humans",e:"🧑",ok:1,keys:["humans","human","people"]},{t:"Fish",e:"🐟",keys:["fish"]},{t:"Birds",e:"🐦",keys:["birds","bird"]}]),{ask:["who_q"],wrong:"island_wrong"});
  await say("who_ans",{face:"happy"});rec("The island","humans made the palm extinct",first,null);
  show(`<h2>Why did the people starve?</h2><div id="opts"></div>`,3);
  first=await choose(shuffle([{t:"No wood to build boats to fish",e:"🛶",ok:1,keys:["wood","boats","fish"]},{t:"It was too cold",e:"🥶",keys:["cold"]},{t:"They ate too many statues",e:"🗿",keys:["statues"]}]),{ask:["starve_q"],wrong:"island_wrong"});
  await say("starve_ans",{face:"happy"});rec("The island","the people starved: no wood for fishing boats",first,null);
  show(`<h2>Why did the birds die out?</h2><p class="muted">Pick two reasons.</p><div id="opts"></div>`,3);
  const ok=await pickMany(shuffle([{t:"No trees for shelter",e:"🌳",ok:1,keys:["trees","shelter"]},{t:"People ate them",e:"🍗",ok:1,keys:["ate","eat","people"]},{t:"They flew to the Moon",e:"🌙",keys:["moon"]}]),{ask:["birds_q"],wrong:"island_wrong"});
  await say("birds_ans",{face:"happy"});rec("The island","the birds died out: no shelter, and people ate them",ok,null);
  await Guest.say("*hugs a tree*",{sfx:"hop",pose:"happy",ms:2400});await say("snowy_tree",{face:"happy"});
  await say("island_done",{face:"happy"});
  compLab();
}

/* ================= 4 · competition lab ================= */
async function compLab(){
  show(`<h2>Competition lab</h2><div class="patient"><span class="e">🥕🐇🐇</span><div>Not enough resources for everyone, so organisms <b>compete</b> for them.</div></div>`,4);
  await say("comp_def",{face:"normal"});
  show(`<h2>Intra, or inter?</h2><div class="names"><span>🐇🐇 <b>intra</b>-specific: inside one species</span><span>🦅🐈 <b>inter</b>-specific: between different species</span></div>`,4);
  await say("intra",{face:"normal"});await say("inter",{face:"normal"});
  show(`<h2>The trick</h2><div class="move chant small"><b>Inter</b> is like <b>inter</b>national: between countries.<br><b>Intra</b> means inside one species.</div>`,4);
  await say("trick_ii",{face:"happy"});
  await Guest.say("Intra-specific? That's me and my brother fighting over a carrot.",{ms:3400});
  show(`<h2>Goshawks and lynxes</h2><div class="names"><span>🦅 goshawk</span><span>🐈 lynx</span><span>→ both hunt 🐇 hares</span></div>`,4);
  await say("goshawk",{face:"normal"});await Guest.say("Eek!",{sfx:"squeak",pose:"hide",ms:1800});await say("goshawk2",{face:"normal"});
  show(`<h2>Who wins?</h2><div class="patient"><span class="e">🏆</span><div>The best-adapted are more likely to survive and reproduce. The others may move away, or die.</div></div>`,4);
  await say("best",{face:"normal"});await say("best2",{face:"normal"});
  show(`<h2>Two lynxes, one hare</h2><div class="move">🐈 🐈 → 🐇</div><div id="opts"></div>`,4);
  const first=await choose([{t:"Intra-specific",e:"🐈🐈",ok:1,keys:["intra","inside","same"]},{t:"Inter-specific",e:"🦅🐈",keys:["inter","between","different"]}],{ask:["lynx_q"],wrong:"lynx_wrong"});
  await say("lynx_ans",{face:"happy"});rec("Competition lab","two lynxes: intra-specific competition",first,null);
  await say("comp_done",{face:"happy"});
  brainBreak();
}

/* ================= 5 · brain break: forest workout ================= */
async function brainBreak(){
  show(`<h2>Brain break: forest workout</h2><div class="move" id="move">Stand up!</div><div class="row" id="bbrow"><button class="tbtn" id="skipBB">skip the brain break</button></div>`,5);
  let skipped=false;$("#skipBB").onclick=()=>{skipped=true;stopVoice();if(S.cancelHear)S.cancelHear();};
  await say("bb_intro",{face:"happy",pose:"wave"});
  const moves=[["bb_oxygen","🫧 Breathe in slowly… oxygen! Now breathe out.","breath",2400],["bb_palm","🌴 Stand tall like a palm tree… now sink down slowly.","breath",2800],["bb_apple","🍎 Quick! Grab a pretend apple!","wiggle",2200],
    ["bb_chain","🔗 Hook your fingers: link, link, link.","happy",2400],["bb_hare","🐇 One arm up for the hares… the lynx arm follows… both come down.","wiggle",3000]];
  for(const [id,text,pose,ms] of moves){if(skipped)break;$("#move").textContent=text;
    await say(id,{face:"happy",pose});Celly.setPose(pose);await sleep(ms);Celly.setPose("idle");}
  if(!skipped){$("#move").textContent="🌬 Hands on your tummy. Breathe in… and out.";await say("bb_breathe",{face:"normal",pose:"breath"});await sleep(2000);}
  if(!skipped){$("#move").textContent="🙂 Sit down. Ready!";await say("bb_done",{face:"happy"});}
  Celly.setPose("idle");
  webLab();
}

/* ================= 6 · food web lab ================= */
function webTap(want,{wrong="web_wrong"}={}){const box=$(".tapzone");const W=new Set([].concat(want));const found=new Set();let mistakes=0;
  return new Promise(done=>box.querySelectorAll("[data-part]").forEach(e=>e.onclick=async ev=>{ev.stopPropagation();ac();const p=e.dataset.part;
    if(W.has(p)){if(found.has(p))return;found.add(p);e.classList.add("found");SFX.sparkle();if(found.size===W.size)done(mistakes);}
    else{mistakes++;e.classList.remove("nope");void e.getBoundingClientRect();e.classList.add("nope");SFX.oops();await say(mistakes%2?wrong:"wrong2",{face:"oops"});}}));}
async function webLab(){
  show(`<h2>Build the food chain</h2><div id="order"></div>`,6);
  say("chain_q",{face:"normal"});
  const mis=await orderCards([{t:"grass",ic:"🌾"},{t:"snowshoe hare",ic:"🐇"},{t:"lynx",ic:"🐈"}],{labels:["1","2","3"],wrong:"chain_wrong",onPlace:async()=>{}});
  await say("chain_ans",{face:"happy"});rec("Food web lab","food chain: grass → hare → lynx",mis===0,null);
  show(`<h2>Arrows</h2><div class="chain">🌾 <b>→</b> 🐇 <b>→</b> 🐈</div><p class="center">Each arrow points from the <b>food</b> to the animal that <b>eats</b> it.</p>`,6);
  await say("arrows",{face:"normal"});
  show(`<h2>Producers and consumers</h2><div class="names"><span>🌾 <b>producer</b>: makes its own food, using light</span><span>🐇🐈 <b>consumers</b>: eat other organisms</span></div>`,6);
  await say("producer",{face:"normal"});await say("consumer",{face:"normal"});
  show(`<h2>The trick</h2><div class="move chant small"><b>Producers produce</b> food.<br><b>Consumers consume</b> it. (Consume means eat.)</div>`,6);
  await say("trick_pc",{face:"happy"});
  show(`<h2>Which one is the producer?</h2><div class="chain">🌾 → 🐇 → 🐈</div><div id="opts"></div>`,6);
  let first=await choose(shuffle([{t:"The grass",e:"🌾",ok:1,keys:["grass"]},{t:"The hare",e:"🐇",keys:["hare"]},{t:"The lynx",e:"🐈",keys:["lynx"]}]),{ask:["prod_q"]});
  await say("prod_ans",{face:"happy"});rec("Food web lab","the producer is the grass",first,null);
  await Guest.say("Why am I in the middle of every food chain?",{sfx:"squeak",pose:"nervous",ms:3200});
  show(`<h2>What does it eat?</h2><div class="names"><span>🌿 <b>herbivore</b>: eats plants</span><span>🥩 <b>carnivore</b>: eats animals</span><span>🍽 <b>omnivore</b>: eats both</span></div>`,6);
  await say("herb",{face:"normal"});await say("omni",{face:"normal"});
  show(`<h2>Herbivore, carnivore or omnivore?</h2><div id="sort"></div>`,6);
  await say("diet_q",{face:"normal"});
  await sortCards([{id:"h",label:"herbivore",e:"🌿",small:"plants",keys:["herbivore","plants"]},{id:"c",label:"carnivore",e:"🥩",small:"animals",keys:["carnivore","meat","animals"]},{id:"o",label:"omnivore",e:"🍽",small:"both",keys:["omnivore","both"]}],
    [{n:"snowshoe hare",e:"🐇",bin:"h",line:"d_hare"},{n:"lynx",e:"🐈",bin:"c",line:"d_lynx"},{n:"bear (berries and fish)",e:"🐻",bin:"o",line:"d_bear"},{n:"moose",e:"🦌",bin:"h",line:"d_moose"}],{act:"Food web lab",wrongLine:"diet_wrong",sum:C=>({h:"herbivore",c:"carnivore",o:"omnivore"})[C.bin]});
  show(`<h2>Predator and prey</h2><div class="names"><span>🐈 <b>predator</b>: hunts other animals</span><span>🐇 <b>prey</b>: the animal it hunts</span><span>🦉 <b>top predator</b>: nothing hunts it</span></div>`,6);
  await say("pred_def",{face:"normal"});await say("top",{face:"normal"});
  show(`<h2>A food web</h2>${tapBox(WEB_SVG())}<p class="taphint">👆 Tap the <b>two</b> producers.</p>`,6);
  await say("web",{face:"normal"});say("web_prod_q",{face:"normal"});
  let m=await webTap(["grass","aspen"]);$(".taphint").innerHTML="👆 Now tap the top predator that eats goshawks.";
  await say("web_prod_ans",{face:"happy"});rec("Food web lab","the producers: grass and aspen",m===0,null);
  say("web_top_q",{face:"normal"});m=await webTap(["owl"]);$(".taphint").remove();
  await say("web_top_ans",{face:"happy"});rec("Food web lab","the top predator: the great horned owl",m===0,null);
  await watch("media/clip_web.mp4","The food web, from the 7Dd video");
  show(`<h2>Goshawks and wolverines</h2><div class="labbox small">${WEB_SVG()}</div><div id="opts"></div>`,6);
  first=await choose(shuffle([{t:"They both eat snowshoe hares",e:"🐇",ok:1,keys:["hares","hare","both"]},{t:"They both eat grass",e:"🌾",keys:["grass"]},{t:"They are the same species",e:"👯",keys:["same","species"]}]),{ask:["wolv_q"],wrong:"web_wrong"});
  await say("wolv_ans",{face:"happy"});rec("Food web lab","goshawks and wolverines compete for hares",first,null);
  show(`<h2>What if…?</h2><div class="patient small"><span class="e">🦅🤒</span><div>The goshawks got a disease and died. What happens to the lynxes?</div></div><div id="opts"></div>`,6);
  first=await choose(shuffle([{t:"More hares, so more lynxes",e:"📈",ok:1,keys:["more","up","increase"]},{t:"Fewer lynxes",e:"📉",keys:["fewer","less","down"]},{t:"Nothing changes",e:"⏸",keys:["nothing","same"]}]),{ask:["gosh_q"],wrong:"web_wrong"});
  await say("gosh_ans",{face:"happy"});rec("Food web lab","no goshawks: more hares, so more lynxes",first,null);
  show(`<h2>Detective thinking</h2><div class="patient small"><span class="e">🐇❌</span><div>What if all the snowshoe hares died? (Hares and voles both eat grass.)</div></div><div id="opts"></div>`,6);
  first=await choose(shuffle([{t:"Goshawks eat more voles, so fewer voles",e:"🦅",ok:1,keys:["goshawks","fewer","less","eat more"]},{t:"The voles all fly away",e:"🪽",keys:["fly"]},{t:"The grass dies",e:"🥀",keys:["grass","dies"]}]),{ask:["hares_q"],wrong:"web_wrong"});
  await say("hares_ans",{face:"happy"});await say("hares_ans2",{face:"normal"});rec("Food web lab","no hares: goshawks eat more voles",first,null);
  show(`<h2>No rain</h2><div class="patient small"><span class="e">☀️🏜</span><div>What if there was no rain for a long time?</div></div><div id="opts"></div>`,6);
  first=await choose(shuffle([{t:"Plants die, so fewer voles",e:"🥀",ok:1,keys:["plants","die","fewer"]},{t:"More voles",e:"🐭",keys:["more"]},{t:"The owls drink it all",e:"🦉",keys:["owls","drink"]}]),{ask:["rain_q"],wrong:"web_wrong"});
  await say("rain_ans",{face:"happy"});rec("Food web lab","no rain: no plants, no web",first,null);
  popLab();
}

/* ================= 7 · population lab ================= */
async function popLab(){
  show(`<h2>Population lab</h2><div class="names"><span>🐈 lynx: <b>predator</b></span><span>🐇 snowshoe hare: its <b>prey</b></span></div>`,7);
  await say("pop_change",{face:"normal"});await say("lynx_hare",{face:"normal"});
  show(`<h2>Hares and lynxes, 1900–1940</h2><div class="labbox" id="graph">${GRAPH_SVG()}</div>`,7);
  $("#graph").classList.add("draw");
  await say("graph",{face:"normal"});
  Guest.say("Hiding now.",{sfx:"squeak",pose:"hide",ms:2200});await sleep(1600);
  await say("graph2",{face:"normal"});
  await Guest.say("Phew!",{sfx:"hop",pose:"happy",ms:1800});
  show(`<h2>Fewer hares</h2><div class="labbox small">${GRAPH_SVG()}</div><div id="opts"></div>`,7);
  let first=await choose(shuffle([{t:"The lynx population goes down",e:"📉",ok:1,keys:["down","fewer","less","decrease"]},{t:"The lynx population goes up",e:"📈",keys:["up","more","increase"]}]),{ask:["fewer_q"]});
  await say("fewer_ans",{face:"happy"});rec("Population lab","fewer hares: the lynx population goes down",first,null);
  show(`<h2>Biotic factors</h2><div class="names"><span>🦠🐇🦅 <b>biotic</b>: from living things</span><span>🥶☀️💧 <b>abiotic</b>: not alive</span></div>`,7);
  await say("biotic",{face:"normal"});await say("abiotic",{face:"normal"});
  show(`<h2>Two biotic factors</h2><p class="muted">Pick two that could make the lynx population go down.</p><div id="opts"></div>`,7);
  const ok=await pickMany(shuffle([{t:"Fewer hares to eat",e:"🐇",ok:1,keys:["hares","fewer"]},{t:"A disease",e:"🦠",ok:1,keys:["disease","ill"]},{t:"More predators",e:"🐺",ok:1,keys:["predators","wolves"]},
    {t:"Cold weather",e:"🥶",keys:["cold","weather"],no:async()=>{await say("bio_trap",{face:"oops"});}}]),{ask:["bio_q"],need:2});
  await say("bio_ans",{face:"happy"});rec("Population lab","biotic factors for lynxes",ok,null);
  await say("pop_done",{face:"happy"});
  cityLab();
}

/* ================= 8 · city lab ================= */
async function cityLab(){
  show(`<h2>City lab</h2><div class="names"><span>🐦🌳 birds use trees for shelter</span><span>💩🌱 plants use animal waste (mineral salts)</span></div><p class="center"><b>interdependent</b> = depending on each other</p>`,8);
  await say("depend",{face:"normal"});await say("birds_trees",{face:"normal"});await say("waste",{face:"normal"});await say("inter_dep",{face:"happy"});
  show(`<h2>Cities</h2><div class="names"><span>🏙🛣 cities and roads take land</span><span>🌳🏙 greener cities: cooler air, less pollution, happier people</span></div>`,8);
  await say("city",{face:"normal"});await say("city2",{face:"normal"});await say("green",{face:"normal"});
  show(`<h2>More kinds of plants</h2><div class="move">🌸🌳🌾 → 🐝🐦🦋</div><div id="opts"></div>`,8);
  const first=await choose(shuffle([{t:"Different plants give different food and shelter",e:"🍽",ok:1,keys:["food","shelter","different"]},{t:"Animals like pretty colours",e:"🎨",keys:["colours","pretty"]},{t:"Plants call the animals",e:"📣",keys:["call"]}]),{ask:["kinds_q"]});
  await say("kinds_ans",{face:"happy"});rec("City lab","more kinds of plants: more food and shelter",first,null);
  await say("city_done",{face:"happy"});
  detective();
}

/* ================= 9 · competition detective ================= */
const CLUES=[{q:"det1",a:"det1_ans",e:"🐇🐇 🌾",ok:"intra",item:"two hares and grass: intra-specific"},{q:"det2",a:"det2_ans",e:"🐈🦡 → 🐇",ok:"inter",item:"a lynx and a wolverine: inter-specific"},{q:"det3",a:"det3_ans",e:"🐸🐸🐸",ok:"intra",item:"frogs in one pond: intra-specific"}];
async function detective(){
  show(`<h2>Competition detective</h2><div id="opts"></div>`,9);
  await say("det_intro",{face:"happy"});
  for(let i=0;i<CLUES.length;i++){const C=CLUES[i];
    show(`<h2>Number ${i+1} of 3</h2><div class="move">${C.e}</div><div id="opts"></div>`,9);
    const first=await choose([{t:"Intra-specific",e:"🟰",ok:C.ok==="intra"?1:0,keys:["intra","same","inside"]},{t:"Inter-specific",e:"↔️",ok:C.ok==="inter"?1:0,keys:["inter","different","between"]}],{ask:[C.q],wrong:"det_wrong"});
    await say(C.a,{face:"happy"});rec("Competition detective",C.item,first,null);}
  confetti(undefined,undefined,60);
  teach();
}

/* ================= 10 · teach Celly ================= */
const MUDDLE=[
  {m:"m1",f:"m1_fix",item:"two hares competing is intra-specific",fix:"No! They are the same species. It's intra-specific."},
  {m:"m2",f:"m2_fix",item:"producers make their own food",fix:"No! Producers produce food. Consumers consume it."},
  {m:"m3",f:"m3_fix",item:"extinct means none left",fix:"No! Extinct means none are left."},
  {m:"m4",f:"m4_fix",item:"the lynx is the predator",fix:"No! The lynx is the predator."},
  {m:"m5",f:"m5_fix",item:"arrows point from the food to the eater",fix:"No! Arrows point from the food to the eater."}];
async function teach(){
  show(`<h2>Teach Celly</h2><p>Oh dear. Celly is sleepy and muddled. Help her!</p>`,10);
  Celly.face("worried");await say("teach_intro",{face:"worried",pose:"shiver"});Celly.setPose("idle");
  for(let i=0;i<MUDDLE.length;i++){const M=MUDDLE[i];
    show(`<h2>Teach Celly · ${i+1} of ${MUDDLE.length}</h2><div class="patient"><span class="e">🤔</span><div>“${window.LINES[M.m]}”</div></div><p class="muted">${canHear()?"Say “no” or “yes”, or tap.":"Tap your answer."}</p><div id="opts"></div>`,10);
    const first=await choose([{t:"Yes, that's right.",keys:["yes","yeah","right","correct"]},{t:M.fix,ok:1,neg:1,keys:["no","nope","wrong","not","never"]}],{ask:[M.m],wrong:"teach_wrong"});
    Celly.face("happy");await say(M.f,{face:"happy",pose:"happy"});
    rec("Teach Celly",M.item,first,null);}
  await say("teach_done",{face:"happy",pose:"dance"});Celly.setPose("idle");
  finish();
}

/* ================= the end ================= */
const CERT_T="Ecosystem Detective",CERT_CASE="solved the case of the island with no trees.",CERT_UNIT="7D Ecosystems · 7Dd Effects on the environment";
async function finish(){
  const total=S.results.length,first=S.results.filter(r=>r.first).length;
  const again=[...new Set(S.results.filter(r=>!r.first||r.said===false).map(r=>r.item))];
  const acts=[...new Set(S.results.map(r=>r.act))];
  const rows=acts.map(a=>`<tr><th>${a}</th><td>${S.results.filter(r=>r.act===a).map(r=>`<div>${r.item} ${r.first&&r.said!==false?'<span class="tag ok">secure</span>':'<span class="tag help">needs another go</span>'}</div>`).join("")}</td></tr>`).join("");
  const date=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
  show(`<div class="cert" id="cert"><div class="t">Celly School certificate</div><h1>${CERT_T}</h1>
   <p>This is to say that</p><div class="n" id="certName">a brilliant detective</div>
   <p>${CERT_CASE}<br>${CERT_UNIT} · ${date}</p>
   <label class="muted" for="nameIn">Your name (a grown-up can help):</label><input id="nameIn" autocomplete="off" maxlength="30">
   <div class="row"><button class="big" id="saveCert">Save my certificate</button></div></div>
   <div class="move rule">🐝 Home mission, with a grown-up: find one living thing using another (a bird in a tree, a bee on a flower). Then draw a food chain, starting with a plant. Stay with your grown-up, don't touch wild animals, and wash your hands after.</div>
   <details class="note"><summary>For the grown-up: how it went</summary>
   <p>${first} of ${total} right first time. “Needs another go” means your child got there with help, or Celly couldn't hear the word clearly. It is not a mark.
   ${again.length?`Practise these next, with the 7Dd workbook pages: <b>${again.join(", ")}</b>.`:"Everything looks secure. Next: the 7De video."}</p>
   <div class="tablebox"><table>${rows}</table></div></details>
   <div class="row"><button class="big plain" id="restart">Play again</button></div>`,11);
  $("#nameIn").oninput=e=>{$("#certName").textContent=e.target.value.trim()||"a brilliant detective";};
  $("#saveCert").onclick=saveCert;$("#restart").onclick=()=>location.reload();
  Celly.face("happy");Celly.setPose("dance");SFX.chime();confetti(undefined,undefined,120);setTimeout(()=>{SFX.sparkle();confetti(undefined,undefined,80);},700);Guest.bud();
  await say("case_solved",{face:"happy",pose:"dance"});await say("case_solved2",{face:"happy"});await say("case_solved3",{face:"normal"});
  await say("bigideas1",{face:"normal"});await say("bigideas2",{face:"normal"});await say("bigideas3",{face:"normal"});
  await say("home",{face:"happy"});await say("home2",{face:"normal"});await say("home3",{face:"normal"});
  await Guest.say("Plant more trees!",{sfx:"hop",pose:"happy",ms:2600});
  await say("snowy_bye",{face:"happy"});
  await say("cert",{face:"happy"});await say("next",{face:"happy",pose:"wave"});Celly.setPose("idle");Mic.stop();
}
function saveCert(){
  const W=1400,H=990,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");
  g.fillStyle="#FAF6E9";g.fillRect(0,0,W,H);g.strokeStyle="#81A63C";g.lineWidth=16;g.strokeRect(30,30,W-60,H-60);g.lineWidth=4;g.strokeRect(58,58,W-116,H-116);
  const F='"Lexend", "Segoe UI", Arial, sans-serif';g.fillStyle="#1F2A44";g.textAlign="center";
  g.font=`600 30px ${F}`;g.fillText("CELLY SCHOOL CERTIFICATE",W/2,150);g.font=`600 80px ${F}`;g.fillText(CERT_T,W/2,260);
  g.font=`400 34px ${F}`;g.fillText("This is to say that",W/2,340);g.font=`600 64px ${F}`;g.fillText($("#certName").textContent,W/2,430);
  g.font=`400 34px ${F}`;g.fillText(CERT_CASE,W/2,500);g.fillStyle="#56607A";g.font=`400 28px ${F}`;g.fillText(CERT_UNIT+" · "+new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),W/2,556);
  g.font=`400 26px ${F}`;g.fillText("www.cellyschool.com",W/2,H-80);
  const name="Celly School certificate - "+CERT_T+".png";
  const save=()=>{const a=document.createElement("a");a.download=name;a.href=c.toDataURL("image/png");document.body.appendChild(a);a.click();a.remove();};
  const toImg=(svgEl,x,y,w,h,next)=>{if(!svgEl){next();return;}const s=new XMLSerializer().serializeToString(svgEl).replace(/class="rig[^"]*"/,'class="rig"');
    const img=new Image();img.onload=()=>{g.drawImage(img,x,y,w,h);next();};img.onerror=next;img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s.includes("xmlns=")?s:s.replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"'));};
  toImg(rig,W/2-250,590,260,260,()=>toImg(Guest.el(),W/2+30,590,230,260,save));
}

/* ================= go ================= */
const STEPS=[start,words,resLab,islandLab,compLab,brainBreak,webLab,popLab,cityLab,detective,teach,finish];
try{const pr=JSON.parse(sessionStorage.getItem("cs7dd_prefs")||"null");if(pr){S.mode=(pr.mode==="tap"||!SR)?"tap":"talk";if(pr.mute)$("#muteBtn").click();}}catch(e){}
setMode(S.mode);
const R0=+(new URLSearchParams(location.search).get("room")||0);
if(R0>0&&R0<STEPS.length){trail(R0);
  show(`<h2>${TRAIL[R0]}</h2><p>Ready when you are.</p><div class="row"><button class="big go" id="go">Go to ${TRAIL[R0]}</button></div>`,R0);
  $("#say").textContent="Let's go to "+TRAIL[R0]+"!";
  $("#go").onclick=()=>{ac();loadSprite();S.started=true;if(canHear())Mic.start();Guest.show();STEPS[R0]();};
}else{trail(0);start();}

