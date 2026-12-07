/* =====================================================================
   modules/icons.js — Módulo 4: iconos y componentes UI
   ---------------------------------------------------------------------
   1. Bloques de instalación (Lucide, Font Awesome)
   2. Afinador: tamaño, color y grosor en vivo (variables CSS)
   3. Casos de accesibilidad (bien / mal + lo que anuncia el lector)
   4. Galería de componentes en CSS puro y en Tailwind
   5. Al final: lucide.createIcons() convierte <i data-lucide> en <svg>
      (se llama DESPUÉS de generar el código de los ejemplos, para que
      el código muestre lo que tú escribirías: <i data-lucide="...">)
   ===================================================================== */

(function (App) {
  'use strict';

  const esc = App.escapeHtml;

  /* =================================================================
     1. INSTALACIÓN
     ================================================================= */
  const SETUP = {
    lucide: {
      title: 'Lucide por CDN',
      code: `<!-- 1. Cargar la librería (al final del <body>) -->
<script src="https://unpkg.com/lucide@latest"></script>

<!-- 2. Escribir los iconos donde quieras -->
<i data-lucide="bike" aria-hidden="true"></i>

<!-- 3. Convertir todos los <i data-lucide> en <svg> -->
<script>
  lucide.createIcons();
</script>`,
    },
    fa: {
      title: 'Font Awesome 6 por CDN',
      code: `<!-- En el <head> -->
<link rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">

<!-- Uso: estilo (fa-solid · fa-regular · fa-brands) + nombre -->
<i class="fa-solid fa-bicycle" aria-hidden="true"></i>
<i class="fa-brands fa-instagram" aria-hidden="true"></i>`,
    },
  };
  App.$$('[data-setup]').forEach((slot) => {
    const s = SETUP[slot.dataset.setup];
    if (s) slot.appendChild(App.createCodeBlock(s.code, { lang: 'markup', title: s.title }));
  });

  /* =================================================================
     2. AFINADOR: el CSS usa variables (--ic-size, --ic-color...)
        y JS solo cambia esas variables
     ================================================================= */
  (function tuner() {
    const lab = App.$('[data-lab="icons"]');
    if (!lab) return;
    const stage = App.$('#ic-tuner');
    const get = (prop) => lab.querySelector(`[data-prop="${prop}"]`).value;
    const cssBlock = App.createCodeBlock('', { lang: 'css', title: 'CSS puro' });
    const twBlock = App.createCodeBlock('', { lang: 'markup', title: 'Tailwind' });
    lab.querySelector('[data-code-out=""]').appendChild(cssBlock);
    lab.querySelector('[data-code-out="tw"]').appendChild(twBlock);

    const render = () => {
      const size = Number(get('size'));
      const color = get('color');
      const stroke = Number(get('stroke'));
      lab.querySelector('[data-out="size"]').textContent = `${size}px`;
      lab.querySelector('[data-out="stroke"]').textContent = stroke;

      stage.style.setProperty('--ic-size', `${size}px`);
      stage.style.setProperty('--ic-color', color);
      stage.style.setProperty('--ic-stroke', stroke);

      App.updateCodeBlock(cssBlock, `.icono {
  width: ${size}px;
  height: ${size}px;
  color: ${color};     /* el SVG usa stroke="currentColor" */
  stroke-width: ${stroke};   /* solo iconos de trazo (SVG, Lucide, Heroicons) */
  flex-shrink: 0;
}

/* Font Awesome es una FUENTE: se controla como texto */
.fa-solid {
  font-size: ${size}px;
  color: ${color};
}`);

      // Escala de Tailwind: size-8 = 8 × 4px = 32px
      App.updateCodeBlock(twBlock, `<i data-lucide="bike"
   class="size-${size / 4} text-[${color}] stroke-[${stroke}]"
   aria-hidden="true"></i>

<!-- Font Awesome: el tamaño es font-size -->
<i class="fa-solid fa-bicycle text-[${size}px] text-[${color}]"
   aria-hidden="true"></i>`);
    };

    lab.addEventListener('input', render);
    render();
  })();

  /* =================================================================
     3. CASOS DE ACCESIBILIDAD
     ================================================================= */
  const CASES = [
    {
      ok: false,
      title: 'Botón solo con icono, sin nombre',
      html: `<button class="ic-btn-round" type="button">
  <i class="fa-solid fa-xmark"></i>
</button>`,
      reads: 'botón',
      note: 'No tiene nombre accesible: quien usa lector no sabe qué hace.',
    },
    {
      ok: true,
      title: 'Botón solo con icono + aria-label',
      html: `<button class="ic-btn-round" type="button" aria-label="Cerrar">
  <i class="fa-solid fa-xmark" aria-hidden="true"></i>
</button>`,
      reads: 'Cerrar, botón',
      note: 'aria-label da el nombre al BOTÓN; el icono se oculta con aria-hidden.',
    },
    {
      ok: true,
      title: 'Icono decorativo junto a texto',
      html: `<button class="ic-btn-text" type="button">
  <i data-lucide="calendar" aria-hidden="true"></i>
  Reservar fecha
</button>`,
      reads: 'Reservar fecha, botón',
      note: 'El texto ya lo explica todo, así que el icono va con aria-hidden="true".',
    },
    {
      ok: false,
      title: 'Imagen decorativa con alt redundante',
      html: `<a class="ic-link" href="#ic-a11y">
  <img src="assets/icons/phone.svg" alt="icono de teléfono" width="20" height="20">
  Llámanos
</a>`,
      reads: 'enlace, icono de teléfono Llámanos',
      note: 'Repite información. Si la imagen es decorativa: alt="" (vacío, NO ausente).',
    },
    {
      ok: true,
      title: 'Red social con texto oculto',
      html: `<a class="ic-btn-round" href="#ic-a11y">
  <i class="fa-brands fa-instagram" aria-hidden="true"></i>
  <span class="visually-hidden">Instagram</span>
</a>`,
      reads: 'Instagram, enlace',
      note: 'El texto oculto visualmente (sr-only en Tailwind) es el nombre del enlace.',
    },
    {
      ok: true,
      title: 'SVG informativo con <title>',
      html: `<svg role="img" aria-labelledby="dif-alta" width="28" height="28"
     viewBox="0 0 24 24" fill="none" stroke="currentColor"
     stroke-width="2" stroke-linejoin="round">
  <title id="dif-alta">Ruta de dificultad alta</title>
  <path d="m8 3 4 8 5-5 5 15H2L8 3z"/>
</svg>`,
      reads: 'Ruta de dificultad alta, imagen',
      note: 'Si el icono comunica algo por sí solo: role="img" + <title> (o aria-label).',
    },
  ];

  const casesBox = document.getElementById('ic-cases');
  if (casesBox) {
    casesBox.innerHTML = CASES.map((c, i) => `
      <article class="ic-case ${c.ok ? 'is-ok' : 'is-bad'}">
        <div class="ic-case__head">
          <span class="badge ${c.ok ? 'badge--ok' : 'badge--error'}">${c.ok ? 'Bien' : 'Mal'}</span>
          <h4 class="ic-case__title">${esc(c.title)}</h4>
        </div>
        <div class="ic-case__preview">${c.html}</div>
        <p class="ic-case__reads"><span>El lector anuncia:</span> «${esc(c.reads)}»</p>
        <p class="ic-case__note">${esc(c.note)}</p>
        <div class="ic-case__code" data-i="${i}"></div>
      </article>`).join('');
    App.$$('.ic-case__code', casesBox).forEach((slot) => {
      slot.appendChild(App.createCodeBlock(CASES[Number(slot.dataset.i)].html, { lang: 'markup' }));
    });
  }

  /* =================================================================
     4. GALERÍA DE COMPONENTES
     ================================================================= */
  // CSS de la versión "CSS puro": se APLICA y se MUESTRA desde este texto
  const UI_CSS = `.ui-icon { width: 1.25rem; height: 1.25rem; flex-shrink: 0; }
.ui-icon--sm { width: 1rem; height: 1rem; }

.ui-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border: 0;
  border-radius: 0.5rem;
  background: #0ea5e9;
  color: #0f172a;
  font-weight: 600;
  cursor: pointer;
}
.ui-btn:hover { background: #38bdf8; }

.ui-icon-btn {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border: 1px solid #475569;
  border-radius: 50%;
  background: transparent;
  color: #cbd5e1;
  cursor: pointer;
}
.ui-icon-btn:hover { border-color: #fb7185; color: #fb7185; }

.ui-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  background: rgb(129 140 248 / 0.15);
  color: #a5b4fc;
  font-size: 0.75rem;
  font-weight: 600;
}

.ui-alert {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid rgb(56 189 248 / 0.4);
  border-radius: 0.5rem;
  background: rgb(56 189 248 / 0.1);
  color: #e0f2fe;
  font-size: 0.875rem;
}
.ui-alert .ui-icon { color: #38bdf8; }
.ui-alert p { margin: 0; }

.ui-meta { margin: 0; padding: 0; list-style: none; color: #cbd5e1; font-size: 0.875rem; }
.ui-meta li { display: flex; align-items: center; gap: 0.5rem; }
.ui-meta li + li { margin-top: 0.25rem; }
.ui-meta .ui-icon { color: #38bdf8; }

.ui-social { display: flex; gap: 0.75rem; margin: 0; padding: 0; list-style: none; }
.ui-social__link {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: #334155;
  color: #fff;
  font-size: 1.1rem;
}
.ui-social__link:hover { background: #db2777; color: #fff; }`;

  const GALLERY_CSS = [
    { title: 'Botón con icono', html: `<button class="ui-btn" type="button">
  <i data-lucide="calendar" class="ui-icon" aria-hidden="true"></i>
  Reservar fecha
</button>` },
    { title: 'Botón solo icono', html: `<button class="ui-icon-btn" type="button" aria-label="Agregar a favoritos">
  <i data-lucide="heart" class="ui-icon" aria-hidden="true"></i>
</button>` },
    { title: 'Badge', html: `<span class="ui-badge">
  <i data-lucide="moon" class="ui-icon ui-icon--sm" aria-hidden="true"></i>
  Nocturna
</span>` },
    { title: 'Alerta', html: `<div class="ui-alert" role="status">
  <i data-lucide="info" class="ui-icon" aria-hidden="true"></i>
  <p>Las salidas de los jueves tienen cupo limitado.</p>
</div>` },
    { title: 'Datos con icono', html: `<ul class="ui-meta">
  <li><i data-lucide="map-pin" class="ui-icon ui-icon--sm" aria-hidden="true"></i> Parque de los Deseos</li>
  <li><i data-lucide="clock" class="ui-icon ui-icon--sm" aria-hidden="true"></i> 2 horas</li>
</ul>` },
    { title: 'Redes sociales', html: `<ul class="ui-social">
  <li><a class="ui-social__link" href="#ic-galeria">
    <i class="fa-brands fa-instagram" aria-hidden="true"></i>
    <span class="visually-hidden">Instagram</span>
  </a></li>
  <li><a class="ui-social__link" href="#ic-galeria">
    <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
    <span class="visually-hidden">WhatsApp</span>
  </a></li>
</ul>` },
  ];

  const GALLERY_TW = [
    { title: 'Botón con icono', html: `<button class="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 font-semibold text-slate-900 hover:bg-sky-400" type="button">
  <i data-lucide="calendar" class="size-5" aria-hidden="true"></i>
  Reservar fecha
</button>` },
    { title: 'Botón solo icono', html: `<button class="grid size-10 place-items-center rounded-full border border-slate-600 text-slate-300 hover:border-rose-400 hover:text-rose-400" type="button" aria-label="Agregar a favoritos">
  <i data-lucide="heart" class="size-5" aria-hidden="true"></i>
</button>` },
    { title: 'Badge', html: `<span class="inline-flex items-center gap-1 rounded-full bg-indigo-400/15 px-3 py-1 text-xs font-semibold text-indigo-300">
  <i data-lucide="moon" class="size-3.5" aria-hidden="true"></i>
  Nocturna
</span>` },
    { title: 'Alerta', html: `<div class="flex items-start gap-3 rounded-lg border border-sky-400/40 bg-sky-400/10 p-4 text-sm text-sky-100" role="status">
  <i data-lucide="info" class="size-5 shrink-0 text-sky-400" aria-hidden="true"></i>
  <p>Las salidas de los jueves tienen cupo limitado.</p>
</div>` },
    { title: 'Datos con icono', html: `<ul class="space-y-1 text-sm text-slate-300">
  <li class="flex items-center gap-2"><i data-lucide="map-pin" class="size-4 text-sky-400" aria-hidden="true"></i> Parque de los Deseos</li>
  <li class="flex items-center gap-2"><i data-lucide="clock" class="size-4 text-sky-400" aria-hidden="true"></i> 2 horas</li>
</ul>` },
    { title: 'Redes sociales', html: `<ul class="flex gap-3">
  <li><a class="grid size-10 place-items-center rounded-full bg-slate-700 text-lg text-white hover:bg-pink-600" href="#ic-galeria">
    <i class="fa-brands fa-instagram" aria-hidden="true"></i>
    <span class="sr-only">Instagram</span>
  </a></li>
  <li><a class="grid size-10 place-items-center rounded-full bg-slate-700 text-lg text-white hover:bg-green-600" href="#ic-galeria">
    <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
    <span class="sr-only">WhatsApp</span>
  </a></li>
</ul>` },
  ];

  const renderGallery = (box, items, isTailwind) => {
    if (!box) return;
    box.innerHTML = items.map((it) => `
      <div class="example" data-example data-code-title="${esc(it.title)}">
        <div class="example__head"><p class="example__title">${esc(it.title)}</p></div>
        <div class="example__preview${isTailwind ? ' tw-scope' : ''}">${it.html}</div>
      </div>`).join('');
    App.renderExamples(box); // código generado desde el HTML real
  };

  const style = document.createElement('style');
  style.textContent = UI_CSS;
  document.head.appendChild(style);

  const cssCodeSlot = document.getElementById('ic-gallery-css-code');
  if (cssCodeSlot) {
    const details = document.createElement('details');
    details.className = 'ic-css-details';
    details.innerHTML = '<summary>Ver el CSS de todos los componentes</summary>';
    details.appendChild(App.createCodeBlock(UI_CSS, { lang: 'css', title: 'components.css' }));
    cssCodeSlot.appendChild(details);
  }
  renderGallery(document.getElementById('ic-gallery-css'), GALLERY_CSS, false);
  renderGallery(document.getElementById('ic-gallery-tw'), GALLERY_TW, true);

  /* =================================================================
     5. LUCIDE: <i data-lucide="..."> → <svg>
     ================================================================= */
  if (window.lucide) window.lucide.createIcons();
})(window.App);
