import { initRouter } from './router.js';

document.addEventListener('DOMContentLoaded', () => {
  initRouter();

  // links com data-link evitam recarregar a página
  document.body.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-link]');
    if (a) {
      e.preventDefault();
      location.hash = a.getAttribute('href').replace(/^#/, '');
    }
  });
});
