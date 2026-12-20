(function () {
  var KEY = 'idun_playground_lang';

  function apply(l) {
    l = (l === 'de') ? 'de' : 'en';
    document.documentElement.lang = l;
    document.querySelectorAll('[data-de][data-en]').forEach(function (el) {
      el.innerHTML = el.getAttribute('data-' + l);
    });
    document.querySelectorAll('[data-ph-de][data-ph-en]').forEach(function (el) {
      el.setAttribute('placeholder', el.getAttribute('data-ph-' + l));
    });
    var btn = document.getElementById('langBtn');
    if (btn) {
      btn.textContent = (l === 'de') ? 'EN' : 'DE';
      btn.setAttribute('aria-pressed', l === 'en');
    }
    var title = document.querySelector('title');
    if (title && title.dataset.de && title.dataset.en) {
      title.textContent = title.getAttribute('data-' + l);
    }
    localStorage.setItem(KEY, l);
  }

  function current() {
    return document.documentElement.lang === 'de' ? 'de' : 'en';
  }

  // Simple pair helper for dynamic messages set later by page scripts.
  window.__t = function (de, en) {
    return document.documentElement.lang === 'en' ? en : de;
  };

  function init() {
    var btn = document.getElementById('langBtn');
    if (btn) {
      btn.addEventListener('click', function () {
        apply(current() === 'de' ? 'en' : 'de');
      });
    }
    apply(localStorage.getItem(KEY) || document.documentElement.lang || 'en');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();