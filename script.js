(function () {
  const root = document.documentElement;
  const theme = document.querySelector('[data-theme-toggle]');
  const menu = document.querySelector('[data-menu-toggle]');
  const links = document.querySelector('[data-nav-links]');
  const saved = localStorage.getItem('waqar-theme');

  if (saved) root.dataset.theme = saved;
  if (theme) {
    const update = () => { theme.textContent = root.dataset.theme === 'dark' ? '☀' : '☾'; };
    theme.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('waqar-theme', root.dataset.theme);
      update();
    });
    update();
  }
  if (menu && links) menu.addEventListener('click', () => links.classList.toggle('open'));
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
