(function () {
  const root = document.documentElement;
  const themeToggleButton = document.getElementById('theme-toggle');
  const yearEl = document.getElementById('year');
  const copyBtn = document.getElementById('copy-email');
  const emailAnchor = document.getElementById('email-value');
  const liveRegion = document.getElementById('live');
  const navLinks = Array.prototype.slice.call(document.querySelectorAll('.links a[href^="#"]'));

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const storedTheme = localStorage.getItem('theme');
  if (storedTheme === 'light') {
    root.setAttribute('data-theme', 'light');
  } else if (storedTheme === 'dark') {
    root.removeAttribute('data-theme');
  } else {
    const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    if (prefersLight) root.setAttribute('data-theme', 'light');
  }

  if (themeToggleButton) {
    themeToggleButton.addEventListener('click', function () {
      const isLight = root.getAttribute('data-theme') === 'light';
      if (isLight) {
        root.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
      } else {
        root.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
      }
    });

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        themeToggleButton.click();
      }
    });
  }

  if (copyBtn && emailAnchor) {
    copyBtn.addEventListener('click', async function () {
      try {
        const email = emailAnchor.textContent || '';
        await navigator.clipboard.writeText(email.trim());
        if (liveRegion) {
          liveRegion.textContent = 'Email copied to clipboard';
          setTimeout(function () { liveRegion.textContent = ''; }, 1500);
        }
        copyBtn.textContent = 'Copied';
        setTimeout(function () { copyBtn.textContent = 'Copy'; }, 1200);
      } catch (e) {
        if (liveRegion) {
          liveRegion.textContent = 'Copy failed';
          setTimeout(function () { liveRegion.textContent = ''; }, 1500);
        }
      }
    });
  }

  // Scrollspy for nav
  if ('IntersectionObserver' in window && navLinks.length) {
    var sections = navLinks
      .map(function (a) { return document.querySelector(a.getAttribute('href')); })
      .filter(function (el) { return !!el; });

    var active = null;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          active = '#' + entry.target.id;
          navLinks.forEach(function (a) {
            if (a.getAttribute('href') === active) a.classList.add('active');
            else a.classList.remove('active');
          });
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: [0, 1] });

    sections.forEach(function (sec) { observer.observe(sec); });
  }
})();

document.addEventListener('DOMContentLoaded', function () {
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }
});


