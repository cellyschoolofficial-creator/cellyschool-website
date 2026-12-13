/* Talk to Celly · 7Dc Effects of the environment · "The Case of the Falling Leaves" — Celly School
   Story: Celly is a detective at her Seasons Station. Oakley the young oak drops his leaves every autumn. */
"use strict";
const $=s=>document.querySelector(s);
const card=$("#card");
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const S={mode:SR?"talk":"tap",mute:false,results:[],last:[],speaking:false,praise:0,token:0};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function rec(act,item,first,said){S.results.push({act,item,first,said});try{sessionStorage.setItem("cs7dc_res",JSON.stringify(S.results));}catch(e){}}
try{const r=JSON.parse(sessionStorage.getItem("cs7dc_res")||"[]");if(new URLSearchParams(location.search).get("room"))S.results=r;else sessionStorage.removeItem("cs7dc_res");}catch(e){}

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
const TRAIL=["The falling leaves","Build the words","Variation lab","Day-and-night lab","Brain break","Tree lab","Winter lab","Winter detective","Teach Celly","Certificate"];
function trail(n){S.room=n;$("#trail").innerHTML=`<button class="step nav" data-go="${n-1}" ${n<=0?"disabled":""} aria-label="Previous room">◀ back</button>`+
  TRAIL.map((t,i)=>`<button class="step ${i<n?"done":i===n?"now":""}" data-go="${i}" ${i===n?'aria-current="step"':""} title="Go to ${t}">${i<n?"✓ ":""}${t}</button>`).join("")+
  `<button class="step nav" data-go="${n+1}" ${n>=TRAIL.length-1?"disabled":""} aria-label="Next room">next ▶</button>`;}
/* jump to any room: reload the page at that room, so nothing from the old room keeps running */
function goRoom(i){i=Math.max(0,Math.min(TRAIL.length-1,i));if(i===S.room)return;
  try{sessionStorage.setItem("cs7dc_prefs",JSON.stringify({mode:S.mode,mute:S.mute}));}catch(e){}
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

/* ================= Oakley the young oak (on screen only: text + synthesised sounds) ================= */
const LEAVES=[[100,70],[150,52],[200,70],[80,110],[130,96],[175,98],[222,110],[150,140]];
const OAKLEY_SVG=`<svg class="rig guest oakley idle" viewBox="0 0 300 360" role="img" aria-label="Oakley, a young oak tree with a face in his trunk">
<ellipse cx="150" cy="350" rx="90" ry="8" fill="#1F2A44" opacity=".08"/>
<g class="whole">
 <path d="M126,346 C130,300 128,250 120,200 H180 C172,250 170,300 174,346Z" fill="#9A6B3A" stroke="#2E3F6E" stroke-width="7" stroke-linejoin="round"/>
 <path d="M126,346 q-20,-2 -30,4 M174,346 q20,-2 30,4" stroke="#2E3F6E" stroke-width="6" fill="none" stroke-linecap="round"/>
 <path d="M124,210 C100,190 80,180 64,172 M176,210 C200,190 220,180 236,172" stroke="#9A6B3A" stroke-width="12" fill="none" stroke-linecap="round"/>
 <g class="face"><ellipse cx="138" cy="256" rx="8" ry="10" fill="#fff" stroke="#2E3F6E" stroke-width="4"/><circle cx="139" cy="258" r="4.5" fill="#1F2A44"/>
  <ellipse cx="162" cy="256" rx="8" ry="10" fill="#fff" stroke="#2E3F6E" stroke-width="4"/><circle cx="163" cy="258" r="4.5" fill="#1F2A44"/>
  <path class="omouth" d="M140,280 q10,8 20,0" stroke="#2E3F6E" stroke-width="4" fill="none" stroke-linecap="round"/>
  <ellipse cx="128" cy="274" rx="6" ry="4" fill="#F27BA0" opacity=".5"/><ellipse cx="172" cy="274" rx="6" ry="4" fill="#F27BA0" opacity=".5"/></g>
 <g class="crown">${LEAVES.map(([x,y],i)=>`<g class="leaf" data-i="${i}"><ellipse cx="${x}" cy="${y}" rx="38" ry="30" fill="${["#7FAF4E","#8DBB55","#6FA044","#E0A040"][i%4]}" stroke="#2E3F6E" stroke-width="5"/></g>`).join("")}</g>
 <g class="buds">${LEAVES.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#B5D27E" stroke="#2E3F6E" stroke-width="3"/>`).join("")}</g>
</g></svg>`;
const Guest={kind:null,t:0,left:LEAVES.length,
  show(){this.kind="oakley";$("#guestArt").innerHTML=OAKLEY_SVG;$("#actors").classList.add("withGuest");this.left=LEAVES.length;this.pose("popin",800);},
  hide(){this.kind=null;$("#actors").classList.remove("withGuest");$("#gsay").classList.remove("on");},
  el(){return $("#guestArt svg");},
  pose(p,ms){const g=this.el();if(!g)return;g.classList.remove("idle","puzzled","happy","wobble","popin");void g.getBoundingClientRect();g.classList.add(p);
    if(ms)setTimeout(()=>{const x=this.el();if(x&&x.classList.contains(p)){x.classList.remove(p);x.classList.add("idle");}},ms);},
  /* drop one leaf (the running joke) */
  drop(){const g=this.el();if(!g||this.left<=1)return;const l=g.querySelectorAll(".leaf:not(.fall)");if(!l.length)return;l[l.length-1].classList.add("fall");this.left--;SFX.plip();},
  bud(){const g=this.el();if(g)g.classList.add("spring");},
  say(text,{sfx="rustle",ms=3200,pose="wobble",who=null}={}){if(!this.kind)return Promise.resolve();const b=$("#gsay");b.textContent=(who?who+": ":"")+text;b.classList.add("on");clearTimeout(this.t);this.t=setTimeout(()=>b.classList.remove("on"),ms);
    if(sfx&&SFX[sfx])SFX[sfx]();if(pose)this.pose(pose,pose==="happy"?2000:900);if(/worried|nervous|Oh no/i.test(text))this.drop();return sleep(Math.min(ms,1400));}
};
Object.assign(SFX,{
  rustle(){noise(0,.35,{f0:2000,f1:3500,q:.8,g:.05,attack:.05});noise(.18,.25,{f0:2500,f1:4000,q:.8,g:.04,attack:.04});},
  creak(){slide(180,120,.35,{type:"sawtooth",g:.03});},
  plip(){slide(900,500,.12,{type:"sine",g:.1});}
});

/* ================= pictures ================= */
function OAK_SVG(lv){const n=[0,3,5,8][lv];return `<svg viewBox="0 0 200 220" role="img" aria-label="An oak tree${lv?"":" with no leaves"}"><path d="M88,214 C92,170 90,140 84,110 H116 C110,140 108,170 112,214Z" fill="#9A6B3A" stroke="#2E3F6E" stroke-width="5"/>
 <path d="M86,120 L52,80 M114,120 L150,78 M100,112 V60" stroke="#9A6B3A" stroke-width="9" stroke-linecap="round"/>
 ${LEAVES.slice(0,n).map(([x,y])=>`<ellipse cx="${x*0.66+1}" cy="${y*0.66+14}" rx="26" ry="20" fill="#7FAF4E" stroke="#2E3F6E" stroke-width="4"/>`).join("")}
 <text x="100" y="212" ${T} font-size="15" text-anchor="middle" fill="#fff">oak</text></svg>`;}
const PINE_SVG=`<svg viewBox="0 0 200 220" role="img" aria-label="A pine tree, green all year"><rect x="90" y="170" width="20" height="44" fill="#9A6B3A" stroke="#2E3F6E" stroke-width="5"/>
 <path d="M100,20 L150,90 H124 L162,140 H130 L170,180 H30 L70,140 H38 L76,90 H50Z" fill="#3F8F3A" stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"/>
 <text x="100" y="212" ${T} font-size="15" text-anchor="middle" fill="#fff">pine</text></svg>`;
const BEECH_SVG=`<svg viewBox="0 0 420 240" role="img" aria-label="A beech tree: a small leaf in the sun at the top, and a big leaf in the shade lower down">
 <rect x="4" y="4" width="412" height="232" rx="24" fill="#DDEFF8" stroke="#BFDDEB" stroke-width="3"/>
 <circle cx="372" cy="40" r="22" fill="#F8C24C"/><path d="M340,40 h-20 M372,72 v16 M350,62 l-12,12" stroke="#F8C24C" stroke-width="5" stroke-linecap="round"/>
 <path d="M200,232 V150" stroke="#9A6B3A" stroke-width="16" stroke-linecap="round"/>
 <ellipse cx="200" cy="110" rx="130" ry="90" fill="#6FA044" stroke="#2E3F6E" stroke-width="5"/>
 <ellipse cx="170" cy="150" rx="90" ry="40" fill="#4E7F33" opacity=".55"/>
 <g class="hit" data-part="sun"><ellipse cx="258" cy="52" rx="16" ry="11" fill="#B5D27E" stroke="#2E3F6E" stroke-width="4"/><circle cx="258" cy="52" r="30" fill="transparent"/><text x="300" y="30" ${T} font-size="13">sunny</text></g>
 <g class="hit" data-part="shade"><ellipse cx="140" cy="160" rx="34" ry="22" fill="#B5D27E" stroke="#2E3F6E" stroke-width="4"/><circle cx="140" cy="160" r="40" fill="transparent"/><text x="72" y="208" ${T} font-size="13">shady</text></g>
</svg>`;
const NIGHT_SVG=`<svg viewBox="0 0 420 240" role="img" aria-label="A night scene with an owl, a mouse, a bee and a butterfly">
 <rect x="4" y="4" width="412" height="232" rx="24" fill="#1F2A44"/>
 <circle cx="360" cy="50" r="24" fill="#F7F1D2"/><circle cx="370" cy="44" r="22" fill="#1F2A44"/>
 ${[[60,40],[120,70],[200,30],[260,60],[300,110]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join("")}
 <path d="M4,196 H416 V212 a24,24 0 0 1 -24,24 H28 a24,24 0 0 1 -24,-24Z" fill="#2F4A2A"/>
 <path d="M70,196 V110 M70,130 L40,110" stroke="#6B4A2A" stroke-width="10" stroke-linecap="round"/>
 <g class="hit" data-part="owl"><ellipse cx="70" cy="92" rx="22" ry="26" fill="#9A7B55" stroke="#F7F1D2" stroke-width="3"/><circle cx="62" cy="86" r="7" fill="#F8C24C"/><circle cx="78" cy="86" r="7" fill="#F8C24C"/><circle cx="62" cy="86" r="3" fill="#1F2A44"/><circle cx="78" cy="86" r="3" fill="#1F2A44"/><path d="M70,92 l-4,6 h8Z" fill="#F29E4C"/><circle cx="70" cy="92" r="34" fill="transparent"/></g>
 <g class="hit" data-part="mouse"><ellipse cx="200" cy="186" rx="22" ry="13" fill="#A8A8B8" stroke="#F7F1D2" stroke-width="3"/><circle cx="220" cy="176" r="8" fill="#A8A8B8" stroke="#F7F1D2" stroke-width="3"/><circle cx="224" cy="180" r="2" fill="#1F2A44"/><path d="M178,188 q-20,6 -26,-6" stroke="#A8A8B8" stroke-width="3" fill="none"/><circle cx="200" cy="184" r="32" fill="transparent"/></g>
 <g class="hit" data-part="bee"><ellipse cx="300" cy="160" rx="14" ry="10" fill="#F8C24C" stroke="#1F2A44" stroke-width="3"/><path d="M296,151 v18 M304,151 v18" stroke="#1F2A44" stroke-width="3"/><ellipse cx="296" cy="146" rx="7" ry="5" fill="#DDEFF8" opacity=".8"/><circle cx="300" cy="160" r="26" fill="transparent"/><text x="300" y="186" ${T} font-size="11" text-anchor="middle" fill="#F7F1D2">zzz</text></g>
 <g class="hit" data-part="butterfly"><path d="M150,120 c-16,-14 -22,8 -6,12 c-16,4 -10,22 6,10Z M150,120 c16,-14 22,8 6,12 c16,4 10,22 -6,10Z" fill="#E07A8A" stroke="#F7F1D2" stroke-width="2"/><circle cx="150" cy="126" r="26" fill="transparent"/><text x="150" y="160" ${T} font-size="11" text-anchor="middle" fill="#F7F1D2">zzz</text></g>
</svg>`;
const POOL_SVG=`<svg viewBox="0 0 420 220" role="img" aria-label="A rock pool with a sea anemone">
 <rect x="4" y="4" width="412" height="212" rx="24" fill="#EAD9B5"/>
 <rect class="water" x="4" y="4" width="412" height="212" rx="24" fill="#8DBEDB" opacity=".75"/>
 <path d="M60,210 C90,160 330,160 360,210Z" fill="#9AA3AE" stroke="#2E3F6E" stroke-width="5"/>
 <g class="anem"><ellipse cx="210" cy="168" rx="38" ry="16" fill="#C0506A" stroke="#2E3F6E" stroke-width="5"/>
  <g class="tents">${[-60,-40,-20,0,20,40,60].map(a=>`<path d="M210,160 q${a*0.6},-40 ${a},-70" stroke="#E07A8A" stroke-width="9" fill="none" stroke-linecap="round"/>`).join("")}</g></g>
 <text x="210" y="30" ${T} font-size="14" text-anchor="middle" class="tidetxt">tide in</text>
</svg>`;
const PTAR_SVG=`<svg viewBox="0 0 420 220" role="img" aria-label="A ptarmigan bird: brown feathers in summer, white feathers in winter">
 <rect class="bg" x="4" y="4" width="412" height="212" rx="24"/>
 <path d="M4,170 H416 V192 a24,24 0 0 1 -24,24 H28 a24,24 0 0 1 -24,-24Z" class="ground"/>
 <ellipse class="feath" cx="200" cy="130" rx="70" ry="44" stroke="#2E3F6E" stroke-width="5"/>
 <circle class="feath" cx="262" cy="92" r="26" stroke="#2E3F6E" stroke-width="5"/>
 <path d="M286,92 l14,4 l-14,4Z" fill="#2E3F6E"/><circle cx="268" cy="86" r="4" fill="#1F2A44"/><path d="M256,76 q8,-6 16,0" stroke="#C0506A" stroke-width="5" fill="none"/>
 <path class="feath" d="M134,120 l-34,-10 l20,26Z" stroke="#2E3F6E" stroke-width="5"/>
 <path d="M190,172 v18 M214,172 v18" stroke="#2E3F6E" stroke-width="5"/>
 <text x="70" y="40" ${T} font-size="16" class="season">tap a season</text>
</svg>`;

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

/* ================= 0 · the falling leaves ================= */
function start(){
  trail(0);
  show(`<h1>The Case of the Falling Leaves</h1><p>Celly is a detective at her Seasons Station today. Every autumn, an oak tree drops all its leaves, but a pine keeps them all winter. Why? Talk to her, or tap. It goes with the 7Dc Effects of the environment video.</p>
  <div class="row"><button class="big go" id="go">Open the station</button></div>
  <details class="note"><summary>For the grown-up</summary><p>Use Chrome or Edge. When the browser asks for the microphone, choose “Allow while visiting the site”. It asks once.
  Your child's voice is turned into text by the browser (Google in Chrome, Microsoft in Edge). This page does not record or keep anything. It takes about 17 minutes, with a brain break in the middle. At the end there is a cress activity to do together at home.</p></details>`,0);
  $("#say").textContent="Hello, detective! Press the button to open my Seasons Station.";
  Celly.pose("wave",1800);
  $("#go").onclick=async()=>{ac();loadSprite();S.started=true;if(canHear())Mic.start();
    show(`<h2>The Seasons Station</h2><p class="muted">🍂 Variation, days, nights and seasons.</p>`,0);
    await say("hello",{face:"happy",pose:"talk wave"});
    show(`<h2>A mystery</h2><div class="trees2">${OAK_SVG(3)}${PINE_SVG}</div><p class="center">Every autumn, the <b>oak</b> drops all its leaves. The <b>pine</b> keeps its leaves all winter.</p>`,0);
    await say("mystery",{face:"think"});await say("mystery2",{face:"think"});
    Guest.show();SFX.rustle();await sleep(500);
    await say("oakley_in",{face:"happy"});
    await Guest.say("Hello! I'm Oakley. Autumn makes me nervous.",{ms:3000});
    if(canHear()){
      show(`<h2>Mic check</h2><p>Say: <b>“Hello, Oakley!”</b></p>${micRow()}`,0);
      let noMic=false;const skip=new Promise(r=>$("#noMic").onclick=()=>{noMic=true;stopVoice();if(S.cancelHear)S.cancelHear();r();});
      await say("miccheck");
      const got=noMic?{ok:false}:await Promise.race([hear(7000,a=>a[0].length>0),skip.then(()=>({ok:false}))]);
      if(got&&got.ok){SFX.sparkle();Guest.pose("happy",1600);await say("heardyou",{face:"happy"});}
      else await say("nohear",{face:"normal"});
    }else await say("tapmode",{face:"happy"});
    Guest.drop();await say("leaf_drop",{face:"normal"});
    show(`<h2>Detective warm-up</h2><div class="patient small"><span class="e">🐻‍❄️</span><div>Why does a polar bear have small ears?</div></div><div id="opts"></div>`,0);
    const first=await choose(shuffle([{t:"To save heat",e:"🔥",ok:1,keys:["heat","warm","save"]},{t:"To hear better",e:"👂",keys:["hear"]},{t:"To look cute",e:"🎀",keys:["cute"]}]),{ask:["recap_q"]});
    await say("recap_ans",{face:"happy"});rec("The falling leaves","recap: small ears save heat",first,null);
    show(`<h2>Today's big question</h2><div class="move">❓ When the environment changes, what do living things do?</div>`,0);
    await say("case",{face:"happy"});await say("bigq",{face:"think"});await say("go",{face:"happy"});
    rec("The falling leaves","the mystery: the oak drops its leaves",true,null);
    words();};
}

/* ================= 1 · build the words ================= */
const WORDS={
  nocturnal:{w:"nocturnal",syl:["noc","tur","nal"],ids:["nock","tur","nal"],mean:"w_nocturnal",col:"#2E3F6E",ok:["nocturnal","nocturnall","noc turnal","nocturne"]},
  deciduous:{w:"deciduous",syl:["de","cid","u","ous"],ids:["dih","sid","yoo","us"],mean:"w_deciduous",col:"#E08A3C",after:["deciduous_say"],ok:["deciduous","decidious","deciduos","decide you us"]},
  evergreen:{w:"evergreen",syl:["ev","er","green"],ids:["ev","er","green"],mean:"w_evergreen",col:"#3F8F3A",ok:["evergreen","ever green","evergreens"]},
  hibernation:{w:"hibernation",syl:["hi","ber","na","tion"],ids:["hy","ber","nay","tion"],mean:"w_hibernation",col:"#8A6BB0",ok:["hibernation","hibernate","hibernating","hyper nation"]},
  migration:{w:"migration",syl:["mi","gra","tion"],ids:["my","gray","tion"],mean:"w_migration",col:"#6FA8DC",ok:["migration","migrate","migrations","my gration"]}
};
async function words(){
  show(`<h2>Build the words</h2><p class="muted">🍂 Detective words, beat by beat.</p>`,1);
  await say("buildintro",{face:"happy"});
  await buildWord(WORDS.nocturnal,1,5);
  await buildWord(WORDS.deciduous,1,5);
  await Guest.say("De-cid-u-ous. That's a big word for a small tree.",{ms:3200});
  await buildWord(WORDS.evergreen,1,5);
  await buildWord(WORDS.hibernation,1,5);
  await buildWord(WORDS.migration,1,5);
  await say("wordsdone",{face:"happy"});
  varLab();
}

/* ================= 2 · variation lab ================= */
const FACTORS=[{q:"cress_q",a:"cress_ans",pic:"🌱💛",what:"Cress grown in a dark cupboard is yellow.",ok:"Lack of light",opts:[["Lack of light","💡",["light","dark"]],["Too much water","💧",["water"]],["Cold air","🥶",["cold"]]]},
  {q:"storm_q",a:"storm_ans",pic:"🍎🌪",what:"After a storm, an apple tree has very few leaves.",ok:"The storm wind",opts:[["The storm wind","🌬",["wind","storm"]],["Too much sun","☀️",["sun"]],["Fertiliser","🧪",["fertiliser","fertilizer"]]]},
  {q:"sun_q",a:"sun_ans",pic:"🌻📏",what:"One sunflower with fertiliser grew 20 cm taller.",ok:"The fertiliser",opts:[["The fertiliser","🧪",["fertiliser","fertilizer"]],["The wind","🌬",["wind"]],["The dark","🌑",["dark"]]]}];
async function varLab(){
  show(`<h2>Variation lab</h2><div class="patient"><span class="e">⛵</span><div>1534: the explorer <b>Jacques Cartier</b> sails to Canada. The people he meets wear their hair tied up on top of their heads.</div></div>`,2);
  await say("cartier",{face:"normal"});await say("cartier2",{face:"normal"});
  show(`<h2>Fashion</h2><div class="patient"><span class="e">💇</span><div>A hairstyle is not inherited. It comes from <b>fashion</b>, an environmental factor.<br><b>environmental variation</b> = caused by the things around us</div></div>`,2);
  await say("fashion",{face:"normal"});await say("env_var",{face:"normal"});await say("env_def",{face:"normal"});
  show(`<h2>Inherited, or environmental?</h2><div id="sort"></div>`,2);
  await say("sort_q",{face:"normal"});
  const bins=[{id:"inh",label:"inherited",e:"👪",small:"from your parents",keys:["inherited","parents"]},{id:"env",label:"environmental",e:"🌍",small:"from the world around you",keys:["environmental","environment","world"]}];
  await sortCards(bins,shuffle([{n:"eye colour",e:"👁",bin:"inh"},{n:"a leaf's shape",e:"🍃",bin:"inh"},{n:"a hairstyle",e:"💇",bin:"env"},{n:"a scar",e:"🩹",bin:"env"},{n:"an earring",e:"💍",bin:"env"},{n:"the clothes you wear",e:"👕",bin:"env"}]),{act:"Variation lab",wrongLine:"sort_wrong",sum:C=>C.bin==="inh"?"inherited":"environmental"});
  await say("sort_done",{face:"happy"});
  show(`<h2>The trick</h2><div class="move chant small">From your parents? <b>Inherited.</b><br>From the world around you? <b>Environmental.</b></div>`,2);
  await say("trick_env",{face:"happy"});
  show(`<h2>Beech leaves</h2>${tapBox(BEECH_SVG)}<p class="taphint">👆 Tap the leaf that grew in the sun.</p><div class="labels" id="labs"></div>`,2);
  await say("beech",{face:"normal"});say("beech_q",{face:"normal"});
  const r=await tapPart($(".tapzone"),"sun",{wrong:"wrong"});chip("#labs","<b>in the sun</b>: smaller leaves · <b>in the shade</b>: bigger leaves","#F8C24C");$(".taphint").remove();
  await say("beech_ans",{face:"happy"});await say("beech_factor",{face:"normal"});rec("Variation lab","sunny beech leaves are smaller",r.mistakes===0,null);
  await Guest.say("My leaves in the sun are small. Small but brave!",{ms:3000});
  for(const F of FACTORS){
    show(`<h2>What was the factor?</h2><div class="patient"><span class="e">${F.pic}</span><div>${F.what}</div></div><div id="opts"></div>`,2);
    const first=await choose(shuffle(F.opts.map(([t,e,keys])=>({t,e,keys,ok:t===F.ok?1:0}))),{ask:[F.q],wrong:"factor_wrong"});
    await say(F.a,{face:"happy"});rec("Variation lab",`${F.what} Factor: ${F.ok.toLowerCase()}`,first,null);}
  show(`<h2>The hydrangea</h2><div class="hydra"><span class="blue">💠 blue flowers<br><small>acidic soil</small></span><span class="pink">🌸 pink flowers<br><small>soil with a higher pH</small></span></div>`,2);
  await say("hydrangea",{face:"normal"});await say("hydrangea2",{face:"normal"});
  show(`<h2>Which soil?</h2><div class="patient small"><span class="e">💠</span><div>This hydrangea has <b>blue</b> flowers.</div></div><div id="opts"></div>`,2);
  const first=await choose(shuffle([{t:"Acidic soil",e:"🧪",ok:1,keys:["acidic","acid"]},{t:"Soil with a higher pH",e:"🌸",keys:["higher","ph","pink"]}]),{ask:["hyd_q"]});
  await say("hyd_ans",{face:"happy"});rec("Variation lab","blue hydrangeas: acidic soil",first,null);
  dayNight();
}

/* ================= 3 · day-and-night lab ================= */
async function anemone(){
  show(`<h2>The sea anemone</h2><div class="labbox" id="pool">${POOL_SVG}</div><div class="row"><button class="big act" id="tideBtn">🌊 Tide out</button></div>`,3);
  const tide0=waitClick("#tideBtn");await say("anemone",{face:"normal"});await say("anem_feed",{face:"normal"});
  say("anem_tap",{face:"normal"});
  await tide0;$("#pool").classList.add("tideout");SFX.whoosh&&SFX.whoosh();$("#tideBtn").disabled=true;await sleep(1300);
  await say("anem_in",{face:"surprised"});
  show(`<h2>Why pull in?</h2><div class="labbox small" id="pool">${POOL_SVG}</div><div id="opts"></div>`,3);$("#pool").classList.add("tideout");
  const first=await choose(shuffle([{t:"To stop them drying out",e:"💧",ok:1,keys:["drying","dry","water"]},{t:"To go to sleep",e:"😴",keys:["sleep"]},{t:"To catch more food",e:"🍽",keys:["food","catch"]}]),{ask:["anem_q"]});
  $("#pool").classList.remove("tideout");
  await say("anem_ans",{face:"happy"});await say("shells",{face:"normal"});rec("Day-and-night lab","the sea anemone pulls in its tentacles so they don't dry out",first,null);
}
async function dayNight(){
  show(`<h2>Day-and-night lab</h2><div class="names"><span>🌗 <b>daily</b> changes: every day</span><span>🍂 <b>seasonal</b> changes: through the year</span></div>`,3);
  await say("daily",{face:"normal"});await say("seasonal",{face:"normal"});
  show(`<h2>Daily, or seasonal?</h2><div id="sort"></div>`,3);
  await say("ds_q",{face:"normal"});
  await sortCards([{id:"day",label:"daily",e:"🌗",small:"every day",keys:["daily","day","every day"]},{id:"sea",label:"seasonal",e:"🍂",small:"through the year",keys:["seasonal","season","year"]}],
    shuffle([{n:"day and night",e:"🌗",bin:"day"},{n:"the tide coming in and out",e:"🌊",bin:"day"},{n:"winter",e:"❄️",bin:"sea"},{n:"leaves falling",e:"🍂",bin:"sea"}]),{act:"Day-and-night lab",sum:C=>C.bin==="day"?"daily":"seasonal"});
  await say("ds_done",{face:"happy"});
  show(`<h2>Nocturnal</h2><div class="move chant"><b>N</b>octurnal and <b>n</b>ight both start with <b>N</b>.</div>`,3);
  await say("noct_def",{face:"normal"});await say("trick_n",{face:"happy"});
  show(`<h2>Night time</h2>${tapBox(NIGHT_SVG)}<p class="taphint">👆 Tap the <b>two</b> nocturnal animals.</p><div class="labels" id="labs"></div>`,3);
  say("noct_q",{face:"normal"});
  let wrongN=0;const found=new Set();
  await new Promise(done=>$(".tapzone").querySelectorAll("[data-part]").forEach(e=>e.onclick=async ev=>{ev.stopPropagation();ac();const p=e.dataset.part;
    if(p==="mouse"||p==="owl"){if(found.has(p))return;found.add(p);e.classList.add("found");SFX.sparkle();chip("#labs",p==="owl"?"🦉 owl":"🐭 mouse","#2E3F6E");if(found.size===2)done();}
    else{wrongN++;e.classList.remove("nope");void e.getBoundingClientRect();e.classList.add("nope");SFX.oops();await say(p==="bee"?"noct_trap":"wrong",{face:"oops"});}}));
  $(".taphint").remove();await say("noct_ans",{face:"happy"});await say("owl",{face:"normal"});rec("Day-and-night lab","nocturnal: the mouse and the owl",wrongN===0,null);
  await Guest.say("Owls sit in my branches at night. Very quietly.",{ms:3000});
  show(`<h2>Dormice</h2><div class="patient small"><span class="e">🐭</span><div>Dormice wake up and become active at a certain time.</div></div><div id="opts"></div>`,3);
  const first=await choose(shuffle([{t:"Fading light",e:"🌆",ok:1,keys:["fading","light","dark","evening"]},{t:"The sun rising",e:"🌅",keys:["rising","morning","sun"]},{t:"Rain",e:"🌧",keys:["rain"]}]),{ask:["dorm_q"],wrong:"dorm_wrong"});
  await say("dorm_ans",{face:"happy"});rec("Day-and-night lab","dormice start at fading light",first,null);
  show(`<h2>The seashore</h2><div class="patient"><span class="e">🌊</span><div>The sea comes in and goes out: <b>tides</b>.</div></div>`,3);
  await say("tide",{face:"normal"});await say("tide2",{face:"normal"});
  await anemone();
  await say("lab_done",{face:"happy"});
  brainBreak();
}

/* ================= 4 · brain break: seasons workout ================= */
async function brainBreak(){
  show(`<h2>Brain break: seasons workout</h2><div class="move" id="move">Stand up!</div><div class="row" id="bbrow"><button class="tbtn" id="skipBB">skip the brain break</button></div>`,4);
  let skipped=false;$("#skipBB").onclick=()=>{skipped=true;stopVoice();if(S.cancelHear)S.cancelHear();};
  await say("bb_intro",{face:"happy",pose:"wave"});
  const moves=[["bb_reach","☀️ Reach up high, like a sunny leaf!","breath",2400],["bb_owl","🦉 Big owl eyes. Flap slowly. Not a sound.","wiggle",2600],["bb_tide","🌊 Wiggle tentacle fingers… the tide goes out. Close!","happy",2600],
    ["bb_hedgehog","🦔 Curl up like a sleeping hedgehog. Shh.","breath",2800],["bb_fly","🐦 Fly like a warbler, all the way to India!","wiggle",2800]];
  for(const [id,text,pose,ms] of moves){if(skipped)break;$("#move").textContent=text;
    await say(id,{face:"happy",pose});Celly.setPose(pose);await sleep(ms);Celly.setPose("idle");}
  if(!skipped){$("#move").textContent="🌬 Hands on your tummy. Breathe in… and out.";await say("bb_breathe",{face:"normal",pose:"breath"});await sleep(2000);}
  if(!skipped){$("#move").textContent="🙂 Sit down. Ready!";await say("bb_done",{face:"happy"});}
  Celly.setPose("idle");
  treeLab();
}

/* ================= 5 · tree lab ================= */
async function treeLab(){
  show(`<h2>Tree lab</h2><div class="names"><span>🌥 not much light</span><span>🧊 frozen ground: roots can't take up water</span><span>💧 leaves lose water</span></div>`,5);
  await say("oak_worry",{face:"normal"});Guest.drop();
  await say("winter",{face:"normal"});await say("winter_light",{face:"normal"});await say("winter_ice",{face:"normal"});await say("winter_water",{face:"normal"});
  await watch("media/clip_trees.mp4","Deciduous and evergreen trees, from the 7Dc video");
  show(`<h2>Two kinds of tree</h2><div class="trees2">${OAK_SVG(0)}${PINE_SVG}</div><div class="names"><span><b>deciduous</b>: drops all its leaves in winter</span><span><b>evergreen</b>: keeps its tough leaves all year</span></div>`,5);
  await say("decid_def",{face:"normal"});await say("ever_def",{face:"normal"});await say("tough",{face:"normal"});
  await Guest.say("Still green!",{sfx:"creak",ms:2200,pose:null,who:"Pip"});
  show(`<h2>The trick</h2><div class="move chant"><b>D</b>eciduous <b>D</b>rops.<br><b>Ever</b>green is <b>ever</b> green.</div>`,5);
  await say("trick_de",{face:"happy"});
  show(`<h2>Deciduous, or evergreen?</h2><div id="sort"></div>`,5);
  await say("tree_sort",{face:"normal"});
  await sortCards([{id:"de",label:"deciduous",e:"🍂",small:"drops its leaves",keys:["deciduous","drops","drop"]},{id:"ev",label:"evergreen",e:"🌲",small:"stays green",keys:["evergreen","green","keeps"]}],
    shuffle([{n:"oak",e:"🌳",bin:"de"},{n:"beech",e:"🌳",bin:"de"},{n:"pine",e:"🌲",bin:"ev"},{n:"holly",e:"🌿",bin:"ev"}]),{act:"Tree lab",wrongLine:"tree_wrong",sum:C=>C.bin==="de"?"deciduous":"evergreen"});
  await say("tree_done",{face:"happy"});
  show(`<h2>Solve the case</h2><div class="patient"><span class="e">🕵️</span><div>Why does the oak drop its leaves in winter?</div></div><div id="opts"></div>`,5);
  const first=await choose(shuffle([{t:"So it doesn't lose water when the ground is frozen",e:"💧",ok:1,keys:["water","frozen","lose"]},{t:"Because it is tired of them",e:"😴",keys:["tired"]},{t:"So birds can see the sky",e:"🐦",keys:["birds","sky"]}]),{ask:["case_q"],wrong:"case_wrong"});
  confetti(undefined,undefined,80);SFX.chime();
  await say("case_ans",{face:"happy",pose:"dance"});Celly.setPose("idle");rec("Tree lab","the oak drops its leaves to save water in winter",first,null);
  await say("oak_proud",{face:"happy"});
  await Guest.say("I drop my leaves to save water. Clever me!",{sfx:"rustle",pose:"happy",ms:3000});
  await say("tree_done2",{face:"happy"});
  winterLab();
}

/* ================= 6 · winter lab ================= */
async function ptarmigan(){
  show(`<h2>The ptarmigan</h2><div class="labbox" id="ptar">${PTAR_SVG}</div><div class="row"><button class="big act" id="sumBtn">☀️ summer</button><button class="big act" id="winBtn">❄️ winter</button></div>`,6);
  let s=false,w=false;
  const both=new Promise(done=>{const chk=()=>{if(s&&w)done();};
    $("#sumBtn").onclick=async()=>{ac();$("#ptar").className="labbox summer";SFX.tap();if(!s){s=true;await say("ptar_summer",{face:"normal"});}chk();};
    $("#winBtn").onclick=async()=>{ac();$("#ptar").className="labbox winter";SFX.tap();if(!w){w=true;await say("ptar_winter",{face:"normal"});}chk();};});
  await say("ptarmigan",{face:"normal"});say("ptar_tap",{face:"normal"});await both;
  show(`<h2>Why change colour?</h2><div id="opts"></div>`,6);
  const first=await choose(shuffle([{t:"To stay camouflaged",e:"🫥",ok:1,keys:["camouflage","camouflaged","hide","hidden"]},{t:"To look nice for friends",e:"🎨",keys:["nice","friends"]},{t:"Because it gets old",e:"👴",keys:["old"]}]),{ask:["ptar_q"]});
  await say("ptar_ans",{face:"happy"});rec("Winter lab","the ptarmigan changes colour to stay camouflaged",first,null);
}
async function winterLab(){
  show(`<h2>Winter lab</h2><div class="names"><span>🌺 poppies die; their <b>seeds</b> survive</span><span>🔔 bluebells leave <b>bulbs</b></span></div>`,6);
  await say("poppy",{face:"normal"});await say("poppy2",{face:"normal"});await say("bluebell",{face:"normal"});
  show(`<h2>Poppies</h2><div id="opts"></div>`,6);
  let first=await choose(shuffle([{t:"It doesn't need to make food when there is little light",e:"🌥",ok:1,keys:["light","food"]},{t:"It is too hot",e:"🔥",keys:["hot"]},{t:"Rabbits eat it",e:"🐇",keys:["rabbits","eat"]}]),{ask:["poppy_q"]});
  await say("poppy_ans",{face:"happy"});rec("Winter lab","poppies die in winter: little light",first,null);
  await say("north",{face:"normal"});
  show(`<h2>Animals in winter</h2><div class="patient small"><span class="e">🐇</span><div>Rabbits grow <b>longer fur</b> in colder months.</div></div>`,6);
  await say("rabbit",{face:"normal"});
  await ptarmigan();
  show(`<h2>Hibernate or migrate?</h2><div class="names"><span>🦔 <b>hibernation</b>: inactive in winter, no food needed</span><span>🐦 <b>migration</b>: fly somewhere warmer to find food</span></div>`,6);
  await say("hib_def",{face:"normal"});await say("hib_word",{face:"normal"});await say("mig_def",{face:"normal"});
  await watch("media/clip_hibmig.mp4","Hibernation and migration, from the 7Dc video");
  show(`<h2>The trick</h2><div class="move chant"><b>H</b>ibernate <b>h</b>ides. <b>M</b>igrate <b>m</b>oves.</div>`,6);
  await say("trick_hm",{face:"happy"});
  show(`<h2>The hedgehog</h2><div class="patient small"><span class="e">🦔</span><div>A hedgehog stays inactive all winter.</div></div><div id="opts"></div>`,6);
  first=await choose(shuffle([{t:"It hibernates",e:"😴",ok:1,keys:["hibernate","hibernates","hides"]},{t:"It migrates",e:"✈️",keys:["migrate","migrates","moves"]}]),{ask:["hm_q"]});
  await say("hm_ans",{face:"happy"});rec("Winter lab","hedgehogs hibernate",first,null);
  show(`<h2>The paddyfield warbler</h2><div class="months">${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((m,i)=>`<span class="${i>=9||i<=2?"india":"russia"}">${m}${i===9?"<b>→ India</b>":i===3?"<b>→ Russia</b>":""}</span>`).join("")}</div><p class="muted">🟦 in Russia · 🟨 in India</p>`,6);
  await say("warbler",{face:"normal"});await say("warbler2",{face:"normal"});
  await Guest.say("Can I migrate too?",{ms:2400});await say("oak_fly",{face:"happy"});
  show(`<h2>Lots of warblers in India?</h2><div id="opts"></div>`,6);
  first=await choose([{t:"July",e:"☀️",keys:["july"]},{t:"December",e:"❄️",ok:1,keys:["december"]}],{ask:["war_q"],wrong:"war_wrong"});
  await say("war_ans",{face:"happy"});rec("Winter lab","warblers are in India in December",first,null);
  await say("winter_done",{face:"happy"});
  detective();
}

/* ================= 7 · winter detective ================= */
const CLUES=[{q:"det1",a:"det1_ans",e:"🦔",ok:"hib"},{q:"det2",a:"det2_ans",e:"🌳",ok:"drop"},{q:"det3",a:"det3_ans",e:"🐦",ok:"mig"}];
async function detective(){
  show(`<h2>Winter detective</h2><div id="opts"></div>`,7);
  await say("det_intro",{face:"happy"});
  const H=[{t:"It hibernates",e:"😴",id:"hib",keys:["hibernate","hibernates","sleep"]},{t:"It drops its leaves",e:"🍂",id:"drop",keys:["drops","leaves","drop"]},{t:"It migrates",e:"✈️",id:"mig",keys:["migrate","migrates","flies"]}];
  for(let i=0;i<CLUES.length;i++){const C=CLUES[i];
    show(`<h2>Number ${i+1} of 3</h2><div class="move">${C.e}</div><div id="opts"></div>`,7);
    const first=await choose(H.map(h=>({t:h.t,e:h.e,ok:h.id===C.ok?1:0,keys:h.keys})),{ask:[C.q],wrong:"det_wrong"});
    await say(C.a,{face:"happy"});rec("Winter detective",`${["hedgehog","oak","warbler"][i]}: ${H.find(h=>h.id===C.ok).t.toLowerCase()}`,first,null);}
  show(`<h2>Bonus!</h2><div class="move">🌺</div><div id="opts"></div>`,7);
  const first=await choose(shuffle([{t:"The plant dies, but its seeds grow in spring",e:"🌱",ok:1,keys:["seeds","dies"]},{t:"It migrates",e:"✈️",keys:["migrate"]},{t:"It grows longer fur",e:"🧥",keys:["fur"]}]),{ask:["bonus"]});
  await say("bonus_ans",{face:"happy"});rec("Winter detective","poppy: the seeds survive",first,null);
  confetti(undefined,undefined,60);
  teach();
}

/* ================= 8 · teach Celly ================= */
const MUDDLE=[
  {m:"m1",f:"m1_fix",item:"an earring is environmental",fix:"No! It comes from fashion. It's environmental."},
  {m:"m2",f:"m2_fix",item:"sunny leaves are smaller",fix:"No! Sunny leaves are smaller."},
  {m:"m3",f:"m3_fix",item:"nocturnal animals are active at night",fix:"No! Nocturnal animals are active at night."},
  {m:"m4",f:"m4_fix",item:"hedgehogs hibernate",fix:"No! Hedgehogs hibernate."},
  {m:"m5",f:"m5_fix",item:"evergreen trees keep their leaves",fix:"No! Evergreen trees keep their leaves."}];
async function teach(){
  show(`<h2>Teach Celly</h2><p>Oh dear. Celly is sleepy and muddled. Help her!</p>`,8);
  Celly.face("worried");await say("teach_intro",{face:"worried",pose:"shiver"});Celly.setPose("idle");
  for(let i=0;i<MUDDLE.length;i++){const M=MUDDLE[i];
    show(`<h2>Teach Celly · ${i+1} of ${MUDDLE.length}</h2><div class="patient"><span class="e">🤔</span><div>“${window.LINES[M.m]}”</div></div><p class="muted">${canHear()?"Say “no” or “yes”, or tap.":"Tap your answer."}</p><div id="opts"></div>`,8);
    const first=await choose([{t:"Yes, that's right.",keys:["yes","yeah","right","correct"]},{t:M.fix,ok:1,neg:1,keys:["no","nope","wrong","not","never"]}],{ask:[M.m],wrong:"teach_wrong"});
    Celly.face("happy");await say(M.f,{face:"happy",pose:"happy"});
    rec("Teach Celly",M.item,first,null);}
  await say("teach_done",{face:"happy",pose:"dance"});Celly.setPose("idle");
  finish();
}

/* ================= the end ================= */
const CERT_T="Seasons Detective",CERT_CASE="solved the case of the falling leaves.",CERT_UNIT="7D Ecosystems · 7Dc Effects of the environment";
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
   <div class="move rule">🌱 Home activity, with a grown-up: cress in two pots, one on a sunny windowsill, one in a dark cupboard. Water both. After a week, compare their colour. Wash your hands after touching soil and seeds.</div>
   <details class="note"><summary>For the grown-up: how it went</summary>
   <p>${first} of ${total} right first time. “Needs another go” means your child got there with help, or Celly couldn't hear the word clearly. It is not a mark.
   ${again.length?`Practise these next, with the 7Dc workbook pages: <b>${again.join(", ")}</b>.`:"Everything looks secure. Next: the 7Dd video."}</p>
   <div class="tablebox"><table>${rows}</table></div></details>
   <div class="row"><button class="big plain" id="restart">Play again</button></div>`,9);
  $("#nameIn").oninput=e=>{$("#certName").textContent=e.target.value.trim()||"a brilliant detective";};
  $("#saveCert").onclick=saveCert;$("#restart").onclick=()=>location.reload();
  Celly.face("happy");Celly.setPose("dance");SFX.chime();confetti(undefined,undefined,120);setTimeout(()=>{SFX.sparkle();confetti(undefined,undefined,80);},700);Guest.bud();Guest.pose("happy",2400);
  await say("case_solved",{face:"happy",pose:"dance"});await say("case_solved2",{face:"happy"});
  await say("bigideas1",{face:"normal"});await say("bigideas2",{face:"normal"});await say("bigideas3",{face:"normal"});
  await say("home",{face:"happy"});await say("home2",{face:"normal"});await say("home3",{face:"normal"});
  await Guest.say("See you in spring!",{sfx:"rustle",pose:"happy",ms:2600});
  await say("oakley_bye",{face:"happy"});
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
const STEPS=[start,words,varLab,dayNight,brainBreak,treeLab,winterLab,detective,teach,finish];
try{const pr=JSON.parse(sessionStorage.getItem("cs7dc_prefs")||"null");if(pr){S.mode=(pr.mode==="tap"||!SR)?"tap":"talk";if(pr.mute)$("#muteBtn").click();}}catch(e){}
setMode(S.mode);
const R0=+(new URLSearchParams(location.search).get("room")||0);
if(R0>0&&R0<STEPS.length){trail(R0);
  show(`<h2>${TRAIL[R0]}</h2><p>Ready when you are.</p><div class="row"><button class="big go" id="go">Go to ${TRAIL[R0]}</button></div>`,R0);
  $("#say").textContent="Let's go to "+TRAIL[R0]+"!";
  $("#go").onclick=()=>{ac();loadSprite();S.started=true;if(canHear())Mic.start();Guest.show();STEPS[R0]();};
}else{trail(0);start();}

