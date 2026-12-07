/* =====================================================================
   modules/css-lab.js — Módulo 2: laboratorio visual de CSS
   ---------------------------------------------------------------------
   Patrón común a todos los laboratorios:
     1. readProps()  lee todos los controles [data-prop] → objeto "state"
     2. render(state) aplica estilos a la demo y genera el código CSS
     3. bind()       vuelve a llamar a render en cada evento "input"
   Los estilos se aplican con element.style (estilos inline): así lo que
   ves en la demo es EXACTAMENTE lo que dice el código generado.
   ===================================================================== */

(function (App) {
  'use strict';

  const esc = App.escapeHtml;

  /* ---------- Ayudantes comunes ---------- */
  const readProps = (lab) => {
    const state = {};
    App.$$('[data-prop]', lab).forEach((el) => {
      const key = el.dataset.prop;
      if (el.type === 'checkbox') state[key] = el.checked;
      else if (el.type === 'range') state[key] = Number(el.value);
      else state[key] = el.value;
    });
    return state;
  };

  // Escribe los valores en los <output data-out="..."> con su unidad
  const writeOutputs = (lab, state, units = {}) => {
    App.$$('[data-out]', lab).forEach((out) => {
      const key = out.dataset.out;
      if (key in state) out.textContent = state[key] + (units[key] || '');
    });
  };

  // Crea un bloque de código en [data-code-out="name"] y devuelve su "actualizador"
  const makeCode = (lab, name = '', title = 'CSS generado') => {
    const slot = lab.querySelector(`[data-code-out="${name}"]`);
    const block = App.createCodeBlock('', { lang: 'css', title });
    slot.appendChild(block);
    return (code) => App.updateCodeBlock(block, code);
  };

  // Conecta controles → render. Devuelve "run" para forzar un repintado.
  const bind = (lab, render) => {
    const run = () => render(readProps(lab));
    lab.addEventListener('input', run);
    run();
    return run;
  };

  const lab = (name) => App.$(`[data-lab="${name}"]`);

  /* =================================================================
     1. BOX MODEL
     ================================================================= */
  (function boxModel() {
    const root = lab('box');
    if (!root) return;
    const marginEl = App.$('#bm-margin');
    const box = App.$('#bm-box');
    const content = App.$('#bm-content');
    const math = App.$('#bm-math');
    const setCode = makeCode(root);

    bind(root, (s) => {
      writeOutputs(root, s, { width: 'px', padding: 'px', border: 'px', margin: 'px' });
      marginEl.style.padding = `${s.margin}px`; // el "margen" visual es el padding del envoltorio rayado
      Object.assign(box.style, {
        boxSizing: s.sizing,
        width: `${s.width}px`,
        padding: `${s.padding}px`,
        borderWidth: `${s.border}px`,
      });

      const extra = 2 * s.padding + 2 * s.border;
      const isBorderBox = s.sizing === 'border-box';
      const total = isBorderBox ? s.width : s.width + extra;
      const contentW = isBorderBox ? Math.max(0, s.width - extra) : s.width;
      content.textContent = `${contentW}px`;

      math.innerHTML = (isBorderBox
        ? `<strong>border-box:</strong> ancho visible = width = <strong>${total}px</strong>. El contenido se encoge: ${s.width} − ${2 * s.padding} (padding) − ${2 * s.border} (borde) = <strong>${contentW}px</strong>.`
        : `<strong>content-box:</strong> ancho visible = ${s.width} (width) + ${2 * s.padding} (padding) + ${2 * s.border} (borde) = <strong>${total}px</strong>. ¡Más de lo que pusiste en width!`)
        + ` Con el margin ocupa ${total + 2 * s.margin}px.`;

      setCode(`.caja {
  box-sizing: ${s.sizing};
  width: ${s.width}px;
  padding: ${s.padding}px;
  border: ${s.border}px solid #facc15;
  margin: ${s.margin}px;
}`);
    });
  })();

  /* =================================================================
     2. FLEXBOX
     ================================================================= */
  (function flexbox() {
    const root = lab('flex');
    if (!root) return;
    const container = App.$('#fx-container');
    const axis = App.$('#fx-axis');
    const selectedLabel = App.$('#fx-selected');
    const itemInputs = App.$$('.lab-item-controls [data-prop]', root);
    const setCode = makeCode(root);
    const LABELS = ['Inicio', 'Rutas', 'Planes de grupo', 'Contacto', 'FAQ', 'Blog', 'Tienda', 'Más'];
    const DEFAULT_ITEM = { grow: 0, order: 0, self: 'auto' };
    const items = {};      // ajustes por ítem: { 0: {grow, order, self}, ... }
    let selected = null;   // índice del ítem elegido
    let run;

    itemInputs.forEach((el) => { el.disabled = true; }); // hasta elegir un ítem

    const render = (s) => {
      writeOutputs(root, s, { gap: 'px' });
      if (selected !== null) items[selected] = { grow: s.grow, order: s.order, self: s.self };

      Object.assign(container.style, {
        flexDirection: s.direction,
        justifyContent: s.justify,
        alignItems: s.align,
        flexWrap: s.wrap,
        gap: `${s.gap}px`,
      });

      if (container.children.length !== s.count) {
        container.innerHTML = Array.from({ length: s.count }, (_, i) =>
          `<button type="button" class="fx-item" data-i="${i}" aria-pressed="false">${i + 1}. ${LABELS[i]}</button>`).join('');
        if (selected !== null && selected >= s.count) selected = null;
      }

      App.$$('.fx-item', container).forEach((el, i) => {
        const it = items[i] || DEFAULT_ITEM;
        el.style.flexGrow = it.grow;
        el.style.order = it.order;
        el.style.alignSelf = it.self;
        el.setAttribute('aria-pressed', String(i === selected));
      });

      const isRow = s.direction.startsWith('row');
      axis.innerHTML = `Eje principal: <strong>${isRow ? '→ horizontal' : '↓ vertical'}</strong> (justify-content)
        · Eje cruzado: <strong>${isRow ? '↓ vertical' : '→ horizontal'}</strong> (align-items)`;

      let code = `.contenedor {
  display: flex;
  flex-direction: ${s.direction};
  justify-content: ${s.justify};
  align-items: ${s.align};
  flex-wrap: ${s.wrap};
  gap: ${s.gap}px;
}`;
      Object.entries(items).forEach(([i, it]) => {
        if (Number(i) >= s.count) return;
        const rules = [];
        if (it.grow) rules.push(`flex-grow: ${it.grow};`);
        if (it.order) rules.push(`order: ${it.order};`);
        if (it.self !== 'auto') rules.push(`align-self: ${it.self};`);
        if (rules.length) code += `\n\n.item:nth-child(${Number(i) + 1}) {\n  ${rules.join('\n  ')}\n}`;
      });
      setCode(code);
    };

    container.addEventListener('click', (e) => {
      const item = e.target.closest('.fx-item');
      if (!item) return;
      selected = Number(item.dataset.i);
      const it = items[selected] || DEFAULT_ITEM;
      const [grow, order, self] = itemInputs; // mismo orden que en el HTML
      grow.value = it.grow;
      order.value = it.order;
      self.value = it.self;
      itemInputs.forEach((el) => { el.disabled = false; });
      selectedLabel.textContent = `ítem ${selected + 1}`;
      run();
    });

    run = bind(root, render);
  })();

  /* =================================================================
     3. GRID
     ================================================================= */
  (function grid() {
    const root = lab('grid');
    if (!root) return;
    const container = App.$('#gd-container');
    const selectedLabel = App.$('#gd-selected');
    const colInput = root.querySelector('[data-prop="colspan"]');
    const rowInput = root.querySelector('[data-prop="rowspan"]');
    const setCode = makeCode(root);
    const spans = {};
    let selected = 0;
    let run;

    const render = (s) => {
      writeOutputs(root, s, { gap: 'px' });
      spans[selected] = { col: s.colspan, row: s.rowspan };
      container.style.gridTemplateColumns = s.columns;
      container.style.gap = `${s.gap}px`;

      if (container.children.length !== s.count) {
        container.innerHTML = Array.from({ length: s.count }, (_, i) =>
          `<button type="button" class="gd-item" data-i="${i}" aria-pressed="false">${i + 1}</button>`).join('');
      }

      let extraCode = '';
      App.$$('.gd-item', container).forEach((el, i) => {
        const sp = spans[i] || { col: 1, row: 1 };
        el.style.gridColumn = sp.col > 1 ? `span ${sp.col}` : '';
        el.style.gridRow = sp.row > 1 ? `span ${sp.row}` : '';
        el.setAttribute('aria-pressed', String(i === selected));
        const rules = [];
        if (sp.col > 1) rules.push(`grid-column: span ${sp.col};`);
        if (sp.row > 1) rules.push(`grid-row: span ${sp.row};`);
        if (rules.length) extraCode += `\n\n.item:nth-child(${i + 1}) {\n  ${rules.join('\n  ')}\n}`;
      });

      setCode(`.grid {
  display: grid;
  grid-template-columns: ${s.columns};
  gap: ${s.gap}px;
}${extraCode}`);
    };

    container.addEventListener('click', (e) => {
      const item = e.target.closest('.gd-item');
      if (!item) return;
      selected = Number(item.dataset.i);
      const sp = spans[selected] || { col: 1, row: 1 };
      colInput.value = sp.col;
      rowInput.value = sp.row;
      selectedLabel.textContent = selected + 1;
      run();
    });

    run = bind(root, render);

    // --- Layout con grid-template-areas (el CSS real está en lab.css) ---
    const areas = App.$('#gd-areas');
    const toggle = App.$('#gd-areas-desktop');
    const setAreasCode = makeCode(root, 'areas', 'Layout de página');
    const syncAreas = () => areas.classList.toggle('is-desktop', toggle.checked);
    toggle.addEventListener('change', syncAreas);
    syncAreas();
    setAreasCode(`.layout {
  display: grid;
  gap: 12px;
  /* Móvil: una columna, el aside DESPUÉS del main */
  grid-template-areas:
    "header"
    "main"
    "sidebar"
    "footer";
}

@media (min-width: 768px) {
  .layout {
    grid-template-columns: 200px 1fr;
    grid-template-areas:
      "header  header"
      "sidebar main"
      "footer  footer";
  }
}

header { grid-area: header; }
aside  { grid-area: sidebar; }
main   { grid-area: main; }
footer { grid-area: footer; }`);
  })();

  /* =================================================================
     4. POSITION
     ================================================================= */
  (function position() {
    const root = lab('pos');
    if (!root) return;
    const frame = App.$('#pos-frame');
    const scroll = App.$('#pos-scroll');
    const parent = App.$('#pos-parent');
    const slot = App.$('#pos-slot');
    const target = App.$('#pos-target');
    const explain = App.$('#pos-explain');
    const setCode = makeCode(root);

    bind(root, (s) => {
      writeOutputs(root, s, { top: 'px', left: 'px' });
      Object.assign(target.style, { position: s.position, top: `${s.top}px`, left: `${s.left}px` });
      parent.style.position = s.parentRelative ? 'relative' : 'static';

      // Resaltamos la caja que sirve de referencia
      [frame, scroll, parent, slot].forEach((el) => el.classList.remove('is-ref'));
      const texts = {
        static: { ref: null, text: 'Valor por defecto: sigue el flujo normal e <strong>ignora</strong> top y left. Mueve los deslizadores: no pasa nada.' },
        relative: { ref: slot, text: 'Se desplaza <strong>desde su posición original</strong>. El hueco punteado se conserva: el texto de abajo no sube.' },
        absolute: {
          ref: s.parentRelative ? parent : scroll,
          text: `Sale del flujo: el hueco desaparece y el texto sube. Se coloca respecto al <strong>ancestro posicionado más cercano</strong>: ${s.parentRelative
            ? 'el <strong>padre</strong>, porque tiene position: relative.'
            : 'como el padre es static, sube hasta el <strong>documento</strong>. Activa «Padre con position: relative».'}`,
        },
        fixed: { ref: frame, text: 'Sale del flujo y se coloca respecto a la <strong>ventana</strong>: haz scroll en el escenario y no se mueve. (Aquí la «ventana» es el marco exterior, que tiene <code>transform</code>.)' },
        sticky: { ref: scroll, text: `Ocupa su hueco como relative, pero al hacer scroll se <strong>pega</strong> a top: ${s.top}px… hasta que su padre sale de la vista. ¡Haz scroll en el escenario!` },
      };
      const { ref, text } = texts[s.position];
      if (ref) ref.classList.add('is-ref');
      explain.innerHTML = text;

      let code = s.parentRelative ? '.padre {\n  position: relative; /* referencia para hijos absolute */\n}\n\n' : '';
      if (s.position === 'static') {
        code += '.caja {\n  position: static; /* top y left no tienen efecto */\n}';
      } else if (s.position === 'sticky') {
        code += `.caja {\n  position: sticky;\n  top: ${s.top}px; /* sin top, sticky no se pega */\n}`;
      } else {
        code += `.caja {\n  position: ${s.position};\n  top: ${s.top}px;\n  left: ${s.left}px;\n}`;
      }
      setCode(code);
    });
  })();

  /* =================================================================
     5. ESPECIFICIDAD
     Calculadora (IDs, clases, etiquetas) + reglas reales inyectadas
     para comprobar que el navegador opina lo mismo.
     ================================================================= */
  (function specificity() {
    const root = lab('spec');
    if (!root) return;
    const target = App.$('#spec-target');
    const result = App.$('#spec-result');
    const presetsBox = App.$('#spec-presets');
    const inputA = root.querySelector('[data-prop="a"]');
    const inputB = root.querySelector('[data-prop="b"]');
    const style = document.createElement('style');
    document.head.appendChild(style);

    /* --- Calculadora --- */
    const IDENT = /[\w\- -￿\\]/;
    const LEGACY_PSEUDO_ELEMENTS = ['before', 'after', 'first-line', 'first-letter'];
    const skipIdent = (s, i) => { while (i < s.length && IDENT.test(s[i])) i++; return i; };
    const matchParen = (s, open) => {
      let depth = 0;
      for (let i = open; i < s.length; i++) {
        if (s[i] === '(') depth++;
        else if (s[i] === ')' && --depth === 0) return i;
      }
      return s.length - 1;
    };
    const splitTopLevel = (s) => {
      const parts = [];
      let depth = 0;
      let start = 0;
      for (let i = 0; i < s.length; i++) {
        if (s[i] === '(' || s[i] === '[') depth++;
        else if (s[i] === ')' || s[i] === ']') depth--;
        else if (s[i] === ',' && depth === 0) { parts.push(s.slice(start, i)); start = i + 1; }
      }
      parts.push(s.slice(start));
      return parts.map((p) => p.trim()).filter(Boolean);
    };
    const compare = (x, y) => x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
    const maxSpec = (list) => list.map(single).reduce((m, sp) => (compare(sp, m) > 0 ? sp : m), [0, 0, 0]);

    function single(sel) {
      let a = 0; let b = 0; let c = 0; let i = 0;
      while (i < sel.length) {
        const ch = sel[i];
        if (ch === '#') { a++; i = skipIdent(sel, i + 1); }
        else if (ch === '.') { b++; i = skipIdent(sel, i + 1); }
        else if (ch === '[') { b++; const end = sel.indexOf(']', i); i = end === -1 ? sel.length : end + 1; }
        else if (ch === ':') {
          if (sel[i + 1] === ':') { // pseudo-elemento ::before
            c++;
            i = skipIdent(sel, i + 2);
            if (sel[i] === '(') i = matchParen(sel, i) + 1;
          } else {
            const end = skipIdent(sel, i + 1);
            const name = sel.slice(i + 1, end).toLowerCase();
            if (sel[end] === '(') {
              const close = matchParen(sel, end);
              const inner = sel.slice(end + 1, close);
              if (['is', 'not', 'has', 'matches'].includes(name)) {
                const m = maxSpec(splitTopLevel(inner)); // vale lo de su argumento más específico
                a += m[0]; b += m[1]; c += m[2];
              } else if (name !== 'where') {
                b++; // :nth-child(), :lang()... cuentan como pseudo-clase; :where() vale 0
              }
              i = close + 1;
            } else {
              if (LEGACY_PSEUDO_ELEMENTS.includes(name)) c++; else b++;
              i = end;
            }
          }
        } else if (/[a-zA-Z_]/.test(ch)) { c++; i = skipIdent(sel, i); } // etiqueta
        else i++; // *, espacios, combinadores > + ~
      }
      return [a, b, c];
    }

    const analyze = (sel) => {
      const clean = sel.trim();
      if (!clean) return { valid: false };
      try {
        return { valid: true, matches: target.matches(clean), spec: maxSpec(splitTopLevel(clean)) };
      } catch (e) {
        return { valid: false };
      }
    };

    const fmt = (sp) => `(${sp.join(', ')})`;
    const row = (name, sel, info) => `
      <div class="spec-row spec-row--${name.toLowerCase()}">
        <span class="badge badge--mono">${name}</span> <code>${esc(sel || '—')}</code>
        ${info.valid
          ? `→ <strong>${fmt(info.spec)}</strong> ${info.matches ? '' : '<span class="badge badge--warn">no selecciona el enlace</span>'}`
          : '<span class="badge badge--error">selector no válido</span>'}
      </div>`;

    const render = (s) => {
      const A = analyze(s.a);
      const B = analyze(s.b);

      // Reglas reales. ":where(#spec-stage) " delante limita el alcance a la demo
      // SIN sumar especificidad (:where siempre vale 0). En listas con comas,
      // el prefijo se pone a cada selector.
      const scoped = (sel) => splitTopLevel(sel).map((part) => `:where(#spec-stage) ${part}`).join(', ');
      style.textContent = [
        A.valid ? `${scoped(s.a)} { color: #38bdf8${s.importantA ? ' !important' : ''}; }` : '',
        B.valid ? `${scoped(s.b)} { color: #fb7185${s.importantB ? ' !important' : ''}; }` : '',
      ].join('\n');
      target.style.color = s.inline ? '#f59e0b' : '';

      // ¿Quién gana? Orden de la cascada: !important > inline > especificidad > orden
      const rules = [];
      if (A.valid && A.matches) rules.push({ name: 'A', imp: s.importantA, spec: A.spec, order: 1 });
      if (B.valid && B.matches) rules.push({ name: 'B', imp: s.importantB, spec: B.spec, order: 2 });
      const important = rules.filter((r) => r.imp);
      let winner = null;
      let reason = '';

      if (important.length) {
        const pool = important.sort((x, y) => compare(y.spec, x.spec) || y.order - x.order);
        winner = pool[0].name;
        reason = important.length === 2
          ? 'ambas tienen !important, así que se vuelve a comparar especificidad y orden.'
          : '!important gana a todo lo normal, incluso al estilo inline.';
      } else if (s.inline) {
        winner = 'inline';
        reason = 'el estilo inline (atributo style) gana a cualquier selector.';
      } else if (rules.length === 2) {
        const diff = compare(A.spec, B.spec);
        winner = diff > 0 ? 'A' : 'B';
        reason = diff === 0
          ? `empate ${fmt(A.spec)}: gana la que está más abajo en el CSS (B).`
          : `${fmt(diff > 0 ? A.spec : B.spec)} es mayor que ${fmt(diff > 0 ? B.spec : A.spec)}. Se compara columna por columna, de izquierda a derecha.`;
      } else if (rules.length === 1) {
        winner = rules[0].name;
        reason = 'es la única regla que selecciona el enlace.';
      } else {
        reason = 'ninguna regla selecciona el enlace: se ve su color por defecto.';
      }

      const label = { A: 'A (azul)', B: 'B (rosa)', inline: 'el estilo inline (ámbar)' }[winner];
      result.innerHTML = row('A', s.a, A) + row('B', s.b, B) + `
        <p class="spec-winner${winner ? ` spec-winner--${winner.toLowerCase()}` : ''}">
          ${winner ? `Gana <strong>${label}</strong>: ` : ''}${reason}
        </p>`;
    };

    /* --- Duelos predefinidos --- */
    const PRESETS = [
      ['a', '.link'],
      ['li a', '.menu a'],
      ['#app a', '.menu .activo .link'],
      ['.menu .link', '.activo .link'],
      ['a.link', '.link'],
      [':is(#app) a', ':where(#app) a'],
      ['ul li a', 'li > .link'],
    ];
    presetsBox.innerHTML = PRESETS.map(([a, b]) =>
      `<button type="button" class="chip chip--mono" data-a="${esc(a)}" data-b="${esc(b)}">${esc(a)} vs ${esc(b)}</button>`).join('');

    const run = bind(root, render);
    presetsBox.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      inputA.value = chip.dataset.a;
      inputB.value = chip.dataset.b;
      run();
    });
  })();

  /* =================================================================
     6. MEDIA QUERIES (mini-página dentro de un iframe)
     ================================================================= */
  (function mediaQueries() {
    const root = lab('mq');
    if (!root) return;
    const frame = App.$('#mq-frame');
    const ruler = App.$('#mq-ruler');
    const slider = root.querySelector('[data-prop="width"]');
    const setCode = makeCode(root, '', 'CSS de la mini-página');
    let lastStrategy = null;

    // El CSS que se MUESTRA es el mismo que se INYECTA en el iframe
    const CSS = {
      mobile: `/* 1. Base = móvil (sin media query) */
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}
.menu { display: none; }
.estado::after { content: "Base: móvil (< 640px)"; }

/* 2. Desde 640px: tablet */
@media (min-width: 640px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
  .estado::after { content: "min-width: 640px → 2 columnas"; }
}

/* 3. Desde 1024px: escritorio */
@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
  .menu { display: flex; }
  .menu-btn { display: none; }
  .estado::after { content: "min-width: 1024px → 3 columnas + menú"; }
}`,
      desktop: `/* 1. Base = escritorio */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.menu { display: flex; }
.menu-btn { display: none; }
.estado::after { content: "Base: escritorio (≥ 1024px)"; }

/* 2. Hasta 1023px: tablet */
@media (max-width: 1023px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
  .menu { display: none; }
  .menu-btn { display: block; }
  .estado::after { content: "max-width: 1023px → 2 columnas"; }
}

/* 3. Hasta 639px: móvil */
@media (max-width: 639px) {
  .grid { grid-template-columns: 1fr; }
  .estado::after { content: "max-width: 639px → 1 columna"; }
}`,
    };

    // Estilos decorativos de la mini-página (no se muestran)
    const BASE = `body{margin:0;font-family:system-ui,sans-serif;background:#f8fafc;color:#0f172a}
header{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:#0f172a;color:#fff}
.logo{font-weight:800}.menu{gap:16px;list-style:none;margin:0;padding:0}.menu a{color:#7dd3fc;text-decoration:none;font-size:14px}
.menu-btn{background:none;border:1px solid #475569;color:#fff;border-radius:6px;padding:4px 10px;font-size:16px}
main{padding:16px}.estado{display:inline-block;margin:0 0 12px;padding:6px 10px;border-radius:999px;background:#dcfce7;color:#166534;font:600 13px ui-monospace,monospace}
.card{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:14px}.card b{display:block;margin-bottom:4px}.card span{color:#64748b;font-size:13px}`;
    const ROUTES = ['Luces del Centro', 'Miradores', 'Luna en Las Palmas', 'Río de noche', 'Ruta del café', 'Barrios con historia'];
    const BODY = `<header><span class="logo">Rueda Libre</span>
<ul class="menu"><li><a href="#">Rutas</a></li><li><a href="#">Planes</a></li><li><a href="#">Contacto</a></li></ul>
<button class="menu-btn" aria-label="Menú">☰</button></header>
<main><p class="estado"></p><div class="grid">${ROUTES.map((r, i) => `<article class="card"><b>${r}</b><span>${8 + i * 3} km · nocturna</span></article>`).join('')}</div></main>`;

    const page = (strategy) => `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><style>${BASE}\n${CSS[strategy]}</style></head><body>${BODY}</body></html>`;

    const run = bind(root, (s) => {
      writeOutputs(root, s, { width: 'px' });
      frame.style.width = `${s.width}px`;
      if (s.strategy !== lastStrategy) {
        lastStrategy = s.strategy;
        frame.srcdoc = page(s.strategy); // srcdoc: el HTML del iframe como texto
        setCode(CSS[s.strategy]);
      }
      const w = s.width;
      const marks = s.strategy === 'mobile'
        ? [['base (móvil)', true], ['min-width: 640px', w >= 640], ['min-width: 1024px', w >= 1024]]
        : [['base (escritorio)', true], ['max-width: 1023px', w <= 1023], ['max-width: 639px', w <= 639]];
      ruler.innerHTML = '<span class="muted small">Reglas activas:</span>' + marks
        .map(([label, on]) => `<span class="bp-ruler__item${on ? ' is-on' : ''}">${label}</span>`).join('');
    });

    App.$('#mq-presets').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-width]');
      if (!chip) return;
      slider.value = chip.dataset.width;
      run();
    });
  })();

  /* =================================================================
     7. UNIDADES E IMÁGENES
     ================================================================= */
  (function units() {
    const root = lab('units');
    if (!root) return;
    const items = App.$$('[data-display-item]', root);
    const dpExplain = App.$('#dp-explain');
    const parent = App.$('#un-parent');
    const emBox = App.$('.un-box--em', root);
    const remBox = App.$('.un-box--rem', root);
    const emOut = App.$('#un-em-out');
    const remOut = App.$('#un-rem-out');
    const img = App.$('#of-img');
    const setDisplayCode = makeCode(root, 'display');
    const setFitCode = makeCode(root, 'fit');

    const DISPLAY_TEXT = {
      block: '<strong>block:</strong> ocupa todo el ancho y empieza en línea nueva. Respeta width, height y márgenes. Ej.: div, p, h1, section.',
      inline: '<strong>inline:</strong> fluye dentro del texto. IGNORA width y height, y sus márgenes verticales no empujan. Ej.: span, a, strong.',
      'inline-block': '<strong>inline-block:</strong> fluye en la línea como texto, pero SÍ respeta width, height y márgenes. Ej.: badges, botones.',
    };

    bind(root, (s) => {
      writeOutputs(root, s, { parentSize: 'px' });

      items.forEach((el) => { el.style.display = s.display; });
      dpExplain.innerHTML = DISPLAY_TEXT[s.display];
      const ignored = s.display === 'inline' ? ' /* ignorado en inline */' : '';
      setDisplayCode(`.caja {
  display: ${s.display};
  width: 110px;${ignored}
  height: 50px;${ignored}
  margin: 10px;${s.display === 'inline' ? ' /* solo se nota el horizontal */' : ''}
}`);

      parent.style.fontSize = `${s.parentSize}px`;
      // getComputedStyle: el valor FINAL en px que calculó el navegador
      emOut.textContent = getComputedStyle(emBox).fontSize;
      remOut.textContent = getComputedStyle(remBox).fontSize;

      Object.assign(img.style, { objectFit: s.fit, objectPosition: s.fitPos, aspectRatio: s.ratio });
      setFitCode(`.tarjeta img {
  width: 100%;
  aspect-ratio: ${s.ratio};
  object-fit: ${s.fit};
  object-position: ${s.fitPos};
}`);
    });
  })();
})(window.App);
