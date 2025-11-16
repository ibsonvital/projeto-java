import { templates } from './templates.js';
import { bindFormContato } from './forms.js';

const routes = {
  '/': (root) => {
    root.innerHTML = templates.home({ usuarioName: 'Aluno' });
  },
  '/sobre': (root) => {
    root.innerHTML = templates.sobre();
  },
  '/contato': (root) => {
    root.innerHTML = templates.contatoForm();
    bindFormContato(root); // ativa a validação após renderizar
  }
};

export function navigateTo(hashPath) {
  const path = normalize(hashPath);
  const root = document.getElementById('app');

  if (!routes[path]) {
    root.innerHTML = `<section class="card"><h2>404 - Página não encontrada</h2></section>`;
    return;
  }

  routes[path](root);
}

function normalize(hash) {
  const h = hash || location.hash || '#/';
  return h.replace(/^#/, '') || '/';
}

export function initRouter() {
  window.addEventListener('hashchange', () => navigateTo(location.hash));
  navigateTo(location.hash);
}
