// USA Dance Erie – site scripts (v2)

(function () {
  'use strict';

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // Mega-menu toggle on mobile (tap to expand)
  document.querySelectorAll('.main-nav .has-mega > a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 960) {
        e.preventDefault();
        const parent = link.parentElement;
        // Close siblings
        parent.parentElement.querySelectorAll('.has-mega').forEach(function (sib) {
          if (sib !== parent) sib.classList.remove('open');
        });
        parent.classList.toggle('open');
      }
    });
  });

  // Highlight current page in nav
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href && href.endsWith(path)) {
      link.classList.add('active');
    }
  });
})();
