/* Baut die Website aus content.js.
   Seiten: index.html (Onepager), energie-check.html, kontakt.html – über <body data-page="start|check|kontakt">.
   Stil 1–3 über ?stil= oder den Entwurfs-Schalter unten links (DRAFT = false blendet ihn für den Livebetrieb aus). */
{
  const DRAFT = true;
  const PAGE = document.body.dataset.page || 'start';
  const root = document.documentElement;
  const getStil = () => root.dataset.stil || '1';

  // Welche Fläche bekommt welchen Farbton – pro Stil
  const THEMES = {
    1: { font: 'family=Hanken+Grotesk:wght@300;400;700', visual: 'illu', bleed: true, logo: ['#123459', '#ff5c8a'], name: 'Blau · technisch', sw: ['#0a2540', '#8fd3ff', '#ff5c8a'],
      t: { header: 't-dark', hero: 't-dark', strip: 't-dark2', light: 't-light', soft: 't-soft', feature: 't-dark', contact: 't-dark', foot: 't-dark', open: 't-dark', page: 't-dark', cta: 't-accent' } },
    2: { font: 'family=Instrument+Sans:wght@400;600;700&family=Sofia+Sans+Condensed:wght@700;800', visual: 'photo', bleed: false, logo: ['#1f1e1d', '#e5452b'], name: 'Hell · persönlich', sw: ['#ffffff', '#1f1e1d', '#e5452b'],
      t: { header: 't-light', hero: 't-light', strip: 't-accent', light: 't-light', soft: 't-soft', feature: 't-dark', contact: 't-dark', foot: 't-dark', open: 't-dark', page: 't-soft', cta: 't-accent' } },
    3: { font: 'family=Archivo:wdth,wght@62..125,100..900', visual: 'stairs', bleed: true, logo: ['#ffd400', '#111'], name: 'Gelb · plakativ', sw: ['#ffd400', '#111111', '#ffffff'],
      t: { header: 't-dark', hero: 't-accent', strip: 't-dark', light: 't-light', soft: 't-soft', feature: 't-dark', contact: 't-accent', foot: 't-dark', open: 't-accent', page: 't-accent', cta: 't-dark' } },
    4: { font: 'family=Plus+Jakarta+Sans:wght@300;400;600;700;800', visual: 'land', bleed: false, logo: ['#1f3a2a', '#cfe36b'], name: 'Grün · natürlich', sw: ['#f4efe4', '#1f3a2a', '#cfe36b'],
      t: { header: 't-light', hero: 't-light', strip: 't-dark', light: 't-light', soft: 't-soft', feature: 't-dark', contact: 't-dark', foot: 't-dark', open: 't-dark', page: 't-dark2', cta: 't-accent' } },
    5: { font: 'family=Figtree:wght@400;600;700;800', visual: 'pastel', bleed: false, logo: ['#23263a', '#ffd0bd'], name: 'Pastell · leicht', sw: ['#ffffff', '#ece8fb', '#fde7dc'],
      t: { header: 't-light', hero: 't-light', strip: 't-dark', light: 't-light', soft: 't-soft', feature: 't-dark', contact: 't-dark2', foot: 't-soft', open: 't-dark2', page: 't-dark2', cta: 't-dark2' } }
  };
  let T, t;
  const loaded = {};
  const applyStil = s => {
    root.dataset.stil = s; T = THEMES[s]; t = T.t;
    if (!loaded[s]) {
      const l = document.createElement('link');
      l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?${T.font}&display=swap`;
      document.head.appendChild(l); loaded[s] = 1;
    }
  };
  applyStil(getStil());

  const I = {
    euro: '<path d="M17 6.5A7 7 0 1 0 17 17.5M4 10h9M4 14h9"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    peak: '<path d="M3 20h18M4 16l4-5 3 3 4-7 5 9"/><path d="M3 9h18" stroke-dasharray="2 3"/>',
    tax: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M9 16l6-6M9 11h.01M15 15h.01"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    bat: '<rect x="6" y="5" width="12" height="16" rx="2"/><path d="M10 2h4M12 9l-2 4h4l-2 4"/>',
    heat: '<path d="M8 4c-2 3 2 4 0 7M12 4c-2 3 2 4 0 7M16 4c-2 3 2 4 0 7"/><rect x="3" y="14" width="18" height="7" rx="2"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
    car: '<path d="M5 16V11l2-5h10l2 5v5M3 16h18M7 19v-3M17 19v-3"/><circle cx="8" cy="13" r=".5"/><circle cx="16" cy="13" r=".5"/>',
    flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 1.5 1 3 2 3 4"/>',
    audit: '<path d="M9 4H6v17h12V4h-3"/><rect x="9" y="2" width="6" height="4" rx="1"/><path d="m9 13 2 2 4-4"/>',
    gift: '<rect x="3" y="8" width="18" height="5"/><path d="M5 13v8h14v-8M12 8v13M12 8C9 8 7 4 9.5 4S12 8 12 8s.5-4 2.5-4S15 8 12 8"/>',
    map: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
    grid: '<path d="M3 12h3l2-6 4 12 3-9 2 3h4"/>',
    snow: '<path d="M12 2v20M4 7l16 10M20 7 4 17M9 4l3 2 3-2M9 20l3-2 3 2"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6M8 11h6"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    tel: '<path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    mobil: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>'
  };
  const svg = (n, sw = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
  const ico = n => `<div class="ico">${svg(n)}</div>`;

  /* ---------- Motive ---------- */
  const VIS = {
    land: `<svg class="card-art" viewBox="0 0 560 480" role="img" aria-label="Illustration: Gewerbehalle mit Solardach und Windrad in grüner Hügellandschaft">
      <defs><clipPath id="lc"><rect width="560" height="480" rx="28"/></clipPath><linearGradient id="lsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3dac4"/><stop offset="1" stop-color="#efe8d8"/></linearGradient></defs>
      <g clip-path="url(#lc)">
        <rect width="560" height="480" fill="url(#lsky)"/>
        <circle cx="420" cy="112" r="74" fill="#f2c14e" opacity=".18"/><circle cx="420" cy="112" r="44" fill="#f2c14e"/>
        <path d="M0 300 C110 250 210 262 300 286 S470 250 560 268 V480 H0Z" fill="#c3d1aa"/>
        <g stroke="#fbf8f1" stroke-width="4" stroke-linecap="round"><line x1="470" y1="300" x2="470" y2="180"/><g transform="translate(470 180)"><line y2="-48"/><line x2="42" y2="24"/><line x2="-42" y2="24"/></g></g>
        <path d="M0 350 C140 318 260 330 380 344 S520 330 560 336 V480 H0Z" fill="#8fae7e"/>
        <rect x="120" y="262" width="250" height="118" fill="#fbf8f1"/><rect x="290" y="262" width="80" height="118" fill="#e9e1d0"/>
        <path d="M110 266 L245 214 L380 266Z" fill="#1f3a2a"/>
        <path d="M130 262 L245 220 L245 262Z M260 262 L260 222 L366 262Z" fill="#2c4f39"/>
        <g stroke="#cfe36b" stroke-width="1.4" opacity=".75"><path d="M170 248 L245 234 M150 256 L245 248 M260 236 L320 248 M260 250 L346 258"/></g>
        <rect x="150" y="300" width="34" height="26" rx="3" fill="#c3d1aa"/><rect x="198" y="300" width="34" height="26" rx="3" fill="#f2c14e" opacity=".75"/><rect x="246" y="300" width="34" height="26" rx="3" fill="#c3d1aa"/>
        <rect x="306" y="312" width="48" height="68" fill="#cdbf9f"/>
        <path d="M380 128 C330 150 300 180 262 216" fill="none" stroke="#4f7a45" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round"/>
        <g><rect x="66" y="320" width="8" height="40" fill="#6b5a3e"/><circle cx="70" cy="306" r="30" fill="#2c4f39"/><circle cx="58" cy="296" r="14" fill="#4f7a45" opacity=".8"/></g>
        <g><rect x="416" y="338" width="7" height="34" fill="#6b5a3e"/><circle cx="420" cy="324" r="24" fill="#4f7a45"/></g>
        <path d="M0 400 C160 380 360 384 560 398 V480 H0Z" fill="#4f7a45"/>
        <ellipse cx="245" cy="384" rx="150" ry="9" fill="#1f3a2a" opacity=".18"/>
      </g></svg>`,
    pastel: `<svg class="card-art" viewBox="0 0 560 480" role="img" aria-label="Grafik: sinkende Energiekosten durch Einkauf, Technik und Förderung">
      <rect x="0" y="0" width="330" height="290" rx="26" fill="#ece8fb"/>
      <text x="28" y="48" font-family="Figtree, sans-serif" font-weight="700" font-size="20" fill="#23263a">Ihre Energiekosten</text>
      <g fill="#fff"><rect x="34" y="88" width="42" height="160" rx="10"/><rect x="92" y="112" width="42" height="136" rx="10"/><rect x="150" y="140" width="42" height="108" rx="10"/><rect x="208" y="170" width="42" height="78" rx="10"/></g>
      <rect x="266" y="196" width="42" height="52" rx="10" fill="#23263a"/>
      <path d="M55 78 C120 96 200 130 287 186" fill="none" stroke="#6b5bd6" stroke-width="2.5" stroke-dasharray="4 6" stroke-linecap="round"/>
      <text x="34" y="272" font-family="Figtree, sans-serif" font-size="14" fill="#4f536a">heute</text><text x="246" y="272" font-family="Figtree, sans-serif" font-size="14" fill="#4f536a">optimiert</text>
      <rect x="350" y="0" width="210" height="160" rx="26" fill="#dff3ea"/>
      <g transform="translate(386 34)" fill="none" stroke="#23263a" stroke-width="3" stroke-linecap="round"><circle cx="24" cy="24" r="11"/><path d="M24 2v6M24 40v6M2 24h6M40 24h6M8.5 8.5l4 4M35.5 35.5l4 4M8.5 39.5l4-4M35.5 12.5l4-4"/></g>
      <text x="386" y="128" font-family="Figtree, sans-serif" font-weight="700" font-size="20" fill="#23263a">Technik</text>
      <rect x="350" y="180" width="210" height="300" rx="26" fill="#fde7dc"/>
      <g transform="translate(386 214)" fill="none" stroke="#23263a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M30 4A20 20 0 1 0 30 44M4 18h26M4 30h26"/></g>
      <text x="386" y="310" font-family="Figtree, sans-serif" font-weight="700" font-size="20" fill="#23263a">Einkauf</text>
      <text x="386" y="336" font-family="Figtree, sans-serif" font-size="15" fill="#5a4a42">Preise und Verträge</text>
      <rect x="0" y="310" width="330" height="170" rx="26" fill="#dcecfb"/>
      <g transform="translate(30 344)" fill="none" stroke="#23263a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="22" cy="22" r="20"/><path d="m12 22 7 7 13-14"/></g>
      <text x="30" y="430" font-family="Figtree, sans-serif" font-weight="700" font-size="20" fill="#23263a">Förderung</text>
      <text x="30" y="456" font-family="Figtree, sans-serif" font-size="15" fill="#4f536a">klüger finanziert</text>
    </svg>`,
    illu: `<svg viewBox="0 0 640 500" role="img" aria-label="Illustration: Gewerbehalle mit Solardach, Wärmepumpe, Batteriespeicher und Ladesäule, verbunden mit dem Stromnetz">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a2540"/><stop offset="1" stop-color="#1b4a7a"/></linearGradient>
          <linearGradient id="pv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f6fb0"/><stop offset="1" stop-color="#173f6e"/></linearGradient>
          <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#ffc56b"/></linearGradient>
          <clipPath id="hallClip"><rect x="150" y="250" width="380" height="170"/></clipPath>
        </defs>
        
        
        <circle cx="132" cy="96" r="62" fill="#ffd98a" opacity=".12"/>
        <circle cx="132" cy="96" r="38" fill="url(#sun)"/>
        
        <path d="M0 360 C120 320 220 330 320 345 S520 320 640 330 V500 H0Z" fill="#24578c" opacity=".55"/>
        <g stroke="#6f9fcd" stroke-width="3" stroke-linecap="round" opacity=".8">
          <line x1="575" y1="345" x2="575" y2="220"/>
          <g transform="translate(575 220)"><line x2="0" y2="-46"/><line x2="40" y2="23"/><line x2="-40" y2="23"/></g>
          <line x1="500" y1="350" x2="500" y2="262"/>
          <g transform="translate(500 262) rotate(25)"><line x2="0" y2="-32"/><line x2="28" y2="16"/><line x2="-28" y2="16"/></g>
        </g>
        
        <g stroke="#8fd3ff" stroke-width="2" fill="none" opacity=".7">
          <path d="M48 395 L62 250 L76 395 M54 330 h16 M56 300 h12 M44 262 h36"/>
          <path d="M62 262 C150 300 260 230 345 205" stroke-dasharray="2 6"/>
        </g>
        
        <path d="M0 400 C180 385 460 385 640 398 V500 H0Z" fill="#0e3157"/>
        <ellipse cx="350" cy="424" rx="250" ry="14" fill="#06192d" opacity=".55"/>
        
        <rect x="150" y="250" width="380" height="170" fill="#e8f2fb"/>
        <rect x="400" y="250" width="130" height="170" fill="#c9dcee"/>
        <g clip-path="url(#hallClip)">
          <rect x="150" y="250" width="380" height="10" fill="#b8cfe4"/>
        </g>
        
        <g>
          <path d="M150 250 L150 200 L245 236 L245 200 L340 236 L340 200 L435 236 L435 200 L530 236 L530 250Z" fill="#0b2a4a"/>
          <path d="M152 204 L243 238 L243 248 L152 248Z" fill="url(#pv)"/>
          <path d="M247 204 L338 238 L338 248 L247 248Z" fill="url(#pv)"/>
          <path d="M342 204 L433 238 L433 248 L342 248Z" fill="url(#pv)"/>
          <path d="M437 204 L528 238 L528 248 L437 248Z" fill="url(#pv)"/>
          <g stroke="#8fd3ff" stroke-width="1" opacity=".5">
            <path d="M182 215 V248 M212 226 V248 M277 215 V248 M307 226 V248 M372 215 V248 M402 226 V248 M467 215 V248 M497 226 V248"/>
          </g>
          <path d="M150 200 L245 236 M245 200 L340 236 M340 200 L435 236 M435 200 L530 236" stroke="#d9ecfb" stroke-width="2"/>
        </g>
        
        <g fill="#8fb8dc">
          <rect x="175" y="285" width="44" height="30" rx="2"/><rect x="232" y="285" width="44" height="30" rx="2"/><rect x="289" y="285" width="44" height="30" rx="2"/><rect x="346" y="285" width="44" height="30" rx="2"/>
        </g>
        <g fill="#ffe7a3" opacity=".9"><rect x="232" y="285" width="44" height="30" rx="2"/><rect x="346" y="285" width="44" height="30" rx="2"/></g>
        <rect x="420" y="310" width="90" height="110" fill="#9fbdd8"/>
        <g stroke="#7fa2c3" stroke-width="2"><path d="M420 332 h90 M420 354 h90 M420 376 h90 M420 398 h90"/></g>
        <rect x="180" y="345" width="40" height="75" fill="#0b2a4a"/>
        
        <g>
          <rect x="545" y="365" width="62" height="55" rx="5" fill="#f4f9fd"/>
          <rect x="592" y="365" width="15" height="55" rx="0" fill="#cfe0ef"/>
          <circle cx="568" cy="392" r="17" fill="#d7e6f3" stroke="#9fbdd8" stroke-width="2"/>
          <path d="M568 378 v28 M554 392 h28 M558 382 l20 20 M578 382 l-20 20" stroke="#9fbdd8" stroke-width="1.5"/>
        </g>
        
        <g>
          <rect x="88" y="345" width="50" height="75" rx="5" fill="#f4f9fd"/>
          <rect x="125" y="345" width="13" height="75" fill="#cfe0ef"/>
          <rect x="98" y="358" width="18" height="30" rx="3" fill="none" stroke="#2a5d93" stroke-width="2"/>
          <rect x="102" y="372" width="10" height="12" fill="#ff5c8a"/>
          <rect x="103" y="354" width="8" height="4" fill="#2a5d93"/>
        </g>
        
        <g>
          <rect x="250" y="372" width="18" height="48" rx="4" fill="#f4f9fd"/>
          <rect x="254" y="378" width="10" height="8" rx="1" fill="#8fd3ff"/>
          <path d="M268 396 C285 396 285 410 300 410" stroke="#0b2a4a" stroke-width="3" fill="none"/>
          <path d="M296 420 v-16 c0-8 6-14 14-14 h52 c8 0 12 4 16 10 l8 8 c6 0 10 4 10 8 v4z" fill="#ff5c8a"/>
          <path d="M318 398 h22 v-6 h-18z M346 392 h14 l6 6 h-20z" fill="#ffd0dd"/>
          <circle cx="318" cy="421" r="9" fill="#0b2a4a"/><circle cx="374" cy="421" r="9" fill="#0b2a4a"/>
        </g>
        
        <g fill="none" stroke="#ff5c8a" stroke-width="2" stroke-dasharray="3 6" stroke-linecap="round">
          <path d="M138 360 C150 330 165 300 190 252"/>
          <path d="M545 380 C535 360 525 300 500 252"/>
        </g>
        <g fill="#ff5c8a"><circle cx="345" cy="205" r="5"/><circle cx="190" cy="252" r="4"/><circle cx="500" cy="252" r="4"/></g>
        
        <path d="M0 440 C200 432 440 432 640 442 V500 H0Z" fill="#0a2540"/>
      </svg>`,
    photo: `<div class="photo"><div class="frame"><span>Platzhalter für das Porträtfoto</span>
      <svg viewBox="0 0 400 440" aria-hidden="true"><circle cx="200" cy="150" r="78" fill="#9a9187"/><path d="M40 440 C50 300 120 250 200 250 S350 300 360 440Z" fill="#8a8178"/></svg></div>
      <div class="tag"><b>${C.name}</b><small>Unabhängiger Energieberater · seit 2015</small></div></div>`,
    stairs: `<svg viewBox="0 0 600 560" role="img" aria-label="Grafik: Energiekosten sinken Stufe für Stufe durch Einkauf, Technik und Förderung">
      <path d="M0 130 H150 V250 H300 V360 H450 V450 H600 V560 H0Z" fill="#111"/>
      <path d="M0 130 H600" stroke="#111" stroke-width="2" stroke-dasharray="6 8" opacity=".5"/>
      <text x="4" y="112" font-family="Archivo, sans-serif" font-weight="800" font-size="22" fill="#111">Ihre Energiekosten heute</text>
      <g font-family="Archivo, sans-serif" font-weight="800" font-size="24" fill="#ffd400"><text x="166" y="292">Einkauf</text><text x="316" y="402">Technik</text><text x="466" y="492">Förderung</text></g>
      <g font-family="Archivo, sans-serif" font-size="15" fill="#d8d8d8"><text x="166" y="316">Preise und Verträge</text><text x="316" y="426">weniger Verbrauch</text><text x="466" y="516">klüger finanziert</text></g>
      <g stroke="#111" stroke-width="3" fill="none"><path d="M176 160 l0 56 l-8 -10 m8 10 l8 -10"/><path d="M326 272 l0 56 l-8 -10 m8 10 l8 -10"/><path d="M476 380 l0 46 l-8 -10 m8 10 l8 -10"/></g></svg>`
  };

  /* ---------- Bausteine ---------- */
  const home = PAGE === 'start' ? '' : 'index.html';
  const NAV = [
    [home + '#loesungen', 'Lösungen'], [home + '#innovation', 'Neue Technologien'], [home + '#netzwerk', 'Netzwerk'],
    [home + '#ueber-mich', 'Über mich'], ['energie-check.html', 'Energie-Check', 'check'], ['kontakt.html', 'Kontakt', 'kontakt', 1]
  ];
  const header = () => `
    <header class="top ${t.header}"><div class="wrap">
      <a class="brand" href="index.html" aria-label="${C.name} – Startseite"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="${T.logo[0]}"/><path d="M22 7 12 22h7l-2 11 11-16h-7z" fill="${T.logo[1]}"/></svg><span><b>${C.name}</b><small>${C.sub}</small></span></a>
      <button class="menu-btn" aria-label="Menü öffnen" aria-expanded="false" aria-controls="nav"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
      <nav class="main" id="nav">${NAV.map(([h, l, p, b]) => `<a href="${h}"${b ? ' class="btn small"' : ''}${p === PAGE ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
    </div></header>`;

  const hero = () => {
    const h = C.heroes[getStil()];
    return `<section class="band hero ${t.hero}${T.bleed ? ' v-bleed' : ''}" id="start"><div class="wrap">
      <div${T.bleed ? ' style="padding-bottom:clamp(48px,6vw,96px)"' : ''}>
        <p class="kicker">${h.kicker}</p><h1>${h.h1}</h1><p class="lead">${h.lead}</p>
        <ul class="sectors">${C.sectors.map(s => `<li>${s}</li>`).join('')}</ul>
        <div class="actions"><a class="btn" href="energie-check.html">${svg('check', 2)}Energie-Check starten</a><a class="btn ghost" href="kontakt.html">Direkt Kontakt aufnehmen</a></div>
        <p class="hint">Der Check dauert etwa eine Minute – unverbindlich, ohne Anmeldung.</p>
      </div>
      <div class="visual">${VIS[T.visual]}</div>
    </div></section>`;
  };

  const levers = () => `<section class="band levers ${t.strip}" aria-label="Drei Hebel"><div class="wrap">
    ${Object.entries(C.cats).map(([k, c]) => `<a class="item" href="#loesungen" data-filter="${k}"><span class="num">${c.name.split(' ')[0]}</span><h3>${c.h}</h3><p>${c.p}</p></a>`).join('')}
  </div></section>`;

  const stepsList = () => `<ol class="steps">${C.steps.map(([h, p]) => `<li><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol>`;

  const intro = () => `<section class="band ${t.light}" id="vorgehen"><div class="wrap split">
    <div><p class="kicker">Vorgehen</p><h2>${C.intro.h}</h2><p class="lead">${C.intro.p}</p><a class="btn" href="kontakt.html">Situation besprechen</a></div>
    ${stepsList()}
  </div></section>`;

  const solCard = s => `<article class="sol" data-c="${s.c}">${ico(s.i)}<h3>${s.h}</h3><p>${s.p}</p><span class="tag">${C.cats[s.c].name}</span></article>`;
  const openCard = () => `<article class="sol open ${t.open}" data-c="all">${ico(C.open.i)}<h3>${C.open.h}</h3><p>${C.open.p}</p><span class="tag">Individuell</span></article>`;

  const solutions = () => `<section class="band ${t.soft}" id="loesungen"><div class="wrap">
    <div class="sol-head"><div><p class="kicker">Lösungen</p><h2>Bewährte Hebel – und der Blick darüber hinaus</h2>
      <p class="lead">Ein Überblick über die Lösungen, die ich häufig umsetze. Welche davon bei Ihnen Sinn ergeben, zeigt erst die Analyse.</p></div>
      <div class="filters" role="group" aria-label="Lösungen filtern">
        <button type="button" id="f-all" data-f="all" aria-pressed="true">Alle</button>
        ${Object.entries(C.cats).map(([k, c]) => `<button type="button" id="f-${k}" data-f="${k}" aria-pressed="false">${c.name}</button>`).join('')}
      </div></div>
    <div class="grid">${C.solutions.map(solCard).join('')}${openCard()}</div>
  </div></section>`;

  const checkTeaser = () => `<section class="band tight cta-band ${t.cta}"><div class="wrap">
    <div><p class="kicker">Energie-Check</p><h2>${C.energieCheck.teaserH}</h2><p class="lead" style="margin:12px 0 0">${C.energieCheck.teaserP}</p></div>
    <a class="btn" href="energie-check.html">${svg('check', 2)}Check starten</a></div></section>`;

  const innovation = () => `<section class="band ${t.feature}" id="innovation"><div class="wrap split">
    <div><p class="kicker">Neue Technologien</p><h2>${C.innovation.h}</h2>${C.innovation.p.map(p => `<p class="lead">${p}</p>`).join('')}</div>
    <div><div class="funnel" aria-label="Vom Markt zur Empfehlung">${C.innovation.funnel.map(([l, s, b, w]) => `<div class="row"><div class="lbl">${l}${s ? `<small>${s}</small>` : ''}</div><div class="bar" style="width:${w}%">${b}</div></div>`).join('')}</div>
      <ul class="checks">${C.innovation.checks.map(c => `<li>${c}</li>`).join('')}</ul></div>
  </div></section>`;

  const network = () => `<section class="band ${t.light}" id="netzwerk"><div class="wrap">
    <p class="kicker">Netzwerk</p><h2>${C.network.h}</h2><p class="lead">${C.network.p}</p>
    <div class="net-grid">${C.network.items.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>
    <p class="note">${C.network.note}</p>
  </div></section>`;

  const about = () => `<section class="band ${t.soft}" id="ueber-mich"><div class="wrap split">
    <div class="portrait">Platzhalter für ein Porträtfoto</div>
    <div><p class="kicker">Über mich</p><h2>${C.name}</h2>
      <p class="lead">${C.about.lead}</p>${C.about.p.map(p => `<p>${p}</p>`).join('')}
      <div class="facts">${C.about.facts.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>
      <details class="more-sol" style="margin-top:28px"><summary>Werdegang</summary><ul class="cv" style="margin-top:0">${C.about.cv.map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('')}</ul></details>
    </div>
  </div></section>`;

  const channels = () => {
    const k = C.contact;
    return `<div class="channels">
      <a href="tel:${k.telHref}">${svg('tel', 2)}<span><small>Telefon</small>${k.tel}</span></a>
      <a href="tel:${k.mobilHref}">${svg('mobil', 2)}<span><small>Mobil</small>${k.mobil}</span></a>
      <a href="mailto:${k.mail}">${svg('mail', 2)}<span><small>E-Mail</small>${k.mail}</span></a>
      <div>${svg('pin', 2)}<span><small>Adresse</small>${k.adresse}</span></div></div>`;
  };

  const contactBand = () => `<section class="band ${t.contact}" id="kontakt"><div class="wrap split">
    <div><p class="kicker">Kontakt</p><h2>${C.kontakt.h}</h2><p class="lead">${C.kontakt.p}</p>
      <div class="actions" style="margin-top:28px"><a class="btn" href="kontakt.html">Zum Kontaktformular</a><a class="btn ghost" href="energie-check.html">Erst den Energie-Check machen</a></div></div>
    ${channels()}
  </div></section>`;

  const footer = () => `<footer class="band foot ${t.foot}"><div class="wrap">
    <span>© ${new Date().getFullYear()} Handelsagentur ${C.name} · ${C.sub} · Aicha vorm Wald</span>
    <nav aria-label="Rechtliches"><a href="kontakt.html">Kontakt</a><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a></nav>
  </div></footer>`;

  const pageHead = (title, lead, crumb) => `<section class="band page-head ${t.page}"><div class="wrap">
    <p class="crumb"><a href="index.html">Start</a> / ${crumb}</p><h1>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div></section>`;

  /* ---------- Energie-Check: Zustand und Auswertung ---------- */
  const KEY = 'engl-check';
  const ans = {};
  let step = 0;
  const evaluate = () => {
    // Selbst gewählte Themen zählen doppelt, Branche/Verbrauch/Gebäude einfach; Hauptthema einer Lösung (erstes Stichwort) gibt Bonus.
    const src = {}, w = {};
    C.check.forEach(q => (ans[q.id] || []).forEach(i => {
      const [l, tg] = q.o[i];
      tg.split(' ').filter(Boolean).forEach(x => { (src[x] ||= []).push(l); w[x] = Math.max(w[x] || 0, q.multi ? 2 : 1); });
    }));
    const small = !!src.klein;
    const top = C.solutions.map(s => {
      const hit = s.k.filter(k => src[k] && !(small && k === 'gross'));
      const n = hit.reduce((a, k) => a + w[k], 0) + (hit.includes(s.k[0]) && w[s.k[0]] === 2 ? 1 : 0);
      return { s, n, why: [...new Set(hit.flatMap(k => src[k]))] };
    }).filter(x => x.n && !(small && x.s.i === 'grid')).sort((a, b) => b.n - a.n).slice(0, 6);
    if (!top.length) top.push(...C.solutions.filter(s => ['map', 'doc'].includes(s.i)).map(s => ({ s, why: ['Erste Orientierung'] })));
    const sum = C.check.map(q => [q.label, (ans[q.id] || []).map(i => q.o[i][0])]);
    return { top, sum, tags: Object.keys(src) };
  };
  const TOPIC = { preise: 'Energieeinkauf', vertrag: 'Energieeinkauf', waerme: 'Technische Maßnahmen', pv: 'Technische Maßnahmen', anlagen: 'Technische Maßnahmen', kaelte: 'Technische Maßnahmen', mobil: 'Technische Maßnahmen', foerder: 'Förderung', audit: 'Energieaudit', konzept: 'Etwas anderes', spezial: 'Etwas anderes' };

  const checkPage = () => `<section class="band check-head ${t.page}"><div class="check-intro">
      <p class="crumb"><a href="index.html">Start</a> / Energie-Check</p><h1>${C.energieCheck.h}</h1><p class="lead">${C.energieCheck.lead}</p></div></section>`
    + `<section class="band check-stage ${t.soft}" id="check"><div class="check" id="check-box"></div></section>`
    + `<section class="band tight ${t.light}"><div class="wrap split"><div><h3>Lieber gleich persönlich?</h3><p class="muted">Sie können mich auch direkt anrufen oder schreiben – der Check ist kein Muss.</p><a class="btn ghost" href="kontakt.html">Direkt Kontakt aufnehmen</a></div>${channels()}</div></section>`;

  const toCheck = () => { const b = document.getElementById('check-box'); if (b && b.getBoundingClientRect().top < 80) b.scrollIntoView({ block: 'start' }); };
  const renderCheck = () => {
    const box = document.getElementById('check-box'), Q = C.check, n = Q.length;
    if (!box) return;
    if (step >= n) return renderResult(box);
    const q = Q[step], sel = ans[q.id] || [];
    box.innerHTML = `<div class="progress" aria-hidden="true"><i style="width:${(step / n) * 100}%"></i></div>
      <p class="count">Frage ${step + 1} von ${n}</p>
      <h2>${q.q}</h2>${q.hint ? `<p class="muted">${q.hint}</p>` : ''}
      <div class="opts" role="group" aria-label="${q.q}">${q.o.map(([l], i) => `<button type="button" class="opt" id="o-${q.id}-${i}" data-i="${i}" aria-pressed="${sel.includes(i)}">${l}</button>`).join('')}</div>
      <div class="check-nav"><button type="button" class="btn ghost" id="c-back"${step ? '' : ' hidden'}>Zurück</button>
        ${q.multi ? `<button type="button" class="btn" id="c-next"${sel.length ? '' : ' disabled'}>Ergebnis anzeigen</button>` : ''}</div>`;
  };
  const renderResult = box => {
    const r = evaluate();
    sessionStorage.setItem(KEY, JSON.stringify({ sum: r.sum, top: r.top.slice(0, 4).map(x => x.s.h), topics: [...new Set(r.tags.map(x => TOPIC[x]).filter(Boolean))] }));
    box.innerHTML = `<div class="progress" aria-hidden="true"><i style="width:100%"></i></div>
      <p class="kicker">Ihr Ergebnis</p><h2>Diese Hebel sollten wir uns bei Ihnen ansehen</h2>
      <div class="result-head">${r.sum.map(([, v]) => `<span>${v.join(', ')}</span>`).join('')}</div>
      <div class="rank">${r.top.map(({ s, why }) => `<article class="sol">${ico(s.i)}<div><span class="why">Passt zu: ${why.join(', ')}</span><h3>${s.h}</h3><p>${s.p}</p></div></article>`).join('')}
        <article class="sol open ${t.open}">${ico(C.open.i)}<div><h3>${C.open.h}</h3><p>${C.open.p}</p></div></article></div>
      <p class="muted" style="margin-top:24px">Das ist eine erste Orientierung, keine Berechnung. Welche Hebel sich wirklich lohnen, zeigen das Gespräch und die Bestandsaufnahme.</p>
      <div class="next-box">
        <div><h3>Nächster Schritt: Ergebnis besprechen</h3><p class="muted">Ihre Antworten werden ins Kontaktformular übernommen – Sie ergänzen nur noch Name und E-Mail.</p></div>
        <div class="actions"><a class="btn" href="kontakt.html">Ergebnis an ${C.name} senden</a><button type="button" class="btn ghost" id="c-reset">Neu starten</button></div>
      </div>`;
  };

  /* ---------- Kontaktseite ---------- */
  const topics = ['Energieeinkauf', 'Technische Maßnahmen', 'Förderung', 'Energieaudit', 'Etwas anderes'];
  const readCheck = () => { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { return null; } };
  const contactPage = () => {
    const ck = readCheck();
    const summary = ck ? `<div class="check-sum" id="check-sum">
        <div class="cs-head"><b>${svg('check', 2)}Ihre Angaben aus dem Energie-Check</b><button type="button" class="link" id="cs-remove">Entfernen</button></div>
        <dl>${ck.sum.map(([l, v]) => `<div><dt>${l}</dt><dd>${v.join(', ')}</dd></div>`).join('')}<div><dt>Passende Hebel</dt><dd>${ck.top.join(', ')}</dd></div></dl>
        <p class="muted" style="margin:0;font-size:14px">Diese Punkte stehen schon in Ihrer Nachricht. Sie können sie dort frei ändern.</p></div>`
      : `<div class="check-sum empty"><b>Noch unsicher, wo Sie anfangen sollen?</b><p class="muted" style="margin:6px 0 12px">Der Energie-Check hilft in einer Minute bei der Orientierung – und füllt dieses Formular für Sie vor.</p><a class="btn ghost small" href="energie-check.html">Energie-Check machen</a></div>`;
    return `<section class="band check-head ${t.page}"><div class="check-intro">
        <p class="crumb"><a href="index.html">Start</a> / Kontakt</p><h1>${C.kontakt.h}</h1><p class="lead">${C.kontakt.p}</p></div></section>`
      + `<section class="band check-stage ${t.soft}"><div class="check form-card">${summary}
        <form class="req" id="req" novalidate>
          <div class="two"><label for="f-name">Name<input id="f-name" name="name" autocomplete="name" required></label>
            <label for="f-firma">Unternehmen<input id="f-firma" name="firma" autocomplete="organization"></label></div>
          <div class="two"><label for="f-mail">E-Mail<input id="f-mail" name="email" type="email" autocomplete="email" required></label>
            <label for="f-tel">Telefon<input id="f-tel" name="telefon" type="tel" autocomplete="tel"></label></div>
          <fieldset><legend>Worum geht es?</legend>${topics.map((x, i) => `<label><input type="checkbox" name="thema" value="${x}" id="t${i}"${ck && ck.topics.includes(x) ? ' checked' : ''}>${x}</label>`).join('')}</fieldset>
          <label for="f-msg">Ihre Nachricht<textarea id="f-msg" name="nachricht" rows="${ck ? 9 : 5}" placeholder="z. B. Branche, ungefährer Jahresverbrauch, aktuelle Fragen"></textarea></label>
          <label class="consent" for="f-ok"><input type="checkbox" id="f-ok" required><span>Ich bin einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet und, falls für die Bearbeitung nötig, an einen Fachpartner weitergegeben werden. Details in der <a href="datenschutz.html">Datenschutzerklärung</a>.</span></label>
          <button class="btn" type="submit">Anfrage senden</button>
          <p class="msg" id="req-msg" role="status"></p>
        </form></div></section>`
      + `<section class="band ${t.light}"><div class="wrap">
        <h2 style="font-size:clamp(26px,2.6vw,34px)">Lieber direkt?</h2><p class="muted">Rufen Sie an oder schreiben Sie mir – das Erstgespräch ist kostenlos und unverbindlich.</p>
        ${channels().replace('class="channels"', 'class="channels row"')}</div></section>`;
  };
  const checkText = ck => 'Mein Energie-Check:\n' + ck.sum.map(([l, v]) => `– ${l}: ${v.join(', ')}`).join('\n') + `\n– Passende Hebel laut Check: ${ck.top.join(', ')}\n\nMeine Nachricht:\n`;

  /* ---------- Entwurfs-Schalter für den Stil ---------- */
  const draft = () => DRAFT ? `<div class="draft" role="group" aria-label="Entwurf: Stil wählen"><span>Entwurf · Stil</span>${Object.entries(THEMES).map(([k, v]) => `<button type="button" id="stil-${k}" data-stil="${k}" aria-pressed="${k === getStil()}" title="${v.name}"><i>${v.sw.map(c => `<b style="background:${c}"></b>`).join('')}</i>${k}</button>`).join('')}</div>` : '';

  /* ---------- Rendern ---------- */
  const app = document.getElementById('app');
  const render = () => {
    const keepMsg = document.getElementById('f-msg')?.value;
    const main = PAGE === 'check' ? checkPage() : PAGE === 'kontakt' ? contactPage()
      : hero() + levers() + intro() + solutions() + checkTeaser() + innovation() + network() + about() + contactBand();
    app.innerHTML = header() + `<main>${main}</main>` + footer() + draft();
    if (PAGE === 'check') renderCheck();
    if (PAGE === 'kontakt') {
      const ck = readCheck();
      document.getElementById('f-msg').value = keepMsg ?? (ck ? checkText(ck) : '');
    }
  };
  render();
  if (location.hash) requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());

  app.addEventListener('click', e => {
    const mb = e.target.closest('.menu-btn'), nav = document.getElementById('nav');
    if (mb) { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); return; }
    if (e.target.closest('nav.main a')) nav.classList.remove('open');

    const st = e.target.closest('.draft button');
    if (st) {
      const s = st.dataset.stil, y = scrollY;
      localStorage.setItem('engl-stil', s); applyStil(s);
      const u = new URL(location.href); u.searchParams.set('stil', s); history.replaceState(null, '', u);
      render(); scrollTo(0, y); return;
    }

    const lv = e.target.closest('.levers a[data-filter]');
    const fb = e.target.closest('.filters button') || (lv && document.getElementById('f-' + lv.dataset.filter));
    if (fb) {
      const f = fb.dataset.f;
      fb.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === fb));
      document.querySelectorAll('#loesungen .sol').forEach(el => { el.hidden = !(f === 'all' || el.dataset.c === f || el.dataset.c === 'all'); });
    }

    const opt = e.target.closest('.opt');
    if (opt) {
      const q = C.check[step], i = +opt.dataset.i, cur = ans[q.id] || [];
      ans[q.id] = q.multi ? (cur.includes(i) ? cur.filter(x => x !== i) : [...cur, i]) : [i];
      if (!q.multi) step++;
      renderCheck();
      if (!q.multi) toCheck();
    }
    if (e.target.closest('#c-next') && (ans[C.check[step].id] || []).length) { step++; renderCheck(); toCheck(); }
    if (e.target.closest('#c-back')) { step--; renderCheck(); }
    if (e.target.closest('#c-reset')) { step = 0; for (const k in ans) delete ans[k]; sessionStorage.removeItem(KEY); renderCheck(); }
    if (e.target.closest('#cs-remove')) {
      const ck = readCheck(), msg = document.getElementById('f-msg');
      if (ck && msg.value.startsWith(checkText(ck))) msg.value = msg.value.slice(checkText(ck).length);
      sessionStorage.removeItem(KEY); document.getElementById('check-sum').remove();
    }
  });

  // Kontaktformular – Entwurf: öffnet eine vorbereitete E-Mail (für den Livebetrieb durch Formular-Dienst ersetzen)
  app.addEventListener('submit', e => {
    if (e.target.id !== 'req') return;
    e.preventDefault();
    const form = e.target, d = new FormData(form), msg = document.getElementById('req-msg');
    if (!d.get('name') || !d.get('email') || !form.querySelector('#f-ok').checked) {
      msg.style.color = '#b0003a'; msg.textContent = 'Bitte Name, E-Mail und die Einwilligung ausfüllen.'; return;
    }
    const ck = readCheck();
    const subject = (ck ? 'Energie-Check – ' : 'Anfrage Erstgespräch – ') + (d.get('firma') || d.get('name'));
    const body = `Name: ${d.get('name')}\nUnternehmen: ${d.get('firma') || '–'}\nE-Mail: ${d.get('email')}\nTelefon: ${d.get('telefon') || '–'}\nThemen: ${d.getAll('thema').join(', ') || '–'}\n\n${d.get('nachricht') || ''}`;
    location.href = `mailto:${C.contact.mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    msg.style.color = ''; msg.textContent = 'Ihr E-Mail-Programm öffnet sich mit der vorbereiteten Anfrage.';
  });
}
