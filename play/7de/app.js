/* Talk to Celly · 7De Transfers in food chains · "The Case of the Breaking Eggs" — Celly School
   Story: Celly is a detective at her Food Chain Lab. Perry the peregrine falcon helps follow energy and poisons. */
"use strict";
const $=s=>document.querySelector(s);
const card=$("#card");
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const S={mode:SR?"talk":"tap",mute:false,results:[],last:[],speaking:false,praise:0,token:0};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function rec(act,item,first,said){S.results.push({act,item,first,said});try{sessionStorage.setItem("cs7de_res",JSON.stringify(S.results));}catch(e){}}
try{const r=JSON.parse(sessionStorage.getItem("cs7de_res")||"[]");if(new URLSearchParams(location.search).get("room"))S.results=r;else sessionStorage.removeItem("cs7de_res");}catch(e){}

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
const TRAIL=["The breaking eggs","Build the words","Energy lab","Pyramid lab","Brain break","Island lab","Poison lab","Garden detective","Teach Celly","Certificate"];
function trail(n){S.room=n;$("#trail").innerHTML=`<button class="step nav" data-go="${n-1}" ${n<=0?"disabled":""} aria-label="Previous room">◀ back</button>`+
  TRAIL.map((t,i)=>`<button class="step ${i<n?"done":i===n?"now":""}" data-go="${i}" ${i===n?'aria-current="step"':""} title="Go to ${t}">${i<n?"✓ ":""}${t}</button>`).join("")+
  `<button class="step nav" data-go="${n+1}" ${n>=TRAIL.length-1?"disabled":""} aria-label="Next room">next ▶</button>`;}
/* jump to any room: reload the page at that room, so nothing from the old room keeps running */
function goRoom(i){i=Math.max(0,Math.min(TRAIL.length-1,i));if(i===S.room)return;
  try{sessionStorage.setItem("cs7de_prefs",JSON.stringify({mode:S.mode,mute:S.mute}));}catch(e){}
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

/* ================= Perry the peregrine falcon (on screen only: text + synthesised sounds) ================= */
const PERRY_SVG=`<svg class="rig guest perry idle" viewBox="0 0 300 360" role="img" aria-label="Perry, a grey peregrine falcon with yellow feet and tiny flying goggles">
<ellipse cx="150" cy="350" rx="80" ry="8" fill="#1F2A44" opacity=".08"/>
<g class="whole">
 <g class="wingL"><path d="M92,170 C40,190 30,260 60,300 C80,270 96,240 104,210Z" fill="#6B7A90" stroke="#2E3F6E" stroke-width="7" stroke-linejoin="round"/><path d="M70,230 l20,-8 M64,256 l22,-8 M66,280 l18,-8" stroke="#2E3F6E" stroke-width="4" stroke-linecap="round"/></g>
 <g class="wingR"><path d="M208,170 C260,190 270,260 240,300 C220,270 204,240 196,210Z" fill="#6B7A90" stroke="#2E3F6E" stroke-width="7" stroke-linejoin="round"/><path d="M230,230 l-20,-8 M236,256 l-22,-8 M234,280 l-18,-8" stroke="#2E3F6E" stroke-width="4" stroke-linecap="round"/></g>
 <path d="M150,330 l-26,20 h52Z" fill="#56607A" stroke="#2E3F6E" stroke-width="6" stroke-linejoin="round"/>
 <ellipse cx="150" cy="240" rx="70" ry="92" fill="#7D8BA0" stroke="#2E3F6E" stroke-width="7"/>
 <ellipse cx="150" cy="262" rx="44" ry="62" fill="#F3EEDD"/>
 ${[[132,236],[150,250],[168,236],[140,272],[160,272],[150,294]].map(([x,y])=>`<path d="M${x-5},${y} q5,6 10,0" stroke="#56607A" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join("")}
 <circle cx="150" cy="140" r="58" fill="#5B6A82" stroke="#2E3F6E" stroke-width="7"/>
 <path d="M112,150 C110,176 130,190 150,190 C170,190 190,176 188,150 C176,162 124,162 112,150Z" fill="#F3EEDD"/>
 <path d="M120,150 q-6,22 6,34 M180,150 q6,22 -6,34" stroke="#2E3F6E" stroke-width="7" fill="none" stroke-linecap="round"/>
 <g class="goggles"><path d="M96,126 H204" stroke="#8A6B3A" stroke-width="7" stroke-linecap="round"/>
  <circle cx="128" cy="130" r="20" fill="#CFE8F6" stroke="#8A6B3A" stroke-width="7"/><circle cx="172" cy="130" r="20" fill="#CFE8F6" stroke="#8A6B3A" stroke-width="7"/>
  <circle cx="130" cy="132" r="6.5" fill="#1F2A44"/><circle cx="174" cy="132" r="6.5" fill="#1F2A44"/><circle cx="133" cy="128" r="2.5" fill="#fff"/><circle cx="177" cy="128" r="2.5" fill="#fff"/>
  <g class="fog"><circle cx="128" cy="130" r="17" fill="#fff" opacity=".9"/><circle cx="172" cy="130" r="17" fill="#fff" opacity=".9"/></g></g>
 <path d="M140,156 C142,150 158,150 160,156 L150,176Z" fill="#F8C24C" stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"/>
 <g class="feet"><path d="M126,326 v14 M116,342 h22 M174,326 v14 M164,342 h22" stroke="#F8C24C" stroke-width="8" stroke-linecap="round"/></g>
</g></svg>`;
const Guest={kind:null,t:0,
  show(){this.kind="perry";$("#guestArt").innerHTML=PERRY_SVG;$("#actors").classList.add("withGuest");this.pose("popin",800);},
  hide(){this.kind=null;$("#actors").classList.remove("withGuest");$("#gsay").classList.remove("on");},
  el(){return $("#guestArt svg");},
  pose(p,ms){const g=this.el();if(!g)return;g.classList.remove("idle","proud","tired","dive","fogged","wobble","popin","happy");void g.getBoundingClientRect();g.classList.add(p);
    if(ms)setTimeout(()=>{const x=this.el();if(x&&x.classList.contains(p)){x.classList.remove(p);x.classList.add("idle");}},ms);},
  bud(){this.pose("dive",1800);},
  say(text,{sfx="kek",ms=3200,pose="wobble"}={}){if(!this.kind)return Promise.resolve();const b=$("#gsay");b.textContent=text;b.classList.add("on");clearTimeout(this.t);this.t=setTimeout(()=>b.classList.remove("on"),ms);
    if(sfx&&SFX[sfx])SFX[sfx]();if(pose)this.pose(pose,pose==="dive"?1800:pose==="tired"?2600:1600);return sleep(Math.min(ms,1400));}
};
Object.assign(SFX,{
  kek(){for(let i=0;i<3;i++)slide(1700,1300,.07,{type:"square",g:.025,t0:i*.11});},
  dive(){slide(1800,300,.6,{type:"sine",g:.06});noise(0,.6,{f0:3000,f1:800,q:.7,g:.04,attack:.2});},
  fog(){slide(500,900,.1,{type:"sine",g:.08});}
});

/* ================= pictures ================= */
const ICON={lettuce:"🥬",rabbit:"🐇",fox:"🦊",worm:"🪱",blackbird:"🐦",falcon:"🦅",caterpillar:"🐛",sparrow:"🐤",sparrowhawk:"🦅",grass:"🌾",grasshopper:"🦗",frog:"🐸",snake:"🐍"};
function CHAIN_HTML(items,{tap=false}={}){return `<div class="fchain">${items.map((k,i)=>`${i?'<span class="arr" data-i="'+i+'">→</span>':""}<button class="fnode" data-k="${k}" ${tap?"":"disabled"}><span class="fe">${ICON[k]}</span><span>${k}</span></button>`).join("")}</div>`;}
function ENERGY_HTML(){return `<div class="ebox"><div class="erow"><span class="fe">🥬→🐇</span><div class="ebar"><i id="efill"></i></div><span class="fe">🦊</span></div><p class="muted center" id="elab">The rabbit's energy</p></div>`;}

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

/* ================= 0 · the breaking eggs ================= */
function start(){
  trail(0);
  show(`<h1>The Case of the Breaking Eggs</h1><p>Celly is a detective at her Food Chain Lab today. In the 1970s, peregrine falcons in the UK were disappearing: their eggs kept breaking before the chicks could hatch. Why? Talk to her, or tap. It goes with the 7De Transfers in food chains video.</p>
  <div class="row"><button class="big go" id="go">Open the lab</button></div>
  <details class="note"><summary>For the grown-up</summary><p>Use Chrome or Edge. When the browser asks for the microphone, choose “Allow while visiting the site”. It asks once.
  Your child's voice is turned into text by the browser (Google in Chrome, Microsoft in Edge). This page does not record or keep anything. It takes about 18 minutes, with a brain break in the middle. The story ends happily: the poison was banned and the falcons came back.</p></details>`,0);
  $("#say").textContent="Hello, detective! Press the button to open my Food Chain Lab.";
  Celly.pose("wave",1800);
  $("#go").onclick=async()=>{ac();loadSprite();S.started=true;if(canHear())Mic.start();
    show(`<h2>The Food Chain Lab</h2><p class="muted">⚡ Energy and poisons in food chains.</p>`,0);
    await say("hello",{face:"happy",pose:"talk wave"});
    show(`<h2>A mystery</h2><div class="move">🦅 🥚💔</div><p class="center">In the 1970s, peregrine falcons in the UK were disappearing. Their eggs kept <b>breaking</b> before the chicks could hatch.</p>`,0);
    await say("mystery",{face:"think"});await say("mystery2",{face:"think"});
    Guest.show();SFX.dive();await sleep(500);
    await say("perry_in",{face:"happy"});
    await Guest.say("Hello! I'm Perry. Fastest animal on Earth!",{sfx:"kek",pose:"proud",ms:3000});
    if(canHear()){
      show(`<h2>Mic check</h2><p>Say: <b>“Hello, Perry!”</b></p>${micRow()}`,0);
      let noMic=false;const skip=new Promise(r=>$("#noMic").onclick=()=>{noMic=true;stopVoice();if(S.cancelHear)S.cancelHear();r();});
      await say("miccheck");
      const got=noMic?{ok:false}:await Promise.race([hear(7000,a=>a[0].length>0),skip.then(()=>({ok:false}))]);
      if(got&&got.ok){SFX.dive();Guest.pose("dive",1600);await say("heardyou",{face:"happy"});}
      else await say("nohear",{face:"normal"});
    }else await say("tapmode",{face:"happy"});
    show(`<h2>Detective warm-up</h2><div class="patient small"><span class="e">🌴❌</span><div>What does <b>extinct</b> mean?</div></div><div id="opts"></div>`,0);
    const first=await choose(shuffle([{t:"None of that species are left",e:"0️⃣",ok:1,keys:["none","gone","left"]},{t:"Only a few are left",e:"🤏",keys:["few"]},{t:"They are asleep for winter",e:"😴",keys:["asleep","sleep","winter"]}]),{ask:["recap_q"]});
    await say("recap_ans",{face:"happy"});rec("The breaking eggs","recap: extinct means none left",first,null);
    show(`<h2>Remember?</h2><div class="move">🐈 🐈 → 🐇</div><p class="center">Two lynxes, one hare: <b>intra-specific</b> competition. Same species!</p>`,0);
    await say("recap2",{face:"happy"});
    show(`<h2>Today's big question</h2><div class="move">⚡ + ☠️ → 🔗🔗🔗</div><p class="center">Two things travel along a food chain: <b>energy</b> and <b>poisons</b>.</p>`,0);
    await say("case",{face:"happy"});await say("bigq",{face:"think"});await say("go",{face:"happy"});
    rec("The breaking eggs","the mystery: falcons' eggs kept breaking",true,null);
    words();};
}

/* ================= 1 · build the words ================= */
const WORDS={
  pyramid:{w:"pyramid",syl:["pyr","a","mid"],ids:["pih","ruh","mid"],mean:"w_pyramid",col:"#F29E4C",ok:["pyramid","pyramids","pyramit"]},
  trophic:{w:"trophic",syl:["tro","phic"],ids:["troh","fick"],mean:"w_trophic",col:"#81A63C",ok:["trophic","trophy","trofic","trophic level","tropic"]},
  primary:{w:"primary",syl:["pri","ma","ry"],ids:["pry","muh","ree"],mean:"w_primary",col:"#6FA8DC",ok:["primary","primarily","primery"]},
  pesticide:{w:"pesticide",syl:["pes","ti","cide"],ids:["pes","tih","side"],mean:"w_pesticide",col:"#D2463C",after:["cide"],ok:["pesticide","pesticides","pest aside","pesticid"]},
  persistent:{w:"persistent",syl:["per","sis","tent"],ids:["per","sis","tent"],mean:"w_persistent",col:"#8A6BB0",ok:["persistent","persistence","persist","persistant"]}
};
async function words(){
  show(`<h2>Build the words</h2><p class="muted">⚡ Detective words, beat by beat.</p>`,1);
  await say("buildintro",{face:"happy"});
  await buildWord(WORDS.pyramid,1,5);
  await buildWord(WORDS.trophic,1,5);
  await buildWord(WORDS.primary,1,5);
  await buildWord(WORDS.pesticide,1,5);
  await buildWord(WORDS.persistent,1,5);
  await say("wordsdone",{face:"happy"});
  energyLab();
}

/* ================= 2 · energy lab ================= */
async function energyLab(){
  show(`<h2>Energy lab</h2><div class="patient"><span class="e">🔋</span><div>Living things <b>store energy</b> in the substances that make up their bodies.</div></div>`,2);
  await say("store",{face:"normal"});
  show(`<h2>Draw the arrow</h2>${CHAIN_HTML(["lettuce","rabbit","fox"],{tap:true})}<p class="taphint">👆 Tap the lettuce, then the animal that eats it.</p>`,2);
  await say("chain",{face:"normal"});say("arrow_q",{face:"normal"});
  let picked=null,mis=0;
  await new Promise(done=>card.querySelectorAll(".fnode").forEach(b=>b.onclick=async()=>{ac();const k=b.dataset.k;
    if(!picked){if(k==="lettuce"){picked=k;b.classList.add("sel");SFX.tap();}else{mis++;b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake");SFX.oops();await say("arrow_wrong",{face:"oops"});}}
    else if(k==="rabbit"){b.classList.add("sel");card.querySelector('.arr[data-i="1"]').classList.add("on");SFX.sparkle();done();}
    else if(k!=="lettuce"){mis++;b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake");SFX.oops();await say("arrow_wrong",{face:"oops"});}}));
  $(".taphint").remove();
  await say("arrow_ans",{face:"happy"});rec("Energy lab","the arrow goes from the lettuce to the rabbit",mis===0,null);
  card.querySelector('.arr[data-i="2"]').classList.add("on");
  show(`<h2>The trick</h2>${CHAIN_HTML(["lettuce","rabbit","fox"])}<div class="move chant small">Arrows point to the <b>eater</b>.<br><small>→ means “is eaten by”</small></div>`,2);
  card.querySelectorAll(".arr").forEach(a=>a.classList.add("on"));
  await say("trick_arrow",{face:"happy"});await say("eaten_by",{face:"normal"});
  show(`<h2>Respiration</h2><div class="patient small"><span class="e">🫁</span><div>Respiration releases energy from food.</div></div><div id="opts"></div>`,2);
  await say("resp",{face:"normal"});
  let first=await choose(shuffle([{t:"To release energy, so they can move",e:"⚡",ok:1,keys:["energy","release","move"]},{t:"To make poison",e:"☠️",keys:["poison"]},{t:"To grow fur",e:"🧥",keys:["fur"]}]),{ask:["resp_q"]});
  await say("resp_ans",{face:"happy"});rec("Energy lab","organisms respire to release energy",first,null);
  show(`<h2>Where does the energy go?</h2>${ENERGY_HTML()}<p class="muted">Tap the <b>three</b> ways the rabbit loses energy.</p><div id="opts"></div>`,2);
  let lost=0;const drain=()=>{lost++;$("#efill").style.width=(100-lost*28)+"%";};
  const ok=await pickMany(shuffle([{t:"Moving",e:"🏃",ok:1,keys:["moving","move","hop","run"]},{t:"Keeping warm",e:"🌡",ok:1,keys:["warm","heat"]},{t:"Waste",e:"💩",ok:1,keys:["waste","poo"]},{t:"Growing a hat",e:"🎩",keys:["hat"],no:async()=>{await say("leak_wrong",{face:"oops"});}}]),{ask:["fox_q"]});
  for(const [id,lab] of [["leak_move","moving"],["leak_warm","keeping warm"],["leak_waste","waste"]]){drain();$("#elab").textContent="lost: "+lab;await say(id,{face:"normal"});}
  $("#elab").textContent="only this much passes to the fox";await say("leak_left",{face:"normal"});rec("Energy lab","energy is lost: moving, keeping warm, waste",ok,null);
  show(`<h2>The trick</h2><div class="move chant small">Energy <b>leaks</b> at every link.<br><small>moving · keeping warm · waste</small></div>`,2);
  await say("trick_leak",{face:"happy"});
  await Guest.say("Energy leaks at every link… I need a sit down.",{sfx:"fog",pose:"tired",ms:3200});
  await watch("media/clip_energy.mp4","Energy in a food chain, from the 7De video");
  await say("energy_done",{face:"happy"});
  pyrLab();
}

/* ================= 3 · pyramid lab ================= */
async function pyrLab(){
  show(`<h2>Pyramid lab</h2><div class="patient"><span class="e">🥬🥬🥬🥬 → 🐇🐇 → 🦊</span><div>Energy is lost at each stage, so there are usually <b>fewer</b> organisms at each stage.</div></div>`,3);
  await say("fewer",{face:"normal"});await say("hundreds",{face:"normal"});
  const BARS=[{k:"lettuce",n:"lettuces",w:96,e:"🥬"},{k:"rabbit",n:"rabbits",w:56,e:"🐇"},{k:"fox",n:"foxes",w:20,e:"🦊"}];
  show(`<h2>Build a pyramid of numbers</h2><div class="pyr" id="pyr"></div><div class="row" id="pbars">${shuffle(BARS.slice()).map(b=>`<button class="pbar" data-k="${b.k}" style="width:${Math.max(b.w*2.4,90)}px">${b.e} ${b.n}</button>`).join("")}</div>`,3);
  say("pyr_q",{face:"normal"});
  let pos=0,mis=0;
  await new Promise(done=>card.querySelectorAll(".pbar").forEach(b=>b.onclick=async()=>{ac();if(b.classList.contains("used"))return;
    if(b.dataset.k===BARS[pos].k){const B=BARS[pos];b.classList.add("used");$("#pyr").insertAdjacentHTML("afterbegin",`<div class="pb" style="width:${B.w}%"><span>${B.e} ${B.n}</span><em class="lv" id="lv-${B.k}"></em></div>`);SFX.tap();pos++;if(pos===BARS.length)done();}
    else{mis++;b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake");SFX.oops();await say("pyr_wrong",{face:"oops"});}}));
  $("#pbars").remove();
  await say("pyr_ans",{face:"happy"});rec("Pyramid lab","pyramid of numbers: lettuces at the bottom",mis===0,null);
  const pyrHTML=$("#pyr").outerHTML;
  show(`<h2>Trophic levels</h2>${pyrHTML}<div id="sort"></div>`,3);
  await say("trophic",{face:"normal"});await say("levels_q",{face:"normal"});
  await sortCards([{id:"p",label:"producer",e:"🌱",small:"makes food",keys:["producer"]},{id:"c1",label:"primary consumer",e:"1️⃣",small:"eats the producer",keys:["primary","first"]},{id:"c2",label:"secondary consumer",e:"2️⃣",small:"eats the primary consumer",keys:["secondary","second"]}],
    [{n:"lettuce",e:"🥬",bin:"p"},{n:"rabbit",e:"🐇",bin:"c1"},{n:"fox",e:"🦊",bin:"c2"}],{act:"Pyramid lab",sum:C=>({p:"producer",c1:"primary consumer",c2:"secondary consumer"})[C.bin]});
  await say("levels_ans",{face:"happy"});
  show(`<h2>The trick</h2><div class="move chant small"><b>Pri</b>mary means <b>first</b>.<br><b>Sec</b>ondary means <b>second</b>.<br><small>(tertiary means third)</small></div>`,3);
  await say("trick_ps",{face:"happy"});
  show(`<h2>A field food chain</h2>${CHAIN_HTML(["grass","grasshopper","frog","snake"])}<div class="names"><span>🌾 100 000</span><span>🦗 500</span><span>🐸 5</span><span>🐍 1</span></div><div id="opts"></div>`,3);
  card.querySelectorAll(".arr").forEach(a=>a.classList.add("on"));
  await say("field",{face:"normal"});await say("field2",{face:"normal"});
  let first=await choose(shuffle([{t:"The grass snake",e:"🐍",ok:1,keys:["snake","grass snake"]},{t:"The frog",e:"🐸",keys:["frog"]},{t:"The grasshopper",e:"🦗",keys:["grasshopper"]}]),{ask:["top_q"]});
  await say("top_ans",{face:"happy"});await say("tertiary",{face:"normal"});rec("Pyramid lab","the top predator: the grass snake (tertiary consumer)",first,null);
  await Guest.say("Only ONE of me at the top? Well, I am special.",{sfx:"kek",pose:"proud",ms:3200});await say("perry_top",{face:"happy"});
  show(`<h2>A strange pyramid</h2><div class="pyr odd"><div class="pb" style="width:24%"><span>🐞 ladybirds</span></div><div class="pb" style="width:96%"><span>🐜 aphids</span></div><div class="pb" style="width:14%"><span>🌹</span></div></div><p class="center">One rose bush feeds <b>many</b> aphids.</p>`,3);
  await say("odd",{face:"think"});await say("rose",{face:"normal"});await say("rose2",{face:"normal"});await say("sizes",{face:"normal"});
  show(`<h2>Fleas on a rabbit</h2><div class="patient small"><span class="e">🐇 + 🐜🐜🐜🐜🐜</span><div>Lots of fleas live on one rabbit.</div></div><div id="opts"></div>`,3);
  first=await choose(shuffle([{t:"Many tiny fleas feed on one big rabbit",e:"🔍",ok:1,keys:["tiny","small","big","many"]},{t:"Fleas are bigger than rabbits",e:"🐘",keys:["bigger"]},{t:"Rabbits eat fleas",e:"🍽",keys:["eat"]}]),{ask:["flea_q"],wrong:"flea_wrong"});
  await say("flea_ans",{face:"happy"});rec("Pyramid lab","fleas: many tiny organisms on one big one",first,null);
  await say("pyr_done",{face:"happy"});
  brainBreak();
}

/* ================= 4 · brain break: energy workout ================= */
async function brainBreak(){
  show(`<h2>Brain break: energy workout</h2><div class="move" id="move">Stand up!</div><div class="row" id="bbrow"><button class="tbtn" id="skipBB">skip the brain break</button></div>`,4);
  let skipped=false;$("#skipBB").onclick=()=>{skipped=true;stopVoice();if(S.cancelHear)S.cancelHear();};
  await say("bb_intro",{face:"happy",pose:"wave"});
  const moves=[["bb_arrow","👉 Point like an arrow… now at your mouth!","wiggle",2200],["bb_jog","🏃 Jog on the spot!","dance",3000],["bb_pyramid","🔺 Make a pyramid with your hands.","happy",2200],
    ["bb_petrel","🕊 Arms out wide, like a giant petrel!","wiggle",2400],["bb_fingers","☝️ One finger: one worm. 🖐🖐 Ten fingers: one blackbird!","happy",2600],["bb_egg","🥚 Cup your hands like a nest. Gently!","breath",2800]];
  for(const [id,text,pose,ms] of moves){if(skipped)break;$("#move").textContent=text;
    await say(id,{face:"happy",pose});Celly.setPose(pose);await sleep(ms);Celly.setPose("idle");}
  if(!skipped){$("#move").textContent="🌬 Hands on your tummy. Breathe in… and out.";await say("bb_breathe",{face:"normal",pose:"breath"});await sleep(2000);}
  if(!skipped){$("#move").textContent="🙂 Sit down. Ready!";await say("bb_done",{face:"happy"});}
  Celly.setPose("idle");
  islandLab();
}

/* ================= 5 · island lab ================= */
async function islandLab(){
  show(`<h2>Pests and pesticides</h2><div class="names"><span>🐀 <b>pest</b>: causes problems for people</span><span>☠️ <b>pesticide</b>: a poison that kills pests</span></div><p class="center">But pesticides can kill other organisms too.</p>`,5);
  await say("pests",{face:"normal"});await say("kill_others",{face:"normal"});
  show(`<h2>Macquarie Island</h2><div class="patient"><span class="e">🏝🐧</span><div>Halfway between New Zealand and Antarctica. Found in 1810. Fishermen soon brought <b>cats, rats and rabbits</b>.</div></div>`,5);
  await say("macq",{face:"normal"});await say("macq2",{face:"normal"});
  show(`<h2>What did each one do?</h2><div id="sort"></div>`,5);
  await say("match_q",{face:"normal"});
  await sortCards([{id:"young",label:"ate young birds",e:"🐣",small:"",keys:["young","birds","chicks"]},{id:"eggs",label:"ate eggs",e:"🥚",small:"",keys:["eggs","egg"]},{id:"nests",label:"wrecked nests",e:"🪹",small:"",keys:["nests","nest","wrecked"]}],
    [{n:"cats",e:"🐈",bin:"young",line:"mt_cat"},{n:"rats",e:"🐀",bin:"eggs",line:"mt_rat"},{n:"rabbits",e:"🐇",bin:"nests",line:"mt_rabbit"}],{act:"Island lab",wrongLine:"island_wrong",sum:C=>({young:"ate young birds",eggs:"ate eggs",nests:"wrecked nests"})[C.bin]});
  await say("extinct",{face:"normal"});
  show(`<h2>2000: no more cats</h2><div class="patient small"><span class="e">🐈❌</span><div>Scientists removed the last cat. What happened to the rats and rabbits?</div></div><div id="opts"></div>`,5);
  await say("cat_gone",{face:"normal"});
  let first=await choose(shuffle([{t:"Their populations went up",e:"📈",ok:1,keys:["up","more","increase"]},{t:"Their populations went down",e:"📉",keys:["down","fewer"]},{t:"They left the island",e:"⛵",keys:["left","swam"]}]),{ask:["cat_q"],wrong:"island_wrong"});
  await say("cat_ans",{face:"happy"});rec("Island lab","no cats: more rats and rabbits",first,null);
  show(`<h2>Poison, then a virus</h2><div class="names"><span>2010 ☠️ poison: killed birds too, like giant petrels</span><span>🦠 a virus killed most rabbits</span><span>✅ now clear of pests</span></div>`,5);
  await say("poison",{face:"normal"});await Guest.say("Giant petrels have bigger wings. But I'm faster!",{ms:3000});await say("virus",{face:"normal"});
  show(`<h2>The birds today?</h2><div id="opts"></div>`,5);
  first=await choose(shuffle([{t:"Their numbers have gone up",e:"📈",ok:1,keys:["up","more","increase"]},{t:"They are all extinct",e:"❌",keys:["extinct"]},{t:"Nothing changed",e:"⏸",keys:["nothing"]}]),{ask:["birds_q"],wrong:"island_wrong"});
  await say("birds_ans",{face:"happy"});rec("Island lab","the birds have come back",first,null);
  poisonLab();
}

/* ================= 6 · poison lab ================= */
async function poisonLab(){
  show(`<h2>Poison lab</h2><div class="names"><span>⏳ <b>persistent</b>: not broken down in nature</span><span>☠️ <b>DDT</b>: a persistent pesticide, used in the 1950s and 60s</span></div>`,6);
  await say("persist",{face:"normal"});await say("ddt",{face:"normal"});await say("ddt2",{face:"normal"});
  await watch("media/clip_ddt.mp4","Poison in a food chain, from the 7De video");
  show(`<h2>The dot game</h2>${CHAIN_HTML(["worm","blackbird","falcon"])}<div class="dots"><div class="dbox" id="d-worm"></div><div class="dbox" id="d-bird"></div><div class="dbox" id="d-falc"></div></div><div class="row"><button class="big act" id="feed1">🪱 Feed 10 worms to the blackbird</button></div>`,6);
  card.querySelectorAll(".arr").forEach(a=>a.classList.add("on"));
  $("#d-worm").innerHTML=Array(10).fill('<span class="worm">🪱<i></i></span>').join("");
  await say("fchain",{face:"normal"});
  const f1=waitClick("#feed1");say("dots_q",{face:"normal"});await f1;$("#feed1").disabled=true;
  $("#d-worm").querySelectorAll(".worm").forEach((w,i)=>setTimeout(()=>{w.classList.add("gone");$("#d-bird").insertAdjacentHTML("beforeend","<i></i>");SFX.tap();},i*180));
  await sleep(2100);$("#d-bird").insertAdjacentHTML("afterbegin",'<b>🐦 10 dots</b>');
  await say("dots_ans",{face:"happy"});
  $("#feed1").outerHTML='<button class="big act" id="feed2">🐦 Feed the blackbirds to the falcon</button>';
  const f2=waitClick("#feed2");say("dots_q2",{face:"normal"});await f2;$("#feed2").disabled=true;
  for(let i=0;i<40;i++)setTimeout(()=>{$("#d-falc").insertAdjacentHTML("beforeend","<i></i>");if(i%8===0)SFX.tap();},i*50);
  await sleep(2200);$("#d-falc").insertAdjacentHTML("afterbegin",'<b>🦅 lots of dots!</b>');
  Guest.pose("fogged",2400);SFX.fog();
  await say("dots_ans2",{face:"surprised"});await say("conc",{face:"normal"});rec("Poison lab","the dot game: poison builds up along the chain",true,null);
  show(`<h2>The trick</h2><div class="move chant">☠️ Poison <b>piles up</b> at the <b>top</b>.</div>`,6);
  await say("trick_pile",{face:"happy"});await say("blackbird_ok",{face:"normal"});await say("apex",{face:"normal"});
  show(`<h2>Solve the case</h2><div class="patient"><span class="e">🕵️</span><div>Why did the falcons' eggs break?</div></div><div id="opts"></div>`,6);
  let first=await choose(shuffle([{t:"DDT made the eggshells weak",e:"🥚",ok:1,keys:["ddt","weak","shells","poison"]},{t:"The nests were too high",e:"🏔",keys:["high","nests"]},{t:"The chicks were too heavy",e:"🐥",keys:["heavy","chicks"]}]),{ask:["case_q"],wrong:"case_wrong"});
  confetti(undefined,undefined,80);SFX.chime();
  await say("case_ans",{face:"happy",pose:"dance"});Celly.setPose("idle");rec("Poison lab","DDT made the falcons' eggshells weak",first,null);
  Guest.pose("fogged",2000);SFX.fog();await Guest.say("So THAT'S what happened to my great-great-grandparents.",{sfx:null,pose:null,ms:3400});
  await say("banned",{face:"happy"});await Guest.say("Banned? Hooray!",{sfx:"dive",pose:"dive",ms:2400});await say("careful",{face:"normal"});
  show(`<h2>Poisoning the beetles</h2><div class="patient small"><span class="e">🪲🌳</span><div>In the Canada food web, beetles kill aspen trees. What if we poisoned the beetles?</div></div><div id="opts"></div>`,6);
  first=await choose(shuffle([{t:"The poison might kill other species too",e:"☠️",ok:1,keys:["other","species","too"]},{t:"Only the beetles would die",e:"🪲",keys:["only"]},{t:"The trees would die",e:"🥀",keys:["trees"]}]),{ask:["beetle_q"]});
  await say("beetle_ans",{face:"happy"});rec("Poison lab","poisoning beetles can kill other species too",first,null);
  show(`<h2>The thrushes</h2><div class="patient small"><span class="e">🐦 ← 🪲</span><div>Thrushes eat the beetles.</div></div><div id="opts"></div>`,6);
  first=await choose(shuffle([{t:"Fewer thrushes: less food",e:"📉",ok:1,keys:["fewer","less","down"]},{t:"More thrushes",e:"📈",keys:["more","up"]},{t:"The thrushes turn into beetles",e:"🔄",keys:["turn"]}]),{ask:["thrush_q"],wrong:"thrush_wrong"});
  await say("thrush_ans",{face:"happy"});rec("Poison lab","poisoned beetles: fewer thrushes, more aspen",first,null);
  await say("perry_safe",{face:"happy"});await say("poison_done",{face:"happy"});
  detective();
}

/* ================= 7 · garden detective ================= */
async function detective(){
  const G=["lettuce","caterpillar","sparrow","sparrowhawk"];
  const opts=()=>G.map(k=>({t:k[0].toUpperCase()+k.slice(1),e:ICON[k],keys:[k]}));
  show(`<h2>Garden detective</h2>${CHAIN_HTML(G)}<div id="opts"></div>`,7);card.querySelectorAll(".arr").forEach(a=>a.classList.add("on"));
  await say("det_intro",{face:"happy"});
  const Q=[{q:"det1",a:"det1_ans",ok:"lettuce",item:"the producer: lettuce"},{q:"det2",a:"det2_ans",ok:"caterpillar",item:"the primary consumer: caterpillar"},{q:"bonus",a:"bonus_ans",ok:"sparrowhawk",item:"the most DDT: sparrowhawk"}];
  for(let i=0;i<Q.length;i++){const C=Q[i];
    show(`<h2>${i<2?`Number ${i+1}`:"Bonus!"}</h2>${CHAIN_HTML(G)}<div id="opts"></div>`,7);card.querySelectorAll(".arr").forEach(a=>a.classList.add("on"));
    const first=await choose(opts().map(o=>({...o,ok:o.keys[0]===C.ok?1:0})),{ask:[C.q],wrong:"det_wrong"});
    await say(C.a,{face:"happy"});rec("Garden detective",C.item,first,null);}
  confetti(undefined,undefined,60);
  teach();
}

/* ================= 8 · teach Celly ================= */
const MUDDLE=[
  {m:"m1",f:"m1_fix",item:"energy leaks at every link",fix:"No! Energy leaks at every link."},
  {m:"m2",f:"m2_fix",item:"arrows point to the eater",fix:"No! Arrows point to the eater."},
  {m:"m3",f:"m3_fix",item:"producers go at the bottom of the pyramid",fix:"No! Producers go at the bottom."},
  {m:"m4",f:"m4_fix",item:"persistent poisons last a long time",fix:"No! Persistent poisons last a long time."},
  {m:"m5",f:"m5_fix",item:"poison piles up at the top",fix:"No! The falcon gets the most."}];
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
const CERT_T="Food Chain Detective",CERT_CASE="solved the case of the breaking eggs.",CERT_UNIT="7D Ecosystems · 7De Transfers in food chains";
async function finish(){
  const total=S.results.length,first=S.results.filter(r=>r.first).length;
  const again=[...new Set(S.results.filter(r=>!r.first||r.said===false).map(r=>r.item))];
  const acts=[...new Set(S.results.map(r=>r.act))];
  const rows=acts.map(a=>`<tr><th>${a}</th><td>${S.results.filter(r=>r.act===a).map(r=>`<div>${r.item} ${r.first&&r.said!==false?'<span class="tag ok">secure</span>':'<span class="tag help">needs another go</span>'}</div>`).join("")}</td></tr>`).join("");
  const date=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
  show(`<div class="cert" id="cert"><div class="t">Celly School certificate</div><h1>${CERT_T}</h1>
   <p>This is to say that</p><div class="n" id="certName">a brilliant detective</div>
   <p>${CERT_CASE}<br>${CERT_UNIT} · ${date}</p>
   <div class="badge7d">🏅 7D Ecosystems complete</div>
   <label class="muted" for="nameIn">Your name (a grown-up can help):</label><input id="nameIn" autocomplete="off" maxlength="30">
   <div class="row"><button class="big" id="saveCert">Save my certificate</button></div></div>
   <div class="move rule">✏️ Home mission, with a grown-up: draw a food chain that ends with you (grass → cow → you). Check every arrow points to the eater. Never touch garden sprays or pest poisons, and wash your hands before you eat.</div>
   <details class="note"><summary>For the grown-up: how it went</summary>
   <p>${first} of ${total} right first time. “Needs another go” means your child got there with help, or Celly couldn't hear the word clearly. It is not a mark.
   ${again.length?`Practise these next, with the 7De workbook pages: <b>${again.join(", ")}</b>.`:"Everything looks secure. Next: the 7D revision video."}</p>
   <div class="tablebox"><table>${rows}</table></div></details>
   <div class="row"><button class="big plain" id="restart">Play again</button></div>`,9);
  $("#nameIn").oninput=e=>{$("#certName").textContent=e.target.value.trim()||"a brilliant detective";};
  $("#saveCert").onclick=saveCert;$("#restart").onclick=()=>location.reload();
  Celly.face("happy");Celly.setPose("dance");SFX.chime();confetti(undefined,undefined,120);setTimeout(()=>{SFX.sparkle();confetti(undefined,undefined,80);},700);Guest.bud();
  await say("case_solved",{face:"happy",pose:"dance"});await say("case_solved2",{face:"normal"});
  await say("bigideas1",{face:"normal"});await say("bigideas2",{face:"normal"});await say("bigideas3",{face:"normal"});
  await say("home",{face:"happy"});await say("home2",{face:"normal"});await say("home3",{face:"normal"});
  await Guest.say("Bye! Whoosh!",{sfx:"dive",pose:"dive",ms:2400});
  await say("perry_bye",{face:"happy"});
  await say("cert",{face:"happy"});await say("badge",{face:"happy",pose:"dance"});await say("proud",{face:"happy"});await say("next",{face:"happy",pose:"wave"});Celly.setPose("idle");Mic.stop();
}
function saveCert(){
  const W=1400,H=990,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");
  g.fillStyle="#FAF6E9";g.fillRect(0,0,W,H);g.strokeStyle="#81A63C";g.lineWidth=16;g.strokeRect(30,30,W-60,H-60);g.lineWidth=4;g.strokeRect(58,58,W-116,H-116);
  const F='"Lexend", "Segoe UI", Arial, sans-serif';g.fillStyle="#1F2A44";g.textAlign="center";
  g.font=`600 30px ${F}`;g.fillText("CELLY SCHOOL CERTIFICATE",W/2,150);g.font=`600 80px ${F}`;g.fillText(CERT_T,W/2,260);
  g.font=`400 34px ${F}`;g.fillText("This is to say that",W/2,340);g.font=`600 64px ${F}`;g.fillText($("#certName").textContent,W/2,430);
  g.font=`400 34px ${F}`;g.fillText(CERT_CASE,W/2,500);g.fillStyle="#56607A";g.font=`400 28px ${F}`;g.fillText(CERT_UNIT+" · "+new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),W/2,556);
  g.fillStyle="#81A63C";g.font=`600 30px ${F}`;g.fillText("🏅 7D Ecosystems complete",W/2,880);
  g.fillStyle="#56607A";g.font=`400 26px ${F}`;g.fillText("www.cellyschool.com",W/2,H-80);
  const name="Celly School certificate - "+CERT_T+".png";
  const save=()=>{const a=document.createElement("a");a.download=name;a.href=c.toDataURL("image/png");document.body.appendChild(a);a.click();a.remove();};
  const toImg=(svgEl,x,y,w,h,next)=>{if(!svgEl){next();return;}const s=new XMLSerializer().serializeToString(svgEl).replace(/class="rig[^"]*"/,'class="rig"');
    const img=new Image();img.onload=()=>{g.drawImage(img,x,y,w,h);next();};img.onerror=next;img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s.includes("xmlns=")?s:s.replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"'));};
  toImg(rig,W/2-250,590,240,240,()=>toImg(Guest.el(),W/2+30,590,210,240,save));
}

/* ================= go ================= */
const STEPS=[start,words,energyLab,pyrLab,brainBreak,islandLab,poisonLab,detective,teach,finish];
try{const pr=JSON.parse(sessionStorage.getItem("cs7de_prefs")||"null");if(pr){S.mode=(pr.mode==="tap"||!SR)?"tap":"talk";if(pr.mute)$("#muteBtn").click();}}catch(e){}
setMode(S.mode);
const R0=+(new URLSearchParams(location.search).get("room")||0);
if(R0>0&&R0<STEPS.length){trail(R0);
  show(`<h2>${TRAIL[R0]}</h2><p>Ready when you are.</p><div class="row"><button class="big go" id="go">Go to ${TRAIL[R0]}</button></div>`,R0);
  $("#say").textContent="Let's go to "+TRAIL[R0]+"!";
  $("#go").onclick=()=>{ac();loadSprite();S.started=true;if(canHear())Mic.start();Guest.show();STEPS[R0]();};
}else{trail(0);start();}

