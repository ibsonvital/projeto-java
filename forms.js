import { Storage } from './storage.js';

function showErrors(container, errors) {
  container.innerHTML = '';
  const ul = document.createElement('ul');
  ul.className = 'error-msg';

  errors.forEach(msg => {
    const li = document.createElement('li');
    li.textContent = msg;
    ul.appendChild(li);
  });

  container.appendChild(ul);
}

function validateContato(data) {
  const errors = [];

  if (!data.nome || data.nome.trim().length < 3)
    errors.push('Nome deve ter pelo menos 3 caracteres.');

  if (!data.email || !/^\S+@\S+\.\S+$/.test(data.email))
    errors.push('E-mail inválido.');

  if (!data.telefone || !/^[\d\+\-\s()]{8,}$/.test(data.telefone))
    errors.push('Telefone inválido.');

  if (!data.mensagem || data.mensagem.trim().length < 10)
    errors.push('Mensagem deve ter pelo menos 10 caracteres.');

  return errors;
}

export function bindFormContato(container) {
  const form = container.querySelector('#form-contato');
  if (!form) return;

  const errorsContainer = form.querySelector('#form-errors');

  // restaura rascunho salvo
  const draft = Storage.get('contato_draft', {});
  Object.keys(draft).forEach(k => {
    if (form.elements[k]) form.elements[k].value = draft[k];
  });

  // salva rascunho conforme digita
  form.addEventListener('input', () => {
    const data = Object.fromEntries(new FormData(form).entries());
    Storage.set('contato_draft', data);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const errors = validateContato(data);

    if (errors.length) {
      showErrors(errorsContainer, errors);

      Object.keys(data).forEach(name => {
        const el = form.elements[name];
        if (el) {
          if (errors.some(err => err.toLowerCase().includes(name))) {
            el.classList.add('field-error');
          } else {
            el.classList.remove('field-error');
          }
        }
      });

      return;
    }

    Storage.remove('contato_draft');
    errorsContainer.innerHTML = '<div class="success">Mensagem enviada com sucesso!</div>';
    form.reset();
  });
}
