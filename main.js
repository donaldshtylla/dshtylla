(() => {
  "use strict";

  const C = {
    concrete: "#ECE6DC",
    ink: "#19171C",
    ochre: "#F3B21B",
    red: "#EE5537",
    cobalt: "#2747C9",
    mint: "#43B99A",
    pink: "#F29BB8",
    sky: "#8FC6E8",
  };

  /* ---------- Project covers (illustrative, drawn as geometry) ---------- */
  const svg = (bg, body) =>
    `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">` +
    `<rect x="-200" y="-200" width="800" height="800" fill="${bg}"/>${body}</svg>`;

  const ART = {
    rrugica: svg(C.ochre, `
      <circle cx="200" cy="185" r="128" fill="${C.concrete}"/>
      <circle cx="200" cy="185" r="96" fill="none" stroke="${C.ink}" stroke-width="30"/>
      <circle cx="200" cy="185" r="54" fill="${C.red}"/>
      <path d="M318 160a26 26 0 0 1 0 52" fill="none" stroke="${C.ink}" stroke-width="18" stroke-linecap="round"/>
      <text x="200" y="368" text-anchor="middle" font-family="Anybody, sans-serif" font-weight="850" font-stretch="70%" font-size="54" letter-spacing="-1" fill="${C.ink}">rrugica</text>`),

    drita: svg(C.cobalt, `
      <circle cx="200" cy="490" r="300" fill="none" stroke="${C.pink}" stroke-width="34"/>
      <circle cx="200" cy="490" r="232" fill="none" stroke="${C.ochre}" stroke-width="34"/>
      <circle cx="200" cy="490" r="164" fill="none" stroke="${C.concrete}" stroke-width="34"/>
      <circle cx="200" cy="490" r="96" fill="${C.ochre}"/>
      <text x="200" y="104" text-anchor="middle" font-family="Anybody, sans-serif" font-weight="880" font-stretch="60%" font-size="92" fill="${C.concrete}">DRITA</text>
      <text x="200" y="146" text-anchor="middle" font-family="Anybody, sans-serif" font-weight="700" font-stretch="90%" font-size="30" fill="${C.ochre}">TIRANË · 26</text>`),

    bileta: svg(C.mint, `
      <rect x="118" y="34" width="164" height="336" rx="26" fill="${C.ink}"/>
      <rect x="130" y="52" width="140" height="300" rx="14" fill="${C.concrete}"/>
      <rect x="144" y="74" width="112" height="112" rx="10" fill="${C.red}"/>
      <circle cx="144" cy="150" r="9" fill="${C.concrete}"/>
      <circle cx="256" cy="150" r="9" fill="${C.concrete}"/>
      <text x="158" y="118" font-family="Anybody, sans-serif" font-weight="860" font-stretch="70%" font-size="40" fill="${C.concrete}">L 12</text>
      <rect x="158" y="132" width="60" height="8" rx="4" fill="${C.concrete}" opacity=".7"/>
      <rect x="144" y="204" width="112" height="10" rx="5" fill="${C.ink}" opacity=".22"/>
      <rect x="144" y="224" width="80" height="10" rx="5" fill="${C.ink}" opacity=".22"/>
      <rect x="144" y="244" width="96" height="10" rx="5" fill="${C.ink}" opacity=".22"/>
      <rect x="144" y="296" width="112" height="38" rx="19" fill="${C.ink}"/>
      <text x="200" y="321" text-anchor="middle" font-family="Hanken Grotesk, sans-serif" font-weight="800" font-size="15" letter-spacing="1.5" fill="${C.concrete}">BLEJ</text>`),

    libri: svg(C.pink, `
      <rect x="40" y="330" width="320" height="16" fill="${C.ink}"/>
      <rect x="62" y="120" width="44" height="210" fill="${C.red}"/>
      <rect x="110" y="160" width="34" height="170" fill="${C.cobalt}"/>
      <rect x="148" y="96" width="52" height="234" fill="${C.ochre}"/>
      <rect x="204" y="140" width="30" height="190" fill="${C.ink}"/>
      <rect x="238" y="118" width="40" height="212" fill="${C.mint}"/>
      <rect x="296" y="134" width="40" height="196" fill="${C.concrete}" transform="rotate(14 336 330)"/>
      <rect x="74" y="150" width="20" height="6" fill="${C.concrete}"/>
      <rect x="160" y="126" width="28" height="6" fill="${C.ink}"/>
      <rect x="248" y="148" width="20" height="6" fill="${C.ink}"/>`),

    uji: svg(C.sky, `
      <rect x="168" y="22" width="64" height="26" rx="5" fill="${C.cobalt}"/>
      <rect x="178" y="46" width="44" height="46" fill="#F7F4EE"/>
      <rect x="124" y="84" width="152" height="296" rx="44" fill="#F7F4EE"/>
      <rect x="124" y="176" width="152" height="128" fill="${C.cobalt}"/>
      <polygon points="146,290 200,206 254,290" fill="${C.concrete}"/>
      <polygon points="186,228 200,206 214,228 200,236" fill="${C.cobalt}"/>
      <text x="200" y="200" text-anchor="middle" font-family="Anybody, sans-serif" font-weight="820" font-stretch="70%" font-size="19" letter-spacing="1" fill="${C.concrete}">UJË MALI</text>`),

    pazari: svg(C.red, `
      <circle cx="122" cy="122" r="74" fill="${C.concrete}"/>
      <circle cx="278" cy="122" r="74" fill="${C.concrete}"/>
      <circle cx="122" cy="278" r="74" fill="${C.concrete}"/>
      <rect x="204" y="204" width="148" height="148" rx="14" fill="${C.ink}"/>
      <path d="M84 122h70m0 0-26-26m26 26-26 26" fill="none" stroke="${C.ink}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="278" cy="132" r="36" fill="${C.ink}"/>
      <path d="M278 96c0-14 8-22 22-24" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M88 278c20-26 52-26 72 0-20 26-52 26-72 0z" fill="${C.ink}"/>
      <path d="M90 278l-22-18v36z" fill="${C.ink}"/>
      <text x="278" y="304" text-anchor="middle" font-family="Anybody, sans-serif" font-weight="880" font-stretch="70%" font-size="78" fill="${C.concrete}">A3</text>`),
  };

  document.querySelectorAll("[data-art]").forEach((el) => {
    const art = ART[el.dataset.art];
    if (art) el.innerHTML = art;
  });

  /* ---------- Language ---------- */
  const EN = {
    skip: "Skip to work",
    navLabel: "Main",
    navWork: "Work",
    navAbout: "About",
    navContact: "Contact",
    langLabel: "Language",
    role: "Graphic & interface designer",
    tagline: "Bold colour, clear systems, character that sticks.",
    cta: "See the work",
    windowsLabel: "Projects",
    workTitle: "Six windows, six projects.",
    workNote: "Sample projects showing how the site will look. To be replaced with real work.",
    catBrand: "Visual identity",
    catPoster: "Poster series",
    catUI: "App interface",
    catEditorial: "Editorial & web",
    catPackaging: "Packaging",
    catWayfinding: "Wayfinding",
    p1Desc: "Logo, cups and signs for a small café in a Tirana side street. A thick ring that reads as the cup seen from above.",
    p2Title: "Festival of Light",
    p2Desc: "Five posters for a city light festival. The arcs grow from one poster to the next, like lights coming on night after night.",
    p3Desc: "An app for city bus tickets: buy, show, board. Three steps, with the line's colour always up front.",
    p4Title: "House of Books",
    p4Desc: "Covers and a website for an independent bookshop. The book spines become the colour system for the whole brand.",
    p5Desc: "Labels for a mineral water from the southern mountains. The mountain peak and the water level share one line.",
    p6Title: "Bazaar Map",
    p6Desc: "Signs and a map for a covered market. Each sector has its own colour and pictogram, readable from across the hall.",
    tLogo: "Logo",
    tPackaging: "Packaging",
    tSignage: "Signage",
    tPoster: "Poster",
    tType: "Typography",
    tMotion: "Motion",
    tPrototype: "Prototype",
    tCovers: "Covers",
    tSystem: "Colour system",
    tLabel: "Label",
    tIllustration: "Illustration",
    tPictograms: "Pictograms",
    tMap: "Map",
    aboutTitle: "I design the way Tirana paints its buildings: boldly, but with a plan.",
    aboutP1: "I work with small brands and teams that want to stand out. I always start by asking what the person seeing it should remember, then build the system that makes it repeatable.",
    aboutP2: "Colour is my first tool. Type and grid are what keep it standing.",
    servicesTitle: "What I do",
    s1: "Visual identity & logos",
    s2: "Interface design (UI/UX)",
    s3: "Posters & campaigns",
    s4: "Packaging & labels",
    s5: "Wayfinding",
    contactTitle: "Got a blank wall? Let’s paint it.",
    backTop: "Back to top",
  };

  const nodes = [...document.querySelectorAll("[data-i18n]")];
  const ariaNodes = [...document.querySelectorAll("[data-i18n-aria]")];
  const SQ = {};
  nodes.forEach((n) => { SQ[n.dataset.i18n] ??= n.textContent; });
  ariaNodes.forEach((n) => { SQ[n.dataset.i18nAria] ??= n.getAttribute("aria-label"); });
  const TITLES = { sq: "Donald Shtylla — Dizajner", en: "Donald Shtylla — Designer" };

  const setLang = (lang) => {
    const dict = lang === "en" ? EN : SQ;
    nodes.forEach((n) => { const v = dict[n.dataset.i18n]; if (v) n.textContent = v; });
    ariaNodes.forEach((n) => { const v = dict[n.dataset.i18nAria]; if (v) n.setAttribute("aria-label", v); });
    document.documentElement.lang = lang;
    document.title = TITLES[lang];
    document.querySelectorAll("[data-lang]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    try { localStorage.setItem("lang", lang); } catch {}
  };

  document.querySelectorAll("[data-lang]").forEach((b) =>
    b.addEventListener("click", () => setLang(b.dataset.lang)));

  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch {}
  if (saved === "en") setLang("en");

  /* ---------- Repaint the wall per section ---------- */
  const TONE = {
    concrete: C.ink, ochre: C.ink, red: C.ink, mint: C.ink,
    pink: C.ink, sky: C.ink, cobalt: C.concrete,
  };
  const paint = document.querySelector(".paint");
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = "ochre";

  const repaint = (key) => {
    if (key === current || !C[key]) return;
    current = key;
    root.style.setProperty("--bg", C[key]);
    root.style.setProperty("--fg", TONE[key]);
    document.querySelector('meta[name="theme-color"]').content = C[key];

    if (reduce.matches) { paint.style.background = C[key]; return; }
    const coat = document.createElement("div");
    coat.className = "paint__coat";
    coat.style.background = C[key];
    paint.append(coat);
    coat.animate(
      [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
      { duration: 750, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
    ).finished.then(() => {
      paint.style.background = C[key];
      [...paint.children].forEach((c) => c !== paint.lastElementChild && c.remove());
      if (current === key) coat.remove();
    }).catch(() => {});
  };

  const facade = document.querySelector(".facade");
  const zones = [facade, ...document.querySelectorAll("[data-paint]")];
  const visible = new Map();

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => visible.set(e.target, e.intersectionRatio));
    // the zone covering the middle of the viewport wins
    let best = null, bestRatio = 0;
    visible.forEach((r, el) => { if (r > bestRatio) { best = el; bestRatio = r; } });
    if (best) repaint(best === facade ? "ochre" : best.dataset.paint);
  }, { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.01, 0.5, 1] });
  zones.forEach((z) => io.observe(z));

  /* Header: transparent on the facade, a painted strip elsewhere */
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
