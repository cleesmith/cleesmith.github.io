// Restore the saved theme before the first paint.
(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  try {
    const saved = localStorage.getItem('stt-theme');
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  } catch {}

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme');
    function isDark() {
      return root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;
    }
    function syncButton() {
      button.setAttribute('aria-pressed', String(isDark()));
      button.title = isDark() ? 'Use light mode' : 'Use dark mode';
    }
    button.addEventListener('click', () => {
      root.dataset.theme = isDark() ? 'light' : 'dark';
      try { localStorage.setItem('stt-theme', root.dataset.theme); } catch {}
      syncButton();
    });
    systemTheme.addEventListener('change', syncButton);
    syncButton();
    button.hidden = false;

    const current = location.pathname.split('/').pop() || 'index.html';
    for (const link of document.querySelectorAll('.mast a, .foot a')) {
      if (link.getAttribute('href') === current) link.setAttribute('aria-current', 'page');
    }
  });
})();
