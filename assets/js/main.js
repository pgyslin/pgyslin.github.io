/* ==========================================================================
   Portfolio — scripts communs à toutes les pages
   - thème sombre / clair mémorisé dans le navigateur (localStorage)
   - menu de navigation sur mobile
   - filtres de la page Réalisations
   - bouton d'impression du CV
   Le site reste entièrement lisible si JavaScript est désactivé.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- Thème sombre / clair ---------- */
  var themeButton = document.querySelector('.theme-toggle');
  var themeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeButton) {
      themeButton.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre'
      );
    }
    if (themeColor) {
      themeColor.setAttribute('content', theme === 'dark' ? '#090c11' : '#ffffff');
    }
  }

  applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  if (themeButton) {
    themeButton.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        /* stockage indisponible (navigation privée) : le thème n'est simplement pas mémorisé */
      }
    });
  }

  /* ---------- Menu mobile ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  function setMenu(open) {
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    document.body.classList.toggle('nav-open', open);
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && document.body.classList.contains('nav-open')) {
        setMenu(false);
        navToggle.focus();
      }
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setMenu(false);
      }
    });
  }

  /* ---------- Filtres de la page Réalisations ---------- */
  var filterBar = document.querySelector('[data-filters]');

  if (filterBar) {
    var buttons = filterBar.querySelectorAll('[data-filter]');
    var items = document.querySelectorAll('[data-category]');
    var counter = document.querySelector('[data-count]');

    filterBar.hidden = false;

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var filter = button.getAttribute('data-filter');
        var visible = 0;

        buttons.forEach(function (other) {
          other.setAttribute('aria-pressed', String(other === button));
        });

        items.forEach(function (item) {
          var show = filter === 'all' || item.getAttribute('data-category') === filter;
          item.hidden = !show;
          if (show) {
            visible += 1;
          }
        });

        if (counter) {
          counter.textContent = visible + (visible > 1 ? ' réalisations affichées' : ' réalisation affichée');
        }
      });
    });
  }

  /* ---------- Impression du CV ---------- */
  document.querySelectorAll('[data-print]').forEach(function (button) {
    button.addEventListener('click', function () {
      window.print();
    });
  });
})();
