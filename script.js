(function(){
"use strict";
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const hasGsap = typeof gsap !== "undefined";

/* ---------- i18n ---------- */
const dict = {
  sv:{
    navWork:"Arbete",navExp:"Erfarenhet",navAbout:"Om mig",navContact:"Kontakt",
    heroMeta:"Stockholm, Sverige — Marketing Specialist @ Plantamed AB",
    heroLede:"Hej, jag är Steven. Jag marknadsför svenska varumärken mot världen — och mot kinesiska målgrupper — på tre språk. Jag skriver sidan, filmar videon, designar kampanjen och bygger butiken den landar i. De flesta team delar det på tre personer. Jag har aldrig sett poängen.",
    heroCta1:"Se arbetet ↓",heroCap:"Steven Lu — IT, Media & Design, Södertörns högskola",
    num1:"visningar på en video — Evan Beauty Center, planerad, filmad & klippt av mig",
    num2:"gilla-markeringar på samma video. Kroken först, produkten sen.",
    num3:"arbetsspråk — mandarin modersmål, svenska & engelska flytande",
    num4:"det svenska heritage-varumärke jag marknadsför idag: Plantamed, Slätviken",
    workTitle:"Utvalt arbete",workSub:"Riktiga varumärken, riktiga kanaler, siffror jag kan peka på.",
    filmKick:"Varumärkesfilm · Koncept, produktion & klippning",
    filmTitle:"Plantamed — varumärkesfilmen. En barndom i skogen, ett laboratorium, ett namn föds.",
    filmBody:"102 sekunder varumärkesberättande som jag gjort för Plantamed: från en flicka som läser i den svenska skogen till laboratoriet i Slätviken där namnet skissades fram, med avslutning på vetefälten. Tryck på play — ljud på.",
    filmPlay:"Spela filmen · 1:42",filmCap:"Plantameds varumärkesfilm · koncept, produktion & klippning av mig",
    igXmasCap:"Julreel · ”God jul” från Gamla Stan",
    skinKick:"Video & hudquiz-webbapp",
    skinTitle:"Skinroller — reklamfilmen, och en quiz som säljer rätt produkt",
    case4:"Två saker jag gjorde för Skinroller 2024. Först korta reklamfilmer för sociala medier — kroken i första sekunden, produkten som svaret. Sedan hudquiz-sidan: besökaren svarar på några frågor om hudtyp och besvär — akne, pigmentfläckar, torrhet — och quizzen matchar rätt ingredienser och produkter, med en personlig rekommendation att köpa direkt. Den gör \u201cjag vet inte vad jag ska köpa\u201d till ett guidat svar. Runt det min vanliga loop: Hotjar-analys, A/B-test av CTA, Figma-prototyper och responsiva sidor.",
    skinVidCap:"Reklamfilm jag gjort för Skinroller · 0:21",
    skinQuizCap:"Hudquizzen jag byggde · svara, matcha, rekommendation",
    expTitle:"Erfarenhet",expSub:"Marknadsföring först — med butiksgolv och färjedäck däremellan. Det märks i texterna.",
    skillTitle:"Verktygslåda",sk1:"Design & video",sk2:"Webb & e-handel",sk3:"Tillväxt & data",sk4:"Språk",
    aboutBig:"Bas i Stockholm. Jag koordinerar partners i Sverige och Kina, skriver produktsidan på tre språk, filmar videon och kollar siffrorna efteråt.",
    aboutSmall:"Den mixen — digital marknadsföring, e-handel och en designutbildning — är poängen. De flesta team skickar arbetet mellan marknadsförare, designer och utvecklare. Med mig är det ett samtal.",
    contactKicker:"Har du en roll eller ett projekt?",
    foot:"Designad & byggd för hand — HTML, CSS, JS. Ingen mall."
  }
};
const originals = {};
document.querySelectorAll("[data-i18n]").forEach(el=>{ originals[el.dataset.i18n]=el.textContent; });

/* scramble decode — the signature interaction */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ中文营销设计电商视频品牌";
function scramble(el, finalText){
  if(reduced){ el.textContent = finalText; return; }
  const len = finalText.length; let frame = 0;
  const total = Math.min(28, 10 + len);
  (function tick(){
    frame++;
    const reveal = Math.floor(len * frame / total);
    let out = finalText.slice(0, reveal);
    for(let i=reveal;i<len;i++){
      out += finalText[i]===" " ? " " : GLYPHS[Math.floor(Math.random()*GLYPHS.length)];
    }
    el.textContent = out;
    if(frame < total) requestAnimationFrame(tick); else el.textContent = finalText;
  })();
}
function setLang(lang){
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang button").forEach(b=>b.classList.toggle("active", b.dataset.lang===lang));
  document.querySelectorAll("[data-i18n]").forEach((el,i)=>{
    const key = el.dataset.i18n;
    const text = lang==="en" ? originals[key] : (dict[lang][key] || originals[key]);
    if(text && text !== el.textContent) setTimeout(()=>scramble(el,text), i*35);
  });
}
document.querySelectorAll(".lang button").forEach(b=>b.addEventListener("click",()=>{ setLang(b.dataset.lang); glitchBurst(); }));
function glitchBurst(){
  if(reduced) return;
  document.querySelectorAll(".hero-name,.sec-head h2,.contact-mail").forEach(el=>{
    el.classList.remove("glitching"); void el.offsetWidth; el.classList.add("glitching");
    setTimeout(()=>el.classList.remove("glitching"),480);
  });
}

/* hero rotating trilingual word */
const words = ["marknadsföring","content","内容营销","e-handel","social media","社交媒体"];
const serifEl = document.querySelector(".serif-i");
if(serifEl && !reduced){
  let wi = 0;
  setInterval(()=>{ wi=(wi+1)%words.length; scramble(serifEl, words[wi]); }, 2600);
}

/* ---------- preloader ---------- */
const pre = document.querySelector(".preloader");
function heroIntro(){
  if(!hasGsap || reduced){ document.body.classList.add("no-anim"); return; }
  gsap.to(".hero .reveal",{opacity:1,y:0,duration:1.1,stagger:.12,ease:"power4.out"});
}
if(pre && !reduced && hasGsap){
  const nameEl = pre.querySelector(".pre-name");
  nameEl.innerHTML = nameEl.textContent.split("").map(c=>`<span class="ch">${c===" "?"&nbsp;":c}</span>`).join("");
  const count = {v:0}, countEl = pre.querySelector(".pre-count");
  gsap.timeline()
    .to(".pre-name .ch",{y:0,opacity:1,duration:.7,stagger:.045,ease:"power4.out"})
    .to(count,{v:100,duration:.9,ease:"power2.inOut",
        onUpdate:()=>countEl.textContent = Math.round(count.v)+" / 100"},"<")
    .add(()=>{ pre.classList.add("done"); heroIntro(); setTimeout(()=>pre.remove(),900); });
}else{
  if(pre) pre.remove();
  heroIntro();
}

/* ---------- Lenis smooth scroll ---------- */
let lenis = null;
if(typeof Lenis !== "undefined" && !reduced){
  lenis = new Lenis({duration:1.15, smoothWheel:true});
  if(hasGsap && typeof ScrollTrigger !== "undefined"){
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t=>lenis.raf(t*1000));
    gsap.ticker.lagSmoothing(0);
  }else{
    const raf = t=>{ lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener("click",e=>{
    const target = document.querySelector(a.getAttribute("href"));
    if(target){ e.preventDefault(); lenis ? lenis.scrollTo(target) : target.scrollIntoView({behavior:"smooth"}); }
  });
});

/* ---------- scroll choreography ---------- */
if(hasGsap && typeof ScrollTrigger !== "undefined" && !reduced){
  gsap.registerPlugin(ScrollTrigger);
  document.querySelectorAll(".reveal:not(.hero .reveal)").forEach(el=>{
    gsap.to(el,{opacity:1,y:0,duration:1,ease:"power3.out",
      scrollTrigger:{trigger:el,start:"top 88%"}});
  });
  /* image parallax */
  document.querySelectorAll(".case-media img,.stack-main").forEach(img=>{
    gsap.fromTo(img,{yPercent:-6},{yPercent:6,ease:"none",
      scrollTrigger:{trigger:img.closest("figure,div,article")||img,start:"top bottom",end:"bottom top",scrub:true}});
  });
  /* big number slide */
  gsap.fromTo(".case-big-num",{xPercent:-14},{xPercent:0,ease:"none",
    scrollTrigger:{trigger:".case-dark",start:"top bottom",end:"center center",scrub:true}});
  /* contact headline rise */
  gsap.fromTo(".contact-mail",{yPercent:26,opacity:.25},{yPercent:0,opacity:1,ease:"power3.out",
    scrollTrigger:{trigger:".contact",start:"top 75%"}});
}else{
  document.body.classList.add("no-anim");
}

/* counters */
const counters = document.querySelectorAll(".count");
const io = new IntersectionObserver(entries=>{
  entries.forEach(en=>{
    if(!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count, t0 = performance.now();
    (function step(t){
      const p = Math.min(1,(t-t0)/1600), e = 1-Math.pow(1-p,4);
      el.textContent = Math.round(end*e);
      if(p<1) requestAnimationFrame(step);
    })(t0);
    io.unobserve(el);
  });
},{threshold:.5});
counters.forEach(c=>io.observe(c));

/* pager 01/06 */
const sections = [".hero",".numbers",".work",".experience",".skills",".contact"];
const pagerNow = document.getElementById("pagerNow");
const pagerBar = document.querySelector(".pager i");
function onScrollPager(){
  const mid = scrollY + innerHeight/2;
  let idx = 0;
  sections.forEach((sel,i)=>{
    const el = document.querySelector(sel);
    if(el && el.offsetTop <= mid) idx = i;
  });
  if(pagerNow) pagerNow.textContent = String(idx+1).padStart(2,"0");
  const max = document.body.scrollHeight - innerHeight;
  if(pagerBar) pagerBar.style.setProperty("--p", max>0 ? Math.min(1,scrollY/max) : 0);
}
addEventListener("scroll",onScrollPager,{passive:true}); onScrollPager();

/* marquee — speed follows scroll velocity */
const track = document.querySelector(".marquee-track");
if(track && !reduced){
  let x = 0, vel = 1.2, lastY = scrollY;
  (function loop(){
    const dy = scrollY - lastY; lastY = scrollY;
    vel += ((1.2 + Math.min(14, Math.abs(dy)*.55)) - vel) * .06;
    x -= vel;
    const half = track.scrollWidth/2;
    if(half && -x >= half) x += half;
    track.style.transform = `translateX(${x}px)`;
    requestAnimationFrame(loop);
  })();
}

/* custom cursor + magnetic buttons (fine pointers only) */
if(fine && !reduced){
  const cur = document.querySelector(".cursor");
  cur.innerHTML = "<span>VIEW</span>";
  let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
  addEventListener("mousemove",e=>{mx=e.clientX;my=e.clientY;});
  (function follow(){
    cx+=(mx-cx)*.16; cy+=(my-cy)*.16;
    cur.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%)`;
    requestAnimationFrame(follow);
  })();
  document.querySelectorAll(".case-media,.ig-grid,.poster-strip,.skin-media,.contact-mail,.film-frame").forEach(el=>{
    el.addEventListener("mouseenter",()=>cur.classList.add("grow"));
    el.addEventListener("mouseleave",()=>cur.classList.remove("grow"));
  });
  document.querySelectorAll(".btn,.up,.lang button").forEach(el=>{
    el.addEventListener("mousemove",e=>{
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX-r.left-r.width/2)*.28}px,${(e.clientY-r.top-r.height/2)*.28}px)`;
    });
    el.addEventListener("mouseleave",()=>{ el.style.transform=""; });
  });
  /* hero mouse parallax */
  const hero = document.querySelector(".hero"), photo = document.querySelector(".hero-photo");
  if(hero && photo && hasGsap){
    hero.addEventListener("mousemove",e=>{
      const dx=(e.clientX/innerWidth-.5), dy=(e.clientY/innerHeight-.5);
      gsap.to(photo,{x:dx*22,y:dy*16,rotate:dx*1.6,duration:.7,ease:"power3.out"});
      gsap.to(".hero-name",{x:dx*-14,duration:.9,ease:"power3.out"});
    });
  }
}

/* ---------- video: brand film + reels ---------- */
const film = document.getElementById("brandFilm");
const filmFrame = document.querySelector(".film-frame");
const filmPlay = document.getElementById("filmPlay");
if(film && filmFrame && filmPlay){
  filmPlay.addEventListener("click",()=>{ film.play(); });
  film.addEventListener("play",()=>filmFrame.classList.add("playing"));
  film.addEventListener("pause",()=>{ if(film.currentTime>0 && !film.ended) filmFrame.classList.remove("playing"); });
  film.addEventListener("ended",()=>filmFrame.classList.remove("playing"));
}
/* reels: muted loop only while on screen (saves data, keeps motion alive) */
const reels = document.querySelectorAll("video.reel");
if(reels.length && !reduced){
  const rio = new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting){ en.target.play().catch(()=>{}); }
      else{ en.target.pause(); }
    });
  },{threshold:.35});
  reels.forEach(v=>rio.observe(v));
}else{
  reels.forEach(v=>{ v.controls = true; });
}

/* ---------- work timeline: progress fill + node activation ---------- */
const tl = document.querySelector(".tl");
if(tl){
  const prog = tl.querySelector(".tl-progress");
  if(hasGsap && typeof ScrollTrigger!=="undefined" && !reduced){
    gsap.to(prog,{scaleY:1,ease:"none",
      scrollTrigger:{trigger:tl,start:"top 62%",end:"bottom 62%",scrub:.4}});
  }else if(prog){ prog.style.transform="scaleY(1)"; }
  const nio = new IntersectionObserver(entries=>{
    entries.forEach(en=>{ if(en.isIntersecting) en.target.classList.add("active"); });
  },{rootMargin:"-38% 0px -38% 0px"});
  tl.querySelectorAll(".tl-node").forEach(n=>nio.observe(n));
}
/* ---------- vimeo facade (Skinroller ad film) ---------- */
document.querySelectorAll(".vimeo-facade").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const id = btn.dataset.vimeo;
    const ifr = document.createElement("iframe");
    ifr.src = "https://player.vimeo.com/video/"+id+"?autoplay=1&title=0&byline=0&portrait=0";
    ifr.allow = "autoplay; fullscreen; picture-in-picture";
    ifr.allowFullscreen = true;
    ifr.title = "Skinroller ad film by Steven Lu";
    btn.replaceChildren(ifr);
    btn.classList.add("playing");
  },{once:true});
});

/* ---------- pixel portrait — ae.STEVEN decode ---------- */
(function pixelFace(){
  const wrap = document.querySelector(".pixel-wrap");
  const canvas = document.querySelector(".pixel-face");
  const img = wrap && wrap.querySelector("img");
  if(!wrap || !canvas || !img || reduced) return;
  const ctx = canvas.getContext("2d");
  const COLS = 54;
  let cells = [], W = 0, H = 0, cell = 0, rows = 0;
  let px = -9999, py = -9999, pointerOn = false, visible = true, raf = 0, t0 = performance.now();
  const imgObj = new Image();
  imgObj.src = img.getAttribute("src");

  function build(){
    const r = wrap.getBoundingClientRect();
    if(r.width < 40) return;
    const dpr = Math.min(1.5, devicePixelRatio || 1);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    cell = W / COLS; rows = Math.ceil(H / cell);
    /* sample the portrait (object-fit:cover, position top) */
    const off = document.createElement("canvas");
    off.width = COLS; off.height = rows;
    const octx = off.getContext("2d", {willReadFrequently:true});
    const iw = imgObj.naturalWidth, ih = imgObj.naturalHeight;
    if(!iw) return;
    const scale = Math.max(COLS/iw, rows/ih);
    const sw = COLS/scale, sh = rows/scale;
    octx.drawImage(imgObj, (iw-sw)/2, 0, sw, sh, 0, 0, COLS, rows);
    const data = octx.getImageData(0,0,COLS,rows).data;
    cells = [];
    for(let y=0;y<rows;y++) for(let x=0;x<COLS;x++){
      const i = (y*COLS+x)*4;
      let R=data[i], G=data[i+1], B=data[i+2];
      /* silver-lavender grade: lift toward chrome, keep identity */
      const lum = (R*.299+G*.587+B*.114)/255;
      R = Math.round(R*.72 + (150+lum*105)*.28);
      G = Math.round(G*.72 + (145+lum*100)*.28);
      B = Math.round(B*.78 + (190+lum*65)*.22);
      cells.push({x:x*cell, y:y*cell, cx:(x+.5)*cell, cy:(y+.5)*cell,
        c:`rgb(${R},${G},${B})`, lum, rev:0, seed:Math.random()*Math.PI*2});
    }
  }
  function frame(now){
    raf = 0;
    if(!visible || !cells.length) return;
    const t = (now - t0)/1000;
    ctx.clearRect(0,0,W,H);
    /* intro decode sweep: a wave of clarity passes once */
    const sweep = t < 2.6 ? (t/2.6)*(H+240)-120 : -9999;
    const radius = Math.max(90, W*.34);
    let moving = pointerOn || t < 2.8;
    for(const c of cells){
      let target = 0;
      if(pointerOn){
        const d = Math.hypot(c.cx-px, c.cy-py);
        target = Math.max(0, 1 - d/radius);
        target = target*target*(3-2*target);
      }
      if(sweep > -9000){
        const sd = Math.abs(c.cy - sweep);
        target = Math.max(target, Math.max(0, 1 - sd/130));
      }
      c.rev += (target - c.rev) * .14;
      if(Math.abs(target - c.rev) > .004) moving = true;
      if(c.rev > .985) continue;               /* fully decoded: photo shows */
      const breathe = .92 + .08*Math.sin(t*1.6 + c.seed + c.cy*.012);
      const size = cell * breathe * (1 - c.rev*.92);
      const a = 1 - c.rev;
      ctx.globalAlpha = a;
      ctx.fillStyle = c.c;
      const o = (cell - size)/2;
      ctx.fillRect(c.x+o, c.y+o, size, size);
      if(c.lum > .78 && c.rev < .5){           /* chrome sparkle on highlights */
        ctx.globalAlpha = a*.55;
        ctx.fillStyle = "#f4f6ff";
        ctx.fillRect(c.x+o, c.y+o, size, Math.max(1,size*.22));
      }
    }
    ctx.globalAlpha = 1;
    if(moving || pointerOn) raf = requestAnimationFrame(frame);
    else raf = requestAnimationFrame(frame);    /* gentle idle breathing */
  }
  function kick(){ if(!raf && visible) raf = requestAnimationFrame(frame); }
  function setPointer(e){
    const r = wrap.getBoundingClientRect();
    px = e.clientX - r.left; py = e.clientY - r.top; pointerOn = true; kick();
  }
  wrap.addEventListener("pointermove", setPointer, {passive:true});
  wrap.addEventListener("pointerdown", setPointer, {passive:true});
  wrap.addEventListener("pointerleave", ()=>{ pointerOn=false; kick(); });
  wrap.addEventListener("pointerup", e=>{ if(e.pointerType!=="mouse"){ pointerOn=false; kick(); } });
  new IntersectionObserver(en=>{
    visible = en[0].isIntersecting;
    if(visible) kick(); else if(raf){ cancelAnimationFrame(raf); raf=0; }
  },{threshold:.05}).observe(wrap);
  let rT; addEventListener("resize",()=>{ clearTimeout(rT); rT=setTimeout(()=>{ build(); kick(); },160); });
  if(imgObj.complete && imgObj.naturalWidth){ build(); kick(); }
  else imgObj.addEventListener("load",()=>{ build(); kick(); });
  /* occasional idle glitch on the hero name */
  if(!reduced){
    setInterval(()=>{ if(Math.random()<.4 && scrollY < innerHeight) glitchBurst(); }, 7000);
  }
})();

})();
