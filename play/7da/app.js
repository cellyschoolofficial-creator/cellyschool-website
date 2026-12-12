/* Talk to Celly · 7Da Variation · "The Case of the Animal Hiding in Plain Sight" — Celly School
   Story: Celly is an explorer and a detective. Ringerl lived in a zoo with olingos, but never had babies with them. */
"use strict";
const $=s=>document.querySelector(s);
const card=$("#card");
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const S={mode:SR?"talk":"tap",mute:false,results:[],last:[],speaking:false,praise:0,token:0};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function rec(act,item,first,said){S.results.push({act,item,first,said});try{sessionStorage.setItem("cs7da_res",JSON.stringify(S.results));}catch(e){}}
try{const r=JSON.parse(sessionStorage.getItem("cs7da_res")||"[]");if(new URLSearchParams(location.search).get("room"))S.results=r;else sessionStorage.removeItem("cs7da_res");}catch(e){}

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
const TRAIL=["The zoo mystery","Explorer camp","Build the words","Habitat lab","Sort the variation","Brain break","Species lab","Graph lab","Teach Celly","Certificate"];
function trail(n){S.room=n;$("#trail").innerHTML=`<button class="step nav" data-go="${n-1}" ${n<=0?"disabled":""} aria-label="Previous room">◀ back</button>`+
  TRAIL.map((t,i)=>`<button class="step ${i<n?"done":i===n?"now":""}" data-go="${i}" ${i===n?'aria-current="step"':""} title="Go to ${t}">${i<n?"✓ ":""}${t}</button>`).join("")+
  `<button class="step nav" data-go="${n+1}" ${n>=TRAIL.length-1?"disabled":""} aria-label="Next room">next ▶</button>`;}
/* jump to any room: reload the page at that room, so nothing from the old room keeps running */
function goRoom(i){i=Math.max(0,Math.min(TRAIL.length-1,i));if(i===S.room)return;
  try{sessionStorage.setItem("cs7da_prefs",JSON.stringify({mode:S.mode,mute:S.mute}));}catch(e){}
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
/* ================= Ringerl the olinguito (on screen only: text + synthesised animal sounds) ================= */
const RINGERL_SVG=`<svg class="rig guest ringerl idle" viewBox="0 0 300 330" role="img" aria-label="Ringerl, a small fluffy animal">
<ellipse cx="150" cy="318" rx="96" ry="9" fill="#1F2A44" opacity=".08"/>
<g class="whole">
 <g class="tail"><path d="M206,262 C268,262 292,214 276,168 C268,146 250,150 254,172 C262,206 244,236 204,238Z" fill="#B9773E" stroke="#2E3F6E" stroke-width="7" stroke-linejoin="round"/>
  <path d="M262,176 q8,14 2,30 M252,214 q14,-4 22,-16" stroke="#8A5428" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/></g>
 <path d="M150,124 C214,124 238,186 230,240 C224,288 190,306 150,306 C110,306 76,288 70,240 C62,186 86,124 150,124Z" fill="#C98A4B" stroke="#2E3F6E" stroke-width="8" stroke-linejoin="round"/>
 <ellipse cx="150" cy="248" rx="46" ry="44" fill="#E8C08A"/>
 <path d="M104,296 q-4,10 8,12 h20 q8,-4 4,-12 M196,296 q4,10 -8,12 h-20 q-8,-4 -4,-12" fill="#B9773E" stroke="#2E3F6E" stroke-width="6" stroke-linejoin="round"/>
 <g class="head">
  <circle cx="84" cy="64" r="30" fill="#C98A4B" stroke="#2E3F6E" stroke-width="7"/><circle cx="84" cy="64" r="15" fill="#E8A9A0"/>
  <circle cx="216" cy="64" r="30" fill="#C98A4B" stroke="#2E3F6E" stroke-width="7"/><circle cx="216" cy="64" r="15" fill="#E8A9A0"/>
  <ellipse cx="150" cy="104" rx="82" ry="70" fill="#C98A4B" stroke="#2E3F6E" stroke-width="8"/>
  <path d="M96,86 q10,-34 46,-42" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".35"/>
  <ellipse cx="150" cy="130" rx="40" ry="30" fill="#E8C08A"/>
  <g class="eyes"><ellipse cx="116" cy="100" rx="18" ry="20" fill="#fff" stroke="#2E3F6E" stroke-width="6"/><circle cx="119" cy="104" r="11" fill="#1F2A44"/><circle cx="123" cy="99" r="4" fill="#fff"/>
   <ellipse cx="184" cy="100" rx="18" ry="20" fill="#fff" stroke="#2E3F6E" stroke-width="6"/><circle cx="187" cy="104" r="11" fill="#1F2A44"/><circle cx="191" cy="99" r="4" fill="#fff"/></g>
  <ellipse cx="150" cy="124" rx="11" ry="8" fill="#2E3F6E"/>
  <path class="rmouth" d="M138,138 q12,10 24,0" stroke="#2E3F6E" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="98" cy="134" rx="11" ry="7" fill="#F27BA0" opacity=".55"/><ellipse cx="202" cy="134" rx="11" ry="7" fill="#F27BA0" opacity=".55"/>
 </g>
</g></svg>`;
/* an olingo: almost the same, a longer face, smaller ears, greyer fur (the clue: very little variation) */
const OLINGO_SVG=`<svg viewBox="0 0 300 330" role="img" aria-label="An olingo: it looks almost the same as Ringerl">
<g><path d="M206,262 C278,270 300,200 280,150 C272,130 252,136 258,158 C268,198 246,238 204,238Z" fill="#A98A63" stroke="#2E3F6E" stroke-width="7" stroke-linejoin="round"/>
 <path d="M150,130 C210,130 234,190 228,242 C222,288 190,306 150,306 C110,306 78,288 72,242 C66,190 90,130 150,130Z" fill="#B49770" stroke="#2E3F6E" stroke-width="8" stroke-linejoin="round"/>
 <ellipse cx="150" cy="250" rx="44" ry="42" fill="#DCC6A0"/>
 <circle cx="98" cy="62" r="20" fill="#B49770" stroke="#2E3F6E" stroke-width="7"/><circle cx="202" cy="62" r="20" fill="#B49770" stroke="#2E3F6E" stroke-width="7"/>
 <path d="M76,104 C76,56 224,56 224,104 C224,140 190,170 150,176 C110,170 76,140 76,104Z" fill="#B49770" stroke="#2E3F6E" stroke-width="8"/>
 <ellipse cx="150" cy="142" rx="30" ry="28" fill="#DCC6A0"/>
 <ellipse cx="118" cy="98" rx="16" ry="18" fill="#fff" stroke="#2E3F6E" stroke-width="6"/><circle cx="120" cy="102" r="10" fill="#1F2A44"/>
 <ellipse cx="182" cy="98" rx="16" ry="18" fill="#fff" stroke="#2E3F6E" stroke-width="6"/><circle cx="184" cy="102" r="10" fill="#1F2A44"/>
 <ellipse cx="150" cy="136" rx="10" ry="7" fill="#2E3F6E"/><path d="M140,152 q10,8 20,0" stroke="#2E3F6E" stroke-width="5" fill="none" stroke-linecap="round"/></g></svg>`;
const Guest={kind:null,t:0,
  show(){this.kind="ringerl";$("#guestArt").innerHTML=RINGERL_SVG;$("#actors").classList.add("withGuest");this.pose("popin",800);},
  hide(){this.kind=null;$("#actors").classList.remove("withGuest");$("#gsay").classList.remove("on");},
  el(){return $("#guestArt svg");},
  /* puzzled (head tilt), happy (bounce), roll (rolls over), wobble, popin */
  pose(p,ms){const g=this.el();if(!g)return;g.classList.remove("idle","puzzled","happy","roll","wobble","popin");void g.getBoundingClientRect();g.classList.add(p);
    if(ms)setTimeout(()=>{const x=this.el();if(x&&x.classList.contains(p)){x.classList.remove(p);x.classList.add("idle");}},ms);},
  say(text,{sfx="chitter",ms=3200,pose="wobble"}={}){if(!this.kind)return Promise.resolve();const b=$("#gsay");b.textContent=text;b.classList.add("on");clearTimeout(this.t);this.t=setTimeout(()=>b.classList.remove("on"),ms);
    if(sfx&&SFX[sfx])SFX[sfx]();if(pose)this.pose(pose,pose==="roll"?1600:pose==="happy"?2000:900);return sleep(Math.min(ms,1400));}
};
/* small-animal sounds, synthesised */
function slide(f0,f1,dur,{type="sine",g=.12,t0=0}={}){const c=ac();if(!c)return;const t=c.currentTime+t0,o=c.createOscillator(),gn=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(g,t+.02);gn.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(gn).connect(c.destination);o.start(t);o.stop(t+dur+.05);}
Object.assign(SFX,{
  chitter(){[0,.09,.18,.27].forEach((t,i)=>slide(1500+i*120,1100,.07,{type:"triangle",g:.07,t0:t}));},
  squeak(){slide(900,1500,.12,{type:"triangle",g:.1});slide(1400,1000,.1,{type:"triangle",g:.07,t0:.13});},
  trill(){for(let i=0;i<8;i++)slide(1200+(i%2)*300,1300+(i%2)*300,.06,{type:"sine",g:.08,t0:i*.06});slide(1200,2000,.25,{type:"sine",g:.08,t0:.5});},
  whirr(){noise(0,1.1,{f0:300,f1:1200,q:1.2,g:.08,attack:.2});slide(180,520,1.1,{type:"sawtooth",g:.025});},
  plop(){slide(500,180,.18,{type:"sine",g:.14});}
});

/* ================= pictures (inline SVG, the same pastel style) ================= */
function tapBox(svg,small=false){return `<div class="labbox tapzone${small?" small":""}">${svg}</div>`;}
const T=`font-family="Lexend,Arial" fill="#2E3F6E"`;
/* dolphin and tuna, side by side; tap a fin (both), the blowhole (dolphin only) or the gills (tuna only) */
const SEA_SVG=`<svg viewBox="0 0 420 250" role="img" aria-label="A dolphin and a tuna. Both have fins. The dolphin has a blowhole. The tuna has gills.">
 <rect x="4" y="4" width="412" height="242" rx="26" fill="#DDEFF8" stroke="#BFDDEB" stroke-width="3"/>
 <text x="98" y="34" ${T} font-size="18" text-anchor="middle">dolphin</text><text x="312" y="34" ${T} font-size="18" text-anchor="middle">tuna</text>
 <g><path d="M24,120 C40,80 120,66 176,96 C190,104 196,118 186,124 C150,146 70,150 24,120Z" fill="#8FA7C4" stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"/>
  <circle cx="160" cy="106" r="5" fill="#1F2A44"/><path d="M176,116 q10,4 16,2" stroke="#2E3F6E" stroke-width="4" fill="none"/>
  <g class="hit" data-part="fin"><path d="M96,82 C100,58 118,50 126,52 C118,64 116,76 120,88Z" fill="#7C93B2" stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"/>
   <path d="M30,118 C12,104 4,96 8,90 C18,96 26,104 34,108 C24,122 16,138 6,146 C12,148 26,134 34,126Z" fill="#7C93B2" stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"/>
   <path d="M104,136 C98,156 90,166 82,170 C96,170 112,156 118,140Z" fill="#7C93B2" stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"/></g>
  <g class="hit" data-part="blowhole"><circle cx="132" cy="86" r="16" fill="transparent"/><ellipse cx="132" cy="84" rx="7" ry="4" fill="#1F2A44"/><path d="M132,76 q-6,-14 -2,-26 M132,76 q6,-14 2,-26" stroke="#6FA8DC" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>
 <g><path d="M226,128 C244,92 328,86 380,112 C394,120 396,134 380,142 C330,166 252,164 226,128Z" fill="#C9D4E2" stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"/>
  <path d="M236,124 C270,112 330,108 384,124" stroke="#6E86A6" stroke-width="10" fill="none" opacity=".45"/>
  <circle cx="364" cy="120" r="5" fill="#1F2A44"/>
  <g class="hit" data-part="gills"><path d="M346,104 q-10,22 0,42" stroke="#C0506A" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M336,108 q-8,18 0,34" stroke="#C0506A" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="326" y="98" width="30" height="54" fill="transparent"/></g>
  <g class="hit" data-part="fin"><path d="M300,98 C304,74 318,66 326,68 C318,80 316,92 318,100Z" fill="#AFBDD0" stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"/>
   <path d="M230,126 C212,108 206,96 210,92 C222,104 228,112 236,118 C226,134 216,148 208,158 C216,160 228,146 236,136Z" fill="#AFBDD0" stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"/>
   <path d="M300,150 C296,168 288,178 280,182 C294,182 308,168 312,152Z" fill="#AFBDD0" stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"/></g></g>
 <text x="210" y="226" ${T} font-size="15" text-anchor="middle" opacity=".7">two animals in the sea habitat</text>
</svg>`;
/* three zebras of one species: different stripe patterns, one smaller */
function zebra(x,y,s,stripes){const leg=lx=>`<rect x="${lx}" y="58" width="11" height="50" rx="5" fill="#fff" stroke="#2E3F6E" stroke-width="4"/><rect x="${lx}" y="98" width="11" height="10" rx="3" fill="#1F2A44"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})">
 <path d="M14,40 q-14,6 -10,26" stroke="#2E3F6E" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M4,64 l-4,8 l8,-2Z" fill="#1F2A44"/>
 ${leg(22)}${leg(38)}${leg(88)}${leg(104)}
 <ellipse cx="66" cy="46" rx="56" ry="24" fill="#fff" stroke="#2E3F6E" stroke-width="5"/>
 <path d="M104,36 L124,6 L146,16 L126,50Z" fill="#fff" stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"/>
 <path d="M130,6 C146,2 160,14 156,28 C154,34 144,34 138,30Z" fill="#fff" stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"/>
 <path d="M106,30 L124,2" stroke="#1F2A44" stroke-width="8" stroke-linecap="round"/>
 <path d="M132,6 l-2,-10 M140,4 l2,-10" stroke="#2E3F6E" stroke-width="4" stroke-linecap="round"/>
 <circle cx="144" cy="16" r="3" fill="#1F2A44"/>
 ${stripes.map(d=>`<path d="${d}" stroke="#1F2A44" stroke-width="6" fill="none" stroke-linecap="round"/>`).join("")}</g>`;}
const ZEBRAS_SVG=`<svg viewBox="0 0 420 170" role="img" aria-label="Three zebras with different stripe patterns. One is smaller.">
 <rect x="4" y="4" width="412" height="162" rx="22" fill="#F7E7B9" stroke="#E8D49A" stroke-width="3"/>
 ${zebra(12,30,.8,["M30,28 v34","M48,24 q4,18 0,40","M66,22 v46","M84,24 q-6,18 0,40","M102,30 v30"])}
 ${zebra(150,58,.58,["M26,32 l8,30","M46,24 l-6,42","M66,22 l10,44","M86,24 l-10,42","M104,32 l6,26"])}
 ${zebra(262,26,.85,["M28,28 q12,16 2,36","M52,22 q-12,20 2,44","M76,22 q12,20 0,46","M98,28 v32"])}
</svg>`;
/* the hybrid machine: a funnel and a hatch */
const MACHINE_SVG=`<svg viewBox="0 0 300 190" role="img" aria-label="The hybrid machine">
 <path d="M60,16 h180 l-50,70 h-80Z" fill="#E9E1F5" stroke="#2E3F6E" stroke-width="5" stroke-linejoin="round"/>
 <rect x="90" y="86" width="120" height="70" rx="16" fill="#8E6CC9" stroke="#2E3F6E" stroke-width="5"/>
 <circle cx="122" cy="118" r="10" fill="#FBE7A1" stroke="#2E3F6E" stroke-width="4"/><circle cx="178" cy="118" r="10" fill="#F29E4C" stroke="#2E3F6E" stroke-width="4"/>
 <rect x="124" y="156" width="52" height="22" rx="6" fill="#2E3F6E"/>
 <g class="gears"><circle cx="150" cy="44" r="14" fill="none" stroke="#2E3F6E" stroke-width="5" stroke-dasharray="6 5"/></g>
</svg>`;
/* charts */
const AX=`stroke="#2E3F6E" stroke-width="4" stroke-linecap="round"`;
function frame(w,h,{xl="",yl=""}={}){return `<path d="M50,${h-40} H${w-14}" ${AX}/><path d="M50,${h-40} V14" ${AX}/>
 ${xl?`<text x="${(w+40)/2}" y="${h-8}" ${T} font-size="15" text-anchor="middle">${xl}</text>`:""}${yl?`<text x="16" y="${(h-40)/2+10}" ${T} font-size="15" text-anchor="middle" transform="rotate(-90 16 ${(h-40)/2+10})">${yl}</text>`:""}`;}
/* an empty chart: tap the x axis or the y axis */
const AXES_SVG=`<svg viewBox="0 0 360 260" role="img" aria-label="An empty chart with a horizontal x axis and a vertical y axis">
 <rect x="2" y="2" width="356" height="256" rx="18" fill="#FFFDF6" stroke="#E6DFC9" stroke-width="3"/>
 <g class="hit" data-part="x"><rect x="44" y="200" width="300" height="34" fill="transparent"/><path d="M60,214 H330" stroke="#2E3F6E" stroke-width="6" stroke-linecap="round"/><path d="M320,206 l12,8 l-12,8" stroke="#2E3F6E" stroke-width="5" fill="none" stroke-linejoin="round"/><text x="196" y="246" ${T} font-size="17" text-anchor="middle">x axis (across)</text></g>
 <g class="hit" data-part="y"><rect x="30" y="20" width="44" height="194" fill="transparent"/><path d="M60,214 V30" stroke="#2E3F6E" stroke-width="6" stroke-linecap="round"/><path d="M52,40 l8,-12 l8,12" stroke="#2E3F6E" stroke-width="5" fill="none" stroke-linejoin="round"/><text x="26" y="124" ${T} font-size="17" text-anchor="middle" transform="rotate(-90 26 124)">y axis (up)</text></g>
</svg>`;
/* the book's chart A, with bars the child grows (each tap adds 5) */
function barsSvg(a,b){const y=v=>210-v*4;return `<svg viewBox="0 0 360 260" role="img" aria-label="Bar chart: how tongue-rolling ability varies in Year 7">
 <rect x="2" y="2" width="356" height="256" rx="18" fill="#FFFDF6" stroke="#E6DFC9" stroke-width="3"/>
 ${[0,10,20,30,40,45].map(v=>v%10?"":`<path d="M56,${y(v)} H340" stroke="#E6DFC9" stroke-width="2"/><text x="50" y="${y(v)+5}" ${T} font-size="13" text-anchor="end">${v}</text>`).join("")}
 <path d="M60,210 H340" ${AX}/><path d="M60,210 V20" ${AX}/>
 <rect x="100" y="${y(a)}" width="80" height="${a*4}" fill="#B5D27E" stroke="#2E3F6E" stroke-width="3"/><rect x="230" y="${y(b)}" width="80" height="${b*4}" fill="#B5D27E" stroke="#2E3F6E" stroke-width="3"/>
 <text x="140" y="230" ${T} font-size="14" text-anchor="middle">can roll</text><text x="270" y="230" ${T} font-size="14" text-anchor="middle">cannot roll</text>
 <text x="200" y="250" ${T} font-size="13" text-anchor="middle">tongue-rolling ability</text>
 <text x="16" y="116" ${T} font-size="13" text-anchor="middle" transform="rotate(-90 16 116)">number of students</text></svg>`;}
/* small bar charts: bell shape, steady climb, flat */
function mini(vals,{gaps=false,label=""}={}){const w=150,h=110,n=vals.length,bw=gaps?(100/n)*.6:100/n;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><path d="M24,94 H140 M24,94 V10" stroke="#2E3F6E" stroke-width="3" stroke-linecap="round"/>
  ${vals.map((v,i)=>{const x=28+i*(108/n)+(gaps?(108/n-bw)/2:0);return `<rect x="${x.toFixed(1)}" y="${94-v}" width="${(gaps?bw:108/n).toFixed(1)}" height="${v}" fill="#B5D27E" stroke="#2E3F6E" stroke-width="2"/>`;}).join("")}</svg>`;}
/* scatter graphs: crosses (and an optional line) */
function cross(x,y,c="#2E3F6E"){return `<path d="M${x-5},${y-5} l10,10 M${x+5},${y-5} l-10,10" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;}
const PTS_LINK=[[34,82],[44,78],[52,70],[62,66],[70,58],[78,56],[88,46],[96,44],[106,34],[116,30]];
const PTS_NONE=[[34,40],[44,80],[54,30],[64,64],[74,84],[84,36],[94,58],[104,24],[112,72],[120,50]];
function scat(pts,line,label){return `<svg viewBox="0 0 150 110" role="img" aria-label="${label}"><path d="M24,94 H140 M24,94 V10" stroke="#2E3F6E" stroke-width="3" stroke-linecap="round"/>
 ${line?`<path d="${line}" stroke="#E0455F" stroke-width="3" stroke-linecap="round"/>`:""}${pts.map(p=>cross(p[0]+4,p[1])).join("")}</svg>`;}
/* the plotting grid: leaf length across, leaf width up, 0 to 40 cm */
const GX=v=>60+v*7,GY=v=>230-v*5;
const PLOT_SVG=`<svg viewBox="0 0 360 280" role="img" aria-label="A grid: leaf length in centimetres across, leaf width in centimetres up, from 0 to 40" id="plot">
 <rect x="2" y="2" width="356" height="276" rx="18" fill="#FFFDF6" stroke="#E6DFC9" stroke-width="3"/>
 ${[0,5,10,15,20,25,30,35,40].map(v=>`<path d="M${GX(v)},${GY(0)} V${GY(40)}" stroke="#E6DFC9" stroke-width="${v%10?1:2}"/><path d="M${GX(0)},${GY(v)} H${GX(40)}" stroke="#E6DFC9" stroke-width="${v%10?1:2}"/>`).join("")}
 ${[0,10,20,30,40].map(v=>`<text x="${GX(v)}" y="${GY(0)+18}" ${T} font-size="13" text-anchor="middle">${v}</text><text x="${GX(0)-8}" y="${GY(v)+5}" ${T} font-size="13" text-anchor="end">${v}</text>`).join("")}
 <path d="M${GX(0)},${GY(0)} H${GX(40)} M${GX(0)},${GY(0)} V${GY(40)}" ${AX}/>
 <text x="${GX(20)}" y="270" ${T} font-size="14" text-anchor="middle">leaf length (cm)</text><text x="18" y="${GY(20)}" ${T} font-size="14" text-anchor="middle" transform="rotate(-90 18 ${GY(20)})">leaf width (cm)</text>
 <g id="marks"></g><rect id="plotHit" x="${GX(0)-10}" y="${GY(40)-10}" width="${GX(40)-GX(0)+20}" height="${GY(0)-GY(40)+20}" fill="transparent" style="cursor:crosshair"/>
</svg>`;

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
    await say(C.line,{face:"happy"});all+=wrong;
    rec(act,`${C.n}: ${sum?sum(C):C.bin}`,wrong===0,null);
  }return all;}

/* ================= 0 · the zoo mystery ================= */
function start(){
  trail(0);
  show(`<h1>The Case of the Animal Hiding in Plain Sight</h1><p>Celly is an explorer and a detective today. Her guest, Ringerl, lived in a zoo with some olingos, but something was odd. Talk to her, or tap. It goes with the 7Da Variation video.</p>
  <div class="row"><button class="big go" id="go">Open the lab</button></div>
  <details class="note"><summary>For the grown-up</summary><p>Use Chrome or Edge. When the browser asks for the microphone, choose “Allow while visiting the site”. It asks once.
  Your child's voice is turned into text by the browser (Google in Chrome, Microsoft in Edge). This page does not record or keep anything. It takes about 17 minutes, with a brain break in the middle. There is some gentle moving: stretching, crouching and galloping on the spot.</p></details>`,0);
  $("#say").textContent="Hello, detective! Press the button to open my Explorer's Lab.";
  Celly.pose("wave",1800);
  $("#go").onclick=async()=>{ac();loadSprite();S.started=true;if(canHear())Mic.start();
    show(`<h2>The Explorer's Lab</h2><p class="muted">🧭 Habitats, variation and species.</p>`,0);
    await say("hello",{face:"happy",pose:"talk wave"});
    show(`<h2>Long ago, in a zoo…</h2><div class="patient"><span class="e">🏛</span><div>A small, furry animal called <b>Ringerl</b> lived in a zoo.</div></div>`,0);
    await say("zoo",{face:"normal"});
    Guest.show();SFX.chitter();await sleep(500);
    await say("ringerl_in",{face:"happy"});
    await Guest.say("Hello! I'm an olingo!",{ms:2800});
    if(canHear()){
      show(`<h2>Mic check</h2><p>Say: <b>“Hello, Ringerl!”</b></p>${micRow()}`,0);
      let noMic=false;const skip=new Promise(r=>$("#noMic").onclick=()=>{noMic=true;stopVoice();if(S.cancelHear)S.cancelHear();r();});
      await say("miccheck");
      const got=noMic?{ok:false}:await Promise.race([hear(7000,a=>a[0].length>0),skip.then(()=>({ok:false}))]);
      if(got&&got.ok){SFX.sparkle();Guest.pose("happy",1600);await say("heardyou",{face:"happy"});}
      else await say("nohear",{face:"normal"});
    }else await say("tapmode",{face:"happy"});
    show(`<h2>A mystery</h2><div class="patient"><span class="e">🍼</span><div>The keepers waited for Ringerl to have babies with the <b>olingos</b>.<br>It <b>never</b> happened. Why not?</div></div>`,0);
    await say("mystery",{face:"think"});await say("mystery2",{face:"think"});
    await Guest.say("Why is everyone looking at me?",{pose:"puzzled",ms:3000});
    await say("case",{face:"happy"});
    show(`<h2>Today's big question</h2><div class="move">❓ What is <b>variation</b>?</div>`,0);
    await say("bigq",{face:"think"});await say("explore",{face:"happy",pose:"wave"});
    rec("The zoo mystery","the mystery: Ringerl never had babies with the olingos",true,null);
    camp();};
}

/* ================= 1 · explorer camp ================= */
async function camp(){
  show(`<h2>Explorer camp</h2><div class="patient"><span class="e">🧭</span><div>Explorers travel to wild places, to find out what lives there.</div></div>`,1);
  await say("explorers",{face:"normal"});
  show(`<h2>A new mammal!</h2><div class="patient"><span class="e">🌳</span><div>2013, Ecuador: a new mammal is discovered.<br>It is called the <b>olinguito</b>.</div></div>`,1);
  await say("olinguito",{face:"surprised"});await say("ring_look",{face:"think"});
  await Guest.say("An olinguito? Never heard of it.",{sfx:"squeak",pose:"puzzled"});
  show(`<h2>The Amazon jungle</h2><div class="patient"><span class="e">🌿</span><div>The <b>Yanomami</b> people live deep in the Amazon jungle. They hunt deer. The deer eat forest plants.</div></div>`,1);
  await say("yanomami",{face:"normal"});await say("hunt",{face:"normal"});
  show(`<h2>Build the food chain</h2><p class="muted">Start with the forest plants.</p><div id="order"></div>`,1);
  say("chain_q",{face:"normal"});
  const mis=await orderCards([{t:"forest plants",ic:"🌿"},{t:"deer",ic:"🦌"},{t:"people",ic:"🧑"}],{labels:["1","→","→"],wrong:"chain_wrong",onPlace:async()=>{}});
  await say("chain_ans",{face:"happy"});rec("Explorer camp","forest plants → deer → people",mis===0,null);
  show(`<h2>What animals need</h2><p class="muted">Apart from food. Tap <b>three</b>.</p><div id="opts"></div>`,1);
  let first=await pickMany(shuffle([{t:"shelter",e:"🛖",ok:1,keys:["shelter","home","house"]},{t:"water",e:"💧",ok:1,keys:["water","drink"]},{t:"a mate",e:"💞",ok:1,keys:["mate","partner"]},
    {t:"a television",e:"📺",keys:["television","tv","telly"],no:async()=>{await say("need_trap",{face:"happy"});}}]),{ask:["need_q"],need:3});
  await say("need_ans",{face:"happy"});rec("Explorer camp","animals need shelter, water and a mate",first,null);
  show(`<h2>Why explore?</h2><div id="opts"></div>`,1);
  first=await choose(shuffle([{t:"We find useful new things, and new living things to study",e:"🔍",ok:1,keys:["useful","new","study","find"]},{t:"So nobody else can go there",e:"🚫",keys:["nobody","no one"]},{t:"To take all the animals home",e:"🧳",keys:["take","home"]}]),{ask:["good_q"]});
  await say("good_ans",{face:"happy"});rec("Explorer camp","exploring finds useful new things",first,null);
  show(`<h2>A problem explorers can cause</h2><div id="opts"></div>`,1);
  first=await choose(shuffle([{t:"They can damage the places they visit",e:"⚠️",ok:1,keys:["damage","harm","hurt"]},{t:"They make the jungle bigger",e:"🌳",keys:["bigger"]},{t:"They make it rain",e:"🌧",keys:["rain"]}]),{ask:["bad_q"]});
  await say("bad_ans",{face:"normal"});rec("Explorer camp","explorers can damage places",first,null);
  await say("camp_done",{face:"happy"});
  words();
}

/* ================= 2 · build the words ================= */
const WORDS={
  habitat:{w:"habitat",syl:["hab","i","tat"],ids:["hab","ih","tat"],mean:"w_habitat",col:"#81A63C",ok:["habitat","habitats","habit at","habitot"]},
  variation:{w:"variation",syl:["var","i","a","tion"],ids:["var","ee","ay","tion"],mean:"w_variation",col:"var(--mito)",ok:["variation","variations","vary ation","variety"]},
  species:{w:"species",syl:["spe","cies"],ids:["spee","sheez"],mean:"w_species",col:"var(--nucleus)",after:["species_say"],ok:["species","specie","spieces","spee sheez","speeches"]},
  continuous:{w:"continuous",syl:["con","tin","u","ous"],ids:["con","tin","yoo","us"],mean:"w_continuous",col:"var(--vacuole)",ok:["continuous","continues","continuos","continue us","continual"]},
  discontinuous:{w:"discontinuous",syl:["dis","con","tin","u","ous"],ids:["dis","con","tin","yoo","us"],mean:"w_discontinuous",col:"#E07A78",after:["dis_means"],ok:["discontinuous","discontinues","dis continuous","discontinue us"]},
  hybrid:{w:"hybrid",syl:["hy","brid"],ids:["hy","brid"],mean:"w_hybrid",col:"#F29E4C",ok:["hybrid","hybrids","high bred","high brid"]}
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
  show(`<h2>Build the words</h2><p class="muted">🧭 Explorer words, beat by beat.</p>`,2);
  await say("buildintro",{face:"happy"});
  await buildWord(WORDS.habitat,2,5);
  await buildWord(WORDS.variation,2,5);
  await buildWord(WORDS.species,2,5);
  await Guest.say("Spee-sheez! I can say it too!");
  await buildWord(WORDS.continuous,2,5);
  await buildWord(WORDS.discontinuous,2,5);
  show(`<h2>Word parts</h2><div class="names"><span><b>dis</b> = not</span><span><b>inter</b> = between</span><span><b>intra</b> = inside</span></div>
   <div class="move rule small"><b>inter</b>-specific: between different species<br><b>intra</b>-specific: inside one species</div>`,2);
  await say("inter_means",{face:"normal"});await say("intra_means",{face:"normal"});await say("trick_inter",{face:"happy"});
  await say("wordsdone",{face:"happy"});
  habitats();
}

/* ================= 3 · habitat lab ================= */
const HAB={desert:{label:"desert",e:"🏜",small:"hot and dry",keys:["desert","dry","hot"]},arctic:{label:"Arctic",e:"❄️",small:"cold and snowy",keys:["arctic","snow","cold","ice"]},savanna:{label:"savanna",e:"🌾",small:"grass plains",keys:["savanna","savannah","grass","plains"]}};
async function habitats(){
  show(`<h2>Habitat lab</h2><div id="opts"></div>`,3);
  let first=await choose(shuffle([{t:"The place where an organism lives",e:"🏡",ok:1,keys:["place","lives","live","home"]},{t:"What an organism eats",e:"🍽",keys:["eat","eats","food"]},{t:"How big an organism is",e:"📏",keys:["big","size"]}]),{ask:["hab_q"]});
  await say("hab_ans",{face:"happy"});rec("Habitat lab","habitat = the place where an organism lives",first,null);
  show(`<h2>Whose habitat?</h2><div id="sort"></div>`,3);
  await say("match_intro",{face:"normal"});
  const bins=Object.entries(HAB).map(([id,h])=>({id,label:h.label,e:h.e,small:h.small,keys:h.keys}));
  await sortCards(bins,shuffle([{n:"meerkat",e:"🐾",bin:"desert",line:"h_meerkat"},{n:"wolverine",e:"🐾",bin:"arctic",line:"h_wolverine"},{n:"zebra",e:"🦓",bin:"savanna",line:"h_zebra"}]),{act:"Habitat lab",wrongLine:"match_wrong",sum:C=>HAB[C.bin].label});
  await Guest.say("I live in a zoo habitat. Five stars.");
  show(`<h2>Fish habitats</h2><p class="muted">Tap all the places where you might find fish.</p><div id="opts"></div>`,3);
  first=await pickMany(shuffle([{t:"a river",e:"🏞",ok:1,keys:["river"]},{t:"a lake",e:"🌊",ok:1,keys:["lake"]},{t:"a pond",e:"🦆",ok:1,keys:["pond"]},{t:"the sea",e:"🐳",ok:1,keys:["sea","ocean"]},
    {t:"a desert",e:"🏜",keys:["desert"],no:async()=>{await say("fish_trap",{face:"happy"});}}]),{ask:["fish_q"],need:4});
  await say("fish_ans",{face:"happy"});rec("Habitat lab","fish habitats: river, lake, pond, sea",first,null);
  show(`<h2>Your habitat</h2><p class="muted">Any answer is right.</p><div id="opts"></div>`,3);
  await choose(shuffle([{t:"a town",e:"🏘",ok:1,keys:["town"]},{t:"a city",e:"🏙",ok:1,keys:["city"]},{t:"a village",e:"🏡",ok:1,keys:["village"]},{t:"the countryside",e:"🌄",ok:1,keys:["countryside","country","farm"]}]),{ask:["you_q"]});
  await say("you_ans",{face:"happy"});
  show(`<h2>Different species</h2>${tapBox(SEA_SVG)}<p class="taphint">👆 Tap something they <b>both</b> have.</p><div class="labels" id="labs"></div>`,3);
  await say("var_intro",{face:"normal"});say("dolphin_q",{face:"normal"});
  let r=await tapPart($(".tapzone"),"fin",{wrong:"wrong"});chip("#labs","<b>both</b>: fins, a smooth streamlined shape","#7C93B2");
  await say("dolphin_same",{face:"happy"});rec("Habitat lab","dolphin and tuna both have fins",r.mistakes===0,null);
  $(".taphint").innerHTML="👆 Tap something <b>only the dolphin</b> has.";say("dolphin_diff_q",{face:"normal"});
  r=await tapPart($(".tapzone"),"blowhole",{wrong:"wrong"});chip("#labs","<b>only the dolphin</b>: a blowhole (the tuna has gills)","#6FA8DC");$(".taphint").remove();
  await say("dolphin_diff",{face:"happy"});rec("Habitat lab","only the dolphin has a blowhole",r.mistakes===0,null);
  show(`<h2>Variation</h2><div class="patient"><span class="e">🔍</span><div><b>variation</b> = the differences between living things</div></div>`,3);
  await say("var_word",{face:"normal"});
  await watch("media/clip_inter.mp4","Inter-specific and intra-specific variation, from the 7Da Variation video");
  show(`<h2>More variation?</h2><div id="opts"></div>`,3);
  first=await choose(shuffle([{t:"Between a lion and a zebra",e:"🦁🦓",ok:1,keys:["lion"]},{t:"Between two zebras",e:"🦓🦓",keys:["two zebras","two"]}]),{ask:["inter_q"]});
  await say("inter_ans",{face:"happy"});rec("Habitat lab","more variation between species (inter-specific)",first,null);
  show(`<h2>One species: zebras</h2>${tapBox(ZEBRAS_SVG)}<div id="opts"></div>`,3);
  first=await choose(shuffle([{t:"Their stripe patterns",e:"🦓",ok:1,keys:["stripe","stripes","pattern"]},{t:"The number of legs",e:"🦵",keys:["legs","leg"]},{t:"Some have wings",e:"🪽",keys:["wing","wings"]}]),{ask:["zebra_q"]});
  await say("zebra_ans",{face:"happy"});await say("intra_word",{face:"normal"});rec("Habitat lab","zebras vary in stripe pattern (intra-specific)",first,null);
  await Guest.say("Measure my tail! Measure my whiskers!",{pose:"happy"});
  show(`<h2>People vary too</h2><p class="muted">Tap <b>two</b> ways people from different places can look different.</p><div id="opts"></div>`,3);
  first=await pickMany(shuffle([{t:"height",e:"📏",ok:1,keys:["height","tall"]},{t:"hair colour",e:"💇",ok:1,keys:["hair"]},{t:"skin colour",e:"✋",ok:1,keys:["skin"]},{t:"nose shape",e:"👃",ok:1,keys:["nose"]},
    {t:"the T-shirt they wear",e:"👕",keys:["shirt","t-shirt","clothes"],no:async()=>{await say("human_trap",{face:"happy"});}}]),{ask:["human_q"],need:2});
  await say("human_ans",{face:"happy"});rec("Habitat lab","humans vary: height, hair colour, skin colour, nose shape",first,null);
  sortLab();
}

/* ================= 4 · sort the variation ================= */
const VAR=[{n:"height",e:"📏",bin:"cont",line:"v_height"},{n:"foot length",e:"🦶",bin:"cont",line:"v_foot"},{n:"length of hair",e:"💇",bin:"cont",line:"v_hair"},{n:"head width",e:"🙂",bin:"cont",line:"v_head"},
  {n:"shoe size",e:"👟",bin:"disc",line:"v_shoe"},{n:"tongue rolling",e:"👅",bin:"disc",line:"v_tongue"},{n:"blood group",e:"🩸",bin:"disc",line:"v_blood"},{n:"having a scar",e:"🩹",bin:"disc",line:"v_scar"},{n:"eye colour",e:"👁",bin:"disc",line:"v_eye"}];
async function sortLab(){
  show(`<h2>Sort the variation</h2><div class="patient"><span class="e">📏</span><div>Measure a whole class: very few people are exactly the same <b>height</b>.<br><b>continuous</b>: any value, within limits</div></div>`,4);
  await say("height_intro",{face:"normal"});await say("cont_def",{face:"normal"});
  show(`<h2>Sort the variation</h2><div class="patient"><span class="e">👅</span><div>Some people can roll their tongue. Others can't.<br><b>discontinuous</b>: set groups, called <b>categories</b></div></div>`,4);
  await say("tongue_intro",{face:"normal"});await say("disc_def",{face:"normal"});
  show(`<h2>Foot length</h2><div class="ruler"><span class="foot">🦶</span><div class="rul"><i></i></div><b id="footv">23.4 cm</b></div><div id="opts"></div>`,4);
  let k=0;const tick=setInterval(()=>{k++;const v=(21.2+((k*0.37)%4.6)).toFixed(1);const f=$("#footv");if(f)f.textContent=v+" cm";else clearInterval(tick);},450);
  let first=await choose(shuffle([{t:"Yes, any length",e:"✅",ok:1,keys:["yes","any"]},{t:"No, only set sizes",e:"❌",keys:["no","set","sizes"]}]),{ask:["foot_q"]});
  clearInterval(tick);await say("foot_ans",{face:"happy"});rec("Sort the variation","foot length is continuous",first,null);
  show(`<h2>The shoe shop</h2><div class="shoes">${[3,4,5,6,7].map(s=>`<span>👟<b>${s}</b></span>`).join("")}</div><div id="opts"></div>`,4);
  first=await choose(shuffle([{t:"No, only set sizes",e:"❌",ok:1,keys:["no","set","sizes"]},{t:"Yes, any size",e:"✅",keys:["yes","any"]}]),{ask:["shoe_q"]});
  await say("shoe_ans",{face:"happy"});rec("Sort the variation","shoe size is discontinuous",first,null);
  await watch("media/clip_contdisc.mp4","Continuous and discontinuous, from the 7Da Variation video");
  show(`<h2>The trick</h2><div class="move chant"><b>C</b>ontinuous <b>C</b>an be any value.<br><b>D</b>iscontinuous <b>D</b>rops into groups.</div><div class="row"><button class="big act" id="chantBtn">🗣 I said it!</button></div>`,4);
  await say("chant",{face:"happy"});
  const said=act("#chantBtn",["continuous","can be any","drops","groups"],12000);
  await say("chant_say",{face:"happy"});await said;SFX.sparkle();
  await Guest.say("My tail length is continuous. It's very long. Continuously.",{ms:3600});
  show(`<h2>Explorer sort</h2><p class="muted">Continuous, or discontinuous?</p><div id="sort"></div>`,4);
  await say("sort_intro",{face:"happy"});
  const bins=[{id:"cont",label:"continuous",e:"📏",small:"can be any value",keys:["continuous","any value","any"]},{id:"disc",label:"discontinuous",e:"🗂",small:"drops into groups",keys:["discontinuous","groups","group","drops"]}];
  const sum=C=>C.bin==="cont"?"continuous":"discontinuous";
  const all=shuffle(VAR);
  await sortCards(bins,all.slice(0,5),{act:"Sort the variation",wrongLine:"sort_wrong",sum});
  await say(praise(),{face:"happy"});
  await sortCards(bins,all.slice(5),{act:"Sort the variation",wrongLine:"sort_wrong",sum});
  confetti(undefined,undefined,80);
  show(`<h2>How can you tell?</h2><div id="opts"></div>`,4);
  first=await choose(shuffle([{t:"It can have any value, in a range",e:"📏",ok:1,keys:["any","value","range"]},{t:"It is always the same",e:"🟰",keys:["same"]},{t:"It falls into set groups",e:"🗂",keys:["groups","group","set"]}]),{ask:["cont_q"]});
  await say("cont_ans",{face:"happy"});rec("Sort the variation","continuous: any value in a range",first,null);
  await say("breaktime",{face:"happy"});
  brainBreak();
}

/* ================= 5 · brain break: explorer workout ================= */
async function brainBreak(){
  show(`<h2>Brain break: explorer workout</h2><div class="move" id="move">Stand up!</div><div class="row" id="bbrow"><button class="tbtn" id="skipBB">skip the brain break</button></div>`,5);
  let skipped=false;$("#skipBB").onclick=()=>{skipped=true;stopVoice();if(S.cancelHear)S.cancelHear();};
  await say("bb_intro",{face:"happy",pose:"wave"});
  const moves=[["bb_bino","🔭 Make binoculars. Look all around!","wiggle",2600],["bb_tall","🙆 Stretch up tall… crouch down small.","breath",2600],
    ["bb_tongue","👅 Try to roll your tongue!","happy",2200],["bb_lion","🦁 Lion claws… 🐯 tiger claws… roar softly!","pump",2400],["bb_zebra","🦓 Gallop on the spot. Faster!","wiggle",3200]];
  for(const [id,text,pose,ms] of moves){if(skipped)break;$("#move").textContent=text;
    await say(id,{face:"happy",pose});Celly.setPose(pose);await sleep(ms);Celly.setPose("idle");
    if(id==="bb_tongue"&&!skipped)await Guest.say("I can't roll my tongue. But I can roll my whole body!",{pose:"roll",ms:3400});}
  if(!skipped){$("#move").textContent="🌬 Hands on your tummy. Breathe in… and out.";await say("bb_breathe",{face:"normal",pose:"breath"});await sleep(2000);}
  if(!skipped){$("#move").textContent="🙂 Sit down. Ready!";await say("bb_done",{face:"happy"});}
  Celly.setPose("idle");
  species();
}

/* ================= 6 · species lab ================= */
const ANIMALS={horse:{e:"🐴",n:"horse"},zebra:{e:"🦓",n:"zebra"},lion:{e:"🦁",n:"lion"},tiger:{e:"🐯",n:"tiger"},sofa:{e:"🛋",n:"sofa"}};
const HYB={"horse+zebra":{n:"zebroid",line:"zebroid",e:"🐴🦓"},"lion+tiger":{n:"liger",line:"liger",e:"🦁🐯"}};
async function machine(){
  show(`<h2>The hybrid machine</h2>${tapBox(MACHINE_SVG,true)}<div class="animals" id="anim">${Object.entries(ANIMALS).map(([id,a])=>`<button class="ani" data-a="${id}"><span>${a.e}</span>${a.n}</button>`).join("")}</div><div class="labels" id="labs"></div>`,6);
  await say("mixer_intro",{face:"happy"});
  const made=new Set();let pick=[],busy=false,sofaDone=false;
  await new Promise(done=>document.querySelectorAll(".ani").forEach(b=>b.onclick=async()=>{if(busy)return;ac();const a=b.dataset.a;
    if(a==="sofa"){if(!sofaDone){sofaDone=true;busy=true;await Guest.say("Mix me with a sofa!",{pose:"happy"});await say("mixer_sofa",{face:"happy"});busy=false;}return;}
    if(pick.includes(a))return;b.classList.add("on");SFX.tap();pick.push(a);if(pick.length<2)return;
    busy=true;SFX.whirr();$(".tapzone svg").classList.add("spin");await sleep(1200);$(".tapzone svg").classList.remove("spin");
    const key=[...pick].sort((x,y)=>Object.keys(ANIMALS).indexOf(x)-Object.keys(ANIMALS).indexOf(y)).join("+"),H=HYB[key];
    if(H){SFX.plop();if(!made.has(key)){made.add(key);chip("#labs",`${ANIMALS[pick[0]].n} + ${ANIMALS[pick[1]].n} → <b>${H.n}</b> (a hybrid: it cannot reproduce)`,"#F29E4C");}
      await say(H.line,{face:"surprised"});}
    else{SFX.oops();chip("#labs",`${ANIMALS[pick[0]].n} + ${ANIMALS[pick[1]].n} → no baby`,"#E6DFC9");await say("diff_sp",{face:"normal"});}
    document.querySelectorAll(".ani.on").forEach(x=>x.classList.remove("on"));pick=[];busy=false;
    if(made.size===2)done();}));
  rec("Species lab","hybrids: zebroid and liger",true,null);
}
async function species(){
  show(`<h2>Species lab</h2><div class="patient"><span class="e">🔬</span><div>A <b>species</b> is a group of organisms that can <b>reproduce</b> with one another.<br>And their <b>offspring</b> can reproduce too.</div></div>`,6);
  await say("sp_intro",{face:"think"});await say("sp_def",{face:"normal"});await say("sp_def2",{face:"normal"});
  show(`<h2>What is a species?</h2><div id="opts"></div>`,6);
  let first=await choose(shuffle([{t:"Organisms that can reproduce together, and their babies can reproduce too",e:"👪",ok:1,keys:["reproduce","babies","together"]},{t:"Animals that live in the same habitat",e:"🏡",keys:["habitat","same place","live"]},{t:"Animals that are the same colour",e:"🎨",keys:["colour","color"]}]),{ask:["sp_q"]});
  await say("sp_ans",{face:"happy"});rec("Species lab","species: can reproduce, and the offspring can reproduce",first,null);
  show(`<h2>Hybrids</h2><div class="patient"><span class="e">🧬</span><div>Two different species usually can't reproduce together. Very rarely, they can.<br>Their babies are <b>hybrids</b>. Hybrids <b>cannot</b> reproduce.</div></div>`,6);
  await say("diff_sp",{face:"normal"});await say("hybrid_def",{face:"normal"});
  await buildWord(WORDS.hybrid,6);
  await machine();
  show(`<h2>Ligers</h2><div class="patient"><span class="e">🦁🐯</span><div>Ligers cannot reproduce.</div></div><div id="opts"></div>`,6);
  first=await choose(shuffle([{t:"Lions and tigers are different species",e:"✅",ok:1,keys:["different","species"]},{t:"Lions and tigers are the same species",e:"🟰",keys:["same"]},{t:"Ligers are too young",e:"🍼",keys:["young"]}]),{ask:["liger_q"]});
  await say("liger_ans",{face:"happy"});rec("Species lab","ligers can't reproduce, so lions and tigers are different species",first,null);
  show(`<h2>Back to the case</h2><div class="pair"><figure>${$("#guestArt svg")?RINGERL_SVG.replace('class="rig guest ringerl idle"',''):""}<figcaption>Ringerl</figcaption></figure><figure>${OLINGO_SVG}<figcaption>an olingo</figcaption></figure></div><div id="opts"></div>`,6);
  first=await choose(shuffle([{t:"No, they look very alike",e:"👯",ok:1,keys:["alike","same","similar","no"]},{t:"Yes, they look totally different",e:"↔️",keys:["different","yes"]}]),{ask:["clue1"]});
  await say("clue1_ans",{face:"normal"});await say("clue2",{face:"think"});rec("Species lab","olingos and olinguitos: very little variation",first,null);
  show(`<h2>Solve the case</h2><div class="patient"><span class="e">🕵️</span><div>Why did Ringerl <b>never</b> have babies with the olingos?</div></div><div id="opts"></div>`,6);
  first=await choose(shuffle([{t:"Ringerl was a different species: an olinguito",e:"🔎",ok:1,keys:["different","olinguito","species"]},{t:"Ringerl didn't like the zoo food",e:"🍽",keys:["food"]},{t:"The olingos were too noisy",e:"🔊",keys:["noisy","loud"]}]),{ask:["clue3"],wrong:"case_wrong"});
  confetti(undefined,undefined,100);SFX.chime();
  await say("case_ans",{face:"happy",pose:"dance"});Celly.setPose("idle");await say("case_why",{face:"normal"});rec("Species lab","Ringerl was an olinguito, a different species",first,null);
  await say("ringerl_shock",{face:"happy"});
  await Guest.say("I'm… an olinguito? I'm an OLINGUITO!",{sfx:"trill",pose:"happy",ms:3600});
  await say("sp_done",{face:"happy"});
  graphs();
}

/* ================= 7 · graph lab ================= */
async function barBuilder(){
  let a=0,b=0;
  const draw=()=>{$("#bars").innerHTML=barsSvg(a,b);$("#av").textContent=a;$("#bv").textContent=b;};
  show(`<h2>Grow the bars</h2><div class="patient small"><span class="e">👅</span><div><b>40</b> students can roll their tongue. <b>15</b> cannot.</div></div>
   <div class="labbox" id="bars"></div>
   <div class="barctl"><div><b>can roll: <span id="av">0</span></b><button class="tbtn" id="aM">−5</button><button class="big act" id="aP">+5</button></div>
   <div><b>cannot roll: <span id="bv">0</span></b><button class="tbtn" id="bM">−5</button><button class="big act" id="bP">+5</button></div></div>
   <div class="row"><button class="big go" id="chk">✓ Check</button></div>`,7);
  draw();
  $("#aP").onclick=()=>{ac();a=Math.min(45,a+5);SFX.tap();draw();};$("#aM").onclick=()=>{ac();a=Math.max(0,a-5);draw();};
  $("#bP").onclick=()=>{ac();b=Math.min(45,b+5);SFX.tap();draw();};$("#bM").onclick=()=>{ac();b=Math.max(0,b-5);draw();};
  say("bars_intro",{face:"normal"});
  let wrong=0;
  await new Promise(done=>$("#chk").onclick=async()=>{ac();if(a===40&&b===15){["#chk","#aP","#aM","#bP","#bM"].forEach(s=>$(s).disabled=true);done();}else{wrong++;SFX.oops();await say("bars_wrong",{face:"oops"});}});
  SFX.sparkle();const c=centre($("#bars"));confetti(c.x,c.y,50);
  $("#bars").insertAdjacentHTML("afterend",`<div class="labels"><span class="lab"><i style="background:#B5D27E"></i>a gap between the bars: tongue rolling is discontinuous</span><span class="lab"><i style="background:#B5D27E"></i>it counts things, so it's a <b>frequency diagram</b></span></div>`);
  await say("bars_ans",{face:"happy"});rec("Graph lab","bar chart: 40 can roll, 15 cannot",wrong===0,null);
}
async function plotPoint(){
  show(`<h2>Plot a leaf</h2><div class="patient small"><span class="e">🍃</span><div>length <b>25 cm</b>, width <b>20 cm</b></div></div>${tapBox(PLOT_SVG)}`,7);
  say("plot_q",{face:"normal"});
  const svg=$("#plot");let wrong=0;
  await new Promise(done=>$("#plotHit").onclick=async ev=>{ac();const pt=svg.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const p=pt.matrixTransform(svg.getScreenCTM().inverse());
    const vx=Math.round((p.x-60)/7/5)*5,vy=Math.round((230-p.y)/5/5)*5;if(vx<0||vx>40||vy<0||vy>40)return;
    const ok=vx===25&&vy===20;$("#marks").innerHTML=cross(GX(vx),GY(vy),ok?"#3F8F3A":"#C8742A");
    if(ok){$("#plotHit").onclick=null;done();}else{wrong++;SFX.oops();await say(wrong%2?"plot_wrong":"wrong2",{face:"oops"});}});
  SFX.sparkle();await say("plot_ans",{face:"happy"});rec("Graph lab","plot a point: (25, 20)",wrong===0,null);
}
async function graphs(){
  show(`<h2>Graph lab</h2><div class="patient"><span class="e">📊</span><div>A <b>variable</b> is anything that can change and be measured.</div></div>`,7);
  await say("graph_intro",{face:"happy"});await say("var_def",{face:"normal"});
  show(`<h2>Two kinds of variable</h2><div class="names"><span><b>independent</b>: you choose it</span><span><b>dependent</b>: you measure it</span></div>`,7);
  await say("indep",{face:"normal"});await say("dep",{face:"normal"});
  show(`<h2>The tongue-rolling survey</h2><p class="muted">Tongue rolling is the <b>independent</b> variable.</p>${tapBox(AXES_SVG)}<p class="taphint">👆 Which axis does it go on? Tap it.</p>`,7);
  await say("survey",{face:"normal"});say("axis_x_q",{face:"normal"});
  const r=await tapPart($(".tapzone"),"x",{wrong:"axis_wrong"});$(".taphint").innerHTML="↔️ x axis: tongue rolling (independent) · ↕️ y axis: number of students (dependent)";
  await say("axis_x_ans",{face:"happy"});await say("axis_y",{face:"normal"});rec("Graph lab","independent variable on the x axis",r.mistakes===0,null);
  await watch("media/clip_drymix.mp4","DRY MIX, from the 7Da Variation video");
  show(`<h2>DRY MIX</h2><div class="move chant small"><b>D</b>ependent · <b>R</b>esponding · <b>Y</b> axis<br><b>M</b>anipulated · <b>I</b>ndependent · <b>X</b> axis</div>`,7);
  await say("drymix",{face:"happy"});
  await Guest.say("Put me on the y axis! I'm very dependent… on snacks.",{ms:3600});
  await barBuilder();
  show(`<h2>Eye colour</h2>${mini([60,34,22,12],{gaps:true,label:"a bar chart of eye colour"})}<div id="opts"></div>`,7);
  let first=await choose([{t:"Gaps between the bars",e:"▮ ▮ ▮",ok:1,keys:["gaps","gap"]},{t:"No gaps",e:"▮▮▮",keys:["no gaps","no"],neg:1}],{ask:["gap_q"]});
  await say("gap_ans",{face:"happy"});rec("Graph lab","eye colour: discontinuous, so gaps",first,null);
  show(`<h2>Height groups</h2><div id="opts"></div>`,7);
  await say("group_intro",{face:"normal"});
  first=await choose(shuffle([{t:"120–124 · 125–129 · 130–134 · 135–139",e:"✅",ok:1,keys:["one twenty four","124","first"]},{t:"120–130 · 130–140 · 140–150",e:"🔁",keys:["130 to 140"]},{t:"120–124 · 125–139 · 140–141",e:"📐",keys:["139"]}]),{ask:["group_q"],wrong:"group_wrong"});
  await say("group_ans",{face:"happy"});await say("nogap",{face:"normal"});rec("Graph lab","groups: equal size, not overlapping",first,null);
  show(`<h2>Which shape?</h2><div id="opts"></div>`,7);
  first=await choose(shuffle([{e:mini([8,22,48,70,48,22,8],{label:"a bell shape: lots in the middle, fewer at each end"}),ok:1,keys:["bell","middle"]},{e:mini([10,20,30,40,50,60,70],{label:"bars that climb steadily"}),keys:["climb","steps","stairs"]},{e:mini([40,40,40,40,40,40,40],{label:"bars that are all the same height"}),keys:["flat","same"]}]).map((o,i)=>({...o,t:"chart "+(i+1)})),{grid:true,ask:["bell_q"]});
  await say("bell_ans",{face:"happy"});rec("Graph lab","bell shape = normal distribution",first,null);
  show(`<h2>Scatter graphs</h2><div class="patient"><span class="e">✖️</span><div>Are two variables <b>linked</b>? Draw a <b>scatter graph</b>.</div></div>`,7);
  await say("scatter_intro",{face:"normal"});
  await plotPoint();
  show(`<h2>Line of best fit</h2><div id="opts"></div>`,7);
  first=await choose(shuffle([{e:scat(PTS_LINK,"M30,88 L130,26","crosses with a line through the middle: half above, half below"),ok:1,keys:["middle","half"]},{e:scat(PTS_LINK,"M30,60 L130,4","crosses with a line above most of them"),keys:["above","top"]},{e:scat(PTS_LINK,"M30,92 L130,90","a flat line along the bottom"),keys:["flat","bottom"]}]).map((o,i)=>({...o,t:"graph "+(i+1)})),{grid:true,ask:["lobf_q"],wrong:"lobf_wrong"});
  await say("lobf_ans",{face:"happy"});rec("Graph lab","line of best fit: half above, half below",first,null);
  show(`<h2>Link, or no link?</h2><p class="muted">Graph 1: tree-top width and leaf mass · Graph 2: tree height and leaf mass</p><div id="opts"></div>`,7);
  first=await choose([{e:scat(PTS_LINK,"M30,88 L130,26","tree-top width and leaf mass: the crosses make a pattern"),t:"graph 1",ok:1,keys:["one","first","width"]},{e:scat(PTS_NONE,null,"tree height and leaf mass: no pattern"),t:"graph 2",keys:["two","second","height"]}],{grid:true,ask:["link_q"]});
  await say("link_ans",{face:"happy"});rec("Graph lab","a pattern means a link; no pattern, no link",first,null);
  show(`<h2>Rose leaves</h2><div class="patient"><span class="e">🌹</span><div>The longer the leaf, the wider it is.</div></div><div id="opts"></div>`,7);
  await say("rose",{face:"normal"});
  first=await choose(shuffle([{t:"It goes up too",e:"📈",ok:1,keys:["up","longer","increase","bigger"]},{t:"It goes down",e:"📉",keys:["down","shorter","smaller"]},{t:"It never changes",e:"🟰",keys:["never","same"]}]),{ask:["foot_link_q"]});
  await say("foot_link_ans",{face:"happy"});rec("Graph lab","taller people tend to have longer feet",first,null);
  show(`<h2>Good graphs have…</h2><div class="names"><span>📝 a title</span><span>🏷 labelled axes, with units</span><span>📏 evenly spaced numbers</span><span>✖️ small, neat crosses</span></div>`,7);
  await say("graph_rules",{face:"normal"});
  teach();
}

/* ================= 8 · teach Celly (she gets muddled) ================= */
const MUDDLE=[
  {m:"m1",f:"m1_fix",item:"shoe size is discontinuous",fix:"No! Shoes come in set sizes. It's discontinuous."},
  {m:"m2",f:"m2_fix",item:"more variation between species",fix:"No! There's more variation between species."},
  {m:"m3",f:"m3_fix",item:"hybrids cannot reproduce",fix:"No! Ligers are hybrids. Hybrids can't reproduce."},
  {m:"m4",f:"m4_fix",item:"independent variable on the x axis",fix:"No! It goes on the x axis."},
  {m:"m5",f:"m5_fix",item:"habitat = where an organism lives",fix:"No! It's the place where an organism lives."}];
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

/* ================= the end: certificate and grown-up summary ================= */
const CERT_T="Variation Detective";
async function finish(){
  const total=S.results.length,first=S.results.filter(r=>r.first).length;
  const again=[...new Set(S.results.filter(r=>!r.first||r.said===false).map(r=>r.item))];
  const acts=[...new Set(S.results.map(r=>r.act))];
  const rows=acts.map(a=>`<tr><th>${a}</th><td>${S.results.filter(r=>r.act===a).map(r=>`<div>${r.item} ${r.first&&r.said!==false?'<span class="tag ok">secure</span>':'<span class="tag help">needs another go</span>'}</div>`).join("")}</td></tr>`).join("");
  const date=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
  show(`<div class="cert" id="cert"><div class="t">Celly School certificate</div><h1>${CERT_T}</h1>
   <p>This is to say that</p><div class="n" id="certName">a brilliant detective</div>
   <p>solved the case of the animal hiding in plain sight.<br>7D Ecosystems · 7Da Variation · ${date}</p>
   <label class="muted" for="nameIn">Your name (a grown-up can help):</label><input id="nameIn" autocomplete="off" maxlength="30">
   <div class="row"><button class="big" id="saveCert">Save my certificate</button></div></div>
   <div class="move rule">❓ What is variation?<br><span class="muted">The differences between living things. There is more between species, and less within a species.</span></div>
   <details class="note"><summary>For the grown-up: how it went</summary>
   <p>${first} of ${total} right first time. “Needs another go” means your child got there with help, or Celly couldn't hear the word clearly. It is not a mark.
   ${again.length?`Practise these next, with the 7Da workbook pages: <b>${again.join(", ")}</b>.`:"Everything looks secure. Next: the 7Db Adaptations video."}</p>
   <div class="tablebox"><table>${rows}</table></div></details>
   <div class="row"><button class="big plain" id="restart">Play again</button></div>`,9);
  $("#nameIn").oninput=e=>{$("#certName").textContent=e.target.value.trim()||"a brilliant detective";};
  $("#saveCert").onclick=saveCert;$("#restart").onclick=()=>location.reload();
  Celly.face("happy");Celly.setPose("dance");SFX.chime();confetti(undefined,undefined,120);setTimeout(()=>{SFX.sparkle();confetti(undefined,undefined,80);},700);Guest.pose("happy",2400);
  await say("case_solved",{face:"happy",pose:"dance"});
  await say("bigideas1",{face:"normal"});await say("bigideas2",{face:"normal"});await say("bigideas3",{face:"normal"});
  await Guest.say("Goodbye, olingos! Hello, olinguitos!",{sfx:"trill",pose:"happy",ms:3200});
  await say("ringerl_bye",{face:"happy"});
  await say("cert",{face:"happy"});await say("next",{face:"happy",pose:"wave"});Celly.setPose("idle");Mic.stop();
}
function saveCert(){
  const W=1400,H=990,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");
  g.fillStyle="#FAF6E9";g.fillRect(0,0,W,H);g.strokeStyle="#81A63C";g.lineWidth=16;g.strokeRect(30,30,W-60,H-60);g.lineWidth=4;g.strokeRect(58,58,W-116,H-116);
  const F='"Lexend", "Segoe UI", Arial, sans-serif';g.fillStyle="#1F2A44";g.textAlign="center";
  g.font=`600 30px ${F}`;g.fillText("CELLY SCHOOL CERTIFICATE",W/2,150);g.font=`600 80px ${F}`;g.fillText(CERT_T,W/2,260);
  g.font=`400 34px ${F}`;g.fillText("This is to say that",W/2,340);g.font=`600 64px ${F}`;g.fillText($("#certName").textContent,W/2,430);
  g.font=`400 34px ${F}`;g.fillText("solved the case of the animal hiding in plain sight.",W/2,500);g.fillStyle="#56607A";g.font=`400 28px ${F}`;g.fillText("7D Ecosystems · 7Da Variation · "+new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),W/2,556);
  g.font=`400 26px ${F}`;g.fillText("www.cellyschool.com",W/2,H-80);
  const name="Celly School certificate - "+CERT_T+".png";
  const save=()=>{const a=document.createElement("a");a.download=name;a.href=c.toDataURL("image/png");document.body.appendChild(a);a.click();a.remove();};
  const toImg=(svgEl,x,y,w,h,next)=>{if(!svgEl){next();return;}const s=new XMLSerializer().serializeToString(svgEl).replace(/class="rig[^"]*"/,'class="rig"');
    const img=new Image();img.onload=()=>{g.drawImage(img,x,y,w,h);next();};img.onerror=next;img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s.includes("xmlns=")?s:s.replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"'));};
  toImg(rig,W/2-250,590,260,260,()=>toImg(Guest.el(),W/2+30,598,220,242,save));
}

/* ================= go ================= */
const STEPS=[start,camp,words,habitats,sortLab,brainBreak,species,graphs,teach,finish];
try{const pr=JSON.parse(sessionStorage.getItem("cs7da_prefs")||"null");if(pr){S.mode=(pr.mode==="tap"||!SR)?"tap":"talk";if(pr.mute)$("#muteBtn").click();}}catch(e){}
setMode(S.mode);
const R0=+(new URLSearchParams(location.search).get("room")||0);
if(R0>0&&R0<STEPS.length){trail(R0);
  show(`<h2>${TRAIL[R0]}</h2><p>Ready when you are.</p><div class="row"><button class="big go" id="go">Go to ${TRAIL[R0]}</button></div>`,R0);
  $("#say").textContent="Let's go to "+TRAIL[R0]+"!";
  $("#go").onclick=()=>{ac();loadSprite();S.started=true;if(canHear())Mic.start();Guest.show();STEPS[R0]();};
}else{trail(0);start();}
