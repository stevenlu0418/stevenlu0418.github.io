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
    expTitle:"Erfarenhet",expSub:"Marknadsföring först — med butiksgolv och färjedäck däremellan. Det märks i texterna.",
    skillTitle:"Verktygslåda",sk1:"Design & video",sk2:"Webb & e-handel",sk3:"Tillväxt & data",sk4:"Språk",
    aboutBig:"Bas i Stockholm. Jag koordinerar partners i Sverige och Kina, skriver produktsidan på tre språk, filmar videon och kollar siffrorna efteråt.",
    aboutSmall:"Den mixen — digital marknadsföring, e-handel och en designutbildning — är poängen. De flesta team skickar arbetet mellan marknadsförare, designer och utvecklare. Med mig är det ett samtal.",
    contactKicker:"Har du en roll eller ett projekt?",
    foot:"Designad & byggd för hand — HTML, CSS, JS. Ingen mall."
  },
  zh:{
    navWork:"作品",navExp:"经历",navAbout:"关于",navContact:"联系",
    heroMeta:"瑞典斯德哥尔摩 — Plantamed AB 市场专员",
    heroLede:"你好，我是 Steven。我用三种语言把瑞典品牌推向世界，也把它们带给中文受众。页面我写、视频我拍、活动我设计、承接流量的网店我来建。多数团队把这些分给三个人，我一直没觉得有这个必要。",
    heroCta1:"看作品 ↓",heroCap:"Steven Lu — IT、媒体与设计，南泰尔耶大学",
    num1:"一条视频的播放量 — Evan Beauty Center，我策划、拍摄、剪辑",
    num2:"同一条视频的点赞。钩子先行，产品随后。",
    num3:"种工作语言 — 中文母语，瑞典语与英语流利",
    num4:"我现在负责的瑞典老品牌：Plantamed，创立于 Slätviken",
    workTitle:"精选作品",workSub:"真实品牌、真实渠道、拿得出手的数字。",
    filmKick:"品牌片 · 创意、制作与剪辑",
    filmTitle:"Plantamed 品牌片 — 森林里的童年、一间实验室、一个名字的诞生。",
    filmBody:"我为 Plantamed 做的 102 秒品牌故事：从在瑞典森林里读书的女孩，到 Slätviken 实验室里一笔笔勾勒出品牌名，最后落在麦田。点播放，记得开声音。",
    filmPlay:"播放品牌片 · 1:42",filmCap:"Plantamed 品牌片 · 创意、制作、剪辑均由我完成",
    igXmasCap:"圣诞 Reel · 来自老城的 “God jul”",
    expTitle:"经历",expSub:"以营销为主线，中间穿插零售与邮轮一线。文案里看得出来。",
    skillTitle:"工具箱",sk1:"设计与视频",sk2:"网站与电商",sk3:"增长与数据",sk4:"语言",
    aboutBig:"常驻斯德哥尔摩。我协调瑞典与中国的合作伙伴，用三种语言写产品页，拍视频，事后复盘数据。",
    aboutSmall:"数字营销、电商加设计背景，这个组合就是重点。多数团队在营销、设计、开发之间来回交接，和我合作只是一次对话。",
    contactKicker:"有职位或项目想聊？",
    foot:"纯手工设计与开发 — HTML、CSS、JS。没有模板。"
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
  document.documentElement.lang = lang==="zh" ? "zh-CN" : lang;
  document.querySelectorAll(".lang button").forEach(b=>b.classList.toggle("active", b.dataset.lang===lang));
  document.querySelectorAll("[data-i18n]").forEach((el,i)=>{
    const key = el.dataset.i18n;
    const text = lang==="en" ? originals[key] : (dict[lang][key] || originals[key]);
    if(text && text !== el.textContent) setTimeout(()=>scramble(el,text), i*35);
  });
}
document.querySelectorAll(".lang button").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.lang)));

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
  document.querySelectorAll(".case-media img,.stack-main,.hero-photo img").forEach(img=>{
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
  document.querySelectorAll(".case-media,.ig-grid,.poster-strip,.case-media-stack,.contact-mail,.film-frame").forEach(el=>{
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
})();
