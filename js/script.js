/* Luxe Auto Detailing — mobile menu
   Opens and closes the navigation on small screens. */
(function () {
  'use strict';

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  var desktop = window.matchMedia('(min-width: 860px)');

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  function isOpen() {
    return toggle.getAttribute('aria-expanded') === 'true';
  }

  // Open or close with the menu button
  toggle.addEventListener('click', function () {
    setOpen(!isOpen());
  });

  // Close after choosing a link, so the page is visible again
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });

  // Close with the Escape key and return focus to the button
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Close when clicking or tapping outside the menu
  document.addEventListener('click', function (event) {
    if (isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) {
      setOpen(false);
    }
  });

  // Reset when the window grows to desktop size
  desktop.addEventListener('change', function (event) {
    if (event.matches) setOpen(false);
  });
})();