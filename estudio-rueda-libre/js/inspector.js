/* ==========================================================================
   INSPECTOR "Tailwind vs CSS" (herramienta de estudio, OPCIONAL)

   Qué hace: con la vista "Tailwind vs CSS" activa, al tocar o hacer clic en cualquier elemento
   de la página, la primera tarjeta del panel inferior muestra:
     - la etiqueta con sus clases tal como están escritas en el HTML,
     - cada clase de Tailwind (rounded-full, p-6...) y el CSS REAL que genera,
     - cada clase de tu CSS (.btn, .route-card...) y las reglas de css/styles.css.

   Por qué hace falta JS: el CSS no puede saber qué elemento tocó el usuario ni leer reglas.
   El resto de la página funciona sin JS; si quitas el <script> de este archivo, solo se pierde
   esta tarjeta (las etiquetas y los marcos de colores siguen funcionando con CSS).

   Cómo sabe de dónde viene cada clase: recorre document.styleSheets.
     - Hoja en línea (<style>)  -> la inyectó Tailwind  -> clase de Tailwind.
     - Hoja enlazada (<link>)   -> es css/styles.css    -> clase de tu CSS.
   Nota: abriendo con doble clic (file://) el navegador bloquea la lectura de css/styles.css;
   funciona con Live Server o en Netlify.
   ========================================================================== */
(() => {
  const radio = document.querySelector('#vista-estilos');
  const pista = document.querySelector('.tw-track');
  const tarjeta = document.querySelector('#inspector');
  if (!radio || !pista || !tarjeta) return;

  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let actual = null; // elemento seleccionado

  // ---------- Utilidades ----------
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const escRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // Recorre las reglas de una hoja entrando en @layer, @media, @supports y @import.
  // "function*" + "yield" = generador: va entregando las reglas de una en una.
  function* reglas(lista, contexto = []) {
    for (const r of lista) {
      if (r.type === 1) { // 1 = regla normal (selector { ... })
        yield { r, contexto };
        continue;
      }
      if (r.styleSheet) { // @import
        try { yield* reglas(r.styleSheet.cssRules, contexto); } catch { /* hoja de otro dominio */ }
        continue;
      }
      if (r.cssRules) {
        const cabecera = r.cssText.slice(0, r.cssText.indexOf('{')).trim();
        const nuevo = /^@(media|supports|container)/.test(cabecera) ? [...contexto, cabecera] : contexto;
        yield* reglas(r.cssRules, nuevo);
      }
    }
  }

  // Busca todas las reglas donde aparece una clase y las separa por origen.
  function buscar(token) {
    const patron = new RegExp('\\.' + escRegex(CSS.escape(token)) + '(?![\\w-])');
    const tailwind = [];
    const propio = [];
    let ilegible = false;
    for (const hoja of document.styleSheets) {
      let lista;
      try {
        lista = hoja.cssRules;
      } catch {
        if (hoja.href && /styles\.css/.test(hoja.href)) ilegible = true; // bloqueada en file://
        continue;
      }
      const esTailwind = hoja.ownerNode && hoja.ownerNode.tagName === 'STYLE';
      for (const { r, contexto } of reglas(lista)) {
        const sel = r.selectorText || '';
        if (sel.includes('#vista-') || sel.includes('styles-panel') || sel.includes('skeleton')) continue; // ruido de las vistas de estudio
        if (patron.test(sel)) (esTailwind ? tailwind : propio).push({ contexto, texto: r.cssText });
      }
    }
    return { tailwind, propio, ilegible };
  }

  // Da formato legible al CSS: una declaración por línea, con sangría.
  function bonito(texto) {
    let nivel = 0;
    let salida = '';
    for (const ch of texto.replace(/\s+/g, ' ')) {
      if (ch === '{') salida = salida.trimEnd() + ' {\n' + '  '.repeat(++nivel);
      else if (ch === ';') salida += ';\n' + '  '.repeat(nivel);
      else if (ch === '}') { nivel--; salida = salida.trimEnd() + '\n' + '  '.repeat(nivel) + '}\n' + '  '.repeat(nivel); }
      else salida += ch;
    }
    return salida.trim();
  }

  // Una línea corta con lo que hace la clase (para el resumen).
  function resumen(texto) {
    const cuerpo = texto.slice(texto.indexOf('{') + 1, texto.lastIndexOf('}')).replace(/\s+/g, ' ').trim();
    return cuerpo.length > 70 ? cuerpo.slice(0, 70) + '…' : cuerpo;
  }

  function bloqueCss(lista) {
    return lista
      .map(({ contexto, texto }) => {
        const css = bonito(texto);
        return contexto.length ? `${contexto.join(' ')} {\n${css.replace(/^/gm, '  ')}\n}` : css;
      })
      .join('\n\n');
  }

  function fila(token, clase, lista, nota = '') {
    const contenido = lista.length
      ? `<pre class="tw-code">${esc(bloqueCss(lista))}</pre>`
      : `<p class="tw-note">${nota}</p>`;
    const corto = lista.length ? esc(resumen(lista[0].texto)) : '';
    return `<details class="insp"><summary><code class="${clase}">${esc(token)}</code><span class="insp__res">${corto}</span></summary>${contenido}</details>`;
  }

  // ---------- Pintar la tarjeta ----------
  function mostrar(el) {
    if (actual) actual.removeAttribute('data-inspeccionado');
    actual = el;
    el.setAttribute('data-inspeccionado', '');

    const tokens = (el.getAttribute('class') || '').split(/\s+/).filter(Boolean);
    const tw = [];
    const css = [];
    const otras = [];
    for (const token of tokens) {
      const { tailwind, propio, ilegible } = buscar(token);
      if (tailwind.length) tw.push(fila(token, 'tw-color', tailwind));
      else if (propio.length || ilegible) {
        css.push(fila(token, 'css-color', propio, 'No se puede leer css/styles.css con doble clic (file://). Abre con Live Server o en Netlify para ver su CSS.'));
      } else {
        otras.push(fila(token, 'tw-muted', [], 'Sin CSS propio: es una marca que usan otras clases (por ejemplo group o peer).'));
      }
    }

    const etiqueta = el.tagName.toLowerCase();
    const id = el.id ? ` id="${el.id}"` : '';
    const abre = `<${etiqueta}${id}${tokens.length ? ` class="${tokens.join(' ')}"` : ''}>`;
    const hayPadre = el.parentElement && el.parentElement !== document.documentElement;

    tarjeta.innerHTML = `
      <h3 class="tw-card__title">Inspector · tocaste &lt;${esc(etiqueta)}&gt;</h3>
      <pre class="tw-code">${esc(abre)}</pre>
      ${hayPadre ? '<button type="button" class="insp__padre" data-sube>↑ Seleccionar el elemento padre</button>' : ''}
      ${tw.length ? `<p class="insp__titulo tw-color">Tailwind · ${tw.length} clase${tw.length > 1 ? 's' : ''} (toca una para ver su CSS)</p>${tw.join('')}` : ''}
      ${css.length ? `<p class="insp__titulo css-color">Tu CSS · ${css.length} clase${css.length > 1 ? 's' : ''}</p>${css.join('')}` : ''}
      ${otras.length ? `<p class="insp__titulo tw-muted">Marcas</p>${otras.join('')}` : ''}
      ${tokens.length ? '' : '<p class="tw-note">Este elemento no tiene clases: usa los estilos por defecto del navegador y los que hereda de sus padres.</p>'}`;

    pista.scrollTo({ left: 0, behavior: sinMovimiento ? 'auto' : 'smooth' });
    tarjeta.scrollTop = 0;
  }

  // ---------- Eventos ----------
  // Fase de captura (true): nos adelantamos a enlaces y botones para que, en esta vista,
  // tocar INSPECCIONE en lugar de navegar o enviar.
  document.addEventListener('click', (e) => {
    if (!radio.checked) return;
    if (e.target.closest('.styles-panel, .skeleton-toggle, .skeleton-code')) return;
    e.preventDefault();
    e.stopPropagation();
    mostrar(e.target.closest('svg') || e.target);
  }, true);

  // Botón "↑ padre" dentro de la tarjeta
  tarjeta.addEventListener('click', (e) => {
    if (e.target.closest('[data-sube]') && actual && actual.parentElement) mostrar(actual.parentElement);
  });

  // Al salir de la vista, quitar el resaltado
  document.addEventListener('change', () => {
    if (!radio.checked && actual) { actual.removeAttribute('data-inspeccionado'); actual = null; }
  });
})();
