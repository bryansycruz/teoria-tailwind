/* =====================================================================
   data/faq-questions.js — Banco de preguntas del Módulo 5
   ---------------------------------------------------------------------
   Para añadir una pregunta, copia un objeto y cambia los textos:
     {
       id: 'css-99',            ← único (se usa para guardar tu progreso)
       topic: 'css',            ← una clave de App.FAQ_TOPICS
       q: '¿Pregunta?',
       a: 'Respuesta corta. Admite <code>HTML</code>.',
       code: '...',             ← opcional
       lang: 'css',             ← opcional: 'markup' (HTML) | 'css' | 'javascript'
       trap: 'Error típico'     ← opcional
     }
   ===================================================================== */

window.App = window.App || {};

App.FAQ_TOPICS = {
  html: 'HTML semántico',
  a11y: 'Accesibilidad',
  css: 'CSS base',
  layout: 'Flexbox y Grid',
  responsive: 'Responsive',
  tailwind: 'Tailwind',
  icons: 'Iconos',
};

App.FAQ = [
  /* ============================ HTML ============================ */
  {
    id: 'html-1', topic: 'html',
    q: '¿Qué es el HTML semántico y por qué importa?',
    a: 'Usar etiquetas que describen el <strong>significado</strong> del contenido (<code>header</code>, <code>nav</code>, <code>main</code>, <code>article</code>…) en vez de <code>div</code> genéricos. Mejora la accesibilidad (landmarks y encabezados navegables), el SEO y la legibilidad del código.',
  },
  {
    id: 'html-2', topic: 'html',
    q: '¿Diferencia entre <section> y <article>?',
    a: '<code>article</code> es contenido <strong>independiente</strong> que tendría sentido fuera de la página (post, producto, comentario). <code>section</code> agrupa un <strong>tema</strong> dentro de la página y casi siempre lleva encabezado.',
    trap: 'Usar <section> como un div para maquetar. Si solo es para estilos, es un <div>.',
  },
  {
    id: 'html-3', topic: 'html',
    q: '¿Diferencia entre <div> y <span>?',
    a: '<code>div</code> es de bloque (ocupa toda la línea) y <code>span</code> es en línea. Ninguno tiene significado: se usan para agrupar o dar estilos cuando no existe una etiqueta semántica adecuada.',
  },
  {
    id: 'html-4', topic: 'html',
    q: '¿Cuántos <h1> y <main> debe tener una página?',
    a: 'Un solo <code>main</code> visible. Se recomienda un solo <code>h1</code> que describa la página. Los niveles de encabezado bajan de uno en uno (h2 → h3), sin saltos.',
    trap: 'Elegir el nivel por el tamaño de letra. El tamaño se cambia con CSS.',
  },
  {
    id: 'html-5', topic: 'html',
    q: '¿Qué va en el <head>?',
    a: 'Metadatos que no se ven: codificación, viewport, título, descripción, hojas de estilo y scripts. No confundir con <code>&lt;header&gt;</code>, que es contenido visible.',
    lang: 'markup',
    code: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Rueda Nocturna · Rueda Libre</title>
  <meta name="description" content="Recorridos nocturnos en bici por Medellín">
  <link rel="stylesheet" href="css/styles.css">
  <script src="js/main.js" defer></script>
</head>`,
  },
  {
    id: 'html-6', topic: 'html',
    q: '¿Qué hacen defer y async en un <script>?',
    a: 'Sin atributos, el script <strong>bloquea</strong> el análisis del HTML. <code>async</code> lo descarga en paralelo y lo ejecuta apenas llega (sin orden). <code>defer</code> lo descarga en paralelo y lo ejecuta <strong>en orden</strong> cuando el HTML terminó. Para tus scripts: <code>defer</code>.',
  },
  {
    id: 'html-7', topic: 'html',
    q: '¿<strong> vs <b> y <em> vs <i>?',
    a: '<code>strong</code> marca <strong>importancia</strong> y <code>em</code> <strong>énfasis</strong>: tienen significado. <code>b</code> e <code>i</code> son solo estilo (o términos técnicos, nombres propios, palabras en otro idioma).',
  },
  {
    id: 'html-8', topic: 'html',
    q: '¿Para qué sirven los atributos data-*?',
    a: 'Guardan datos propios en el HTML. Se leen en JS con <code>element.dataset</code> y en CSS con <code>[data-x]</code> o <code>attr()</code>.',
    lang: 'markup',
    code: `<button data-ruta="centro" data-precio="55000">Reservar</button>

<script>
  boton.dataset.ruta;   // "centro"
  boton.dataset.precio; // "55000" (siempre texto)
</script>`,
  },
  {
    id: 'html-9', topic: 'html',
    q: '¿Cuándo uso <button> y cuándo <a>?',
    a: 'Si <strong>navega</strong> (otra página, otra sección, una descarga) → <code>&lt;a href&gt;</code>. Si <strong>ejecuta una acción</strong> en la página (abrir menú, enviar, mostrar) → <code>&lt;button&gt;</code>.',
    trap: '<a href="#"> con onclick para abrir un modal, o un <div onclick> que no responde al teclado.',
  },
  {
    id: 'html-10', topic: 'html',
    q: '¿Para qué sirve <!DOCTYPE html>?',
    a: 'Le indica al navegador que use el <strong>modo estándar</strong>. Sin él entra en «quirks mode» e imita errores de navegadores antiguos (por ejemplo, otro cálculo del box model).',
  },

  /* ======================== ACCESIBILIDAD ======================== */
  {
    id: 'a11y-1', topic: 'a11y',
    q: '¿Qué es el atributo alt y cuándo va vacío?',
    a: 'Es el texto alternativo de una imagen: lo lee el lector de pantalla y se muestra si la imagen no carga. Si la imagen es <strong>decorativa</strong>: <code>alt=""</code>.',
    trap: 'Omitir alt: el lector lee el nombre del archivo («IMG_2034 punto jpg»). Vacío ≠ ausente.',
  },
  {
    id: 'a11y-2', topic: 'a11y',
    q: '¿Qué es ARIA y cuándo usarlo?',
    a: 'Atributos que añaden semántica para tecnologías de asistencia (<code>role</code>, <code>aria-label</code>, <code>aria-expanded</code>…). Primera regla de ARIA: si existe un elemento HTML nativo que ya hace lo que necesitas, <strong>úsalo en lugar de ARIA</strong>. Ningún ARIA es mejor que un ARIA mal usado.',
  },
  {
    id: 'a11y-3', topic: 'a11y',
    q: '¿aria-label, aria-labelledby o aria-describedby?',
    a: '<code>aria-label</code>: el nombre escrito en el atributo. <code>aria-labelledby</code>: el nombre se toma de otro elemento (por su id). <code>aria-describedby</code>: una descripción extra (ayudas, mensajes de error).',
  },
  {
    id: 'a11y-4', topic: 'a11y',
    q: '¿Qué hace aria-hidden="true"?',
    a: 'Oculta el elemento al lector de pantalla, aunque sigue visible. Ideal para iconos decorativos.',
    trap: 'Ponerlo en algo enfocable (un botón): sigue recibiendo foco con Tab pero el lector no dice nada.',
  },
  {
    id: 'a11y-5', topic: 'a11y',
    q: '¿Cómo oculto algo visualmente pero lo dejo para el lector?',
    a: 'Con la clase <code>visually-hidden</code> (<code>sr-only</code> en Tailwind). <code>display: none</code> y <code>visibility: hidden</code> lo ocultan para <strong>todos</strong>.',
    lang: 'css',
    code: `.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}`,
  },
  {
    id: 'a11y-6', topic: 'a11y',
    q: '¿Qué es un landmark?',
    a: 'Una región que el lector de pantalla permite recorrer directamente: <code>banner</code> (header), <code>navigation</code> (nav), <code>main</code>, <code>complementary</code> (aside), <code>contentinfo</code> (footer), <code>form</code> y <code>region</code>.',
  },
  {
    id: 'a11y-7', topic: 'a11y',
    q: '¿Por qué no debo quitar el outline del foco?',
    a: 'Sin él, quien navega con teclado no sabe dónde está. Si no te gusta al hacer clic, usa <code>:focus-visible</code>: se muestra solo al navegar con teclado.',
    lang: 'css',
    code: `button:focus-visible {
  outline: 2px solid #38bdf8;
  outline-offset: 2px;
}`,
  },
  {
    id: 'a11y-8', topic: 'a11y',
    q: '¿Qué contraste mínimo pide WCAG nivel AA?',
    a: '<strong>4.5:1</strong> para texto normal y <strong>3:1</strong> para texto grande (≥ 24px, o ≥ 18.66px en negrita) y para componentes de interfaz (bordes de inputs, iconos).',
  },
  {
    id: 'a11y-9', topic: 'a11y',
    q: '¿Qué hace tabindex?',
    a: '<code>0</code>: el elemento entra en el orden natural de Tab. <code>-1</code>: enfocable solo con JS (<code>el.focus()</code>). Positivo: altera el orden de Tab; <strong>evítalo</strong>.',
  },

  /* =========================== CSS =========================== */
  {
    id: 'css-1', topic: 'css',
    q: '¿Qué es el box model?',
    a: 'Cada elemento es una caja: <strong>contenido + padding + border + margin</strong>. Con <code>box-sizing: content-box</code> (por defecto), <code>width</code> mide solo el contenido; con <code>border-box</code>, incluye padding y borde.',
  },
  {
    id: 'css-2', topic: 'css',
    q: '¿Cómo se calcula la especificidad?',
    a: 'Como un trío <strong>(IDs, clases/atributos/pseudo-clases, etiquetas/pseudo-elementos)</strong>, comparado columna por columna. El estilo inline gana a cualquier selector y <code>!important</code> a todo. Si empatan, gana la regla que va después.',
    trap: '11 clases NO ganan a 1 ID: las columnas no se desbordan.',
  },
  {
    id: 'css-3', topic: 'css',
    q: '¿Qué es la cascada?',
    a: 'El algoritmo que decide qué declaración se aplica cuando varias compiten. En orden: origen e importancia (<code>!important</code>), capas (<code>@layer</code>), especificidad y orden de aparición.',
  },
  {
    id: 'css-4', topic: 'css',
    q: '¿display: none vs visibility: hidden vs opacity: 0?',
    a: '<code>display: none</code>: no ocupa espacio y no existe para el lector. <code>visibility: hidden</code>: ocupa espacio, invisible, no se lee ni se puede clicar. <code>opacity: 0</code>: ocupa espacio, invisible, pero <strong>sí</strong> se puede clicar y el lector lo lee.',
  },
  {
    id: 'css-5', topic: 'css',
    q: '¿rem o em?',
    a: '<code>rem</code> es relativo al font-size del <code>&lt;html&gt;</code> (16px por defecto): predecible. <code>em</code> es relativo al font-size del propio elemento o su padre, y se <strong>acumula</strong> al anidar. Usa rem para tipografía y espaciados; em para cosas que deben escalar con su texto (padding de un botón).',
  },
  {
    id: 'css-6', topic: 'css',
    q: '¿Qué son las variables CSS (custom properties)?',
    a: 'Valores reutilizables que se declaran con <code>--nombre</code> y se leen con <code>var(--nombre, respaldo)</code>. Se heredan y se pueden cambiar en vivo con JS.',
    lang: 'css',
    code: `:root {
  --color-primario: #38bdf8;
}
.boton {
  background: var(--color-primario);
}
/* JS: document.documentElement.style.setProperty('--color-primario', 'red') */`,
  },
  {
    id: 'css-7', topic: 'css',
    q: '¿Pseudo-clase o pseudo-elemento?',
    a: 'Pseudo-clase (<code>:hover</code>, <code>:focus</code>, <code>:nth-child()</code>) = un <strong>estado</strong> del elemento. Pseudo-elemento (<code>::before</code>, <code>::after</code>, <code>::placeholder</code>) = una <strong>parte</strong> del elemento. Se escriben con <code>::</code>.',
    trap: '::before y ::after no aparecen sin la propiedad content (aunque sea content: "").',
  },
  {
    id: 'css-8', topic: 'css',
    q: '¿Qué es el colapso de márgenes?',
    a: 'Los márgenes <strong>verticales</strong> de bloques que se tocan se fusionan y queda el mayor (20px + 30px = 30px). No ocurre con márgenes horizontales ni dentro de flex o grid.',
  },
  {
    id: 'css-9', topic: 'css',
    q: '¿Cómo centro un div?',
    a: 'Solo horizontal, con ancho definido: <code>margin: 0 auto</code>. En ambos ejes: el padre con flex o grid.',
    lang: 'css',
    code: `/* Opción 1: Flexbox */
.padre { display: flex; justify-content: center; align-items: center; }

/* Opción 2: Grid (la más corta) */
.padre { display: grid; place-items: center; }`,
  },
  {
    id: 'css-10', topic: 'css',
    q: '¿Qué hace position: relative si no le pongo top ni left?',
    a: 'El elemento no se mueve, pero se convierte en la <strong>referencia</strong> para sus hijos con <code>position: absolute</code> y le permite usar <code>z-index</code>.',
  },
  {
    id: 'css-11', topic: 'css',
    q: '¿Por qué a veces z-index no funciona?',
    a: 'Solo aplica a elementos posicionados (o hijos de flex/grid). Además, existe el <strong>contexto de apilamiento</strong>: un hijo nunca sale por encima del contexto de su padre. Lo crean <code>opacity</code> &lt; 1, <code>transform</code>, <code>z-index</code> en un posicionado, etc.',
  },

  /* ======================= FLEXBOX Y GRID ======================= */
  {
    id: 'layout-1', topic: 'layout',
    q: '¿Flexbox o Grid?',
    a: 'Flexbox para <strong>una dimensión</strong> (una fila de botones, una navbar). Grid para <strong>dos dimensiones</strong> (galerías, layout de página). Se combinan: grid para la página, flex dentro de cada tarjeta.',
  },
  {
    id: 'layout-2', topic: 'layout',
    q: '¿justify-content vs align-items?',
    a: '<code>justify-content</code> alinea en el <strong>eje principal</strong> y <code>align-items</code> en el <strong>eje cruzado</strong>. Con <code>flex-direction: row</code> el principal es horizontal; con <code>column</code>, vertical.',
  },
  {
    id: 'layout-3', topic: 'layout',
    q: '¿Qué significa flex: 1?',
    a: 'Es la abreviatura de <code>flex-grow: 1; flex-shrink: 1; flex-basis: 0%</code>. Los ítems con <code>flex: 1</code> se reparten el espacio en partes iguales.',
  },
  {
    id: 'layout-4', topic: 'layout',
    q: '¿Qué es la unidad fr?',
    a: 'Una fracción del espacio <strong>libre</strong> del contenedor grid. Con <code>1fr 2fr</code>, la segunda columna mide el doble que la primera.',
  },
  {
    id: 'layout-5', topic: 'layout',
    q: '¿auto-fit o auto-fill?',
    a: 'Ambas crean tantas columnas como quepan. Con pocos elementos, <code>auto-fill</code> deja columnas vacías y <code>auto-fit</code> las colapsa, así que los elementos se estiran.',
    lang: 'css',
    code: `.galeria {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}`,
  },
  {
    id: 'layout-6', topic: 'layout',
    q: '¿gap o margin para separar elementos?',
    a: '<code>gap</code>: solo pone espacio <strong>entre</strong> elementos (no en los bordes), funciona en flex y grid, y no colapsa. Con margin hay que quitar el del último elemento.',
  },
  {
    id: 'layout-7', topic: 'layout',
    q: '¿Cómo hago que un elemento ocupe toda la fila en grid?',
    a: '<code>grid-column: 1 / -1</code>: desde la primera línea hasta la última (<code>-1</code> cuenta desde el final).',
  },
  {
    id: 'layout-8', topic: 'layout',
    q: '¿Por qué un ítem flex no se encoge y desborda?',
    a: 'Los ítems flex tienen <code>min-width: auto</code>: no se encogen por debajo de su contenido (un texto largo, una tabla). Solución: <code>min-width: 0</code> en el ítem.',
    trap: 'Muy común con textos largos y truncate/ellipsis dentro de flex.',
  },
  {
    id: 'layout-9', topic: 'layout',
    q: '¿Qué es grid-template-areas?',
    a: 'Una forma de «dibujar» el layout con nombres. Cada hijo se asigna a su zona con <code>grid-area</code>.',
    lang: 'css',
    code: `.layout {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-areas:
    "header  header"
    "sidebar main"
    "footer  footer";
}
header { grid-area: header; }`,
  },

  /* ========================= RESPONSIVE ========================= */
  {
    id: 'resp-1', topic: 'responsive',
    q: '¿Qué es mobile-first?',
    a: 'Escribir primero el CSS para móvil (sin media query) y añadir cambios con <code>min-width</code> a medida que hay más espacio. El CSS móvil queda simple y es la lógica de Tailwind.',
  },
  {
    id: 'resp-2', topic: 'responsive',
    q: '¿Para qué sirve la meta viewport?',
    a: 'Le dice al móvil que use su ancho real. Sin ella simula una pantalla de ~980px, todo se ve diminuto y tus media queries no se activan.',
    lang: 'markup',
    code: '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
  },
  {
    id: 'resp-3', topic: 'responsive',
    q: '¿Qué breakpoints uso?',
    a: 'Los que pida tu contenido (donde el diseño «se rompe»). Una referencia común son los de Tailwind: 640, 768, 1024 y 1280px.',
  },
  {
    id: 'resp-4', topic: 'responsive',
    q: '¿Cómo hago una imagen responsive?',
    a: '<code>max-width: 100%; height: auto;</code> para que no desborde. Para cargar tamaños distintos según la pantalla: <code>srcset</code> + <code>sizes</code>, o <code>&lt;picture&gt;</code> para cambiar de imagen.',
    lang: 'markup',
    code: `<img src="ruta-800.jpg"
     srcset="ruta-400.jpg 400w, ruta-800.jpg 800w, ruta-1600.jpg 1600w"
     sizes="(min-width: 768px) 50vw, 100vw"
     alt="Ciclistas de noche en el centro de Medellín">`,
  },
  {
    id: 'resp-5', topic: 'responsive',
    q: '¿Qué son las container queries?',
    a: 'Con <code>@container</code> un componente reacciona al ancho de <strong>su contenedor</strong>, no del viewport. El contenedor necesita <code>container-type: inline-size</code>.',
  },
  {
    id: 'resp-6', topic: 'responsive',
    q: '¿Para qué sirve clamp()?',
    a: '<code>clamp(mínimo, preferido, máximo)</code>: un valor fluido con límites. Ideal para tipografía: <code>font-size: clamp(1.5rem, 1rem + 2vw, 3rem)</code>.',
  },
  {
    id: 'resp-7', topic: 'responsive',
    q: '¿Por qué 100vh falla en móviles?',
    a: 'En móviles, <code>vh</code> no descuenta la barra del navegador, que aparece y desaparece. <code>100dvh</code> (dynamic viewport height) usa el alto realmente visible.',
  },

  /* ========================== TAILWIND ========================== */
  {
    id: 'tw-1', topic: 'tailwind',
    q: '¿Qué es Tailwind y qué significa utility-first?',
    a: 'Un framework de CSS de clases <strong>utilitarias</strong>: cada clase hace una cosa (<code>p-4</code>, <code>flex</code>, <code>text-center</code>) y el diseño se arma combinándolas en el HTML, sin escribir CSS propio para cada componente.',
  },
  {
    id: 'tw-2', topic: 'tailwind',
    q: '¿Ventajas y desventajas de Tailwind?',
    a: '<strong>Pros:</strong> rapidez, escala de diseño consistente, no inventar nombres de clases, CSS final pequeño (solo lo usado). <strong>Contras:</strong> HTML cargado de clases, curva de aprendizaje, repetición (se resuelve con componentes o partials).',
  },
  {
    id: 'tw-3', topic: 'tailwind',
    q: '¿Cómo funciona el responsive en Tailwind?',
    a: 'Con prefijos <strong>mobile-first</strong>: la clase sin prefijo aplica siempre y <code>md:</code> aplica desde 768px hacia arriba. <code>text-sm md:text-base lg:text-lg</code>.',
    trap: 'Pensar que sm: significa «móvil». sm: es ≥ 640px.',
  },
  {
    id: 'tw-4', topic: 'tailwind',
    q: '¿Cómo uso un valor que no está en la escala?',
    a: 'Con <strong>valores arbitrarios</strong> entre corchetes: <code>w-[350px]</code>, <code>bg-[#1da1f2]</code>, <code>grid-cols-[200px_1fr]</code> (guion bajo = espacio). Si lo repites mucho, añádelo al tema con <code>@theme</code>.',
  },
  {
    id: 'tw-5', topic: 'tailwind',
    q: '¿Qué es @apply?',
    a: 'Permite usar utilidades dentro de una clase CSS propia. Úsalo con moderación (por ejemplo, para estilos de contenido que no controlas); para reutilizar, mejor un componente.',
    lang: 'css',
    code: `.btn-primario {
  @apply rounded-lg bg-sky-500 px-4 py-2 font-semibold text-white hover:bg-sky-400;
}`,
  },
  {
    id: 'tw-6', topic: 'tailwind',
    q: '¿Qué son group y peer?',
    a: '<code>group</code> en el padre permite estilizar hijos según el estado del padre (<code>group-hover:text-sky-400</code>). <code>peer</code> en un elemento permite estilizar a sus <strong>hermanos siguientes</strong> según su estado (<code>peer-invalid:block</code>).',
  },
  {
    id: 'tw-7', topic: 'tailwind',
    q: '¿Por qué no funciona bg-${color}-500?',
    a: 'Tailwind busca clases <strong>completas</strong> en tu código fuente; no ejecuta JS. Una clase armada con variables no existe al compilar. Usa clases completas en un objeto: <code>{ rojo: "bg-red-500" }</code>.',
  },
  {
    id: 'tw-8', topic: 'tailwind',
    q: '¿Qué es Preflight?',
    a: 'El reset base de Tailwind: quita márgenes, estilos de listas y tamaños de títulos, aplica <code>box-sizing: border-box</code> y vuelve las imágenes <code>display: block</code>. Por eso un <code>h1</code> sin clases se ve como texto normal.',
  },
  {
    id: 'tw-9', topic: 'tailwind',
    q: '¿Cómo funciona el modo oscuro?',
    a: 'El prefijo <code>dark:</code> usa por defecto la preferencia del sistema (<code>prefers-color-scheme</code>). Para un botón de tema, en v4 se define una variante basada en una clase.',
    lang: 'css',
    code: `/* v4: dark: se activa con la clase .dark en <html> */
@custom-variant dark (&:where(.dark, .dark *));`,
  },

  /* =========================== ICONOS =========================== */
  {
    id: 'icons-1', topic: 'icons',
    q: '¿Qué formas hay de integrar iconos?',
    a: 'SVG inline, librerías de SVG (Lucide, Heroicons), fuentes de iconos (Font Awesome), <code>&lt;img src="icono.svg"&gt;</code> y <code>background-image</code>/<code>mask</code> en CSS.',
  },
  {
    id: 'icons-2', topic: 'icons',
    q: '¿SVG o fuente de iconos?',
    a: 'Hoy se prefiere <strong>SVG</strong>: nítido, multicolor, controlable por partes, accesible y solo pesa lo que usas. Una fuente es cómoda, pero carga todos los iconos y a veces se alinea mal o el lector anuncia caracteres raros.',
  },
  {
    id: 'icons-3', topic: 'icons',
    q: '¿Cómo cambio color y tamaño de un SVG con CSS?',
    a: 'Tamaño con <code>width</code>/<code>height</code> (escala gracias al <code>viewBox</code>). Color con <code>color</code>, si el SVG usa <code>fill="currentColor"</code> o <code>stroke="currentColor"</code>.',
    trap: 'Con <img src="icono.svg"> no puedes cambiar el color desde CSS.',
  },
  {
    id: 'icons-4', topic: 'icons',
    q: '¿Icono decorativo o informativo?',
    a: '<strong>Decorativo</strong>: hay texto que dice lo mismo → <code>aria-hidden="true"</code>. <strong>Informativo</strong>: va solo → necesita nombre (<code>aria-label</code> en el botón, texto <code>sr-only</code> o <code>role="img"</code> + <code>&lt;title&gt;</code>).',
  },
  {
    id: 'icons-5', topic: 'icons',
    q: '¿Qué es el viewBox de un SVG?',
    a: 'Su sistema de coordenadas interno: <code>viewBox="0 0 24 24"</code> significa que el dibujo vive en un lienzo de 24×24. Gracias a eso el SVG escala a cualquier <code>width</code>/<code>height</code> sin perder nitidez.',
  },
  {
    id: 'icons-6', topic: 'icons',
    q: '¿Cómo hago accesible un botón que solo tiene icono?',
    a: '<code>aria-label</code> en el <strong>botón</strong> y <code>aria-hidden="true"</code> en el icono. Dale un área táctil suficiente: mínimo 24×24px (WCAG 2.2 AA), ideal 44×44px.',
    lang: 'markup',
    code: `<button type="button" aria-label="Abrir menú">
  <i data-lucide="menu" aria-hidden="true"></i>
</button>`,
  },
];
