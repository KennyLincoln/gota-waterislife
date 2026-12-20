/*
 * Chat de WATERisLIFE: conversa con la API de Gota (POST /consultas, GET /salud).
 * JavaScript puro, sin dependencias. Todo el texto que llega de la API se inserta
 * como texto (nunca como HTML) para evitar inyección de código.
 */
(() => {
  "use strict";

  const CONFIG = Object.assign({
    apiBaseUrl: "http://127.0.0.1:8000",
    donateUrl: "https://waterislife.org/donate/",
    financialsUrl: "https://waterislife.org/financials/",
    contactEmail: "info@waterislife.org",
    timeoutSeconds: 45,
  }, window.WATERISLIFE_CONFIG || {});
  const API = CONFIG.apiBaseUrl.replace(/\/+$/, "");

  // Idioma activo (js/i18n.js). Sin ese archivo, todo queda en español.
  const I18N = window.WATERISLIFE_I18N || { idioma: () => "es", alCambiar: () => {} };
  const idioma = () => (I18N.idioma() === "en" ? "en" : "es");

  // Tres preguntas cortas: caben completas en un celular sin cortarse.
  // El resto aparece después, como preguntas de seguimiento bajo cada respuesta.
  const SUGERENCIAS = {
    es: [
      "¿Cómo puedo donar?",
      "¿En qué se usa mi donación?",
      "¿Qué lograron en 2025?",
    ],
    en: [
      "How can I donate?",
      "How is my donation used?",
      "What did you achieve in 2025?",
    ],
  };

  // Preguntas de seguimiento según el documento que respaldó la respuesta.
  const SEGUIMIENTO = {
    es: {
      "doc01_mision.md": ["¿Cómo trabajan con las comunidades?", "¿Por qué fracasan los proyectos de agua?", "¿Es una organización registrada?"],
      "doc02_proyectos_agua.md": ["¿En qué países trabajan?", "¿Qué tecnologías usan?", "¿Dónde están sus oficinas?"],
      "doc03_donaciones.md": ["¿Puedo donar cada mes?", "¿Qué campañas hay?", "¿En qué se usa mi donación?"],
      "doc04_contacto_ong.md": ["¿Cómo puedo contactarlos?", "¿Puedo crear mi propia campaña?", "¿Cómo puedo donar?"],
      "doc05_preguntas_frecuentes.md": ["¿Dónde puedo ver sus finanzas?", "¿Puedo ser voluntario?", "¿Cómo puedo donar?"],
      "doc06_informe_impacto_2023.md": ["¿Cuál es su meta para 2030?", "¿Qué proyectos hicieron en Brasil?", "¿Cómo financian sus proyectos?"],
      "doc07_informe_anual_2024.md": ["¿Qué hicieron en Haití?", "¿Qué es la cancha de Kibera?", "¿Qué lograron en 2025?"],
      "doc08_informe_anual_2025.md": ["¿Por qué abrieron una sede en México?", "¿Qué es el sistema de balde?", "¿Cuántos ingresos tuvieron en 2025?"],
      "doc09_finanzas_formularios_990.md": ["¿Cuánto gastan en programas?", "¿Qué lograron en 2025?", "¿Cómo puedo donar?"],
    },
    en: {
      "doc01_mision.md": ["How do you work with communities?", "Why do water projects fail?", "Is it a registered nonprofit?"],
      "doc02_proyectos_agua.md": ["Which countries do you work in?", "What technologies do you use?", "Where are your offices?"],
      "doc03_donaciones.md": ["Can I donate every month?", "What campaigns are there?", "How is my donation used?"],
      "doc04_contacto_ong.md": ["How can I contact you?", "Can I start my own campaign?", "How can I donate?"],
      "doc05_preguntas_frecuentes.md": ["Where can I see your financials?", "Can I volunteer?", "How can I donate?"],
      "doc06_informe_impacto_2023.md": ["What is your 2030 goal?", "What projects did you do in Brazil?", "How do you fund your projects?"],
      "doc07_informe_anual_2024.md": ["What did you do in Haiti?", "What is the Kibera football field?", "What did you achieve in 2025?"],
      "doc08_informe_anual_2025.md": ["Why did you open an office in Mexico?", "What is the bucket system?", "What was your 2025 income?"],
      "doc09_finanzas_formularios_990.md": ["How much do you spend on programs?", "What did you achieve in 2025?", "How can I donate?"],
    },
  };
  const SEGUIMIENTO_GENERAL = {
    es: ["¿En qué países trabajan?", "¿Qué proyectos de agua hacen?", "¿Cómo puedo donar?"],
    en: ["Which countries do you work in?", "What water projects do you run?", "How can I donate?"],
  };

  // Textos fijos del chat. Las respuestas de Gota llegan de la API y no se traducen aquí.
  const TEXTOS = {
    es: {
      gotaDice: "Gota dice:",
      escribiendo: "Gota está escribiendo",
      fuente: "Fuente: ",
      fuenteCorta: "fuente",
      fuentes: "Fuentes oficiales",
      donarBoton: "Donar en la página oficial",
      donarEyebrow: "Sé parte del cambio",
      donarInteresTitulo: "Con tu aporte, más comunidades tienen agua segura.",
      donarInteresTexto: "Puedes donar una sola vez o cada mes. El 70% del presupuesto va directo a proyectos e impacto.",
      donarRecordatorioTitulo: "Ya conoces nuestro trabajo. ¿Nos ayudas a llegar a más personas?",
      donarRecordatorioTexto: "Más de 190.000 personas ya tienen agua segura. Cada donación suma a proyectos que las comunidades sostienen en el tiempo.",
      relacionadas: "Preguntas relacionadas",
      sinContexto: (correo) => "No encontré esa información en los documentos oficiales de WATERisLIFE, y prefiero no inventar nada. Puedes escribir al equipo a " + correo + " o probar con otra pregunta.",
      bloqueado: "No puedo responder a ese mensaje. Estoy aquí para contarte sobre WATERisLIFE: dónde trabajamos, cómo usamos los fondos y cómo puedes ayudar.",
      revision: (correo) => "Esta consulta necesita la revisión de una persona del equipo antes de responderla. Si es urgente, escribe a " + correo + ".",
      desconocida: "Recibí una respuesta que no supe interpretar.",
      errorRed: "No pude conectarme con el servicio de respuestas. Revisa tu conexión e inténtalo de nuevo en un momento.",
      errorTiempo: "La respuesta está tardando más de lo normal. Inténtalo de nuevo en un momento.",
      error422: "Tu pregunta debe tener entre 3 y 500 caracteres. ¿Puedes reformularla?",
      error503: (correo) => "El servicio de respuestas no está disponible ahora mismo. Inténtalo en unos minutos. Mientras tanto, puedes donar o escribirnos a " + correo + ".",
      errorOtro: "Ocurrió un error inesperado. Inténtalo de nuevo en un momento.",
      minimo: "Escribe al menos 3 caracteres.",
      demo: ["Modo demo", "La API responde en modo simulado (sin modelo de lenguaje): cita los documentos sin redactar la respuesta."],
      enLinea: ["En línea", "Gota está conectada."],
      sinConexion: ["Sin conexión", (api) => `No se pudo contactar la API en ${api}.`],
      conectando: "Conectando…",
      hola: "¡Hola! Soy Gota 💧",
      intro: "Te cuento cómo WATERisLIFE lleva agua segura a comunidades de África y América Latina, en qué se usan las donaciones y cómo puedes ayudar.",
      elige: "Elige una pregunta de abajo o escribe la tuya.",
      traduciendo: "", traducido: "", verOriginal: "", verTraduccion: "", sinTraductor: "",
    },
    en: {
      gotaDice: "Gota says:",
      escribiendo: "Gota is typing",
      fuente: "Source: ",
      fuenteCorta: "source",
      fuentes: "Official sources",
      donarBoton: "Donate on the official website",
      donarEyebrow: "Be part of the change",
      donarInteresTitulo: "With your gift, more communities get safe water.",
      donarInteresTexto: "You can give once or every month. 70% of the budget goes straight to projects and impact.",
      donarRecordatorioTitulo: "Now you know our work. Will you help us reach more people?",
      donarRecordatorioTexto: "More than 190,000 people already have safe water. Every donation adds to projects that communities sustain over time.",
      relacionadas: "Related questions",
      sinContexto: (correo) => "I couldn't find that in the official WATERisLIFE documents, and I'd rather not make anything up. You can write to the team at " + correo + " or try another question.",
      bloqueado: "I can't answer that message. I'm here to tell you about WATERisLIFE: where we work, how we use funds and how you can help.",
      revision: (correo) => "This question needs a team member to review it before answering. If it's urgent, write to " + correo + ".",
      desconocida: "I received an answer I couldn't read.",
      errorRed: "I couldn't connect to the answer service. Check your connection and try again in a moment.",
      errorTiempo: "The answer is taking longer than usual. Please try again in a moment.",
      error422: "Your question must be between 3 and 500 characters. Could you rephrase it?",
      error503: (correo) => "The answer service is not available right now. Please try again in a few minutes. Meanwhile, you can donate or write to us at " + correo + ".",
      errorOtro: "Something unexpected went wrong. Please try again in a moment.",
      minimo: "Type at least 3 characters.",
      demo: ["Demo mode", "The API is in simulated mode (no language model): it quotes the documents without writing an answer."],
      enLinea: ["Online", "Gota is connected."],
      sinConexion: ["Offline", (api) => `Could not reach the API at ${api}.`],
      conectando: "Connecting…",
      hola: "Hi! I'm Gota 💧",
      intro: "I can tell you how WATERisLIFE brings safe water to communities in Africa and Latin America, how donations are used and how you can help.",
      elige: "Pick a question below or type your own.",
      traduciendo: "Translating in your browser…",
      traducido: "Translated in your browser from Gota's verified answer in Spanish.",
      verOriginal: "Show original",
      verTraduccion: "Show translation",
      sinTraductor: "Gota answers from WATERisLIFE's official sources in Spanish. Automatic translation isn't available in this browser (it works in Chrome on a computer).",
    },
  };
  const t = (clave) => TEXTOS[idioma()][clave];

  const HISTORIAL_MAXIMO = 4;

  // Palabras que muestran interés en ayudar: tras ellas se ofrece donar de inmediato.
  const INTERES_DONAR = /\b(don(a|ar|aci[oó]n|aciones|ante)|ayudar|aport(e|ar)|contribuir|colaborar|campa[ñn]a|apoyar|donat(e|ion|ions|ing)|donor|give|giving|help|contribute|support|campaign)\b/i;
  const RESPUESTAS_ENTRE_INVITACIONES = 3;

  const $ = (sel) => document.querySelector(sel);
  const log = $("#chat-log");
  const form = $("#chat-form");
  const input = $("#chat-input");
  const send = $("#chat-send");
  const counter = $("#chat-counter");
  const suggestions = $("#chat-suggestions");
  const status = $("#api-status");

  let ocupado = false;
  let respuestasDesdeInvitacion = 0;
  let invitacionMostrada = false;
  let estadoApi = "conectando"; // para volver a escribir la etiqueta al cambiar de idioma
  let historial = []; // preguntas anteriores de esta conversación, para entender seguimientos
  const preguntasHechas = new Set();

  // ---------- Utilidades de DOM ----------

  function el(tag, className, ...hijos) {
    const nodo = document.createElement(tag);
    if (className) nodo.className = className;
    for (const hijo of hijos) {
      if (hijo == null) continue;
      nodo.append(hijo instanceof Node ? hijo : document.createTextNode(String(hijo)));
    }
    return nodo;
  }

  function enlaceSeguro(url, texto, className) {
    const a = el("a", className, texto);
    if (/^https?:\/\//i.test(url) || /^mailto:/i.test(url)) {
      a.href = url;
      if (!/^mailto:/i.test(url)) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
    }
    return a;
  }

  function bajarAlFinal() {
    log.scrollTo({ top: log.scrollHeight, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  // ---------- Texto de las respuestas ----------

  /*
   * Convierte el texto de la API en nodos: párrafos, listas, **negritas**, enlaces y
   * citas [docXX_nombre.md] (que se muestran como un número que remite a la fuente).
   */
  function renderizarTexto(texto, fuentes) {
    const contenedor = el("div", "space-y-2");
    const bloques = String(texto).replace(/\r/g, "").split(/\n{2,}/);
    for (const bloque of bloques) {
      const lineas = bloque.split("\n").filter((l) => l.trim());
      if (!lineas.length) continue;
      const esLista = lineas.every((l) => /^\s*([-*•]|\d+[.)])\s+/.test(l));
      if (esLista) {
        const ordenada = /^\s*\d/.test(lineas[0]);
        const lista = el(ordenada ? "ol" : "ul", (ordenada ? "list-decimal" : "list-disc") + " space-y-1 pl-5 marker:text-primary");
        for (const l of lineas) lista.append(el("li", null, ...renderizarLinea(l.replace(/^\s*([-*•]|\d+[.)])\s+/, ""), fuentes)));
        contenedor.append(lista);
      } else {
        const p = el("p");
        lineas.forEach((l, i) => {
          if (i) p.append(el("br"));
          p.append(...renderizarLinea(l, fuentes));
        });
        contenedor.append(p);
      }
    }
    return contenedor;
  }

  function renderizarLinea(linea, fuentes) {
    const nodos = [];
    const patron = /\*\*([^*]+)\*\*|\[([\w.-]+\.(?:md|pdf|txt|json))\]|(https?:\/\/[^\s)\]]+)|([\w.+-]+@[\w-]+\.[\w.]+)/g;
    let ultimo = 0;
    for (const m of linea.matchAll(patron)) {
      if (m.index > ultimo) nodos.push(document.createTextNode(linea.slice(ultimo, m.index)));
      if (m[1]) {
        nodos.push(el("strong", "font-bold", m[1]));
      } else if (m[2]) {
        nodos.push(cita(m[2], fuentes));
      } else if (m[3]) {
        const url = m[3].replace(/[.,;:]+$/, "");
        nodos.push(enlaceSeguro(url, url, "break-all font-bold text-primary-strong underline underline-offset-2"));
        if (url.length < m[3].length) nodos.push(document.createTextNode(m[3].slice(url.length)));
      } else if (m[4]) {
        const correo = m[4].replace(/[.,;:]+$/, "");
        nodos.push(enlaceSeguro("mailto:" + correo, correo, "font-bold text-primary-strong underline underline-offset-2"));
        if (correo.length < m[4].length) nodos.push(document.createTextNode(m[4].slice(correo.length)));
      }
      ultimo = m.index + m[0].length;
    }
    if (ultimo < linea.length) nodos.push(document.createTextNode(linea.slice(ultimo)));
    return nodos;
  }

  function cita(archivo, fuentes) {
    const indice = fuentes.findIndex((f) => f.fuente === archivo);
    const fuente = fuentes[indice];
    const etiqueta = indice >= 0 ? String(indice + 1) : t("fuenteCorta");
    const chip = fuente
      ? enlaceSeguro(fuente.url, etiqueta, "")
      : el("span", "", etiqueta);
    chip.className = "mx-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-accent px-1.5 align-[1px] text-[11px] font-black text-primary-strong no-underline hover:bg-secondary";
    chip.title = fuente ? fuente.titulo : archivo;
    chip.setAttribute("aria-label", t("fuente") + (fuente ? fuente.titulo : archivo));
    return chip;
  }

  // ---------- Mensajes ----------

  function avatar() {
    const nodo = el("div", "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent");
    nodo.setAttribute("aria-hidden", "true");
    nodo.innerHTML = '<svg class="size-5" viewBox="0 0 32 32"><path fill="oklch(68% .13 230)" d="M16 2S6 13.5 6 20a10 10 0 0 0 20 0C26 13.5 16 2 16 2z"/></svg>';
    return nodo;
  }

  function mensajeUsuario(texto) {
    const burbuja = el("div", "max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-hero px-4 py-2.5 text-[15px] leading-6 text-hero-foreground", texto);
    const fila = el("div", "msg-in flex justify-end", burbuja);
    log.append(fila);
    bajarAlFinal();
  }

  function mensajeGota(...contenido) {
    const burbuja = el("div", "min-w-0 max-w-[88%] rounded-2xl rounded-tl-md bg-card px-4 py-3 text-[15px] leading-6 shadow-sm ring-1 ring-border");
    burbuja.append(...contenido);
    const fila = el("div", "msg-in flex items-start gap-2.5", avatar(), burbuja);
    const etiqueta = el("span", "sr-only", t("gotaDice"));
    burbuja.prepend(etiqueta);
    log.append(fila);
    bajarAlFinal();
    return burbuja;
  }

  function escribiendo() {
    const puntos = el("div", "typing flex items-center gap-1 py-1.5",
      el("span", "size-2 rounded-full bg-primary"), el("span", "size-2 rounded-full bg-primary"), el("span", "size-2 rounded-full bg-primary"));
    puntos.setAttribute("aria-label", t("escribiendo"));
    const burbuja = mensajeGota(puntos);
    return burbuja.parentElement;
  }

  function listaFuentes(fuentes) {
    const lista = el("ol", "mt-2 space-y-1.5");
    fuentes.forEach((f, i) => {
      const enlace = enlaceSeguro(f.url, "", "group flex items-start gap-2 rounded-lg p-1.5 -mx-1.5 text-sm transition-colors hover:bg-muted");
      enlace.append(
        el("span", "mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-[11px] font-black text-primary-strong", String(i + 1)),
        el("span", "min-w-0",
          el("span", "block font-bold leading-snug group-hover:text-primary-strong", f.titulo || f.fuente),
          el("span", "block truncate text-xs text-muted-foreground", dominio(f.url))),
      );
      lista.append(el("li", null, enlace));
    });
    return el("div", "mt-3 border-t border-border pt-3", el("p", "eyebrow text-muted-foreground", t("fuentes")), lista);
  }

  function dominio(url) {
    try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return url || ""; }
  }

  function tarjetaDonar(titulo, texto) {
    const boton = enlaceSeguro(CONFIG.donateUrl, t("donarBoton"), "mt-3 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-hero transition-colors hover:bg-secondary");
    boton.append(el("span", null, "→"));
    const tarjeta = el("div", "msg-in ml-10 overflow-hidden rounded-2xl bg-hero p-4 text-hero-foreground",
      el("p", "eyebrow text-secondary", t("donarEyebrow")),
      el("p", "mt-2 font-black leading-snug", titulo),
      el("p", "mt-1 text-sm text-hero-foreground/75", texto),
      boton,
    );
    log.append(tarjeta);
    bajarAlFinal();
    invitacionMostrada = true;
    respuestasDesdeInvitacion = 0;
  }

  function quizaInvitarADonar(pregunta, datos) {
    if (datos.estado !== "grounded") return;
    respuestasDesdeInvitacion += 1;
    const interes = INTERES_DONAR.test(pregunta) || (datos.fuentes || []).some((f) => /donar|donate|donaciones/i.test(f.fuente + f.url));
    if (interes && (!invitacionMostrada || respuestasDesdeInvitacion >= 2)) {
      tarjetaDonar(t("donarInteresTitulo"), t("donarInteresTexto"));
    } else if (respuestasDesdeInvitacion >= (invitacionMostrada ? RESPUESTAS_ENTRE_INVITACIONES : 2)) {
      tarjetaDonar(t("donarRecordatorioTitulo"), t("donarRecordatorioTexto"));
    }
  }

  function sugerirSeguimiento(fuentes) {
    const candidatas = [];
    for (const f of fuentes) candidatas.push(...(SEGUIMIENTO[idioma()][f.fuente] || []));
    candidatas.push(...SEGUIMIENTO_GENERAL[idioma()]);
    const elegidas = [...new Set(candidatas)].filter((q) => !preguntasHechas.has(q.toLowerCase())).slice(0, 3);
    if (!elegidas.length) return;
    const fila = el("div", "msg-in ml-10 flex flex-wrap gap-2");
    fila.setAttribute("aria-label", t("relacionadas"));
    for (const q of elegidas) {
      const b = el("button", "rounded-full border border-primary/40 bg-card px-3 py-1 text-[13px] font-bold text-secondary-strong transition-colors hover:border-primary hover:bg-accent", q);
      b.type = "button";
      b.dataset.seguimiento = "";
      b.addEventListener("click", () => preguntar(q));
      fila.append(b);
    }
    log.append(fila);
    bajarAlFinal();
  }

  function quitarSeguimientos() {
    log.querySelectorAll("[data-seguimiento]").forEach((b) => b.parentElement && b.parentElement.remove());
  }

  // ---------- Traducción en el navegador (inglés) ----------
  /*
   * La API siempre responde en español y verifica esa respuesta contra las fuentes.
   * En inglés, la respuesta ya verificada se traduce con el traductor integrado de
   * Chrome (Translator API): corre en el equipo del visitante, sin tokens ni costo,
   * y el texto no sale del navegador. Si no existe, se muestra el español con un aviso.
   */
  let traductor = null; // promesa de un traductor es -> en (o null)

  function prepararTraductor() {
    if (idioma() !== "en" || traductor || !("Translator" in self)) return;
    traductor = (async () => {
      try {
        const opciones = { sourceLanguage: "es", targetLanguage: "en" };
        if (await Translator.availability(opciones) === "unavailable") return null;
        return await Translator.create(opciones);
      } catch {
        return null;
      }
    })();
  }

  const TRADUCCION_MAXIMA_MS = 10000; // si el modelo aún se descarga, se muestra el español

  function conLimite(promesa) {
    return Promise.race([promesa, new Promise((ok) => setTimeout(() => ok(null), TRADUCCION_MAXIMA_MS))]);
  }

  async function traducirTexto(texto) {
    const tr = traductor && await conLimite(traductor);
    if (!tr) return null;
    // Las citas [docXX.md] se protegen para que el traductor no las cambie.
    const citas = [];
    const protegido = texto.replace(/\[[\w.-]+\.(?:md|pdf|txt|json)\]/g, (m) => `{${citas.push(m) - 1}}`);
    try {
      // Línea por línea, sin las viñetas, para que las listas se mantengan.
      const lineas = protegido.split("\n").map(async (linea) => {
        const [, vineta = "", resto = linea] = linea.match(/^(\s*(?:[-*•]|\d+[.)])\s+)?(.*)$/s) || [];
        return resto.trim() ? vineta + await tr.translate(resto) : linea;
      });
      const partes = await conLimite(Promise.all(lineas));
      if (!partes) return null;
      return partes.join("\n").replace(/\{\s*(\d+)\s*\}/g, (m, i) => citas[Number(i)] || "");
    } catch {
      return null;
    }
  }

  async function traducirRespuesta(burbuja, cuerpo, textoEs, fuentes) {
    const nota = el("p", "mt-2 text-xs text-muted-foreground", t("traduciendo"));
    cuerpo.after(nota);
    prepararTraductor();
    const textoEn = await traducirTexto(textoEs);
    if (!textoEn) {
      nota.textContent = t("sinTraductor");
      return;
    }
    const original = cuerpo;
    const traducido = renderizarTexto(textoEn, fuentes);
    original.replaceWith(traducido);
    const alternar = el("button", "ml-1 font-bold text-primary-strong underline underline-offset-2", t("verOriginal"));
    alternar.type = "button";
    let mostrandoOriginal = false;
    alternar.addEventListener("click", () => {
      mostrandoOriginal = !mostrandoOriginal;
      (mostrandoOriginal ? traducido : original).replaceWith(mostrandoOriginal ? original : traducido);
      alternar.textContent = t(mostrandoOriginal ? "verTraduccion" : "verOriginal");
    });
    nota.replaceChildren(t("traducido"), alternar);
    bajarAlFinal();
  }

  // ---------- Respuestas según el estado de la API ----------

  function mostrarRespuesta(pregunta, datos) {
    const fuentes = Array.isArray(datos.fuentes) ? datos.fuentes : [];
    switch (datos.estado) {
      case "grounded": {
        const textoEs = datos.respuesta || "";
        const cuerpo = renderizarTexto(textoEs, fuentes);
        const burbuja = mensajeGota(cuerpo);
        if (fuentes.length) burbuja.append(listaFuentes(fuentes));
        if (idioma() === "en" && textoEs) traducirRespuesta(burbuja, cuerpo, textoEs, fuentes);
        quizaInvitarADonar(pregunta, datos);
        sugerirSeguimiento(fuentes);
        return;
      }
      case "insufficient_context":
        mensajeGota(renderizarTexto(t("sinContexto")(CONFIG.contactEmail), []));
        sugerirSeguimiento([]);
        break;
      case "bloqueado":
        mensajeGota(renderizarTexto(t("bloqueado"), []));
        break;
      case "pendiente_revision":
        mensajeGota(renderizarTexto(t("revision")(CONFIG.contactEmail), []));
        break;
      default:
        mensajeGota(renderizarTexto(datos.respuesta || t("desconocida"), fuentes));
    }
    quizaInvitarADonar(pregunta, datos);
  }

  function mostrarError(err) {
    let texto;
    if (err.tipo === "red") {
      texto = t("errorRed");
      console.warn(`[WATERisLIFE] No hay respuesta de la API en ${API}. ¿Está en marcha y permite este origen (CORS_ORIGENES)?`, err.causa);
    } else if (err.tipo === "tiempo") {
      texto = t("errorTiempo");
    } else if (err.status === 422) {
      texto = t("error422");
    } else if (err.status === 503) {
      texto = t("error503")(CONFIG.contactEmail);
    } else {
      texto = t("errorOtro");
    }
    const burbuja = mensajeGota(renderizarTexto(texto, []));
    burbuja.classList.add("ring-amber-300", "bg-amber-50");
  }

  // ---------- Llamadas a la API ----------

  async function consultar(pregunta, previas) {
    const control = new AbortController();
    const temporizador = setTimeout(() => control.abort(), CONFIG.timeoutSeconds * 1000);
    let r;
    try {
      r = await fetch(API + "/consultas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pregunta, historial: previas }),
        signal: control.signal,
      });
    } catch (causa) {
      throw causa.name === "AbortError" ? { tipo: "tiempo" } : { tipo: "red", causa };
    } finally {
      clearTimeout(temporizador);
    }
    let datos = {};
    try { datos = await r.json(); } catch { /* respuesta sin JSON */ }
    if (!r.ok) throw { tipo: "http", status: r.status, datos };
    return datos;
  }

  const COLOR_ESTADO = { demo: "bg-amber-400", enLinea: "bg-emerald-500", sinConexion: "bg-red-500", conectando: "bg-muted-foreground/50" };

  function pintarEstado() {
    const valor = t(estadoApi);
    const [texto, titulo] = Array.isArray(valor) ? valor : [valor, ""];
    status.querySelector("[data-label]").textContent = texto;
    status.querySelector("[data-dot]").className = "size-2 rounded-full " + COLOR_ESTADO[estadoApi];
    status.title = typeof titulo === "function" ? titulo(API) : titulo;
  }

  async function revisarSalud() {
    const fijar = (estado) => { estadoApi = estado; pintarEstado(); };
    try {
      const control = new AbortController();
      setTimeout(() => control.abort(), 6000);
      const r = await fetch(API + "/salud", { signal: control.signal });
      const datos = await r.json();
      if (datos.modelo_activo === "simulado") {
        fijar("demo");
      } else {
        fijar("enLinea");
      }
    } catch {
      fijar("sinConexion");
    }
  }

  // ---------- Interacción ----------

  async function preguntar(texto) {
    const pregunta = texto.trim();
    if (ocupado || pregunta.length < 3) {
      if (pregunta.length && pregunta.length < 3) input.setCustomValidity(t("minimo"));
      return;
    }
    ocupado = true;
    prepararTraductor(); // se crea con el clic o Enter del visitante (Chrome lo exige para descargar el modelo)
    actualizarEnvio();
    mensajeUsuario(pregunta);
    input.value = "";
    ajustarAltura();
    quitarSeguimientos();
    suggestions.hidden = true; // desde aquí, las sugerencias aparecen bajo cada respuesta
    preguntasHechas.add(pregunta.toLowerCase());
    const indicador = escribiendo();
    try {
      const datos = await consultar(pregunta, historial.slice(-HISTORIAL_MAXIMO));
      indicador.remove();
      // Un mensaje bloqueado no se guarda: no debe influir en las preguntas siguientes.
      if (datos.estado !== "bloqueado") historial.push(pregunta);
      mostrarRespuesta(pregunta, datos);
    } catch (err) {
      indicador.remove();
      mostrarError(err);
    } finally {
      ocupado = false;
      actualizarEnvio();
      input.focus({ preventScroll: true });
    }
  }

  function actualizarEnvio() {
    const n = input.value.length;
    counter.textContent = `${n}/500`;
    send.disabled = ocupado || input.value.trim().length < 3;
    input.setCustomValidity("");
  }

  function ajustarAltura() {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 128) + "px";
    actualizarEnvio();
  }

  function pintarSugerencias() {
    suggestions.replaceChildren();
    for (const s of SUGERENCIAS[idioma()]) {
      const b = el("button", "rounded-full border border-border bg-background px-3.5 py-1.5 text-sm font-bold text-secondary-strong transition-colors hover:border-primary hover:bg-accent disabled:opacity-50", s);
      b.type = "button";
      b.addEventListener("click", () => preguntar(s));
      suggestions.append(b);
    }
  }

  function bienvenida() {
    log.replaceChildren();
    invitacionMostrada = false;
    respuestasDesdeInvitacion = 0;
    historial = [];
    preguntasHechas.clear();
    suggestions.hidden = false;
    mensajeGota(
      el("p", "font-black", t("hola")),
      el("p", "mt-1", t("intro")),
      el("p", "mt-2 text-sm text-muted-foreground", t("elige")),
    );
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    preguntar(input.value);
  });
  input.addEventListener("input", ajustarAltura);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      form.requestSubmit();
    }
  });
  $("#chat-reset").addEventListener("click", () => { bienvenida(); input.focus(); });

  // Botones de la página que abren una pregunta en el chat.
  document.querySelectorAll("[data-ask]").forEach((b) => b.addEventListener("click", () => {
    $("#chat").scrollIntoView({ behavior: "smooth", block: "center" });
    preguntar(b.getAttribute("data-ask"));
  }));
  document.querySelectorAll("[data-focus-chat]").forEach((a) => a.addEventListener("click", () => setTimeout(() => input.focus({ preventScroll: true }), 400)));

  // Los enlaces oficiales salen de config.js.
  document.querySelectorAll("[data-donate]").forEach((a) => { a.href = CONFIG.donateUrl; });
  document.querySelectorAll("[data-financials]").forEach((a) => { a.href = CONFIG.financialsUrl; });
  document.querySelectorAll("[data-contact]").forEach((a) => { a.href = "mailto:" + CONFIG.contactEmail; a.textContent = CONFIG.contactEmail; });
  const anio = $("#year");
  if (anio) anio.textContent = new Date().getFullYear();

  // Botón flotante: oculto (y sin clics) mientras se vea cualquier parte del chat.
  // Aparece solo cuando el chat quedó completo por encima de la pantalla.
  const flotante = $("#chat-flotante");
  if (flotante && "IntersectionObserver" in window) {
    new IntersectionObserver(([entrada]) => {
      const visible = !entrada.isIntersecting && entrada.boundingClientRect.bottom <= 0;
      for (const clase of ["translate-y-24", "opacity-0", "pointer-events-none"]) flotante.classList.toggle(clase, !visible);
      flotante.setAttribute("aria-hidden", String(!visible));
      flotante.tabIndex = visible ? 0 : -1;
    }, { threshold: 0 }).observe($("#chat"));
  }

  // Al cambiar de idioma: sugerencias y estado se traducen; la bienvenida también,
  // si todavía no hay preguntas. Una conversación ya empezada se deja como está.
  I18N.alCambiar(() => {
    prepararTraductor();
    pintarSugerencias();
    pintarEstado();
    if (!preguntasHechas.size) bienvenida();
  });

  pintarSugerencias();
  pintarEstado();
  bienvenida();
  actualizarEnvio();
  revisarSalud();
})();
