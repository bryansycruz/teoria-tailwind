/* =====================================================================
   data/tailwind-map.js — Contenido del Módulo 3 (Tailwind CSS v4)
   ---------------------------------------------------------------------
   App.TW_MAP      → tabla de equivalencias CSS puro ↔ Tailwind
                     kind: cómo pintar la vista previa
                       'box'  = una caja con las clases
                       'row'  = un contenedor con 3 hijos (layout)
                       'text' = un párrafo
                       'none' = sin vista previa
   App.TW_STATES   → demos de estados (hover, focus, group, peer...)
   App.TW_PRESETS  → componentes de partida del playground
   Escala de espaciado: 1 unidad = 0.25rem = 4px  →  p-4 = 1rem = 16px
   ===================================================================== */

window.App = window.App || {};

App.TW_MAP = [
  // ---------- Layout ----------
  { cat: 'Layout', css: 'display: flex;', tw: 'flex', kind: 'row' },
  { cat: 'Layout', css: 'display: grid;\ngrid-template-columns: repeat(3, minmax(0, 1fr));', tw: 'grid grid-cols-3', kind: 'row' },
  { cat: 'Layout', css: 'display: none;', tw: 'hidden', kind: 'none' },
  { cat: 'Layout', css: 'display: inline-block;', tw: 'inline-block', kind: 'box' },

  // ---------- Flexbox ----------
  { cat: 'Flexbox', css: 'display: flex;\njustify-content: space-between;', tw: 'flex justify-between', kind: 'row' },
  { cat: 'Flexbox', css: 'display: flex;\njustify-content: center;\nalign-items: center;', tw: 'flex items-center justify-center h-20', kind: 'row', note: 'h-20 solo para ver el centrado vertical' },
  { cat: 'Flexbox', css: 'display: flex;\nflex-direction: column;\ngap: 0.5rem;', tw: 'flex flex-col gap-2', kind: 'row' },
  { cat: 'Flexbox', css: 'flex-wrap: wrap;', tw: 'flex-wrap', kind: 'none' },
  { cat: 'Flexbox', css: 'flex: 1 1 0%;', tw: 'flex-1', kind: 'none', note: 'el ítem crece para llenar el espacio' },
  { cat: 'Flexbox', css: 'flex-shrink: 0;', tw: 'shrink-0', kind: 'none', note: 'típico en iconos para que no se aplasten' },

  // ---------- Grid ----------
  { cat: 'Grid', css: 'gap: 1rem;', tw: 'gap-4', kind: 'none' },
  { cat: 'Grid', css: 'grid-column: span 2 / span 2;', tw: 'col-span-2', kind: 'none' },
  { cat: 'Grid', css: 'grid-template-columns:\n  repeat(auto-fit, minmax(150px, 1fr));', tw: 'grid-cols-[repeat(auto-fit,minmax(150px,1fr))]', kind: 'none', note: 'valor arbitrario: [ ] sin espacios' },

  // ---------- Espaciado ----------
  { cat: 'Espaciado', css: 'padding: 1rem;', tw: 'p-4', kind: 'box' },
  { cat: 'Espaciado', css: 'padding: 0.5rem 1rem;', tw: 'px-4 py-2', kind: 'box' },
  { cat: 'Espaciado', css: 'margin-top: 2rem;', tw: 'mt-8', kind: 'none' },
  { cat: 'Espaciado', css: 'margin-left: auto;\nmargin-right: auto;', tw: 'mx-auto', kind: 'none', note: 'centrar un bloque con ancho definido' },
  { cat: 'Espaciado', css: '.padre > * + * {\n  margin-top: 0.5rem;\n}', tw: 'space-y-2', kind: 'none', note: 'va en el PADRE; en flex/grid mejor gap' },

  // ---------- Tamaño ----------
  { cat: 'Tamaño', css: 'width: 100%;', tw: 'w-full', kind: 'box' },
  { cat: 'Tamaño', css: 'max-width: 20rem;', tw: 'max-w-xs', kind: 'none' },
  { cat: 'Tamaño', css: 'height: 100vh;', tw: 'h-screen', kind: 'none' },
  { cat: 'Tamaño', css: 'width: 3rem;\nheight: 3rem;', tw: 'size-12', kind: 'box' },
  { cat: 'Tamaño', css: 'width: 350px;', tw: 'w-[350px]', kind: 'none', note: 'valor arbitrario' },

  // ---------- Tipografía ----------
  { cat: 'Tipografía', css: 'font-size: 1.125rem;\nline-height: 1.75rem;', tw: 'text-lg', kind: 'text' },
  { cat: 'Tipografía', css: 'font-weight: 700;', tw: 'font-bold', kind: 'text' },
  { cat: 'Tipografía', css: 'text-align: center;', tw: 'text-center', kind: 'text' },
  { cat: 'Tipografía', css: 'text-transform: uppercase;\nletter-spacing: 0.1em;', tw: 'uppercase tracking-widest', kind: 'text' },
  { cat: 'Tipografía', css: 'line-height: 1.625;', tw: 'leading-relaxed', kind: 'none' },
  { cat: 'Tipografía', css: 'overflow: hidden;\ntext-overflow: ellipsis;\nwhite-space: nowrap;', tw: 'truncate', kind: 'none' },

  // ---------- Color y fondo ----------
  { cat: 'Color', css: 'color: #38bdf8;', tw: 'text-sky-400', kind: 'text' },
  { cat: 'Color', css: 'background-color: #1e293b;', tw: 'bg-slate-800', kind: 'box' },
  { cat: 'Color', css: 'background-color:\n  rgb(56 189 248 / 0.2);', tw: 'bg-sky-400/20', kind: 'box', note: '/20 = 20% de opacidad' },
  { cat: 'Color', css: 'background-image: linear-gradient(\n  to right, #38bdf8, #818cf8);', tw: 'bg-linear-to-r from-sky-400 to-indigo-400', kind: 'box', note: 'en v3: bg-gradient-to-r' },

  // ---------- Bordes y efectos ----------
  { cat: 'Bordes', css: 'border: 1px solid #475569;', tw: 'border border-slate-600', kind: 'box' },
  { cat: 'Bordes', css: 'border-radius: 0.5rem;', tw: 'rounded-lg', kind: 'box' },
  { cat: 'Bordes', css: 'border-radius: 9999px;', tw: 'rounded-full', kind: 'box' },
  { cat: 'Bordes', css: 'box-shadow: 0 10px 15px -3px\n  rgb(0 0 0 / 0.1), ...;', tw: 'shadow-lg', kind: 'box' },
  { cat: 'Bordes', css: 'opacity: 0.5;', tw: 'opacity-50', kind: 'box' },
  { cat: 'Bordes', css: 'transition-property: color, background-color, ...;\ntransition-duration: 200ms;', tw: 'transition duration-200', kind: 'none' },

  // ---------- Posición ----------
  { cat: 'Posición', css: 'position: relative;', tw: 'relative', kind: 'none' },
  { cat: 'Posición', css: 'position: absolute;\ntop: 0;\nright: 0;', tw: 'absolute top-0 right-0', kind: 'none' },
  { cat: 'Posición', css: 'position: sticky;\ntop: 0;', tw: 'sticky top-0', kind: 'none' },
  { cat: 'Posición', css: 'z-index: 10;', tw: 'z-10', kind: 'none' },

  // ---------- Responsive ----------
  { cat: 'Responsive', css: '@media (min-width: 768px) {\n  .x { display: flex; }\n}', tw: 'md:flex', kind: 'none', note: 'md: = desde 768px HACIA ARRIBA' },
  { cat: 'Responsive', css: '@media (min-width: 1024px) {\n  .x { grid-template-columns:\n    repeat(3, minmax(0, 1fr)); }\n}', tw: 'lg:grid-cols-3', kind: 'none' },
  { cat: 'Responsive', css: '@media (max-width: 767px) {\n  .x { display: none; }\n}', tw: 'max-md:hidden', kind: 'none', note: 'max-*: por debajo del breakpoint' },

  // ---------- Estados ----------
  { cat: 'Estados', css: '.x:hover {\n  background-color: #0ea5e9;\n}', tw: 'hover:bg-sky-500', kind: 'box' },
  { cat: 'Estados', css: '.x:focus-visible {\n  outline: 2px solid #38bdf8;\n}', tw: 'focus-visible:outline-2 focus-visible:outline-sky-400', kind: 'none' },
  { cat: 'Estados', css: '.x:disabled { opacity: 0.5; }', tw: 'disabled:opacity-50', kind: 'none' },
  { cat: 'Estados', css: '@media (prefers-color-scheme: dark) {\n  .x { background: #0f172a; }\n}', tw: 'dark:bg-slate-900', kind: 'none' },
];

App.TW_STATES = [
  {
    title: 'hover:',
    html: '<button class="rounded-lg bg-sky-500 px-4 py-2 font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-sky-300">Pasa el cursor</button>',
    css: `.btn {
  background: #0ea5e9;
  transition: all 150ms;
}
.btn:hover {
  background: #7dd3fc;
  transform: translateY(-2px);
}`,
  },
  {
    title: 'focus:',
    html: '<input class="w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-white outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/40" placeholder="Haz clic aquí">',
    css: `.input:focus {
  border-color: #38bdf8;
  box-shadow: 0 0 0 2px rgb(56 189 248 / 0.4);
}`,
  },
  {
    title: 'active:',
    html: '<button class="rounded-lg bg-green-500 px-4 py-2 font-semibold text-green-950 transition active:scale-95">Mantén presionado</button>',
    css: `.btn:active {
  transform: scale(0.95);
}`,
  },
  {
    title: 'disabled:',
    html: '<button class="rounded-lg bg-sky-500 px-4 py-2 font-semibold text-slate-900 disabled:cursor-not-allowed disabled:opacity-40" disabled>Deshabilitado</button>',
    css: `.btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}`,
  },
  {
    title: 'group-hover:',
    html: '<a href="#tw-estados" class="group flex items-center justify-between gap-3 rounded-xl border border-slate-700 p-4 hover:border-sky-400"><span class="font-semibold text-white group-hover:text-sky-400">Ver rutas</span><span class="text-slate-400 transition group-hover:translate-x-1">→</span></a>',
    css: `/* El hover del PADRE cambia a los HIJOS */
.card:hover .titulo {
  color: #38bdf8;
}
.card:hover .flecha {
  transform: translateX(4px);
}`,
  },
  {
    title: 'peer-invalid:',
    html: '<label class="block w-full"><input type="email" class="peer w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-white" placeholder="Escribe un correo"><span class="mt-1 hidden text-sm text-rose-400 peer-invalid:block">Correo no válido</span></label>',
    css: `/* El estado de un HERMANO anterior (peer) */
input:invalid + .error {
  display: block;
}`,
  },
];

App.TW_PRESETS = [
  {
    name: 'Botón',
    tag: 'button',
    classes: 'rounded-lg bg-sky-500 px-5 py-2.5 font-semibold text-slate-900 shadow-lg hover:bg-sky-400 md:px-8 md:text-lg',
    inner: 'Reservar',
  },
  {
    name: 'Tarjeta',
    tag: 'article',
    classes: 'max-w-sm rounded-2xl bg-white p-6 shadow-xl md:flex md:max-w-2xl md:items-center md:gap-6',
    inner: `<div class="h-28 w-full shrink-0 rounded-xl bg-linear-to-br from-indigo-800 to-sky-500 md:w-44"></div>
<div class="mt-4 md:mt-0">
  <h3 class="text-xl font-bold text-slate-900">Luces del Centro</h3>
  <p class="text-slate-600">10 km · 2 h · Fácil</p>
</div>`,
  },
  {
    name: 'Grid responsive',
    tag: 'div',
    classes: 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3',
    inner: ['Centro', 'Miradores', 'Las Palmas', 'Río', 'Café', 'Barrios']
      .map((r) => `<div class="rounded-lg bg-sky-100 p-4 font-semibold text-sky-900">${r}</div>`).join('\n'),
  },
  {
    name: 'Navbar',
    tag: 'nav',
    classes: 'flex flex-col gap-3 rounded-xl bg-slate-900 p-4 text-white md:flex-row md:items-center md:justify-between',
    inner: `<span class="font-extrabold">Rueda Libre</span>
<ul class="flex gap-4 text-sm text-sky-300">
  <li>Rutas</li><li>Planes</li><li>Contacto</li>
</ul>`,
  },
];

// Breakpoints por defecto de Tailwind (min-width)
App.TW_BREAKPOINTS = [['sm', 640], ['md', 768], ['lg', 1024], ['xl', 1280]];
