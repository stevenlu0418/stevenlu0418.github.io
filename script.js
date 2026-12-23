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
    heroCta1:"Se arbetet ↓",heroCap:"Steven Lu — UI/UX & marknadsföring",
    num1:"visningar på en video — Evan Beauty Center, planerad, filmad & klippt av mig",
    num2:"gilla-markeringar på samma video. Kroken först, produkten sen.",
    num3:"arbetsspråk — mandarin modersmål, svenska & engelska flytande",
    num4:"det svenska heritage-varumärke jag marknadsför idag: Plantamed, Slätviken",
    workTitle:"Utvalt arbete",workSub:"Nyast först. Riktiga varumärken, riktiga kanaler, siffror jag kan peka på.",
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
    plantTag:"Sajten jag designade & byggde",plantKick:"Webbdesign, e-handel & SEO",
    plantTitle:"Plantamed — ett svenskt kosttillskottsvarumärke från 1979, ombyggt online",
    case1:"Jag designade och byggde plantamed.net och driver innehållet från ax till limpa: produkttexter och kampanjcopy på tre språk, WordPress/WooCommerce-listor strukturerade för sök, säljmaterial för distributörer kontrollerat mot märkningsregler tillsammans med regulatoriska kollegor, och exportdokumentation för partners från JD International i Kina till Faire wholesale.",
    igKick:"Sociala medier & video",igTitle:"Plantamed & BioAsia — innehåll som börjar med en riktig fråga",
    case2:"Kosttillskottsinnehåll faller när det låter som en etikett. Jag planerar kring frågorna folk faktiskt ställer — sömn, energi, en nordisk vinterrutin — och skriver, filmar och klipper det själv. LinkedIn, Facebook och Instagram för Plantamed; LinkedIn, Facebook och YouTube för BioAsia. Varje omgång granskas mot siffrorna innan nästa planeras.",
    evanKick:"Innehåll & tillväxt",evanTitle:"Evan Beauty Center — en video, 232 000 visningar, 15 000 gilla-markeringar",
    case3:"Som Marketing Coordinator planerade, filmade och klippte jag salongens Instagram- och TikTok-innehåll, designade kampanjgrafik, drev influencersamarbeten och byggde om vägen från inlägg till bokning via webbplatsen och Bokadirekt. Kundfeedback och Excel-uppföljning av intäkter/lager slöt loopen — innehållsbeslut kom från data, inte smak.",
    skokWhen:"UI/UX-studier",skokKick:"UX-forskning",skokTitle:"Skokloster slott — UX-forskning för en besöksupplevelse",
    skokBody:"Personas, empathy maps, kundresor och lo-fi- till hi-fi-prototyper för Skokloster slott, från mina UI/UX-studier — forskningsvanan jag fortfarande tar med till varje kampanj: se vad folk gör, designa sedan nästa steg.",
    yifangKick:"Grafisk design",yifangTitle:"YiFang — affischserie för ett frukttevarumärke",
    yifangBody:"Där det började: en affischserie och webbvisuellt för frukttevarumärket YiFang 2022, inklusive säsongsdesign i begränsad upplaga. Ren grafisk design — typografi, färg och aptit — innan marknadsföring och kod kom in.",
    exp1:"Innehåll på tre språk, e-handel, sociala medier för Plantamed & BioAsia, distributörs- & exportkoordinering Sverige–Kina.",
    exp2:"Säsongsbutik och värdskap på mandarin ombord på Östersjöfärjor.",
    exp3:"Instagram/TikTok från ax till limpa — video med 232K visningar — kampanjer, influencers, bokningstratt.",
    exp4:"Innehåll, SEO, Hotjar-analys, A/B-test av CTA, Figma-prototyper.",
    exp5:"Butiksförsäljning och momsåterbäring för internationella besökare.",
    exp6when:"Studier",exp6title:"Studerade UI/UX & marknadsföring",
    exp6:"UX-forskning, interaktionsdesign, frontendutveckling, grafisk design och videoproduktion.",
    sk4p:"Mandarin modersmål · Svenska flytande · Engelska flytande",
    expTitle:"Erfarenhet",expSub:"Marknadsföring först — med butiksgolv och färjedäck däremellan. Det märks i texterna.",
    skillTitle:"Verktygslåda",sk1:"Design & video",sk2:"Webb & e-handel",sk3:"Tillväxt & data",sk4:"Språk",
    aboutBig:"Bas i Stockholm. Jag koordinerar partners i Sverige och Kina, skriver produktsidan på tre språk, filmar videon och kollar siffrorna efteråt.",
    aboutSmall:"Den mixen — digital marknadsföring, e-handel och UI/UX-design — är poängen. De flesta team skickar arbetet mellan marknadsförare, designer och utvecklare. Med mig är det ett samtal.",
    contactKicker:"Har du en roll eller ett projekt?",
    foot:"Designad & byggd för hand — HTML, CSS, JS. Ingen mall."
  }
};
const originals = {};
document.querySelectorAll("[data-i18n]").forEach(el=>{ originals[el.dataset.i18n]=el.textContent; });

/* scramble decode — the signature interaction */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789/—";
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
document.querySelectorAll(".lang button").forEach(b=>b.addEventListener("click",()=>{ setLang(b.dataset.lang); }));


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
  const hero = document.querySelector(".hero"), photo = document.querySelector(".hero-figure");
  if(hero && photo && hasGsap){
    hero.addEventListener("mousemove",e=>{
      const dx=(e.clientX/innerWidth-.5), dy=(e.clientY/innerHeight-.5);
      gsap.to(photo,{x:dx*18,y:dy*10,rotate:dx*1.1,duration:.9,ease:"power3.out"});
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

})();
