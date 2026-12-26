/*
 * Idioma de la página (español / inglés), sin dependencias.
 *
 * El español vive en index.html. Este archivo solo guarda el inglés:
 * - data-i18n="clave"            -> cambia el texto del elemento.
 * - data-i18n-html="clave"       -> cambia el HTML (solo textos propios de este archivo, nunca de la API).
 * - data-i18n-attr="alt:clave"   -> cambia atributos (alt, placeholder, aria-label, title, data-ask).
 * El idioma elegido se guarda en el navegador. También se puede forzar con ?lang=en o ?lang=es.
 */
(() => {
  "use strict";

  const EN = {
    "meta.title": "WATERisLIFE | Chat with Gota and help bring safe water",
    "meta.description": "WATERisLIFE brings safe drinking water to communities in Africa and Latin America. Ask Gota how we work and how you can donate.",
    "skip": "Skip to chat",
    "logo": "WATERisLIFE, home",
    "nav.label": "Main",
    "nav.chat": "Ask Gota",
    "nav.impact": "Impact",
    "nav.stories": "Stories",
    "nav.help": "How to help",
    "donate": "Donate",
    "photo.hero": "Photo: WATERisLIFE",
    "photo.herrado": "Agua x El Herrado · Acapetahua, Chiapas (Mexico)",
    "photo.kibera": "Youth x WASH · Kibera, Nairobi (Kenya)",
    "photo.ecatepec": "Drops of Life · Ecatepec (Mexico)",
    "photo.usafi": "Usafi Boyz · Kibera, Nairobi (Kenya)",
    "photo.vina": "Bucket filters · Viña del Mar (Chile)",

    "hero.eyebrow": "WATERisLIFE · Safe water, together with communities",
    "hero.title": "Water is not a resource. It is life.",
    "hero.lead": 'WATERisLIFE brings safe drinking water to communities in Africa and Latin America. <strong class="text-hero-foreground">Gota</strong> is your guide: it walks you through each project and shows you how to help.',
    "hero.cta": "Chat with Gota",
    "hero.help": "I want to help",
    "hero.trust": "Gota answers with official WATERisLIFE documents and will never ask for payment details.",

    "chat.label": "Chat with Gota, your WATERisLIFE guide",
    "chat.subtitle": "Your guide to WATERisLIFE",
    "chat.reset": "New conversation",
    "chat.suggestions": "Suggested questions",
    "chat.inputLabel": "Type your question for Gota",
    "chat.placeholder": "Ask anything about WATERisLIFE…",
    "chat.send": "Send question",
    "chat.footnote": "Gota only informs. Donations are always made on the official website.",

    "impact.eyebrow": "Our impact",
    "impact.title": "What has already been achieved with communities",
    "science.num": "4.4 billion",
    "science.text": "people in low- and middle-income countries lack safe drinking water.",
    "science.sub": "Twice what was previously estimated.",
    "science.source": "Source: Science, 2024",
    "impact.photo": "El Herrado residents open their water system in front of the WATERisLIFE plant",
    "impact.people": "People with safe water since 2020",
    "impact.countries": "Countries where it has worked",
    "impact.2025": "People reached in 2025, in 6 countries",
    "impact.offices": "Offices in Chile, Kenya and Mexico",
    "impact.190k": "190,000+",
    "impact.11990": "11,990",
    "goal.eyebrow": "2030 goal",
    "goal.title": "1,000,000 people with safe drinking water",
    "goal.now": '<strong class="text-foreground">190,000+</strong> already have it',
    "goal.bar": "Progress toward the 2030 goal",
    "goal.note": "Every donation brings one more community closer to that goal.",
    "why.eyebrow": "Why it is different",
    "why.title": "Between 30% and 50% of water projects fail worldwide.",
    "why.p1": "Not for lack of money, but for lack of long-term commitment, community ownership and good planning.",
    "why.p2": "That is why WATERisLIFE stays: it listens to each community and builds with it, so the water keeps flowing for years.",
    "why.ask": "Ask Gota how we do it →",
    "why.q": "How does WATERisLIFE work with communities?",

    "stories.eyebrow": "Real stories",
    "stories.title": "Projects that communities keep running",
    "stories.ask": "Read the full story with Gota →",
    "tag.kenya": "Kenya",
    "tag.mexico": "Mexico",
    "tag.chile": "Chile",
    "kibera.alt": "Children at a WATERisLIFE water point in Kibera, Nairobi",
    "kibera.num": "5,000+",
    "kibera.unit": "people reached",
    "kibera.text": "A youth group runs safe water, toilets and showers as a solar-powered community business.",
    "kibera.q": "What is the Youth x WASH project in Kibera?",
    "ecatepec.alt": "Children and the WATERisLIFE team in front of the kindergarten's rainwater system",
    "ecatepec.num": "500,000",
    "ecatepec.unit": "liters of rainwater captured each year",
    "ecatepec.text": "A kindergarten captures, filters and stores rainwater, so 1,200 people have safe water.",
    "ecatepec.q": "What is Drops of Life in Ecatepec, Mexico?",
    "vina.alt": "A WATERisLIFE volunteer installs a bucket filter next to a neighbor",
    "vina.num": "1,600",
    "vina.unit": "people with safe water in Reñaca Alto",
    "vina.title": "Filters in Viña del Mar",
    "vina.text": "400 bucket filters, one per family, together with the City of Viña del Mar. After the 2024 wildfires, they came back with emergency aid.",
    "vina.q": "What did they do in Viña del Mar, Chile?",
    "gallery.label": "Project photos",
    "gallery.2": "A family in El Herrado toasts with glasses of safe drinking water",
    "gallery.3": "Young volunteers with a World Cleanup Day banner",
    "gallery.4": "The WATERisLIFE team and local youth in front of a wall with the logo",

    "donate.eyebrow": "Donate",
    "donate.title": "Help more communities get water that lasts",
    "donate.lead": "Choose how to help. All donations are made at waterislife.org.",
    "once.eyebrow": "One time",
    "once.title": "One-time donation",
    "once.text": "Support community-led water, sanitation and hygiene projects today.",
    "once.cta": "Donate now",
    "monthly.badge": "Greatest impact",
    "monthly.eyebrow": "Every month",
    "monthly.title": "Monthly donor",
    "monthly.text": "Steady support makes long-term planning possible, which is exactly what keeps a water project from failing.",
    "monthly.cta": "Donate monthly",
    "campaign.eyebrow": "Campaign",
    "campaign.title": "Water and dignity in Kenya",
    "campaign.text": "Aims to bring clean water and working toilets to more than 20,000 people.",
    "campaign.cta": "Support the campaign",
    "transparency": '<strong class="text-foreground">Transparency:</strong> 501(c)(3) nonprofit in the United States (EIN 93-3658629). According to its Form 990, in 2025 98.6% of its expenses went to water, sanitation and hygiene programs.',
    "financials": "See financials →",

    "footer.tagline": "501(c)(3) organization · Offices in Chile, Kenya and Mexico",
    "footer.credit": "WATERisLIFE information assistant. Donations are made only at waterislife.org.",
    "floating": "Talk to Gota",
  };

  const CLAVE = "waterislife-idioma";
  const oyentes = [];
  const originales = new WeakMap(); // texto en español de cada elemento, leído del HTML
  let idioma = "es";

  function elegirInicial() {
    const param = new URLSearchParams(location.search).get("lang");
    if (param === "en" || param === "es") return param;
    try {
      const guardado = localStorage.getItem(CLAVE);
      if (guardado === "en" || guardado === "es") return guardado;
    } catch { /* almacenamiento bloqueado */ }
    return (navigator.language || "").toLowerCase().startsWith("en") ? "en" : "es";
  }

  function original(el, campo, valor) {
    let mapa = originales.get(el);
    if (!mapa) originales.set(el, (mapa = {}));
    if (!(campo in mapa)) mapa[campo] = valor;
    return mapa[campo];
  }

  function traducir(clave, espanol) {
    return idioma === "en" && clave in EN ? EN[clave] : espanol;
  }

  function aplicar() {
    document.documentElement.lang = idioma;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = traducir(el.dataset.i18n, original(el, "text", el.textContent));
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = traducir(el.dataset.i18nHtml, original(el, "html", el.innerHTML));
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      for (const par of el.dataset.i18nAttr.split(";")) {
        const [attr, clave] = par.split(":").map((s) => s.trim());
        if (!attr || !clave) continue;
        el.setAttribute(attr, traducir(clave, original(el, attr, el.getAttribute(attr) || "")));
      }
    });
    document.querySelectorAll("#lang-toggle [data-lang]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.lang === idioma));
    });
  }

  function fijar(nuevo) {
    idioma = nuevo === "en" ? "en" : "es";
    try { localStorage.setItem(CLAVE, idioma); } catch { /* sin almacenamiento */ }
    aplicar();
    oyentes.forEach((fn) => fn(idioma));
  }

  window.WATERISLIFE_I18N = {
    idioma: () => idioma,
    fijar,
    alCambiar: (fn) => oyentes.push(fn),
  };

  idioma = elegirInicial();
  aplicar();
  document.querySelectorAll("#lang-toggle [data-lang]").forEach((b) => {
    b.addEventListener("click", () => { if (b.dataset.lang !== idioma) fijar(b.dataset.lang); });
  });
})();
