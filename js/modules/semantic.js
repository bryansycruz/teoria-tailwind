/* =====================================================================
   modules/semantic.js — Módulo 1: esqueleto semántico + formulario
   ---------------------------------------------------------------------
   Lee los datos de App.SEMANTIC_TAGS (data/semantic-tags.js) y:
     1. Crea los botones de etiquetas.
     2. Resalta zonas del wireframe al pasar el cursor o hacer clic.
     3. Pinta el panel de detalle (código / a11y y SEO / errores).
     4. Interruptores: "versión con divs" y "mapa de encabezados".
     5. Valida el formulario de ejemplo con la Constraint Validation API.
   ===================================================================== */

(function (App) {
  'use strict';

  const tags = App.SEMANTIC_TAGS || [];
  const chipsBox = document.getElementById('sk-chips');
  const page = document.getElementById('sk-page');
  const detail = document.getElementById('sk-detail');
  if (!chipsBox || !page || !detail) return;

  const byId = Object.fromEntries(tags.map((t) => [t.id, t]));
  const esc = App.escapeHtml;

  let pinned = 'header'; // etiqueta fijada con clic (empezamos mostrando header)
  let hovered = null;    // etiqueta bajo el cursor (tiene prioridad mientras dura)
  let shown = null;      // la que está pintada ahora (evita repintar sin necesidad)
  let activeTab = 0;     // recordamos la pestaña elegida al cambiar de etiqueta

  /* ---------- 1. Botones de etiquetas ---------- */
  chipsBox.innerHTML = tags
    .map((t) => `<button type="button" class="chip chip--mono" data-tag="${t.id}" aria-pressed="false">${esc(t.chip)}</button>`)
    .join('');

  /* ---------- 2. Resaltado ---------- */
  const highlightZones = (id) => {
    page.classList.toggle('has-active', Boolean(id));
    App.$$('.sk-zone', page).forEach((zone) => {
      zone.classList.toggle('is-active', zone.dataset.tag === id);
    });
    App.$$('.chip', chipsBox).forEach((chip) => {
      chip.setAttribute('aria-pressed', String(chip.dataset.tag === pinned));
    });
  };

  /* ---------- 3. Panel de detalle ---------- */
  const renderDetail = (id) => {
    const t = byId[id];
    if (!t) return;

    const table = t.table
      ? `<div class="table-wrap"><table class="data-table">
          <thead><tr>${t.table[0].map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>${t.table.slice(1).map((row) => `<tr>${row.map((c, i) =>
            i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}
          </tbody></table></div>`
      : '';

    const tabNames = ['Código', 'Accesibilidad y SEO', 'Errores comunes'];
    detail.innerHTML = `
      <div class="sk-detail__head">
        <h4 class="sk-detail__title"><code>${esc(t.chip)}</code></h4>
        <span class="badge badge--mono">rol: ${esc(t.role)}</span>
      </div>
      <p class="sk-detail__summary">${esc(t.summary)}</p>
      <div class="tabs tabs--sm" data-tabs>
        <div class="tabs__list" role="tablist" aria-label="Detalle de ${esc(t.chip)}">
          ${tabNames.map((name, i) => `
            <button class="tabs__tab" role="tab" type="button" id="skt-${i}" aria-controls="skp-${i}"
              aria-selected="${i === activeTab}">${name}</button>`).join('')}
        </div>
        <div class="tabs__panel" role="tabpanel" id="skp-0" aria-labelledby="skt-0"></div>
        <div class="tabs__panel" role="tabpanel" id="skp-1" aria-labelledby="skt-1">
          <p><strong>Accesibilidad:</strong> ${t.a11y}</p>
          <p><strong>SEO:</strong> ${t.seo}</p>
          ${table}
        </div>
        <div class="tabs__panel" role="tabpanel" id="skp-2" aria-labelledby="skt-2">
          <ul class="sk-errors">${t.errors.map((e) => `<li>${e}</li>`).join('')}</ul>
        </div>
      </div>`;

    document.getElementById('skp-0').appendChild(App.createCodeBlock(t.code, { lang: 'markup' }));

    const tabsEl = detail.querySelector('[data-tabs]');
    tabsEl.addEventListener('tabchange', (e) => {
      activeTab = Number(e.detail.id.replace('skp-', ''));
    });
    App.initTabs(detail);
  };

  // Decide qué mostrar: lo que está bajo el cursor o, si nada, lo fijado
  const update = () => {
    const id = hovered || pinned;
    highlightZones(id);
    if (id !== shown) {
      shown = id;
      renderDetail(id);
    }
  };

  const pin = (id) => {
    pinned = id;
    hovered = null;
    update();
    App.announce(`Mostrando ${byId[id].chip}`);
  };

  // Eventos de los botones
  chipsBox.addEventListener('mouseover', (e) => {
    const chip = e.target.closest('.chip');
    if (chip) { hovered = chip.dataset.tag; update(); }
  });
  chipsBox.addEventListener('mouseleave', () => { hovered = null; update(); });
  chipsBox.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (chip) pin(chip.dataset.tag);
  });

  // Eventos del wireframe: closest() devuelve la zona MÁS interna bajo el cursor
  page.addEventListener('mouseover', (e) => {
    const zone = e.target.closest('[data-tag]');
    if (zone) { hovered = zone.dataset.tag; update(); }
  });
  page.addEventListener('mouseleave', () => { hovered = null; update(); });
  page.addEventListener('click', (e) => {
    const zone = e.target.closest('[data-tag]');
    if (zone) pin(zone.dataset.tag);
  });

  update();

  /* ---------- 4a. Interruptor: versión con divs ---------- */
  const divsToggle = document.getElementById('sk-divs-toggle');
  const divsNote = document.createElement('div');
  divsNote.className = 'callout callout--error';
  divsNote.hidden = true;
  divsNote.innerHTML = `
    <p class="callout__title">Versión con divs</p>
    <p>Visualmente es IDÉNTICA. Pero el lector de pantalla ya no encuentra landmarks
    (banner, navigation, main…) ni encabezados para saltar, los «botones» no reciben foco
    con Tab y los buscadores no distinguen el contenido principal. Por eso los errores
    semánticos pasan desapercibidos: solo se ven en el código.</p>`;
  divsToggle.closest('.toolbar').after(divsNote);

  divsToggle.addEventListener('change', () => {
    page.classList.toggle('is-divs', divsToggle.checked);
    divsNote.hidden = !divsToggle.checked;
  });

  /* ---------- 4b. Interruptor: mapa de encabezados ---------- */
  const outlineToggle = document.getElementById('sk-outline-toggle');
  const outlineBox = document.getElementById('sk-outline');
  const outline = App.SEMANTIC_OUTLINE;

  const outlineList = (items) => `<ol class="sk-ol">${items.map(([lvl, text, err]) => `
      <li class="sk-ol__item${err ? ' is-error' : ''}" style="--lvl:${lvl}">
        <span class="badge badge--mono">h${lvl}</span> ${esc(text)}
        ${err ? `<span class="sk-ol__err">${esc(err)}</span>` : ''}
      </li>`).join('')}</ol>`;

  outlineBox.innerHTML = `
    <div class="split">
      <div class="panel"><h4 class="sk-ol__title is-ok">Bien: jerarquía sin saltos</h4>${outlineList(outline.good)}</div>
      <div class="panel"><h4 class="sk-ol__title is-bad">Mal: niveles elegidos por tamaño</h4>${outlineList(outline.bad)}</div>
    </div>
    <p class="muted small">Pruébalo en cualquier web: en DevTools → Accessibility, o con la extensión «HeadingsMap».</p>`;

  outlineToggle.addEventListener('change', () => {
    outlineBox.hidden = !outlineToggle.checked;
  });

  /* ---------- 5. Formulario con validación accesible ----------
     input.validity nos dice QUÉ falló (valueMissing, tooShort,
     typeMismatch, patternMismatch...) según los atributos HTML.
     Nosotros solo elegimos el mensaje y lo conectamos al campo. */
  const form = document.getElementById('demo-form');
  if (!form) return;
  const status = document.getElementById('demo-form-status');

  const MESSAGES = {
    nombre: { valueMissing: 'Escribe tu nombre.', tooShort: 'Mínimo 3 caracteres.' },
    email: { valueMissing: 'Escribe tu correo.', typeMismatch: 'Usa el formato nombre@dominio.com.' },
    telefono: { valueMissing: 'Escribe tu celular.', patternMismatch: 'Deben ser 10 dígitos y empezar por 3.' },
    ruta: { valueMissing: 'Elige una ruta.' },
    nivel: { valueMissing: 'Elige tu nivel de experiencia.' },
    terminos: { valueMissing: 'Debes aceptar los términos.' },
  };

  // Un campo por "name" (los radios del grupo comparten name)
  const fields = Object.keys(MESSAGES).map((name) => form.elements[name]);
  let submitted = false;

  const validateField = (field) => {
    const isGroup = field instanceof RadioNodeList;
    const first = isGroup ? field[0] : field;
    const name = first.name;
    const errorEl = document.getElementById(isGroup ? `f-${name}-error` : `${first.id}-error`);
    const failed = Object.keys(MESSAGES[name]).find((key) => first.validity[key]);
    const message = failed ? MESSAGES[name][failed] : '';

    errorEl.textContent = message;
    (isGroup ? Array.from(field) : [first]).forEach((input) => {
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    });
    return !message;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // demo: no enviamos a ningún servidor
    submitted = true;
    const results = fields.map(validateField);
    const errors = results.filter((ok) => !ok).length;

    if (errors) {
      status.textContent = `Revisa ${errors} ${errors === 1 ? 'campo' : 'campos'}.`;
      status.className = 'demo-form__status is-error';
      // Llevamos el foco al primer campo con error
      form.querySelector('[aria-invalid="true"]')?.focus();
    } else {
      status.textContent = '¡Inscripción enviada! (demo: no sale de tu navegador)';
      status.className = 'demo-form__status is-ok';
      form.reset();
      submitted = false;
    }
  });

  // Tras el primer intento, validamos en vivo mientras corrige
  form.addEventListener('input', (e) => {
    if (!submitted || !e.target.name) return;
    validateField(form.elements[e.target.name]);
  });
})(window.App);
