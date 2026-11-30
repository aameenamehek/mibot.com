/* MiBOT Page Transition — fast, lightweight, click-origin animation. */
(function () {
  'use strict';

  var loader;
  var hideTimer;

  function getLoader() {
    return document.getElementById('mibot-page-loader');
  }

  function showLoader(x, y) {
    loader = getLoader();
    if (!loader) return;
    if (x != null && y != null) {
      loader.style.setProperty('--click-x', x + 'px');
      loader.style.setProperty('--click-y', y + 'px');
      loader.classList.add('from-click');
    } else {
      loader.classList.remove('from-click');
    }
    loader.classList.remove('is-hidden');
    loader.classList.remove('is-ready');
    if (hideTimer) clearTimeout(hideTimer);
  }

  function hideLoader() {
    loader = getLoader();
    if (!loader) return;
    loader.classList.add('is-hidden');
    loader.classList.remove('from-click');
  }

  function isInternalPageLink(a, event) {
    if (!a || !a.href || event.defaultPrevented) return false;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
    if (a.target && a.target !== '_self') return false;
    if (a.hasAttribute('download')) return false;

    var raw = a.getAttribute('href') || '';
    if (!raw || raw.charAt(0) === '#' || /^(mailto:|tel:|javascript:)/i.test(raw)) return false;

    try {
      var u = new URL(a.href, window.location.href);
      if (u.origin !== window.location.origin) return false;
      if (u.pathname === window.location.pathname && u.search === window.location.search) return false;
    } catch (e) {
      return false;
    }
    return true;
  }

  document.addEventListener('click', function (event) {
    var a = event.target.closest ? event.target.closest('a') : null;
    if (!isInternalPageLink(a, event)) return;

    event.preventDefault();
    showLoader(event.clientX, event.clientY);

    /* Let the click-origin ripple render, then navigate immediately. */
    window.setTimeout(function () {
      window.location.assign(a.href);
    }, 85);
  }, true);

  /* Initial page: do not wait for every image/font to finish loading. */
  function startInitialReveal() {
    window.requestAnimationFrame(function () {
      window.setTimeout(hideLoader, 180);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startInitialReveal, { once: true });
  } else {
    startInitialReveal();
  }

  /* Safety fallback — the loader can never hold the page for long. */
  hideTimer = window.setTimeout(hideLoader, 900);

  window.addEventListener('pageshow', function () {
    hideLoader();
  }, { once: true });
})();
