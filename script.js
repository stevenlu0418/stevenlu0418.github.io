document.getElementById('year').textContent = new Date().getFullYear();
const dict = {
  sv: {
    nav_work:'Arbete', nav_process:'Process', nav_about:'Om mig', nav_contact:'Kontakt',
    kicker:'Stockholm, Sverige · Svenska / Engelska / Kinesiska',
    h1:'Jag förvandlar innehåll till kunder — strategi, design och kod i samma händer.',
    lede:'Jag heter Steven Lu och är marknadschef på Plantamed. Jag byggde företagets webbplats och driver dess sociala innehåll från början till slut: ämnesval, produktion, publicering och sidorna innehållet landar på.',
    cta_work:'Se arbetet', cta_contact:'Hör av dig',
    hero_cap:'Från plantamed.net — sajten jag designade och byggde för Plantamed.',
    work_h:'Utvalda arbeten', process_h:'Så arbetar jag', about_h:'Om mig', contact_h:'Kontakt',
    s1h:'Strategi & ämnen', s1p:'Utgå från publikens frågor och marknadssignaler, inte produktbladet.',
    s2h:'Innehåll & design', s2p:'Jag skriver, filmar och designar själv — text, bild och layout i ett svep.',
    s3h:'Bygg & publicera', s3p:'Lansera sidan eller inlägget, strukturerat för sök och plattform.',
    s4h:'Följ upp & justera', s4p:'Se vad folk faktiskt gjorde, ändra nästa omgång — upprepa inte bara.',
    about_p1:'Jag studerade IT, medier och design vid Södertörns högskola i Stockholm. Den blandningen fastnade: jag tänker som en marknadsförare, designar som en medievetare och bygger som en frontendutvecklare.',
    about_p2:'Idag är jag marknadschef på Plantamed, ansvarig för sociala medier, ämnesval och innehållsproduktion — och för webbplatsen all trafik landar på. Jag arbetar på svenska, engelska och kinesiska.',
    contact_p:'Har du en roll eller ett projekt där marknadsföring, design och kod behöver vara samma person?'
  },
  zh: {
    nav_work:'作品', nav_process:'流程', nav_about:'关于', nav_contact:'联系',
    kicker:'瑞典斯德哥尔摩 · 瑞典语 / 英语 / 中文',
    h1:'我把内容变成客户——策略、设计和代码，在同一个人手里完成。',
    lede:'我是 Steven Lu，Plantamed 的市场经理。公司官网是我做的，社媒内容也由我全程负责：选题、制作、发布，以及内容最终落地的页面。',
    cta_work:'看作品', cta_contact:'联系我',
    hero_cap:'来自 plantamed.net——我为 Plantamed 设计并搭建的官网。',
    work_h:'精选作品', process_h:'我的工作方式', about_h:'关于我', contact_h:'联系',
    s1h:'策略与选题', s1p:'从受众的问题和市场信号出发，而不是从产品说明书出发。',
    s2h:'内容与设计', s2p:'文案、拍摄、设计都自己做，一次成型。',
    s3h:'搭建与发布', s3p:'页面或帖子上线时就为搜索和平台做好结构。',
    s4h:'复盘与调整', s4p:'看用户实际做了什么，下一轮就改什么，而不是重复上一轮。',
    about_p1:'我在斯德哥尔摩的南泰利耶大学学 IT、媒体与设计。这个组合留了下来：用营销的脑子想问题，用媒体设计的眼光做视觉，用前端开发的手把东西做出来。',
    about_p2:'现在我是 Plantamed 的市场经理，负责社媒运营、选题和内容制作，也负责所有流量最终落地的官网。我用瑞典语、英语和中文工作——受众用什么语言，我就用什么语言。',
    contact_p:'有没有一个岗位或项目，需要营销、设计和代码是同一个人？'
  }
};
const originals = {};
document.querySelectorAll('[data-i18n]').forEach(el => originals[el.dataset.i18n] = el.textContent);
document.querySelectorAll('.lang button').forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.dataset.lang;
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('active', b === btn));
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      el.textContent = (lang === 'en' ? originals[key] : (dict[lang][key] || originals[key]));
    });
  });
});
