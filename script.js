(function(){
"use strict";
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const hasGsap = typeof gsap !== "undefined";

/* ---------- i18n ---------- */
const dict = {
  sv:{
    navWork:"Arbete",navExp:"Erfarenhet",navAbout:"Om mig",navContact:"Kontakt",
    heroMeta:"Stockholm, Sverige — Marketing Specialist",
    heroLede:"Hej, jag är Steven. Jag marknadsför svenska varumärken mot världen — och mot kinesiska målgrupper — på tre språk. Jag skriver sidan, filmar videon, designar kampanjen och bygger butiken den landar i. De flesta team delar det på tre personer. Jag har aldrig sett poängen.",
    heroCta1:"Se arbetet ↓",heroCap:"Steven Lu — UI/UX & marknadsföring",
    num1:"visningar på en video — Evan Beauty Center, planerad, filmad & klippt av mig",
    num2:"gilla-markeringar på samma video. Kroken först, produkten sen.",
    num3:"arbetsspråk — mandarin modersmål, svenska & engelska flytande",
    num4:"det svenska heritage-varumärke jag marknadsför idag: Plantamed, Slätviken",
    workTitle:"Utvalt arbete",workSub:"Grupperat per arbetsplats, nyast först. Öppna ett företag för att se arbetet — varför det finns, hur jag gjorde det, vad jag gjorde det med.",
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
    case1:"Jag designade och byggde plantamed.se och driver innehållet från ax till limpa: produkttexter och kampanjcopy på tre språk, WordPress/WooCommerce-listor strukturerade för sök, säljmaterial för distributörer kontrollerat mot märkningsregler tillsammans med regulatoriska kollegor, och exportdokumentation för partners från JD International i Kina till Faire wholesale.",
    igKick:"Sociala medier & video",igTitle:"Plantamed & BioAsia — innehåll som börjar med en riktig fråga",
    case2:"Kosttillskottsinnehåll faller när det låter som en etikett. Jag planerar kring frågorna folk faktiskt ställer — sömn, energi, en nordisk vinterrutin — och skriver, filmar och klipper det själv. LinkedIn, Facebook och Instagram för Plantamed; LinkedIn, Facebook och YouTube för BioAsia. Varje omgång granskas mot siffrorna innan nästa planeras.",
    evanKick:"Innehåll & tillväxt",evanTitle:"Evan Beauty Center — en video, 232 000 visningar, 15 000 gilla-markeringar",
    case3:"Som Marketing Coordinator drev jag salongens Instagram och TikTok från ax till limpa — planering, filmning, klippning — plus kampanjer, influencers och vägen från inlägg till bokning via Bokadirekt. Intäktsuppföljning i Excel avgjorde vad vi gjorde härnäst.",
    evanVidKick:"Evan Beauty Center & Evan Head Spa",evanVidTitle:"TikTok-videorna jag filmade & klippte — head spa-ritualer, ansiktsbehandlingar, salongsgolvet",
    evanVidBody:"Ett urval från @evanheadspa och @evanbeautycenter, 2024–25: varje video planerad, filmad och klippt av mig, från Sveriges första koreanska head spa till koreanska LED-ansiktsbehandlingar.",
    evanCap1:"Head spa-ritual · 10,5 tn visningar",evanCap2:"Ångbåge head spa · 7,5 tn visningar",evanCap3:"Ren avslappning · 5,3 tn visningar",evanCap4:"Head spa för män · 3,3 tn visningar",evanCap5:"Head spa-behandling · 4,8 tn visningar",evanCap6:"Koreansk LED-ansiktsbehandling · 5,0 tn visningar",
    skokWhen:"UI/UX-studier",skokKick:"UX-forskning",skokTitle:"Skokloster slott — UX-forskning för en besöksupplevelse",
    skokBody:"Personas, empathy maps, kundresor och lo-fi- till hi-fi-prototyper för Skokloster slott, från mina UI/UX-studier — forskningsvanan jag fortfarande tar med till varje kampanj: se vad folk gör, designa sedan nästa steg.",
    yifangKick:"Grafisk design",yifangTitle:"YiFang — affischserie för ett frukttevarumärke",
    yifangBody:"Där det började: en affischserie och webbvisuellt för frukttevarumärket YiFang 2022, inklusive säsongsdesign i begränsad upplaga. Ren grafisk design — typografi, färg och aptit — innan marknadsföring och kod kom in.",
    exp1:"Innehåll för Instagram, Facebook, LinkedIn & Xiaohongshu, Meta Ads-material, influencer-kontakter, WooCommerce-butik, SEO/GEO-artiklar, Klaviyo e-post, A/B-tester — plus JD International & Faire, Sverige–Kina.",
    exp2:"Taxfree-butik och kinesisktalande värdskap ombord på Östersjöfärjor, apr–aug 2026.",
    exp3:"Instagram/TikTok från ax till limpa — video med 232K visningar — kampanjer, influencers, bokningstratt.",
    exp4:"Innehåll, SEO, Hotjar-analys, A/B-test av CTA, Figma-prototyper.",
    exp5:"Butiksförsäljning och momsåterbäring för internationella besökare.",
    exp6when:"Studier",exp6title:"Studerade UI/UX & marknadsföring",
    exp6:"UX-forskning, interaktionsdesign, frontendutveckling, grafisk design och videoproduktion.",
    sk4p:"Mandarin modersmål · Svenska flytande · Engelska flytande",
    expTitle:"Erfarenhet",expSub:"Marknadsföring först — med butiksgolv och färjedäck däremellan. Det märks i texterna.",
    skillTitle:"Verktygslåda",sk1:"Design & video",sk2:"Webb & e-handel",sk3:"Tillväxt & data",sk4:"Språk",
    aboutBig:"Marknadsspecialist i Stockholm inom beauty, hälsa & wellness. Jag driver innehåll, e-handel och SEO/GEO på svenska, engelska och kinesiska marknader — en video på Evan Beauty nådde 232 000 visningar.",
    aboutSmall:"Kandidatexamen i IT, media & design. Jag skriver produktsidan, filmar videon, bygger butiken den landar i och kollar siffrorna efteråt — marknadsföring, design och frontend i ett samtal, inte tre överlämningar.",
    contactKicker:"Har du en roll eller ett projekt?",whichReal:"Vem är den riktiga?",
    whyLabel:"Varför",
    howLabel:"Hur",
    workSub:"Grupperat per arbetsplats, nyast först. Öppna ett företag för att se arbetet — varför det finns, hur jag gjorde det, vad jag gjorde det med.",
    plantWhy:"Plantamed har gjort kosttillskott i Slätviken sedan 1979, men online syntes det inte. Sajten skulle göra tre jobb samtidigt: övertyga en svensk kund, svara en kinesisk köpare och ge distributörer material de faktiskt kan sälja med.",
    plantHow:"Jag byggde om den i WordPress/WooCommerce, strukturerade varje produktsida för sök, skrev texterna på svenska, engelska och mandarin och kontrollerade distributörernas säljmaterial mot märkningsreglerna innan det gick ut. Design i Figma först, sedan bygge — ingen mall.",
    filmWhy:"Man kan inte påstå sig till förtroende med kosttillskott — och i Sverige får man inte ens försöka. Så i stället för påståenden säljer filmen det konkurrenterna inte kan kopiera: var varumärket kommer ifrån.",
    filmHow:"Jag byggde berättelsen baklänges från namnet: en flicka som läser i den svenska skogen, laboratoriet i Slätviken, namnet som skissas fram, vetefält som avslutning. Koncept, manus, produktion och klippning är mina — 102 sekunder, tempot som en kortfilm, inte en annons.",
    igWhy:"Ingen följer ett kosttillskottsvarumärke för etikettens skull. De följer för svar — sömn, energi, att ta sig igenom en nordisk vinter. Innehållet finns för att förtjäna den följningen och sedan flytta folk till butiken.",
    igHow:"Jag utgår från riktiga kundfrågor, skriver manus kring en fråga per inlägg, filmar och klipper själv och granskar siffrorna innan nästa omgång planeras. Samma loop på Instagram, LinkedIn, Facebook och YouTube — olika klipp per kanal.",
    evanWhy:"En salong behöver inte följare, den behöver bokningar. Varje video hade ett jobb: få någon i Stockholm att vilja ha den behandlingen — och göra bokningen till tio sekunder.",
    evanHow:"Kroken i första sekunden, behandlingen redan igång, text inbränd. Sedan det oglamorösa: tio sekunder från inlägg till Bokadirekt-bokning, och intäktskontroll i Excel för att se vilket innehåll som fyllde stolar. Videon med 232K är den loopen när den klickar.",
    evanStat1:"visningar på en video",evanStat2:"gilla-markeringar på samma video",
    evanVidWhy:"Head spa var nytt i Stockholm — de flesta hade aldrig sett ett. Video var snabbaste sättet att förklara en behandling ingen kunde föreställa sig än.",
    evanVidHow:"Jag filmade på salongsgolvet mellan riktiga bokningar: ånga, vatten, LED-ljus, lugnet i det. Korta klipp, trendande ljud där det passade, svenska texter så det funkade utan ljud. Filmat och klippt från ax till limpa av mig.",
    skinVidCap:"Reklamfilm jag gjort för Skinroller · 0:21",
    skinQuizCap:"AI-hudanalysen jag byggde · analysera, matcha, rekommendera",
    skinCodeLink:"se koden ↗",
    skinDemoCap:"Se demon — så funkar det · 1:03",
    skin1No:"Arbete 01",
    skin1Kick:"Reklamfilm · Social annons",
    skin1Title:"Skinroller — ”Välj din avatar”, en reklamfilm på 21 sekunder",
    skin1Body:"En kort reklamfilm för Skinrollers sociala kanaler. Tjugoen sekunder, vertikal, byggd för flödet — inte en nedklippt version av något längre.",
    skin1Why:"Hudvårdsannonser ser alla likadana ut: en burk, ett leende, ett påstående. Den här skulle stoppa scrollen och få produkten att kännas som ett val du gör om dig själv — välj din avatar, välj din hud.",
    skin1How:"Kroken i första sekunden, produkten som svaret, inget slösat. Jag skrev manus, filmade vertikalt för sociala medier och klippte i CapCut — tajt rytm, text inbränd så den funkar utan ljud, slutbild byggd för att kommas ihåg.",
    skin2No:"Arbete 02",
    skin2Kick:"AI-hudanalys · Webbapp, 2024",
    skin2Title:"Skinroller — en AI-hudanalys som rekommenderar rätt produkt",
    skin2Body:"Projektet jag lade mest i under 2024. Folk köper inte hudvård för att de inte kan avgöra vad huden faktiskt behöver. Så jag byggde en webbapp som tittar på ditt ansikte och svarar på den frågan — och sedan pekar på exakt de produkter som passar.",
    skin2Why:"”Jag vet inte vad jag ska köpa” är där hudvårdsförsäljning dör. En guidad analys gör den tvekan till en personlig rekommendation — bättre för kunden, bättre konvertering för butiken.",
    skin2How:"Öppna sidan, tillåt kameran, placera ansiktet i guidecirkeln. face-api.js hittar ansiktet i webbläsaren, Face++ API analyserar det, och du får poäng för hudfett, fukt och känslighet plus flaggade hudproblem. Resultatet matchas mot en databas med 129 produkter som jag strukturerade som JSON — efter hudtyp, produkttyp och beskrivning — och rekommendationerna länkar rakt till produktsidorna. En separat frågesida använder OpenAI API för hudrådgivning i chattform. Integritet först: samtyckesdialog i början, och selfien sparas aldrig. Innan jag byggde körde jag en användarenkät (22 svar) för att förstå vad folk faktiskt fastnar på, skissade pappersprototyper och designade sedan två hi-fi-prototyper i Figma att iterera från.",
    skinFeat1:"Livekamera med ansiktsguide — speglad förhandsvisning, ljustips",
    skinFeat2:"AI-poäng: hudfett · fukt · känslighet · hudproblem",
    skinFeat3:"JSON-databas med 129 produkter matchad mot ditt resultat",
    skinFeat4:"Frågeformulär med OpenAI för uppföljande råd",
    skinFeat5:"Samtyckesdialog — din selfie lagras aldrig",
    skokWhy:"Ett slottsmuseum konkurrerar med allt annat i besökarens telefon. Frågan var enkel: vad får någon att planera resan — och vad behöver de när de väl är där?",
    skokHow:"Intervjuer och observation först, sedan personas och empathy maps, kundresor och lo-fi-skisser som testades innan hi-fi-prototyper i Figma. Forskning före pixlar — vanan jag fortfarande tar med till varje kampanj.",
    yifangWhy:"Fruktte säljer på aptit och säsong. Affischerna skulle få en dryck i begränsad upplaga att kännas som veckans sak att prova, i butik och på webben.",
    yifangHow:"Typografi, färg och fruktfoto gjorde grovjobbet — säsongsupplagor med eget uttryck, designade i Photoshop och Illustrator. Ren grafisk design, innan marknadsföring och kod kom in.",
    catPlantRole:"Marknadsspecialist",
    catEvanRole:"Marknadskoordinator",
    catSkinRole:"Marknads- & UX-koordinator",
    catSkokRole:"UI/UX-studier",
    catYifangRole:"Grafisk design",
    foot:"Designad & byggd för hand — HTML, CSS, JS. Ingen mall."
  }
};
const originals = {};
document.querySelectorAll("[data-i18n]").forEach(el=>{ originals[el.dataset.i18n]=el.textContent; });

/* scramble decode — the signature interaction */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ0123456789/—";
function scramble(el, finalText){
  if(reduced){ el.textContent = finalText; if(el.tagName==="H2") el.dataset.text = finalText; return; }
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
    if(frame < total) requestAnimationFrame(tick); else { el.textContent = finalText; if(el.tagName==="H2") el.dataset.text = finalText; }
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
  gsap.to(".hero .reveal",{opacity:1,y:0,duration:1.1,stagger:.12,ease:"power4.out",
    onComplete:()=>gsap.set(".hero .reveal",{clearProps:"opacity,transform"})});
}
/* safety net: if rAF is throttled or the main thread is saturated
   (per-frame head keying), the intro tween can stall at low opacity
   and leave the hero copy unreadable — force the end state */
setTimeout(()=>{
  document.querySelectorAll(".hero .reveal").forEach(el=>{
    el.style.opacity = "1"; el.style.transform = "none";
  });
  const p = document.querySelector(".preloader");
  if(p) p.remove();
}, 3500);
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
      gsap.to(photo,{x:dx*6,y:dy*4,rotate:dx*.3,duration:.9,ease:"power3.out"});
      gsap.to(".hero-name",{x:dx*-14,duration:.9,ease:"power3.out"});
    });
  }
}

/* ---------- hero head-turn: green-screen video keyed onto the page ----------
   Same idea as Kevin Obeid's matte portrait, but the matte is computed
   per frame: alpha from green dominance (feathered), despill, and
   semi-transparent edge pixels pulled toward grey so no green fringe.
   Static cutout is only the poster while the video loads (or for
   reduced-motion). Slow devices get a lower keying resolution and
   frame-skipping instead of being dropped to the still image. */
(function(){
  const fig = document.querySelector(".hero-figure");
  const vid = fig && fig.querySelector(".hero-head-src:not(.hero-head-src-ae)");
  const vidAe = fig && fig.querySelector(".hero-head-src-ae");
  const cvs = fig && fig.querySelector(".hero-head");
  if(!fig || !vid || !cvs) return;
  /* identity state shared with the contact switch (window hook below) */
  let mode = "real", morph = 0, morphDir = 0; /* morph 0=real 1=æ */
  window.__setIdentity = m => setMode(m);
  function setMode(m){
    if(m === mode) return;
    mode = m;
    fig.classList.toggle("mode-ae", m === "ae");
    fig.setAttribute("aria-pressed", m === "ae" ? "true" : "false");
    document.querySelectorAll(".identity-switch button").forEach(b=>
      b.classList.toggle("active", b.dataset.mode === m));
    morphDir = m === "ae" ? 1 : -1;
    if(reduced) morph = m === "ae" ? 1 : 0;
    if(vidAe && m === "ae"){ vidAe.muted = true; vidAe.play().catch(()=>{}); }
  }
  if(!reduced){
    fig.addEventListener("mouseenter", ()=>{ if(fine) setMode("ae"); });
    fig.addEventListener("mouseleave", ()=>{ if(fine) setMode("real"); });
    fig.addEventListener("click", ()=>{ if(!fine) setMode(mode === "ae" ? "real" : "ae"); });
    fig.addEventListener("keydown", e=>{
      if(e.key === "Enter" || e.key === " "){ e.preventDefault(); setMode(mode === "ae" ? "real" : "ae"); }
    });
  }else{
    fig.addEventListener("click", ()=>setMode(mode === "ae" ? "real" : "ae"));
  }
  if(reduced){
    vid.removeAttribute("autoplay");
    vid.pause(); vid.removeAttribute("src"); vid.load();
    if(vidAe){ vidAe.pause(); vidAe.removeAttribute("src"); vidAe.load(); }
    return; /* static cutouts only, click swaps REAL/æ */
  }
  if(vidAe){ vidAe.muted = true; vidAe.defaultMuted = true; vidAe.playsInline = true; }
  /* iOS Safari only autoplays when muted is set as a property, not
     just the attribute — set both, plus inline playback */
  vid.muted = true; vid.defaultMuted = true;
  vid.playsInline = true; vid.setAttribute("playsinline","");
  const ctx = cvs.getContext("2d",{willReadFrequently:true});
  if(!ctx) return;
  /* canvas resolution: display size × dpr, clamped for perf */
  const dispW = fig.clientWidth || 440;
  let W = Math.round(Math.min(512, Math.max(340, dispW * Math.min(devicePixelRatio||1, 1.4))));
  let H = Math.round(W * 16 / 9);
  cvs.width = W; cvs.height = H;
  /* bottom rows fade into the black page (torso bleed) */
  let rowFade = makeFade(H);
  function makeFade(h){
    const f = new Float32Array(h).fill(1), fs = Math.round(h * .9);
    for(let y=fs; y<h; y++) f[y] = 1 - (y-fs)/(h-fs) * .85;
    return f;
  }

  let live = false, running = false, dead = false;
  let frames = 0, slowMs = 0, skip = 0, tick = 0;
  const rvfc = "requestVideoFrameCallback" in HTMLVideoElement.prototype;

  const offA = document.createElement("canvas"), offB = document.createElement("canvas");
  const octxA = offA.getContext("2d",{willReadFrequently:true});
  const octxB = offB.getContext("2d",{willReadFrequently:true});
  function keyInto(v, oc, octx){
    if(oc.width !== W || oc.height !== H){ oc.width = W; oc.height = H; }
    octx.drawImage(v, 0, 0, W, H);
    const img = octx.getImageData(0, 0, W, H), d = img.data;
    for(let y=0; y<H; y++){
      const fade = rowFade[y];
      let i = y * W * 4;
      const end = i + W * 4;
      for(; i<end; i+=4){
        const r = d[i], g = d[i+1], b = d[i+2];
        const dom = g - (r > b ? r : b);
        if(dom >= 90){ d[i+3] = 0; continue; }        /* pure green screen */
        let a = 1;
        if(dom > 20){ a = (90 - dom) / 70; a = a*a*(3 - 2*a); } /* feather */
        let gg = g, bb = b;
        const cap = (r + b) / 2 + 2;
        if(gg > cap) gg = cap;                        /* despill */
        if(r < 90 && bb > r + 18) bb = r + 18;        /* kill teal in hair */
        if(a < 1){                                    /* edge pixels → grey */
          const grey = .299*r + .587*gg + .114*bb, m = (1-a) * .85;
          d[i]   = r  + (grey - r)  * m;
          d[i+1] = gg + (grey - gg) * m;
          d[i+2] = bb + (grey - bb) * m;
        }else{ d[i+1] = gg; d[i+2] = bb; }
        d[i+3] = 255 * a * fade;
      }
    }
    octx.putImageData(img, 0, 0);
  }
  function draw(){
    const t0 = performance.now();
    if(morphDir !== 0){
      morph += morphDir * .045;
      if(morph >= 1){ morph = 1; morphDir = 0; }
      if(morph <= 0){ morph = 0; morphDir = 0; }
    }
    const aeReady = vidAe && vidAe.readyState >= 2;
    if(morph === 0 || !aeReady){
      keyInto(vid, offA, octxA);
      ctx.clearRect(0,0,W,H); ctx.drawImage(offA,0,0);
    }else if(morph === 1){
      keyInto(vidAe, offB, octxB);
      ctx.clearRect(0,0,W,H); ctx.drawImage(offB,0,0);
    }else{
      /* slice morph: horizontal bands alternate real/æ with a
         slight horizontal offset that settles as the morph lands */
      keyInto(vid, offA, octxA);
      keyInto(vidAe, offB, octxB);
      ctx.clearRect(0,0,W,H);
      const bands = 14, bh = H / bands, settle = Math.sin(morph * Math.PI);
      for(let i=0;i<bands;i++){
        const useAe = (i / bands) < morph;
        const dx = (i % 2 ? 1 : -1) * settle * 14;
        ctx.drawImage(useAe ? offB : offA, 0, i*bh, W, bh+1, dx, i*bh, W, bh+1);
      }
    }
    if(!live){ live = true; fig.classList.add("head-live"); }
    /* adaptive quality, never a hard fallback: if keying is slow,
       shrink the canvas once and skip every other frame — the head
       keeps turning, just at a lower resolution */
    if(frames < 120){
      slowMs += performance.now() - t0; frames++;
      if(frames === 120 && slowMs / 120 > 24 && W > 300){
        W = Math.round(W * .68); H = Math.round(W * 16 / 9);
        cvs.width = W; cvs.height = H; rowFade = makeFade(H);
        skip = 1;
      }
    }
  }
  let gen = 0;
  function loop(my){
    if(!running || dead || my !== gen) return;
    if(vid.readyState >= 2 && !vid.paused && (tick++ % (skip+1) === 0)) draw();
    if(rvfc) vid.requestVideoFrameCallback(()=>loop(my));
    else requestAnimationFrame(()=>loop(my));
  }
  function tryPlay(){
    vid.muted = true;
    const p = vid.play();
    if(p) p.catch(()=>{ /* autoplay refused for now — retry on the
      first user gesture instead of giving up to the still image */
      const retry = ()=>{ vid.play().catch(()=>{}); };
      addEventListener("pointerdown", retry, {once:true});
      addEventListener("touchstart", retry, {once:true});
      addEventListener("scroll", retry, {once:true, passive:true});
    });
  }
  function start(){
    if(running || dead) return;
    running = true;
    tryPlay();
    if(vidAe){ vidAe.muted = true; vidAe.play().catch(()=>{}); } /* keep æ warm for instant morph */
    loop(++gen);
  }
  function stop(){ running = false; gen++; vid.pause(); if(vidAe) vidAe.pause(); }
  function fallback(){
    dead = true; stop();
    fig.classList.remove("head-live");
    vid.removeAttribute("src"); vid.load();
  }
  let retries = 0;
  function recover(){
    if(live || dead) return;
    if(retries++ < 2){ vid.load(); if(running) tryPlay(); }
    else fallback();
  }
  vid.addEventListener("error", recover);
  vid.addEventListener("stalled", ()=>{ if(!live) setTimeout(()=>{ if(!live && vid.readyState < 2) recover(); }, 6000); });
  /* paint the first keyed frame as soon as data arrives, even if
     playback is still waiting on autoplay permission */
  vid.addEventListener("loadeddata", ()=>{ if(!live && vid.readyState >= 2) draw(); });
  /* only key frames while the hero is on screen */
  if("IntersectionObserver" in window){
    new IntersectionObserver(entries=>{
      entries.forEach(en=>{ en.isIntersecting ? start() : stop(); });
    },{threshold:0, rootMargin:"600px 0px"}).observe(fig);
  }else start();
  document.addEventListener("visibilitychange", ()=>{
    if(document.hidden) stop();
    else if(fig.getBoundingClientRect().bottom > 0) start();
  });
})();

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

/* ---------- work by workplace: accordion categories (all collapsed) ---------- */
function setCat(cat, open){
  cat.classList.toggle("open", open);
  const btn = cat.querySelector(".cat-head");
  if(btn) btn.setAttribute("aria-expanded", String(open));
  if(!open){
    cat.querySelectorAll("video").forEach(v=>{ if(!v.paused) v.pause(); });
  }else{
    /* anything already in view must end visible even if its
       scroll-reveal trigger was measured while collapsed */
    requestAnimationFrame(()=>{
      cat.querySelectorAll(".reveal").forEach(el=>{
        if(el.getBoundingClientRect().top < innerHeight*.92){
          el.style.opacity = "1"; el.style.transform = "none";
        }
      });
    });
  }
  if(hasGsap && typeof ScrollTrigger!=="undefined"){
    ScrollTrigger.refresh();
    setTimeout(()=>ScrollTrigger.refresh(), 850);
  }
}
document.querySelectorAll(".cat").forEach(cat=>{
  const btn = cat.querySelector(".cat-head");
  if(btn) btn.addEventListener("click", ()=>setCat(cat, !cat.classList.contains("open")));
});
/* deep link: #work-plantamed etc. opens that category */
if(location.hash.startsWith("#work-")){
  const target = document.querySelector(location.hash + ".cat");
  if(target) setCat(target, true);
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


/* ---------- v15 · WDA interactions ---------- */
/* fracture headings */
document.querySelectorAll(".sec-head h2").forEach(h=>{
  h.dataset.text = h.textContent;
  const line = document.createElement("i");
  line.className = "fracture-line"; line.setAttribute("aria-hidden","true");
  h.appendChild(line);
});
if(!reduced && "IntersectionObserver" in window){
  const fio = new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting){ en.target.classList.add("fractured"); fio.unobserve(en.target); }
    });
  },{threshold:.4});
  document.querySelectorAll(".sec-head").forEach(el=>fio.observe(el));
}else{
  document.querySelectorAll(".sec-head").forEach(el=>el.classList.add("fractured"));
}
/* identity switch (contact) — sets hero form and shows it */
document.querySelectorAll(".identity-switch button").forEach(b=>{
  b.addEventListener("click",()=>{
    if(window.__setIdentity) window.__setIdentity(b.dataset.mode);
    const fig = document.getElementById("heroFigure");
    if(fig){ lenis ? lenis.scrollTo(fig,{offset:-90}) : fig.scrollIntoView({behavior:reduced?"auto":"smooth"}); }
  });
});
/* clone afterimages + scroll-velocity slice glitch */
if(!reduced){
  const name = document.querySelector(".hero-name");
  const clones = [];
  if(name){
    for(let i=0;i<2;i++){
      const c = document.createElement("span");
      c.className = "clone"; c.setAttribute("aria-hidden","true");
      c.innerHTML = '<span class="line">STEVEN</span><span class="line">LU</span>';
      name.appendChild(c); clones.push({el:c,x:0,y:0,lag:.10 - i*.035});
    }
  }
  let tx=0, ty=0, lastY=scrollY, gx=0;
  addEventListener("mousemove",e=>{
    tx = (e.clientX/innerWidth - .5) * -34;
    ty = (e.clientY/innerHeight - .5) * -16;
  },{passive:true});
  (function wdaLoop(){
    const dy = scrollY - lastY; lastY = scrollY;
    /* clone lag: copies trail the name, opacity from motion energy */
    const energy = Math.min(1, Math.abs(dy)/46 + Math.abs(tx)/90);
    clones.forEach((c,i)=>{
      c.x += (tx*(1+i*.7) - c.x) * c.lag;
      c.y += (ty*(1+i*.7) + dy*.35*(i+1) - c.y) * c.lag;
      const drift = Math.min(1, Math.hypot(c.x-tx, c.y-ty)/42);
      c.el.style.transform = `translate(${c.x}px,${c.y}px)`;
      c.el.style.opacity = (drift * (i===0?.5:.28)).toFixed(3);
    });
    /* slice glitch only on genuinely fast scroll, decays fast */
    const target = Math.abs(dy) > 42 ? Math.max(-6, Math.min(6, dy*.06)) : 0;
    gx += (target - gx) * .35;
    if(Math.abs(gx) < .05) gx = 0;
    document.documentElement.style.setProperty("--gx", gx.toFixed(2)+"px");
    requestAnimationFrame(wdaLoop);
  })();
}

})();
