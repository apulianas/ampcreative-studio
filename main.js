(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');
  var media = window.matchMedia('(prefers-color-scheme: dark)');

  function current() {
    var set = root.getAttribute('data-theme');
    if (set) return set;
    return media.matches ? 'dark' : 'light';
  }

  function label() {
    if (!toggle) return;
    var next = current() === 'dark' ? 'light' : 'dark';
    toggle.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    toggle.setAttribute('title', 'Switch to ' + next + ' theme');
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('amp-theme', next); } catch (e) {}
      label();
    });
  }

  // Track the OS preference while the user has no explicit override.
  media.addEventListener('change', function () {
    if (!root.getAttribute('data-theme')) label();
  });

  label();

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
