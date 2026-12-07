/* =====================================================================
   modules/faq.js — Módulo 5: banco de preguntas + modo repaso
   ---------------------------------------------------------------------
   - El acordeón usa <details>/<summary>: abrir/cerrar, teclado y
     accesibilidad vienen GRATIS del navegador. JS solo pinta y filtra.
   - El progreso del modo repaso se guarda en localStorage:
       { "css-2": "known", "tw-3": "again", ... }
   ===================================================================== */

(function (App) {
  'use strict';

  const esc = App.escapeHtml;
  const FAQ = App.FAQ || [];
  const TOPICS = App.FAQ_TOPICS || {};
  const list = document.getElementById('faq-list');
  if (!list) return;

  const search = document.getElementById('faq-search');
  const topicsBox = document.getElementById('faq-topics');
  const count = document.getElementById('faq-count');
  const progress = App.storage.get('faq', {});
  let currentTopic = 'all';

  const stripTags = (html) => html.replace(/<[^>]+>/g, '');
  const saveProgress = () => App.storage.set('faq', progress);

  const statusBadge = (id) => {
    if (progress[id] === 'known') return '<span class="badge badge--ok faq-item__status">La sé</span>';
    if (progress[id] === 'again') return '<span class="badge badge--warn faq-item__status">Repasar</span>';
    return '';
  };

  // Respuesta + trampa + (bloque de código, que se añade aparte)
  const answerHtml = (item) => `
    <p>${item.a}</p>
    ${item.trap ? `<p class="faq-trap"><strong>Trampa:</strong> ${esc(item.trap)}</p>` : ''}`;

  const appendCode = (container, item) => {
    if (item.code) container.appendChild(App.createCodeBlock(item.code, { lang: item.lang || 'markup' }));
  };

  /* ---------- Filtros por tema ---------- */
  const topicCount = (key) => FAQ.filter((f) => key === 'all' || f.topic === key).length;
  topicsBox.innerHTML = [['all', 'Todas'], ...Object.entries(TOPICS)]
    .map(([key, name]) => `<button type="button" class="chip" data-topic="${key}" aria-pressed="${key === currentTopic}">${name} (${topicCount(key)})</button>`)
    .join('');

  /* ---------- Pintar el acordeón ---------- */
  const render = () => {
    const q = search.value.trim().toLowerCase();
    const filtered = FAQ.filter((item) =>
      (currentTopic === 'all' || item.topic === currentTopic) &&
      (!q || `${item.q} ${stripTags(item.a)} ${item.trap || ''}`.toLowerCase().includes(q)));

    const groups = Object.keys(TOPICS)
      .map((key) => [key, filtered.filter((item) => item.topic === key)])
      .filter(([, items]) => items.length);

    list.innerHTML = groups.map(([key, items]) => `
      <div class="faq-group">
        <h4 class="faq-group__title">${TOPICS[key]} <span class="badge">${items.length}</span></h4>
        ${items.map((item) => `
          <details class="faq-item" data-id="${item.id}"${q ? ' open' : ''}>
            <summary class="faq-item__q">${esc(item.q)} ${statusBadge(item.id)}</summary>
            <div class="faq-item__a">${answerHtml(item)}</div>
          </details>`).join('')}
      </div>`).join('') || `<p class="muted">Ninguna pregunta coincide con «${esc(q)}».</p>`;

    filtered.forEach((item) => {
      const slot = list.querySelector(`[data-id="${item.id}"] .faq-item__a`);
      if (slot) appendCode(slot, item);
    });

    count.textContent = `${filtered.length} de ${FAQ.length} preguntas`;
  };

  search.addEventListener('input', App.debounce(render, 200));
  topicsBox.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-topic]');
    if (!chip) return;
    currentTopic = chip.dataset.topic;
    App.$$('[data-topic]', topicsBox).forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    render();
  });
  document.getElementById('faq-expand').addEventListener('click', () => {
    App.$$('.faq-item', list).forEach((d) => { d.open = true; });
  });
  document.getElementById('faq-collapse').addEventListener('click', () => {
    App.$$('.faq-item', list).forEach((d) => { d.open = false; });
  });

  render();

  /* =================================================================
     MODO REPASO
     ================================================================= */
  const meta = document.getElementById('faq-review-meta');
  const qEl = document.getElementById('faq-review-q');
  const aEl = document.getElementById('faq-review-a');
  const revealBtn = document.getElementById('faq-reveal');
  const knowBtn = document.getElementById('faq-know');
  const againBtn = document.getElementById('faq-again');
  const stats = document.getElementById('faq-stats');
  let current = null;

  // Sorteo con pesos: "Repasar" sale más que "sin ver", y "sin ver" más que "La sé"
  const WEIGHT = { again: 4, unseen: 2, known: 1 };
  const pickNext = () => {
    const pool = FAQ.filter((f) => f !== current);
    const weights = pool.map((f) => WEIGHT[progress[f.id] || 'unseen']);
    let r = Math.random() * weights.reduce((a, b) => a + b, 0);
    for (let i = 0; i < pool.length; i++) {
      r -= weights[i];
      if (r <= 0) return pool[i];
    }
    return pool[0];
  };

  const updateStats = () => {
    const known = FAQ.filter((f) => progress[f.id] === 'known').length;
    const again = FAQ.filter((f) => progress[f.id] === 'again').length;
    stats.textContent = `La sé: ${known} · Por repasar: ${again} · Sin ver: ${FAQ.length - known - again}`;
  };

  const show = (item) => {
    current = item;
    meta.innerHTML = `<span class="badge badge--accent">${TOPICS[item.topic]}</span> ${statusBadge(item.id)}`;
    qEl.textContent = item.q;
    aEl.hidden = true;
    aEl.innerHTML = '';
    revealBtn.hidden = false;
    knowBtn.hidden = true;
    againBtn.hidden = true;
  };

  // Actualiza la etiqueta de estado en el acordeón sin repintarlo entero
  const refreshListBadge = (id) => {
    const summary = list.querySelector(`[data-id="${id}"] > summary`);
    if (!summary) return;
    summary.querySelector('.faq-item__status')?.remove();
    summary.insertAdjacentHTML('beforeend', statusBadge(id));
  };

  const mark = (value) => {
    progress[current.id] = value;
    saveProgress();
    refreshListBadge(current.id);
    updateStats();
    show(pickNext());
    qEl.focus();
  };

  revealBtn.addEventListener('click', () => {
    aEl.innerHTML = answerHtml(current);
    appendCode(aEl, current);
    aEl.hidden = false;
    revealBtn.hidden = true;
    knowBtn.hidden = false;
    againBtn.hidden = false;
    knowBtn.focus();
  });
  knowBtn.addEventListener('click', () => mark('known'));
  againBtn.addEventListener('click', () => mark('again'));
  document.getElementById('faq-next').addEventListener('click', () => show(pickNext()));
  document.getElementById('faq-reset').addEventListener('click', () => {
    Object.keys(progress).forEach((k) => delete progress[k]);
    saveProgress();
    render();
    updateStats();
    show(pickNext());
  });

  qEl.tabIndex = -1; // permite moverle el foco tras responder
  if (FAQ.length) {
    show(pickNext());
    updateStats();
  }
})(window.App);
