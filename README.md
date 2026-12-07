# FrontPrep · HTML semántico, CSS, Tailwind e iconos

Página interactiva para preparar la prueba técnica de frontend. Tiene 5 módulos con demos que puedes
tocar, código listo para copiar, errores comunes y un banco de preguntas con modo repaso.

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

- **Doble clic en `index.html`** (Rueda Libre) o en `guia/index.html` (la guía): funciona sin servidor.
  Los scripts de la guía son normales con `defer`, sin `type="module"` ni `fetch`.
- **Con Live Server** (extensión de VS Code): clic derecho en `index.html` → *Open with Live Server*.
- **En Netlify**: arrastra la carpeta en <https://app.netlify.com/drop>, o conecta el repositorio con
  *Build command* vacío y *Publish directory* `.`. La configuración está en `netlify.toml`.
- Necesitas **internet** para los CDN: Tailwind, Prism (colores del código), Lucide y Font Awesome.
  Sin conexión, la página funciona igual, pero sin esos extras.

### Subirlo a GitHub y conectarlo con Netlify

1. Crea un repositorio vacío en GitHub (sin README ni .gitignore, ya los tienes).
2. En la carpeta del proyecto, en la terminal:

   ```bash
   git init
   git add .
   git commit -m "Primer commit: guía FrontPrep y ejemplo Rueda Libre"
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
├── index.html                  PÁGINA PRINCIPAL del sitio: proyecto Rueda Libre (HTML + CSS + Tailwind)
├── gracias.html                Página a la que se redirige tras enviar el formulario
├── css/styles.css              CSS propio de Rueda Libre: capas, variables, hero, botón BEM, animaciones, carrusel
├── js/inspector.js             Inspector de estudio (opcional): toca un elemento y ve su código
├── netlify.toml                Configuración de despliegue (publica la raíz, sin build)
├── README.md                   Este archivo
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

### Las dos páginas del sitio

| Dirección | Qué es | Archivos |
|---|---|---|
| `/` (principal) | Landing **Rueda Libre**: proyecto con HTML + CSS + Tailwind | `index.html`, `gracias.html`, `css/styles.css` |
| `/guia/` | Guía de estudio FrontPrep con los 5 módulos | carpeta `guia/` |

Rueda Libre está hecha con **HTML + CSS + Tailwind y sin JavaScript propio**, salvo una herramienta de estudio opcional: `js/inspector.js` (ver abajo). Desde su pie de
página se llega a la guía, y desde la guía hay una tarjeta que vuelve al proyecto.

Qué se aplica dónde: Tailwind para layout/espaciado/responsive; CSS propio para degradados,
`@keyframes`, `::after` y el componente `.btn` que se repite.

**Cómo se logra cada cosa sin JS** (búscalo por estos nombres):

| Qué | Técnica | Dónde |
|---|---|---|
| Menú móvil | "checkbox hack": `<input class="peer">` + `<label for>` + `peer-checked:block` | `index.html` (header) |
| Carrusel | `scroll-snap` + enlaces de ancla `<a href="#op-2">` + `scroll-behavior: smooth` | `#opiniones`, `.carousel__*` |
| Punto activo del carrusel | `:has(#op-2:target)` | `styles.css` |
| Entrada al cargar | `@keyframes` + `.fade-up` + `--delay` | `aparecer-subiendo` |
| Aparecer al hacer scroll | `animation-timeline: view()` dentro de `@supports` | `.reveal` |
| Parpadeo | `animate-pulse` (Tailwind) | hero |
| Ruedas que giran y carretera que avanza | `@keyframes girar` / `carretera` sobre el SVG (`transform-box: fill-box`) | `.wheel`, `.road` |
| Barra de progreso de lectura | `animation-timeline: scroll()` | `.scroll-progress` |
| Cinta de texto infinita (marquee) | `translateX(-50%)` con el contenido duplicado | `.marquee` |
| Contadores que suben (0 → 1800) | `@property --n` (entero) + `counter-reset` + `content: counter()` + `view()` | `.counter` |
| Degradado que se mueve en el banner | `background-size: 300%` + animar `background-position` | `.cta` |
| Brillo que cruza la imagen, flecha que se desliza, subrayado del menú | `transition` + `::after` / `transform` | `.thumb`, `.link-arrow`, `.nav-link` |
| Fuentes e iconos | Google Fonts (Fraunces, Plus Jakarta Sans) y Material Symbols; los iconos se importan dentro de `@layer theme` | `<head>` y `@import` de `styles.css` |
| Selector de vista: Normal / Esqueleto / Tailwind vs CSS | 3 radios `name="vista"` (excluyentes) + `body:has(#vista-esqueleto:checked)` | `.skeleton-toggle`, secciones 12 y 13 de `styles.css` |
| Vista "Esqueleto": recuadros y código de la estructura | `outline` + `::before` con el nombre de la etiqueta + panel `.skeleton-code` | sección 12 |
| Vista "Tailwind vs CSS": marco cian = Tailwind, naranja = CSS propio, etiquetas azules con las clases reales de cada elemento (`content: attr(class)`) | selectores `[class*="text-"]` y `:is(.btn, .route-card...)` + `::before` | sección 13 |
| Inspector: tocar un elemento → sus clases y el CSS que generan | `document.styleSheets` + `CSS.escape` (único JS propio, `js/inspector.js`) | tarjeta 0 del panel |
| Panel visual de Tailwind: 10 tarjetas que se deslizan (espaciado, colores, bordes, tipografía, flex, grid, responsive en vivo, estados, Tailwind vs CSS lado a lado, capas) | `.styles-panel` + `.tw-track` (scroll-snap) con clases reales de Tailwind ya renderizadas | `<aside class="styles-panel">` en `index.html` |
| Validación del formulario | `required`, `type="email"`, `minlength` + `:user-invalid` | `.field__error` |
| Guardar el envío | Netlify Forms (`data-netlify="true"`) | `<form name="reserva">` |

**Inspector (única parte con JS, opcional):** con la vista "Tailwind vs CSS" activa, tocar cualquier
elemento muestra en la primera tarjeta del panel sus clases tal como están escritas, cada clase de
Tailwind (`rounded-full`, `p-6`...) con el CSS real que genera, y cada clase tuya con sus reglas. Lee
`document.styleSheets`: una hoja en línea es de Tailwind y la enlazada es `css/styles.css`. Se necesita JS
porque el CSS no puede saber qué elemento tocaste. Para quitarlo, borra su `<script>` en el `<head>`;
el resto de la página no cambia. Con doble clic (`file://`) el navegador no deja leer `styles.css`; funciona
con Live Server o en Netlify.

**Límites de la versión sin JS (para explicarlos en la prueba):**
- El carrusel no avanza solo (no hay autoplay) y los puntos no se actualizan si deslizas con el dedo,
  solo al pulsar un enlace.
- El menú móvil no se cierra al pulsar un enlace.
- `animation-timeline: view()` y `:has()` necesitan un navegador reciente; si no existen, la página
  se ve igual pero sin esa animación o ese punto activo.
- El formulario solo guarda datos al estar desplegado en Netlify (en local, el envío da error).
  Actívalo en Netlify → *Forms* tras el primer despliegue.
- La única etiqueta `<script>` es la de Tailwind por CDN (es una librería, no código nuestro).

Para entender animaciones: `transition` anima el cambio entre dos estados; `@keyframes` anima una
secuencia por sí sola. Anima solo `transform` y `opacity`, y respeta `prefers-reduced-motion`.

**Regla simple:** `data/` = qué dice la página, `modules/` = cómo se comporta, `css/` = cómo se ve.

**Orden de carga de los scripts** (importa, todos son `defer` y se ejecutan en este orden):
`utils.js` → `copy.js` → `data/*` → `modules/*` → `main.js`. Si cambias el orden, aparecerá
`App is not defined` o similar.

## 3. Cómo instalar Tailwind CSS

Hay tres formas. Para la prueba técnica, lo normal es la 2 (CLI) o la 3 (Vite). Esta página usa la 1.

### Opción 1 · CDN (la que usa este proyecto)

Sin instalación, ideal para prototipos y demos. **No es para producción** (carga todo el compilador
en el navegador).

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
| Una clase "pierde" contra otra | Especificidad o CSS propio con más peso | Quita el CSS propio en conflicto o usa el modificador `!` (`!mt-0`) como último recurso |
| `hover:`/`md:` no responden | Faltan espacios, o `md:` se interpreta mal: Tailwind es *mobile-first* | `md:flex` significa "desde 768px hacia arriba". Escribe primero el estilo móvil sin prefijo |
| Los estilos de Tailwind se ven distintos con mi CSS | Mi CSS pisa el *preflight* (reset) de Tailwind | Pon tu CSS en `@layer` (como hace esta página en `css/styles.css`) |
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

## 6. Orden recomendado para estudiar el código

(Rutas dentro de la carpeta `guia/`.)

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
| Nuestro CSS en `@layer app`, entre el reset de Tailwind y sus utilidades | `css/styles.css` |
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
