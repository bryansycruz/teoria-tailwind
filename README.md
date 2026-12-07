# FrontPrep · HTML semántico, CSS, Tailwind e iconos

Sitio para preparar la prueba técnica de frontend. Tiene tres partes:

- **`/` Rueda Libre**: una landing hecha como se pide en el simulacro (Tailwind v3 por CDN, cero JavaScript propio, una sola página), con las vistas de estudio "Esqueleto" y "Tailwind vs CSS" hechas solo con CSS.
- **`/guia/`**: la guía FrontPrep, con 5 módulos, demos que puedes tocar, código para copiar, errores comunes y un banco de preguntas con modo repaso.
- **`/estudio-rueda-libre/`**: la landing anterior (Tailwind v4), que además trae el inspector en JS (tocas un elemento y ves su código).

## Índice

1. [Cómo abrirla y desplegarla](#1-cómo-abrirla-y-desplegarla)
2. [Estructura de carpetas](#2-estructura-de-carpetas)
3. [Cómo instalar Tailwind CSS](#3-cómo-instalar-tailwind-css)
4. [Errores frecuentes y cómo resolverlos](#4-errores-frecuentes-y-cómo-resolverlos)
5. [Checklist para el día de la prueba](#5-checklist-para-el-día-de-la-prueba)
6. [Orden recomendado para estudiar el código](#6-orden-recomendado-para-estudiar-el-código)
7. [Decisiones que también son material de estudio](#7-decisiones-que-también-son-material-de-estudio)
8. [Añadir una pregunta al banco](#8-añadir-una-pregunta-al-banco)

---

## 1. Cómo abrirla y desplegarla

- **Doble clic en `index.html`** (Rueda Libre), en `guia/index.html` (la guía) o en `estudio-rueda-libre/index.html`: funciona sin servidor
  (en la de estudio, el inspector necesita Live Server o Netlify, ver más abajo).
  Los scripts de la guía son normales con `defer`, sin `type="module"` ni `fetch`.
- **Con Live Server** (extensión de VS Code): clic derecho en `index.html` → *Open with Live Server*.
- **En Netlify**: arrastra la carpeta en <https://app.netlify.com/drop>, o conecta el repositorio con
  *Build command* vacío y *Publish directory* `.`. La configuración está en `netlify.toml`.
- Necesitas **internet** para los CDN: Tailwind, Google Fonts, Prism (colores del código), Lucide y Font Awesome.
  Sin conexión, la página funciona igual, pero sin esos extras.

### Subirlo a GitHub y conectarlo con Netlify

1. Crea un repositorio vacío en GitHub (sin README ni .gitignore, ya los tienes).
2. En la carpeta del proyecto, en la terminal:

   ```bash
   git init
   git add .
   git commit -m "Guía FrontPrep y Rueda Libre"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
   git push -u origin main
   ```

3. En Netlify: *Add new site* → *Import an existing project* → GitHub → elige el repo.
   Deja *Build command* vacío y *Publish directory* en `.` (lo toma de `netlify.toml`).
4. Desde ahí, cada `git push` a `main` redespliega la página sola.

Archivos de configuración del repo: `.gitignore` (no sube `node_modules`, `.env`, `dist`, `.vscode`)
y `.gitattributes` (evita avisos de saltos de línea entre Windows y Linux).

**Errores típicos con Git:**

| Síntoma | Solución |
|---|---|
| `git` no se reconoce | Instala Git desde git-scm.com y reabre la terminal |
| `failed to push` / `rejected` | El repo remoto ya tenía archivos: `git pull origin main --allow-unrelated-histories` y vuelve a `push` |
| Pide usuario y contraseña y falla | GitHub ya no acepta contraseña: usa un *Personal Access Token* o inicia sesión con GitHub Desktop / VS Code |
| Subí algo con secretos | Cámbialos en el servicio de origen (revócalos) y luego bórralos del repo; borrar el archivo no limpia el historial |

## 2. Estructura de carpetas

```
Teoria/
├── index.html                  PÁGINA PRINCIPAL: Rueda Libre con los criterios del simulacro (HTML + CSS + Tailwind v3)
│                               + al final del <body>, el bloque "VISTAS DE ESTUDIO" (selector y paneles)
├── css/styles.css              CSS propio: tokens (:root), componentes, hero, carrusel, animaciones
│                               + sección 12: vistas Esqueleto y Tailwind vs CSS
├── netlify.toml                Configuración de despliegue (publica la raíz, sin build)
├── README.md                   Este archivo
├── estudio-rueda-libre/        Versión de ESTUDIO de Rueda Libre (en /estudio-rueda-libre/)
│   ├── index.html              Landing con selector de vistas, panel de ayuda de Tailwind (v4) y formulario Netlify
│   ├── gracias.html            Página de agradecimiento del formulario
│   ├── css/styles.css          CSS de estudio (capas @layer, vistas, inspector)
│   └── js/inspector.js         Inspector: toca un elemento y ve su código (único JS propio de Rueda Libre)
└── guia/                       Guía de estudio FrontPrep (en /guia/)
    ├── index.html              Estructura de la app + HTML de los 5 módulos
    ├── css/
    │   ├── styles.css              Punto de entrada: orden de capas (@layer) + imports
    │   ├── base.css                Variables, reset, tipografía y layout (sidebar + main)
    │   ├── components.css          Piezas reutilizables: botones, pestañas, código, avisos, retos
    │   ├── modules.css             Estilos de los módulos 1, 3, 4 y 5
    │   └── lab.css                 Decoración de las demos del Laboratorio CSS (módulo 2)
    ├── js/
    │   ├── utils.js                Espacio de nombres App + ayudantes (pestañas, storage, dedent)
    │   ├── copy.js                 Bloques de código + botón "Copiar"
    │   ├── main.js                 Menú móvil, scrollspy, casillas "Repasado" y progreso
    │   ├── data/                   CONTENIDO (edítalo sin tocar la lógica)
    │   │   ├── semantic-tags.js    Etiquetas del módulo 1
    │   │   ├── tailwind-map.js     Equivalencias, estados y presets del módulo 3
    │   │   └── faq-questions.js    Preguntas del módulo 5
    │   └── modules/                LÓGICA de cada módulo
    │       ├── semantic.js         Esqueleto interactivo + validación del formulario
    │       ├── css-lab.js          Los 7 laboratorios de CSS
    │       ├── tailwind.js         Tabla, playground, estados y comparación
    │       ├── icons.js            Afinador, casos de accesibilidad y galería
    │       └── faq.js              Acordeón, filtros y modo repaso
    └── assets/
        ├── img/ruta-nocturna.svg   Imagen de la demo de object-fit
        └── icons/                  SVG sueltos para el ejemplo <img src=".svg">
```

### Las tres páginas del sitio

| Dirección | Qué es | Archivos |
|---|---|---|
| `/` (principal) | **Rueda Libre**: cumple las reglas del simulacro y trae las vistas Esqueleto y Tailwind vs CSS (sin JS) | `index.html`, `css/styles.css` |
| `/estudio-rueda-libre/` | La landing anterior (Tailwind v4) con las mismas vistas **más el inspector en JS** | carpeta `estudio-rueda-libre/` |
| `/guia/` | Guía de estudio FrontPrep con los 5 módulos | carpeta `guia/` |

La raíz no enlaza a las otras dos a propósito: así queda como una página limpia para revisar. Desde la guía
hay tarjetas que llevan a las dos versiones de Rueda Libre.

### Rueda Libre (`/`): reglas del simulacro y dónde se cumplen

| Regla del simulacro | Cómo se cumple |
|---|---|
| Tailwind **v3** por CDN con `tailwind.config` | `<script src="https://cdn.tailwindcss.com">` + un bloque `tailwind.config = {...}` en el `<head>` |
| Cero JavaScript propio | Los únicos `<script>` son el CDN de Tailwind y su configuración. No hay carpeta `js/` |
| Sin estilos en línea, sin `!important`, sin selectores por `id` | Todo el CSS usa clases; el movimiento reducido se resuelve con el orden de las reglas, no con `!important` |
| Tokens de diseño en un solo lugar | Variables `--color-*`, `--radius-*` en `:root` de `styles.css`; `tailwind.config` las lee con `var(--...)` (`bg-accent`, `text-muted`, `rounded-card`) |
| Tipografía Poppins 400/500/600/700 | `<link>` de Google Fonts y `font-family` en `body` (y `fontFamily.sans` en la config) |
| Una sola página, sin `href="#"` | Los formularios usan `action="#faq"` (la misma página); los enlaces apuntan a secciones reales |
| Secciones con `id` | `#home`, `#about`, `#routes`, `#experiences`, `#how-it-works`, `#testimonials`, `#pricing`, `#faq` |
| Nombres de clase en inglés, por función | `.site-header`, `.main-nav`, `.hero-title`, `.btn-primary`, `.testimonial-card`, `.pricing-card`... |
| FAQ con `<details>`/`<summary>` | Sección `#faq` (5 preguntas) |
| Carrusel con `overflow-x` + `scroll-snap`; indicadores a `#testimonial-1..3`; 3 tarjetas visibles en escritorio | `.testimonials-track`, `.testimonial-slide`, `.indicator` |
| Decoración del hero solo con CSS | `repeating-linear-gradient` + `radial-gradient` en `.hero` |
| Unidades relativas y tamaños fluidos | `rem`, `%`, `fr` y `clamp()` en `.hero-title` y `.section-title` |
| Navegación suave sin que el header tape el título | `scroll-behavior: smooth` + `scroll-margin-top` en `.page-section` |
| Estados con `transition` | `:hover`, `:focus-visible` y `:active` en botones, enlaces, tarjetas e indicadores |
| Breakpoints 768 y 1024, sin scroll horizontal desde 320 px | Mobile-first: base = móvil, `md:` (768) y `lg:` (1024) hacen crecer el diseño |
| Zonas táctiles de 44 px | `min-height: 2.75rem` en botones, enlaces, campos e indicadores |
| Iconos SVG inline (Lucide) | Un sprite de `<symbol>` al inicio del `<body>` y `<svg><use href="#i-..."/></svg>` en cada sitio |
| Pricing (+10) | 3 planes en COP con el central destacado ("Más elegido") |

**Qué hace Tailwind y qué hace el CSS propio:** Tailwind para layout, espaciado, tipografía y responsive
(`flex`, `grid`, `gap`, `md:`, `lg:`); CSS propio para tokens, componentes que se repiten (`.btn-primary`,
`.pricing-card`), degradados, `@keyframes` y `::before`/`::after`.

**Cómo se logra cada cosa sin JS** (búscalo por estos nombres en `css/styles.css`):

| Qué | Técnica | Dónde |
|---|---|---|
| Menú móvil | "checkbox hack": `<input class="peer">` + `<label for>` + `peer-checked:block` | `index.html` (header) |
| Carrusel | `scroll-snap` + enlaces de ancla `<a href="#testimonial-2">` + `scroll-behavior: smooth` | `#testimonials`, `.testimonials-track` |
| Preguntas que se abren | `<details>` / `<summary>` nativos; el "+" es un `::after` | `.faq-item` |
| Validación del formulario | `required`, `type="email"` + `:user-invalid` (rojo solo después de tocar el campo) | `.field-input`, `.field-error` |
| Fondo del hero | `repeating-linear-gradient` (líneas) + `radial-gradient` (resplandor) | `.hero` |
| Entrada al cargar | `@keyframes fade-up` + `.delay-1/2/3` | `.fade-up` |
| Aparecer al hacer scroll | `animation-timeline: view()` dentro de `@supports` | `.reveal` |
| Parpadeo | `animate-pulse` (Tailwind) con `motion-reduce:animate-none` | hero |
| Bici que flota, ruedas que giran, carretera que avanza | `@keyframes float` / `spin-turn` / `road-move` sobre el SVG (`transform-box: fill-box`) | `.hero-bike`, `.wheel`, `.road` |
| Barra de progreso de lectura | `animation-timeline: scroll()` | `.scroll-progress` |
| Cinta de texto infinita | `translateX(-50%)` con el contenido duplicado | `.marquee-track` |
| Contadores que suben (0 → 1800) | `@property --n` (entero) + `counter-reset` + `content: counter()` + `view()` | `.counter` |
| Degradado que se mueve en el banner | `background-size: 300%` + animar `background-position` | `.cta-banner` |
| Brillo que cruza la imagen, flecha que se desliza, subrayado del menú | `transition` + `::after` / `transform` | `.thumb`, `.link-arrow`, `.nav-link` |
| Menos movimiento si el usuario lo pide | `@media (prefers-reduced-motion: reduce)` con `animation: none` por clase | final de `styles.css` |

**Límites de la versión sin JS (para explicarlos en la prueba):**
- El carrusel no avanza solo (no hay autoplay) y los indicadores no se actualizan si deslizas con el dedo,
  solo al pulsar un enlace. En escritorio las 3 tarjetas caben, por eso los indicadores se ocultan desde 1024 px.
- El menú móvil no se cierra al pulsar un enlace.
- `animation-timeline: view()`, `:user-invalid` y `color-mix()` necesitan un navegador reciente; si no existen,
  la página se ve igual pero sin esa animación o ese detalle.
- Los formularios no guardan datos: `action="#faq"` solo te lleva a esa sección. Guardar envíos requiere un
  servicio externo (la versión de estudio usa Netlify Forms).
- Tailwind por CDN **no es para producción** (compila en el navegador y la consola avisa de ello).

### Vistas de estudio en Rueda Libre: "Esqueleto" y "Tailwind vs CSS"

Abajo a la derecha (centrado en móvil) hay un selector **Normal / Esqueleto / Tailwind vs CSS**. Todo es CSS,
así que respeta las reglas del simulacro (sin JS, sin `id` en el CSS, sin estilos en línea, sin `!important`).

| Vista | Qué ves |
|---|---|
| **Esqueleto** | Cada `header`, `nav`, `main`, `section`, `article`, `form`, `figure` y `details` con un recuadro de color y su nombre, más un panel abajo con el código de la estructura de la página |
| **Tailwind vs CSS** | **Pasa el mouse** (o toca) cualquier elemento: un recuadro blanco lo marca y una etiqueta blanca dice `<etiqueta class="...">` con todas sus clases. Además: marco cian punteado = el elemento usa clases de Tailwind; marco naranja = usa una clase de `styles.css`; etiqueta azul = su atributo `class` completo. Abajo, 12 tarjetas que se deslizan: cómo leer la vista, espaciado, colores, **tus tokens en Tailwind**, bordes, tipografía, flex, grid, responsive, estados, Tailwind vs `.btn-primary` y **quién gana en la cascada** |

**Cómo funciona (sin JS):**
- Tres radios con el mismo `name="view"` dentro de `<fieldset class="view-switch">`; cada `<label>` envuelve su radio, así no hace falta `for`/`id`.
- El CSS pregunta cuál está marcado por su **valor**, no por su id: `body:has(.view-switch [value="skeleton"]:checked)`.
- La pastilla activa se pinta con `input:checked + span` (el `span` que va justo después del radio marcado).
- Las etiquetas salen de `::before` con `content: "<section>"` (Esqueleto) o `content: attr(class)` (Tailwind vs CSS).
- **Inspector con el mouse:** `[class]:hover:not(:has([class]:hover))` elige el elemento con clase más interno bajo el puntero
  (el que no tiene dentro otro elemento con clase también bajo el puntero). Su `::after` escribe
  `"<" var(--tag) ' class="' attr(class) '">'`; `--tag` es una variable con el nombre de cada etiqueta
  (`a { --tag: "a"; }`...), porque CSS no puede leer el nombre de una etiqueta. Los `<svg>` y los `<input>`
  no admiten `::after`: al pasar sobre ellos verás la etiqueta de su contenedor.

**Lo que no puede hacer sin JS:** mostrar el CSS que genera cada clase (por ejemplo que `p-6` es `padding: 1.5rem`).
El inspector que lo hace está en `/estudio-rueda-libre/` (necesita JavaScript).

**Para entregar la página "limpia":** borra en `index.html` el bloque que empieza con el comentario
`VISTAS DE ESTUDIO` (al final del `<body>`) y en `css/styles.css` la **sección 12**. La landing no cambia.

### Versión de estudio (`/estudio-rueda-libre/`)

La landing anterior, pensada para aprender, no para entregar. **No cumple** algunas reglas del simulacro a propósito
(usa Tailwind v4, un inspector en JS, estilos en línea y `!important`). Lo que trae de más frente a la raíz es el **inspector**. Trae:

- **Selector de vista** (Normal / Esqueleto / Tailwind vs CSS): 3 radios `name="vista"` + `body:has(#vista-esqueleto:checked)` (aquí sí usa `id`; en la raíz se hizo con `[value]` para cumplir el simulacro).
- **Esqueleto:** recuadros con el nombre de cada etiqueta (`outline` + `::before`) y el código de la estructura.
- **Tailwind vs CSS:** marco cian = Tailwind, naranja = CSS propio, etiquetas con las clases reales de cada elemento
  (`content: attr(class)`).
- **Panel visual de Tailwind:** 10 tarjetas que se deslizan (espaciado, colores, bordes, tipografía, flex, grid, estados...).
- **Inspector:** con la vista "Tailwind vs CSS" activa, tocar un elemento muestra sus clases y el CSS real que genera.
  Lee `document.styleSheets`, por eso se necesita JS (el CSS no sabe qué elemento tocaste) y no funciona con doble clic
  (`file://`): usa Live Server o Netlify. Para quitarlo, borra su `<script>` del `<head>`.
- **Formulario con Netlify Forms** (`data-netlify="true"`) que redirige a `gracias.html`.

Para entender animaciones: `transition` anima el cambio entre dos estados; `@keyframes` anima una
secuencia por sí sola. Anima solo `transform` y `opacity`, y respeta `prefers-reduced-motion`.

### La guía (`/guia/`)

**Regla simple:** `data/` = qué dice la página, `modules/` = cómo se comporta, `css/` = cómo se ve.

**Orden de carga de los scripts** (importa, todos son `defer` y se ejecutan en este orden):
`utils.js` → `copy.js` → `data/*` → `modules/*` → `main.js`. Si cambias el orden, aparecerá
`App is not defined` o similar.

## 3. Cómo instalar Tailwind CSS

Hay tres formas. Para la prueba técnica, lo normal es la 2 (CLI) o la 3 (Vite). Rueda Libre usa la 1 con **v3**;
la guía y la versión de estudio usan la 1 con **v4**.

### Opción 1 · CDN (la que usan estos proyectos)

Sin instalación, ideal para prototipos y demos. **No es para producción** (carga todo el compilador
en el navegador).

**v3** (la del simulacro y de Rueda Libre): el script y, después, el bloque de configuración.

```html
<script src="https://cdn.tailwindcss.com"></script>
<script>
  tailwind.config = {
    theme: {
      extend: {
        colors: { accent: 'var(--color-accent)' },   // clase: bg-accent, text-accent
        fontFamily: { sans: ['Poppins', 'sans-serif'] },
        borderRadius: { card: 'var(--radius-card)' }    // clase: rounded-card
      }
    }
  }
</script>
```

Reglas de la v3 por CDN: la configuración va **después** del script de Tailwind y se llama `tailwind.config` (no `tailwind.config.js`);
los colores definidos con `var(--...)` no admiten el modificador de opacidad (`bg-accent/50` no funciona).

**v4** (la de la guía y la versión de estudio):

```html
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
```

Y ya puedes usar clases en el HTML: `<h1 class="text-3xl font-bold text-green-600">Hola</h1>`.

### Opción 2 · Tailwind v4 con CLI (proyecto sin framework)

Requiere [Node.js](https://nodejs.org) (versión 18 o superior). Comprueba con `node -v`.

```bash
mkdir mi-proyecto && cd mi-proyecto
npm init -y
npm install tailwindcss @tailwindcss/cli
```

1. Crea `src/input.css` con **una sola línea**:

   ```css
   @import "tailwindcss";
   ```

2. Compila (y deja el modo vigilancia activo mientras trabajas):

   ```bash
   npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --watch
   ```

3. Enlaza el CSS **generado** en tu HTML:

   ```html
   <link rel="stylesheet" href="dist/output.css">
   ```

Opcional: añade un script en `package.json` para no recordar el comando:

```json
"scripts": {
  "dev": "tailwindcss -i ./src/input.css -o ./dist/output.css --watch",
  "build": "tailwindcss -i ./src/input.css -o ./dist/output.css --minify"
}
```

### Opción 3 · Tailwind v4 con Vite (React, Vue, Svelte o vanilla)

```bash
npm create vite@latest mi-app
cd mi-app
npm install
npm install tailwindcss @tailwindcss/vite
```

`vite.config.js`:

```js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
})
```

En tu CSS principal (por ejemplo `src/index.css`):

```css
@import "tailwindcss";
```

Asegúrate de importar ese CSS en tu entrada (`main.js` / `main.jsx`): `import './index.css'`.
Arranca con `npm run dev`.

### v4 vs v3: la diferencia que más confunde

| | Tailwind v3 | Tailwind v4 |
|---|---|---|
| Directivas en el CSS | `@tailwind base; @tailwind components; @tailwind utilities;` | `@import "tailwindcss";` |
| Configuración | `tailwind.config.js` obligatorio (`content: [...]`) | Opcional; detecta los archivos solo. Se configura en el CSS con `@theme` |
| Generar config | `npx tailwindcss init` | No hace falta (el comando `init` ya no existe) |
| Plugin PostCSS | `tailwindcss` | `@tailwindcss/postcss` (o `@tailwindcss/vite`) |

Si en la prueba te dan un proyecto con `tailwind.config.js`, es v3: usa las directivas `@tailwind`.

Personalizar el tema en v4:

```css
@import "tailwindcss";

@theme {
  --color-marca: #16a34a;
  --font-display: "Poppins", sans-serif;
}
/* Ahora existen las clases: bg-marca, text-marca, font-display */
```

## 4. Errores frecuentes y cómo resolverlos

### Instalación y compilación

| Síntoma | Causa probable | Solución |
|---|---|---|
| Las clases de Tailwind no hacen nada | Enlazaste `input.css` en vez del CSS generado, o no estás ejecutando el `--watch` | Enlaza `dist/output.css` y deja el comando corriendo |
| `'npx' no se reconoce como comando` | Node.js no está instalado o la terminal se abrió antes de instalarlo | Instala Node, cierra y reabre la terminal, verifica con `node -v` |
| `npx tailwindcss init` falla o no existe | Estás en v4 (ese comando era de v3) | En v4 no se necesita; usa `@import "tailwindcss";` |
| `Unknown at rule @tailwind` / `@theme` en VS Code | El editor valida CSS puro y no conoce las directivas | Es solo un aviso visual. Instala la extensión *Tailwind CSS IntelliSense* y, si molesta, en `settings.json`: `"css.lint.unknownAtRules": "ignore"` |
| `It looks like you're trying to use tailwindcss directly as a PostCSS plugin` | En v4 el plugin de PostCSS cambió de paquete | `npm i @tailwindcss/postcss` y úsalo en lugar de `tailwindcss` |
| Se instaló una versión distinta a la del tutorial | Los tutoriales mezclan v3 y v4 | Mira `package.json` y sigue la tabla v3 vs v4 de arriba |
| Cambié el HTML y el estilo no se actualiza | El `--watch` murió o el navegador cachea | Reinicia el comando; recarga con `Ctrl + Shift + R` |

### Clases que "no funcionan"

| Síntoma | Causa | Solución |
|---|---|---|
| Un color/tamaño dinámico no aparece (`` `bg-${color}-500` ``) | Tailwind lee el texto del código: no puede adivinar clases armadas con variables | Escribe la clase **completa** en el código: `const mapa = { rojo: 'bg-red-500', azul: 'bg-blue-500' }` |
| La clase existe en el HTML pero no se genera (v3) | El archivo no está en `content` de `tailwind.config.js` | Añade la ruta: `content: ['./index.html', './src/**/*.{js,jsx}']` |
| Una clase "pierde" contra otra | Especificidad o CSS propio con más peso | Quita el CSS propio en conflicto. El modificador `!` (`!mt-0`) es el último recurso y **el simulacro prohíbe `!important`** |
| `bg-accent/50` no hace nada (v3 por CDN) | El color viene de `var(--...)` y Tailwind no puede calcular la opacidad | Define otro token con la opacidad (`--color-accent-soft`) o usa `color-mix()` en tu CSS |
| La configuración de Tailwind no se aplica (v3 por CDN) | El bloque `tailwind.config` va antes del script del CDN, o tiene otro nombre | Primero `<script src="https://cdn.tailwindcss.com">` y después `tailwind.config = {...}` |
| `hover:`/`md:` no responden | Faltan espacios, o `md:` se interpreta mal: Tailwind es *mobile-first* | `md:flex` significa "desde 768px hacia arriba". Escribe primero el estilo móvil sin prefijo |
| Los estilos de Tailwind se ven distintos con mi CSS | Mi CSS pisa el *preflight* (reset) de Tailwind | Pon tu CSS en `@layer` (como hace la guía) o evita reglas de elemento que choquen con el *preflight* (en Rueda Libre se usan clases) |
| `h-screen` en móvil queda cortado | La barra del navegador móvil cambia la altura | Usa `h-dvh` o `min-h-dvh` |
| Una imagen se deforma | Falta `object-cover` / `object-contain` | `class="w-full h-48 object-cover"` |

### HTML, CSS y JS (lo que más se evalúa)

| Síntoma | Causa | Solución |
|---|---|---|
| El CSS/JS/imagen no carga (404) | Ruta incorrecta o mayúsculas distintas | Netlify (Linux) **distingue mayúsculas**: `Logo.png` ≠ `logo.png`. Revisa rutas y usa minúsculas |
| Funciona en local pero no en Netlify | Rutas absolutas (`C:\...`) o mayúsculas | Usa rutas relativas: `css/styles.css`, nunca `C:\Users\...` |
| `Uncaught ReferenceError: App is not defined` | Los scripts se cargan en orden equivocado | Respeta el orden de `<script defer>` (ver sección 2) |
| `Cannot read properties of null` | El script corre antes de que exista el elemento, o el `id` está mal escrito | Usa `defer`, o `DOMContentLoaded`; revisa el `id`/`class` |
| `Failed to load module script` / CORS al abrir con doble clic | Usaste `type="module"` o `fetch` con archivos locales (`file://`) | Abre con Live Server, o evita módulos/fetch sin servidor |
| Los iconos de Lucide no aparecen | Faltó llamar `lucide.createIcons()` o no hay internet | Llámalo tras cargar el script; verifica la conexión |
| Los iconos de Font Awesome salen como cuadrados | El CDN no cargó o la clase es de otra versión | Revisa el `<link>` y usa `fa-solid fa-house` (v6) |
| El `<img>` no se ve y no hay error | Ruta mal escrita; no hay `alt` útil | Revisa la ruta en la pestaña *Network*; escribe siempre `alt` |
| `position: sticky` no pega | Un ancestro tiene `overflow` distinto de `visible`, o falta `top` | Quita el `overflow` del ancestro y define `top: 0` |
| `z-index` no hace efecto | El elemento no tiene `position`, o está en otro contexto de apilamiento | Añade `position: relative` y revisa los padres |
| El `margin` colapsa o "se sale" | Colapso de márgenes entre bloques | Usa `gap` con flex/grid o `padding` en el contenedor |
| El diseño se rompe por el ancho | Falta `box-sizing: border-box` o el *viewport meta* | `<meta name="viewport" content="width=device-width, initial-scale=1">` |
| El formulario recarga la página | El `<button>` dentro de `<form>` envía por defecto | `type="button"` o `event.preventDefault()` |

### Accesibilidad (suele haber preguntas)

- Una sola `<h1>` y encabezados en orden (no saltar de `h1` a `h4`).
- Cada `<input>` con su `<label for="...">`.
- Botones de solo icono: `aria-label="Cerrar"`; icono decorativo: `aria-hidden="true"`.
- Nunca quitar `outline` sin dar una alternativa (`:focus-visible`).
- Contraste mínimo 4.5:1 en texto normal.
- Usar `<button>` para acciones y `<a>` para navegación, no `<div onclick>`.

### Despliegue en Netlify

| Síntoma | Solución |
|---|---|
| Página en blanco / 404 al entrar | `index.html` debe estar en la carpeta publicada (aquí, la raíz). Si subiste la carpeta equivocada, sube la que contiene `index.html` |
| Falla el build | Esta página no necesita build: deja *Build command* vacío. Si usas Vite: build `npm run build`, publish `dist` |
| `Page not found` al recargar una ruta (SPA) | Añade `public/_redirects` con `/* /index.html 200` (solo si usas router de React/Vue) |
| Cambios que no se ven tras subir | Caché del navegador: `Ctrl + Shift + R` |

## 5. Checklist para el día de la prueba

1. Lee el enunciado completo y anota qué se evalúa (diseño, responsive, accesibilidad, código limpio).
2. Verifica `node -v` y `npm -v` **antes** de empezar.
3. Crea el esqueleto semántico primero: `header`, `nav`, `main`, `section`, `footer`.
4. Diseña **mobile-first** y escala con `md:` / `lg:`.
5. Prueba con la herramienta de dispositivos del navegador (`F12` → icono de móvil).
6. Comprueba la pestaña **Console** y **Network**: no debe haber errores ni 404.
7. Revisa teclado: navega con `Tab` y mira que el foco se vea.
8. Valida el HTML en <https://validator.w3.org> y la accesibilidad con Lighthouse (`F12` → Lighthouse).
9. Usa nombres claros y consistentes (BEM en CSS propio, o solo utilidades en Tailwind).
10. Sube a Netlify y **prueba la URL final**, no solo la versión local.

### Reglas del simulacro (resumen para revisar al final)

- Sin IA durante la prueba; **cero JavaScript propio** (solo scripts de CDN y `tailwind.config`).
- Sin `style=""`, sin `!important`, sin estilos por `id`, sin `href="#"`.
- Una sola página: los formularios apuntan a una sección (`action="#faq"`).
- Colores, fuente y radios como **variables** en `:root`; clases en inglés, por función (`.site-header`, `.btn-primary`).
- `<img>` con `alt`, `width`, `height` y `loading="lazy"`; iconos SVG inline.
- Responsive sin scroll horizontal desde 320 px; breakpoints 768 y 1024; zonas táctiles de 44 px.
- Estados `hover`, `focus-visible` y `active` con `transition`; `scroll-margin-top` en las secciones.
- HTML validado en <https://validator.w3.org> con **0 errores**.

## 6. Orden recomendado para estudiar el código

**Rueda Libre (raíz):** lee primero `index.html` (el `<head>` con la configuración de Tailwind, el menú sin JS,
el carrusel) y luego `css/styles.css` en el orden de su índice: tokens → base → botones → header → hero → tarjetas → animaciones.

**La guía** (rutas dentro de la carpeta `guia/`):

1. `index.html`: la estructura semántica de la propia página (header, nav, main, section, footer)
   y los comentarios de cada módulo.
2. `css/styles.css`: por qué se usan capas (`@layer`) para que nuestro CSS conviva con Tailwind.
3. `css/base.css`: variables, reset, layout con Grid, sidebar con `position: sticky` y media queries.
4. `css/components.css`: componentes con nombres BEM (`bloque__elemento--modificador`).
5. `js/utils.js` y `js/copy.js`: pestañas accesibles (ARIA), Clipboard API y delegación de eventos.
6. `js/modules/css-lab.js`: patrón *estado → render* y cálculo de especificidad.
7. Los archivos de `js/data/`: aquí añades tus propias preguntas o equivalencias.

## 7. Decisiones que también son material de estudio

| Decisión | Dónde verla |
|---|---|
| Tokens en `:root` y leídos por `tailwind.config` con `var(--...)`: una sola fuente de verdad | `css/styles.css`, `<head>` de `index.html` |
| `.page-section { scroll-margin-top }`: el header fijo no tapa el título al saltar a una sección | `css/styles.css` |
| Reducir movimiento sin `!important`: la regla va al final y con la misma especificidad | sección 11 de `css/styles.css` |
| Vistas de estudio sin `id` en el CSS: los radios se leen por su `value` con `:has()` | sección 12 de `css/styles.css` |
| Las utilidades de Tailwind ganan a tu CSS sin `!important`: el CDN v3 añade su `<style>` después de `styles.css` | `<head>` (ver tarjeta 11 de la vista Tailwind vs CSS) |
| Nuestro CSS en `@layer app`, entre el reset de Tailwind y sus utilidades | `guia/css/styles.css` |
| Variables con prefijo `--app-` para no pisar el tema de Tailwind | `css/base.css` |
| `.tw-scope` deshace nuestros estilos de elementos dentro de las demos de Tailwind | `css/modules.css` |
| Las demos responsive van en un `<iframe>` porque las media queries miran el viewport | `css-lab.js`, `tailwind.js` |
| El código de los ejemplos se genera desde su HTML real (código y resultado nunca se desincronizan) | `copy.js` → `renderExamples` |
| El wireframe del módulo 1 usa `<div>`: un segundo `<main>` visible sería inválido | `index.html` |
| Acordeón con `<details>`/`<summary>` nativo | `faq.js` |
| `inert` en el menú móvil cerrado para que Tab no se pierda en enlaces invisibles | `main.js` |

## 8. Añadir una pregunta al banco

Abre `js/data/faq-questions.js` y copia cualquier objeto:

```js
{
  id: 'css-12',            // único
  topic: 'css',            // html | a11y | css | layout | responsive | tailwind | icons
  q: '¿Qué es...?',
  a: 'Respuesta corta. Admite <code>HTML</code>.',
  code: '.x { color: red; }', // opcional
  lang: 'css',             // opcional: markup | css | javascript
  trap: 'Error típico',    // opcional
}
```

Tu progreso (casillas *Repasado* y modo repaso) se guarda en el `localStorage` de tu navegador.
