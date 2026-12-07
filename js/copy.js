/* =====================================================================
   copy.js — Bloques de código con botón "Copiar"
   ---------------------------------------------------------------------
   Tres formas de crear un bloque de código en esta página:

   1) Desde JS:      App.createCodeBlock(codigo, { lang: 'css', title: '...' })

   2) Desde el HTML, sin escapar nada:
        <script type="text/plain" data-code="html" data-title="Ejemplo">
          <header>...</header>
        </script>
      Un <script> con type desconocido NO se ejecuta: el navegador guarda
      su texto tal cual. Este archivo lo cambia por un bloque de código.

   3) Ejemplo vivo:  <div class="example" data-example> con un
      .example__preview dentro. El código se genera a partir del HTML
      real de la vista previa → código y resultado nunca se desincronizan.
   ===================================================================== */

(function (App) {
  'use strict';

  const ICON_COPY =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>';
  const ICON_CHECK =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  App.ICONS = { copy: ICON_COPY, check: ICON_CHECK }; // reutilizables en otros módulos

  // Nombre visible de cada lenguaje (Prism usa "markup" para HTML)
  const LANG_LABEL = { markup: 'HTML', html: 'HTML', css: 'CSS', javascript: 'JS', js: 'JS', text: 'Texto' };
  const PRISM_LANG = { html: 'markup', js: 'javascript' };

  /* ---------- 1. Crear un bloque ---------- */
  App.createCodeBlock = (code, { lang = 'markup', title = '' } = {}) => {
    const prismLang = PRISM_LANG[lang] || lang;
    const block = document.createElement('div');
    block.className = 'code-block';
    block.innerHTML = `
      <div class="code-block__bar">
        <span class="code-block__lang">${LANG_LABEL[lang] || lang}</span>
        ${title ? `<span class="code-block__title">${App.escapeHtml(title)}</span>` : ''}
        <button type="button" class="copy-btn">${ICON_COPY}<span>Copiar</span></button>
      </div>
      <pre><code class="language-${prismLang}"></code></pre>`;
    // textContent (no innerHTML): el código se muestra como texto, sin interpretarse
    block.querySelector('code').textContent = App.dedent(code);
    App.highlight(block);
    return block;
  };

  // Actualiza el código de un bloque existente (laboratorios en vivo)
  App.updateCodeBlock = (block, code) => {
    const codeEl = block.querySelector('code');
    codeEl.textContent = App.dedent(code);
    if (window.Prism) window.Prism.highlightElement(codeEl);
  };

  /* ---------- 2. Copiar al portapapeles ---------- */
  App.copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text); // API moderna (requiere contexto seguro)
      return true;
    } catch (err) {
      // Plan B para navegadores/contextos sin Clipboard API
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    }
  };

  // Delegación de eventos: UN solo listener sirve para todos los botones,
  // incluso los que se creen después (FAQ, tablas, laboratorios...).
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('.copy-btn');
    if (!btn) return;
    const source = btn.dataset.copy // botón suelto con el texto en data-copy
      ?? btn.closest('.code-block')?.querySelector('code')?.textContent
      ?? '';
    const ok = await App.copyText(source);
    const label = btn.querySelector('span');
    const original = label ? label.textContent : '';
    btn.classList.add('is-copied');
    btn.innerHTML = `${ICON_CHECK}<span>${ok ? '¡Copiado!' : 'Error'}</span>`;
    App.announce(ok ? 'Código copiado al portapapeles' : 'No se pudo copiar');
    setTimeout(() => {
      btn.classList.remove('is-copied');
      btn.innerHTML = `${ICON_COPY}<span>${original || 'Copiar'}</span>`;
    }, 1600);
  });

  /* ---------- 3. <script type="text/plain" data-code> → bloque ---------- */
  App.renderCodeTemplates = (root = document) => {
    App.$$('script[type="text/plain"][data-code]', root).forEach((tpl) => {
      const block = App.createCodeBlock(tpl.textContent, {
        lang: tpl.dataset.code,
        title: tpl.dataset.title || '',
      });
      tpl.replaceWith(block);
    });
  };

  /* ---------- 4. Ejemplos vivos ---------- */
  // Limpia lo que el navegador añade al serializar innerHTML
  const cleanHtml = (html) =>
    App.dedent(html)
      .replace(/ (disabled|required|hidden|checked|open|readonly|selected|novalidate)=""/g, ' $1')
      .replace(/\n{3,}/g, '\n\n');

  App.renderExample = (example) => {
    const preview = example.querySelector('.example__preview');
    if (!preview) return;
    let slot = example.querySelector('.example__code');
    if (!slot) {
      slot = document.createElement('div');
      slot.className = 'example__code';
      example.appendChild(slot);
    }
    slot.innerHTML = '';
    slot.appendChild(App.createCodeBlock(cleanHtml(preview.innerHTML), {
      lang: 'markup',
      title: example.dataset.codeTitle || 'HTML del ejemplo',
    }));
  };

  App.renderExamples = (root = document) => {
    App.$$('[data-example]', root).forEach(App.renderExample);
  };

  // Se ejecuta al cargar (los scripts con defer corren con el DOM ya listo)
  App.renderCodeTemplates();
  App.renderExamples();
})(window.App);
