/* =====================================================================
   modules/tailwind.js — Módulo 3: Tailwind vs CSS puro
   ---------------------------------------------------------------------
   1. Tabla de equivalencias con buscador y filtros (App.TW_MAP)
   2. Playground: iframe con Tailwind propio + clases editables
   3. Tarjetas de estados (App.TW_STATES)
   4. Comparación de la tarjeta "Más elegido" (CSS puro vs Tailwind)

   ¿Por qué funcionan las vistas previas creadas con JS? El CDN de
   Tailwind v4 observa el DOM: cuando aparece una clase nueva, genera
   su CSS al instante.
   ===================================================================== */

(function (App) {
  'use strict';

  const esc = App.escapeHtml;

  /* ---------- 0. Bloque del CDN ---------- */
  const cdnSlot = document.getElementById('tw-cdn-code');
  if (cdnSlot) {
    cdnSlot.appendChild(App.createCodeBlock(
      '<!-- En el <head>. Genera las clases al vuelo en el navegador -->\n<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>',
      { lang: 'markup', title: 'v4 por CDN (para practicar)' }
    ));
  }

  /* =================================================================
     1. TABLA DE EQUIVALENCIAS
     ================================================================= */
  (function table() {
    const tbody = document.getElementById('tw-tbody');
    const search = document.getElementById('tw-search');
    const catsBox = document.getElementById('tw-cats');
    const count = document.getElementById('tw-count');
    const map = App.TW_MAP || [];
    if (!tbody) return;

    const cats = ['Todas', ...new Set(map.map((r) => r.cat))];
    let currentCat = 'Todas';

    catsBox.innerHTML = cats
      .map((c) => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === currentCat}">${c}</button>`)
      .join('');

    // Vista previa según el tipo de fila
    const preview = (row) => {
      switch (row.kind) {
        case 'row': return `<div class="tw-sample-row ${row.tw}"><span></span><span></span><span></span></div>`;
        case 'box': return `<div class="tw-sample ${row.tw}">Caja</div>`;
        case 'text': return `<p class="tw-sample-text ${row.tw}">Rueda Nocturna</p>`;
        default: return '<span class="tw-nopreview">—</span>';
      }
    };

    const copyBtn = (text, label) =>
      `<button type="button" class="copy-btn" data-copy="${esc(text)}" aria-label="${label}">${App.ICONS.copy}<span>Copiar</span></button>`;

    const rowHtml = (r) => `
      <tr>
        <td><div class="tw-cell"><pre class="tw-code"><code class="language-css">${esc(r.css)}</code></pre>${copyBtn(r.css, 'Copiar CSS')}</div></td>
        <td><div class="tw-cell"><code class="tw-class">${esc(r.tw)}</code>${copyBtn(r.tw, 'Copiar clases')}</div>
          ${r.note ? `<p class="tw-note">${esc(r.note)}</p>` : ''}</td>
        <td class="tw-preview-cell">${preview(r)}</td>
      </tr>`;

    const render = () => {
      const q = search.value.trim().toLowerCase();
      const rows = map.filter((r) =>
        (currentCat === 'Todas' || r.cat === currentCat) &&
        (!q || `${r.css} ${r.tw} ${r.note || ''}`.toLowerCase().includes(q)));
      tbody.innerHTML = rows.map(rowHtml).join('')
        || `<tr><td colspan="3" class="muted">Sin resultados para «${esc(q)}».</td></tr>`;
      count.textContent = `${rows.length} de ${map.length} equivalencias`;
      App.highlight(tbody);
    };

    search.addEventListener('input', App.debounce(render, 150));
    catsBox.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-cat]');
      if (!chip) return;
      currentCat = chip.dataset.cat;
      App.$$('[data-cat]', catsBox).forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      render();
    });
    render();
  })();

  /* =================================================================
     2. PLAYGROUND (iframe con su propio Tailwind)
     ================================================================= */
  (function playground() {
    const frame = document.getElementById('tw-frame');
    const input = document.getElementById('tw-classes');
    const presetsBox = document.getElementById('tw-presets');
    const widthInput = document.getElementById('tw-width');
    const widthOut = document.getElementById('tw-width-out');
    const ruler = document.getElementById('tw-ruler');
    const presets = App.TW_PRESETS || [];
    if (!frame || !presets.length) return;

    let current = presets[0];
    const codeBlock = App.createCodeBlock('', { lang: 'markup', title: 'HTML del playground' });
    document.getElementById('tw-play-code').appendChild(codeBlock);

    const indent = (html) => html.split('\n').map((l) => `  ${l}`).join('\n');
    const updateCode = () => App.updateCodeBlock(codeBlock,
      `<${current.tag} class="${input.value.trim()}">\n${indent(current.inner)}\n</${current.tag}>`);

    // Documento del iframe. Escucha mensajes para cambiar las clases sin recargar.
    const buildDoc = () => `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script></head>
<body class="bg-slate-100 p-6">
<${current.tag} id="root" class="${esc(input.value)}">${current.inner}</${current.tag}>
<script>
  addEventListener('message', function (e) {
    if (e.data && e.data.type === 'tw-classes') document.getElementById('root').className = e.data.classes;
  });
</script></body></html>`;

    presetsBox.innerHTML = presets
      .map((p, i) => `<button type="button" class="chip" data-i="${i}" aria-pressed="${i === 0}">${p.name}</button>`)
      .join('');

    const loadPreset = (preset) => {
      current = preset;
      input.value = preset.classes;
      frame.srcdoc = buildDoc();
      updateCode();
    };

    presetsBox.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-i]');
      if (!chip) return;
      App.$$('[data-i]', presetsBox).forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      loadPreset(presets[Number(chip.dataset.i)]);
    });

    // postMessage: forma segura de hablar con un iframe
    input.addEventListener('input', App.debounce(() => {
      frame.contentWindow?.postMessage({ type: 'tw-classes', classes: input.value }, '*');
      updateCode();
    }, 200));

    const updateWidth = () => {
      const w = Number(widthInput.value);
      frame.style.width = `${w}px`;
      widthOut.textContent = `${w}px`;
      const marks = [['sin prefijo', true], ...(App.TW_BREAKPOINTS || []).map(([name, px]) => [`${name}: ≥${px}`, w >= px])];
      ruler.innerHTML = '<span class="muted small">Prefijos activos:</span>' + marks
        .map(([label, on]) => `<span class="bp-ruler__item${on ? ' is-on' : ''}">${label}</span>`).join('');
    };
    widthInput.addEventListener('input', updateWidth);

    updateWidth();
    loadPreset(current);
  })();

  /* =================================================================
     3. ESTADOS
     ================================================================= */
  (function states() {
    const box = document.getElementById('tw-states');
    const states = App.TW_STATES || [];
    if (!box) return;

    box.innerHTML = states.map((s, i) => `
      <article class="tw-state">
        <h4 class="tw-state__title"><code>${esc(s.title)}</code></h4>
        <div class="tw-state__preview tw-scope">${s.html}</div>
        <div class="tw-state__code" data-i="${i}"></div>
      </article>`).join('');

    App.$$('.tw-state__code', box).forEach((slot) => {
      const s = states[Number(slot.dataset.i)];
      slot.appendChild(App.createCodeBlock(s.html, { lang: 'markup', title: 'Tailwind' }));
      slot.appendChild(App.createCodeBlock(s.css, { lang: 'css', title: 'CSS equivalente' }));
    });
  })();

  /* =================================================================
     4. COMPARACIÓN: el CSS de la tarjeta se MUESTRA y se APLICA
        desde el mismo texto (una sola fuente de verdad)
     ================================================================= */
  (function compare() {
    const example = document.getElementById('tw-compare-css');
    if (!example) return;
    const PLAN_CSS = `.plan-card {
  position: relative;
  width: 100%;
  max-width: 20rem;
  padding: 1.5rem;
  border: 1px solid #38bdf8;
  border-radius: 1rem;
  background: #1e293b;
  box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.3);
  transition: transform 150ms;
}
.plan-card:hover { transform: translateY(-4px); }

.plan-card__badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  background: #fbbf24;
  color: #0f172a;
  font-size: 0.75rem;
  font-weight: 700;
}
.plan-card__title { margin: 0; color: #fff; font-size: 1.125rem; font-weight: 700; }
.plan-card__price { margin: 0.5rem 0 0; color: #38bdf8; font-size: 1.875rem; font-weight: 800; }
.plan-card__list {
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
  color: #cbd5e1;
  font-size: 0.875rem;
}
.plan-card__list li + li { margin-top: 0.5rem; }
.plan-card__cta {
  display: flex;
  justify-content: center;
  margin-top: 1.5rem;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  background: #22c55e;
  color: #052e16;
  font-weight: 600;
  text-decoration: none;
}
.plan-card__cta:hover { background: #4ade80; color: #052e16; }`;

    const style = document.createElement('style');
    style.textContent = PLAN_CSS;
    document.head.appendChild(style);
    example.querySelector('.example__code')
      .appendChild(App.createCodeBlock(PLAN_CSS, { lang: 'css', title: 'CSS de la tarjeta' }));
  })();
})(window.App);
