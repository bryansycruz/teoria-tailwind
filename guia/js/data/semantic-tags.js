/* =====================================================================
   data/semantic-tags.js — Contenido del Módulo 1
   ---------------------------------------------------------------------
   Separar DATOS (este archivo) de LÓGICA (modules/semantic.js) permite
   añadir o corregir explicaciones sin tocar el código que las pinta.

   Campos de cada etiqueta:
     id       → coincide con data-tag="..." del wireframe en index.html
     chip     → texto del botón
     role     → rol ARIA implícito (lo que "oye" el lector de pantalla)
     summary  → una frase: para qué sirve
     code     → fragmento de ejemplo
     a11y/seo → aporte a accesibilidad y posicionamiento
     errors   → errores típicos en pruebas técnicas
   (Los textos admiten HTML sencillo: <code>, <strong>)
   ===================================================================== */

window.App = window.App || {};

App.SEMANTIC_TAGS = [
  {
    id: 'header',
    chip: '<header>',
    role: 'banner (si es hijo directo de <body>)',
    summary: 'Cabecera introductoria: logo, título y normalmente la navegación principal.',
    code: `<header class="site-header">
  <a href="/" class="logo">Rueda Libre</a>
  <nav aria-label="Principal">...</nav>
  <a href="#inscripcion" class="btn">Reserva tu bici</a>
</header>`,
    a11y: 'Como hijo de <code>&lt;body&gt;</code> es el landmark <strong>banner</strong>: el lector de pantalla puede saltar directo a él.',
    seo: 'Ayuda a distinguir la cabecera repetida del contenido principal de cada página.',
    errors: [
      'Confundirlo con <code>&lt;head&gt;</code>: <code>&lt;head&gt;</code> es metadatos (title, meta, link), <code>&lt;header&gt;</code> es contenido visible.',
      'Creer que solo puede haber uno: un <code>&lt;article&gt;</code> o <code>&lt;section&gt;</code> también pueden tener su propio header.',
      'Meter un <code>&lt;header&gt;</code> o <code>&lt;footer&gt;</code> dentro de otro header/footer (no está permitido).',
    ],
  },
  {
    id: 'nav',
    chip: '<nav>',
    role: 'navigation',
    summary: 'Bloque de enlaces de navegación IMPORTANTES (menú principal, migas de pan, índice).',
    code: `<nav aria-label="Principal">
  <ul>
    <li><a href="#inicio" aria-current="page">Inicio</a></li>
    <li><a href="#rutas">Rutas</a></li>
    <li><a href="#como-funciona">¿Cómo funciona?</a></li>
  </ul>
</nav>`,
    a11y: 'Landmark <strong>navigation</strong>. Si hay varios <code>&lt;nav&gt;</code>, diferéncialos con <code>aria-label</code> («Principal», «Pie de página»).',
    seo: 'Los buscadores entienden la estructura del sitio a partir de los enlaces del menú.',
    errors: [
      'Envolver CUALQUIER grupo de enlaces en <code>&lt;nav&gt;</code>: los enlaces legales del pie no lo necesitan.',
      'Usar <code>&lt;div&gt;</code> o <code>&lt;span&gt;</code> con onclick en vez de <code>&lt;a href&gt;</code>.',
      'Lista de enlaces sin <code>&lt;ul&gt;&lt;li&gt;</code>: la lista anuncia «lista, 3 elementos».',
    ],
  },
  {
    id: 'main',
    chip: '<main>',
    role: 'main',
    summary: 'El contenido PRINCIPAL y único de la página (lo que no se repite en todas las páginas).',
    code: `<body>
  <header>...</header>
  <main id="contenido">
    <section>...</section>
  </main>
  <footer>...</footer>
</body>`,
    a11y: 'Landmark <strong>main</strong>. Es el destino del enlace «Saltar al contenido».',
    seo: 'Indica dónde está el contenido relevante de la página.',
    errors: [
      'Poner más de un <code>&lt;main&gt;</code> visible por página.',
      'Meter <code>&lt;main&gt;</code> dentro de <code>&lt;header&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;aside&gt;</code> o <code>&lt;nav&gt;</code>.',
      'Incluir dentro el header y footer del sitio (van fuera, como hermanos).',
    ],
  },
  {
    id: 'section',
    chip: '<section>',
    role: 'region (solo si tiene nombre accesible)',
    summary: 'Agrupa contenido de UN mismo tema. Casi siempre empieza con un encabezado.',
    code: `<section aria-labelledby="planes-title">
  <h2 id="planes-title">Planes Rueda Nocturna</h2>
  <article>...</article>
  <article>...</article>
</section>`,
    a11y: 'Con <code>aria-labelledby</code> apuntando a su título se vuelve landmark <strong>region</strong>.',
    seo: 'Divide la página en temas claros con su propio encabezado.',
    errors: [
      'Usarlo como un <code>&lt;div&gt;</code> genérico para maquetar: si solo es para estilos, usa <code>&lt;div&gt;</code>.',
      'Secciones sin encabezado (<code>&lt;h2&gt;</code>…<code>&lt;h6&gt;</code>).',
      'Confundir con <code>&lt;article&gt;</code>: section = tema de la página; article = pieza independiente.',
    ],
  },
  {
    id: 'article',
    chip: '<article>',
    role: 'article',
    summary: 'Contenido INDEPENDIENTE que tendría sentido fuera de la página: tarjeta de producto, post, comentario.',
    code: `<article class="plan-card">
  <h3>Pareja</h3>
  <p class="price">$99.000</p>
  <ul>
    <li>2 bicicletas</li>
    <li>Guía y casco</li>
  </ul>
  <a href="#inscripcion">Reservar</a>
</article>`,
    a11y: 'Agrupa todo el contenido de la tarjeta; el encabezado interno le da nombre.',
    seo: 'Señala unidades de contenido reutilizables (noticias, productos, reseñas).',
    errors: [
      'Usarlo para cualquier caja visual. La prueba: «¿lo publicaría solo, en otro sitio?»',
      'Tarjetas sin encabezado: cada <code>&lt;article&gt;</code> debería tener su <code>&lt;h3&gt;</code> (o el nivel que toque).',
    ],
  },
  {
    id: 'aside',
    chip: '<aside>',
    role: 'complementary',
    summary: 'Contenido COMPLEMENTARIO: relacionado pero prescindible (consejos, publicidad, enlaces relacionados).',
    code: `<aside aria-labelledby="tips-title">
  <h2 id="tips-title">Consejos para rodar de noche</h2>
  <p>Lleva luz delantera blanca y trasera roja.</p>
</aside>`,
    a11y: 'Landmark <strong>complementary</strong>: el lector lo identifica como información secundaria.',
    seo: 'Indica que ese contenido es secundario respecto al principal.',
    errors: [
      'Llamar «aside» a cualquier columna lateral, aunque sea la navegación principal.',
      'Poner ahí contenido esencial: si quitarlo rompe el sentido de la página, no es aside.',
    ],
  },
  {
    id: 'footer',
    chip: '<footer>',
    role: 'contentinfo (si es hijo directo de <body>)',
    summary: 'Pie: autoría, copyright, contacto, enlaces legales. También puede cerrar un article.',
    code: `<footer class="site-footer">
  <p>&copy; 2026 Rueda Libre</p>
  <address>
    <a href="mailto:hola@ruedalibre.co">hola@ruedalibre.co</a>
  </address>
</footer>`,
    a11y: 'Como hijo de <code>&lt;body&gt;</code> es el landmark <strong>contentinfo</strong>.',
    seo: 'Información de contacto y autoría fácil de encontrar.',
    errors: [
      'Ponerlo dentro de <code>&lt;main&gt;</code> esperando que sea el pie del sitio.',
      'Usar <code>&lt;address&gt;</code> para cualquier dirección postal: es para el CONTACTO del autor/sitio.',
    ],
  },
  {
    id: 'headings',
    chip: '<h1>–<h6>',
    role: 'heading (nivel 1–6)',
    summary: 'Jerarquía de títulos: forman el «índice» de la página. El nivel indica importancia, no tamaño.',
    code: `<h1>Descubre Medellín en bici</h1>   <!-- 1 por página -->
  <h2>Planes</h2>
    <h3>Individual</h3>
    <h3>Pareja</h3>
  <h2>Rutas</h2>
    <h3>Luces del Centro</h3>

<!-- ¿Quieres un h2 más pequeño? Cambia el CSS, no la etiqueta -->
<h2 class="text-lg">Inscríbete</h2>`,
    a11y: 'Los usuarios de lector de pantalla navegan saltando de encabezado en encabezado (tecla H).',
    seo: 'El <code>&lt;h1&gt;</code> y los <code>&lt;h2&gt;</code> son señales fuertes del tema de la página.',
    errors: [
      'Elegir el nivel por el TAMAÑO de letra (usar <code>&lt;h4&gt;</code> porque «se ve pequeño»).',
      'Saltar niveles: de <code>&lt;h2&gt;</code> a <code>&lt;h4&gt;</code>.',
      'Varios <code>&lt;h1&gt;</code>, o ninguno.',
      'Poner en negrita un <code>&lt;p&gt;</code> o <code>&lt;div&gt;</code> para que «parezca» título.',
    ],
  },
  {
    id: 'figure',
    chip: '<figure>',
    role: 'figure',
    summary: 'Contenido autocontenido (imagen, gráfico, código) con su leyenda <figcaption>.',
    code: `<figure>
  <img src="img/ruta-centro.jpg"
       alt="Ciclistas con luces cruzando el Parque de los Deseos de noche"
       width="640" height="400" loading="lazy">
  <figcaption>Ruta Luces del Centro · 10 km · 2 h</figcaption>
</figure>`,
    a11y: '<code>&lt;figcaption&gt;</code> da contexto visible; el <code>alt</code> describe la imagen para quien no la ve.',
    seo: 'El <code>alt</code> y la leyenda ayudan a indexar la imagen (Google Imágenes).',
    errors: [
      '<code>&lt;img&gt;</code> sin <code>alt</code>. Si es decorativa: <code>alt=""</code> (vacío, NO omitido).',
      'alt redundante: «imagen de…», «foto de…» (el lector ya dice «imagen»).',
      'No poner <code>width</code>/<code>height</code>: la página «salta» al cargar (CLS).',
    ],
  },
  {
    id: 'button',
    chip: '<button> vs <a>',
    role: 'button / link',
    summary: '<a href> NAVEGA (cambia de URL o de sección). <button> EJECUTA una acción (abrir, enviar, alternar).',
    code: `<!-- Navega a otra página o ancla: ENLACE -->
<a href="#rutas">Ver rutas</a>

<!-- Ejecuta algo en la misma página: BOTÓN -->
<button type="button" aria-expanded="false" aria-controls="menu">
  Menú
</button>

<!-- Envía un formulario: BOTÓN submit -->
<button type="submit">Enviar inscripción</button>`,
    a11y: 'Cada uno trae teclado y rol gratis: el enlace se activa con <kbd>Enter</kbd>; el botón con <kbd>Enter</kbd> y <kbd>Espacio</kbd>. Un <code>&lt;div onclick&gt;</code> no tiene NADA de eso.',
    seo: 'Los buscadores siguen <code>&lt;a href&gt;</code>; un botón con JS que «navega» no se rastrea.',
    errors: [
      '<code>&lt;a href="#"&gt;</code> o <code>&lt;a&gt;</code> sin href para acciones: salta arriba y no es botón.',
      '<code>&lt;div onclick&gt;</code>: no recibe foco, no responde al teclado, el lector no lo anuncia.',
      'Un <code>&lt;button&gt;</code> que navega con <code>location.href</code>: debería ser un enlace.',
      'Olvidar <code>type="button"</code> dentro de un form (por defecto envía).',
    ],
    table: [
      ['', '<a href>', '<button>'],
      ['Propósito', 'Ir a otro lugar', 'Hacer algo aquí'],
      ['Teclado', 'Enter', 'Enter y Espacio'],
      ['Rol', 'link', 'button'],
      ['Clic derecho / abrir en pestaña', 'Sí', 'No'],
    ],
  },
  {
    id: 'form',
    chip: '<form>',
    role: 'form (si tiene nombre accesible)',
    summary: 'Agrupa controles que se envían juntos. Cada campo necesita su <label>.',
    code: `<form action="/inscripcion" method="post">
  <label for="email">Correo</label>
  <input id="email" name="email" type="email" required>

  <fieldset>
    <legend>¿Tienes bicicleta propia?</legend>
    <label><input type="radio" name="bici" value="si"> Sí</label>
    <label><input type="radio" name="bici" value="no"> No</label>
  </fieldset>

  <button type="submit">Enviar</button>
</form>`,
    a11y: '<code>label</code>, <code>fieldset</code>/<code>legend</code> y mensajes con <code>aria-describedby</code>. Ver el formulario completo más abajo.',
    seo: 'No influye directamente, pero un formulario usable mejora conversión y experiencia.',
    errors: [
      'Inputs sin <code>&lt;label&gt;</code> (solo con placeholder).',
      'Botón de envío hecho con <code>&lt;div&gt;</code>: Enter no envía el formulario.',
      'Elegir mal el <code>type</code>: <code>email</code>, <code>tel</code>, <code>number</code>, <code>date</code> muestran el teclado adecuado en el móvil.',
    ],
  },
];

/* Mapa de encabezados del wireframe: bien vs mal (para el interruptor) */
App.SEMANTIC_OUTLINE = {
  good: [
    [1, 'Descubre Medellín en bici'],
    [2, 'Planes'],
    [3, 'Individual'],
    [3, 'Pareja'],
    [3, 'Grupos'],
    [2, 'Consejos'],
    [2, 'Rutas'],
    [2, 'Inscríbete'],
  ],
  bad: [
    [2, 'Descubre Medellín en bici', 'Falta el <h1> de la página'],
    [4, 'Planes', 'Salto de nivel: de h2 a h4'],
    [5, 'Individual'],
    [1, 'Consejos', 'Segundo <h1> elegido por su tamaño'],
    [3, 'Rutas'],
    [6, 'Inscríbete', 'h6 porque «se ve pequeño»'],
  ],
};
