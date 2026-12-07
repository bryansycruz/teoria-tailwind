/* =====================================================================
   utils.js — Espacio de nombres global "App" + funciones de ayuda
   ---------------------------------------------------------------------
   Todos los scripts se cargan con <script defer> (sin type="module"),
   así la página funciona con doble clic, sin servidor.
   Para no ensuciar el ámbito global, todo cuelga de window.App.

   Patrón usado en cada archivo:  (function (App) { ... })(window.App);
   → IIFE: función que se ejecuta al instante y crea su propio ámbito.
   ===================================================================== */

window.App = window.App || {};

(function (App) {
  'use strict';

  /* ---------- Selectores cortos ---------- */
  App.$ = (selector, root = document) => root.querySelector(selector);
  App.$$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  /* ---------- Texto ---------- */

  // Convierte < > & " ' en entidades para mostrar código como TEXTO.
  // (Si insertas "<div>" con innerHTML, el navegador crea un div real.)
  App.escapeHtml = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));

  // Quita la sangría común a todas las líneas (el código del HTML viene
  // indentado según su posición en el archivo, y queremos mostrarlo limpio).
  App.dedent = (text) => {
    const lines = String(text).replace(/\t/g, '  ').split('\n');
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    const indents = lines
      .filter((l) => l.trim())
      .map((l) => l.match(/^ */)[0].length);
    const min = indents.length ? Math.min(...indents) : 0;
    return lines.map((l) => l.slice(min)).join('\n');
  };

  /* ---------- Rendimiento ---------- */

  // Espera a que el usuario deje de escribir antes de ejecutar fn
  App.debounce = (fn, wait = 200) => {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  };

  /* ---------- localStorage seguro ---------- */
  // try/catch: en modo privado o con file:// algunos navegadores lanzan error.
  const PREFIX = 'frontprep:';
  App.storage = {
    get(key, fallback = null) {
      try {
        const raw = localStorage.getItem(PREFIX + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(PREFIX + key, JSON.stringify(value));
      } catch (e) { /* sin almacenamiento: no pasa nada */ }
    },
  };

  /* ---------- Resaltado de sintaxis ---------- */
  // Prism se carga por CDN. Si no hay internet, el código se ve sin colores.
  App.highlight = (root = document) => {
    if (window.Prism) window.Prism.highlightAllUnder(root);
  };

  /* ---------- Anuncios para lectores de pantalla ---------- */
  // Escribe en una región aria-live (definida en index.html).
  App.announce = (message) => {
    const region = document.getElementById('live-region');
    if (!region) return;
    region.textContent = '';
    // pequeño retraso para que el lector detecte el cambio aunque el texto se repita
    setTimeout(() => { region.textContent = message; }, 50);
  };

  /* ---------- Pestañas accesibles (patrón WAI-ARIA "Tabs") ----------
     HTML esperado:
       <div class="tabs" data-tabs>
         <div class="tabs__list" role="tablist" aria-label="...">
           <button role="tab" aria-controls="panel-a" aria-selected="true">A</button>
         </div>
         <div role="tabpanel" id="panel-a">...</div>
       </div>
     Teclado: ← → cambian de pestaña, Inicio/Fin van a la primera/última.
  ------------------------------------------------------------------- */
  App.initTabs = (root = document) => {
    App.$$('[data-tabs]', root).forEach((container) => {
      if (container.dataset.tabsReady) return; // no inicializar dos veces
      container.dataset.tabsReady = 'true';

      const list = container.querySelector(':scope > [role="tablist"]');
      if (!list) return;
      const tabs = App.$$(':scope > [role="tab"]', list);

      const select = (tab, focus = false) => {
        tabs.forEach((t) => {
          const isActive = t === tab;
          t.setAttribute('aria-selected', String(isActive));
          t.tabIndex = isActive ? 0 : -1; // solo la pestaña activa entra en el orden de Tab
          const panel = document.getElementById(t.getAttribute('aria-controls'));
          if (panel) panel.hidden = !isActive;
        });
        if (focus) tab.focus();
        // Evento propio para que otros scripts reaccionen al cambio
        container.dispatchEvent(new CustomEvent('tabchange', {
          detail: { tab, id: tab.getAttribute('aria-controls') },
        }));
      };

      list.addEventListener('click', (e) => {
        const tab = e.target.closest('[role="tab"]');
        if (tab && tabs.includes(tab)) select(tab);
      });

      list.addEventListener('keydown', (e) => {
        const i = tabs.indexOf(document.activeElement);
        if (i === -1) return;
        let next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          select(next, true);
        }
      });

      const initial = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
      if (initial) select(initial);
    });
  };
})(window.App);
