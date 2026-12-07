/* =====================================================================
   main.js — Navegación general de la app (se carga el ÚLTIMO)
   ---------------------------------------------------------------------
   1. Pestañas de toda la página
   2. Menú lateral en móvil (cajón accesible)
   3. Scrollspy: marca en el menú el módulo que estás viendo
   4. Casillas "Repasado" + barra de progreso (localStorage)
   ===================================================================== */

(function (App) {
  'use strict';

  /* ---------- 1. Pestañas ---------- */
  App.initTabs(document);

  /* ---------- 2. Menú lateral en móvil ---------- */
  const sidebar = document.getElementById('sidebar');
  const menuBtn = App.$('.topbar__menu');
  const backdrop = App.$('.backdrop');
  const desktopMQ = window.matchMedia('(min-width: 56.25em)'); // = 900px, igual que el CSS

  const isOpen = () => sidebar.classList.contains('is-open');

  // inert: el contenido no recibe foco ni clics. Lo usamos para que,
  // con el cajón cerrado en móvil, Tab no se "pierda" en enlaces invisibles.
  const syncInert = () => {
    sidebar.inert = !desktopMQ.matches && !isOpen();
  };

  const openMenu = () => {
    sidebar.classList.add('is-open');
    backdrop.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Cerrar menú');
    syncInert();
    App.$('.nav-link', sidebar)?.focus();
  };

  const closeMenu = ({ returnFocus = true } = {}) => {
    if (!isOpen()) return;
    sidebar.classList.remove('is-open');
    backdrop.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menú');
    syncInert();
    if (returnFocus) menuBtn.focus();
  };

  menuBtn?.addEventListener('click', () => (isOpen() ? closeMenu() : openMenu()));
  backdrop?.addEventListener('click', () => closeMenu());

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) closeMenu();
  });

  // Al elegir un enlace en móvil, cerramos el cajón (sin devolver el foco al botón)
  sidebar.addEventListener('click', (e) => {
    if (e.target.closest('a') && !desktopMQ.matches) closeMenu({ returnFocus: false });
  });

  // Si se pasa de móvil a escritorio con el menú abierto, se resetea
  desktopMQ.addEventListener('change', () => {
    closeMenu({ returnFocus: false });
    syncInert();
  });
  syncInert();

  /* ---------- 3. Scrollspy con IntersectionObserver ----------
     En vez de escuchar "scroll" (se dispara cientos de veces),
     el navegador nos avisa cuando una sección cruza una franja
     horizontal en el centro de la pantalla. */
  const links = App.$$('.nav-link[href^="#"]');
  const sections = links
    .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
    .filter(Boolean);

  const setCurrent = (id) => {
    links.forEach((a) => {
      if (a.getAttribute('href') === `#${id}`) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' } // franja del 5% en mitad de la pantalla
    );
    sections.forEach((s) => observer.observe(s));
  }

  /* ---------- 4. "Repasado" + progreso ---------- */
  const checks = App.$$('input[data-review]');
  const fill = App.$('.progress__fill');
  const text = App.$('.progress__text');
  const saved = App.storage.get('review', {});

  const updateProgress = () => {
    const done = checks.filter((c) => c.checked).length;
    const pct = checks.length ? Math.round((done / checks.length) * 100) : 0;
    if (fill) fill.style.width = `${pct}%`;
    if (text) text.textContent = `${done} de ${checks.length} temas repasados (${pct}%)`;
  };

  checks.forEach((check) => {
    check.checked = Boolean(saved[check.dataset.review]);
    check.addEventListener('change', () => {
      saved[check.dataset.review] = check.checked;
      App.storage.set('review', saved);
      updateProgress();
    });
  });
  updateProgress();

  /* ---------- Año del pie de página ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})(window.App);
