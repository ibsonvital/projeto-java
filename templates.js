export function renderTemplateString(str, data = {}) {
  return str.replace(/\${(.*?)}/g, (_, key) => {
    const value = key.split('.').reduce((o, k) => o?.[k], data);
    return value == null ? '' : String(value);
  });
}

export const templates = {
  home: ({ usuarioName }) => `
    <section class="card">
      <h1>Bem-vindo, ${usuarioName}!</h1>
      <p>Esta é uma SPA construída totalmente com JavaScript.</p>
    </section>
  `,

  sobre: () => `
    <section class="card">
      <h2>Sobre</h2>
      <p>Este projeto demonstra: SPA, Templates JS, Validação e LocalStorage.</p>
    </section>
  `,

  contatoForm: (data = {}) => `
    <section class="card">
      <h2>Contato</h2>
      <form id="form-contato" novalidate>
        <label>Nome<br/>
          <input name="nome" value="${data.nome || ''}" />
        </label><br/>

        <label>Email<br/>
          <input name="email" value="${data.email || ''}" />
        </label><br/>

        <label>Telefone<br/>
          <input name="telefone" value="${data.telefone || ''}" />
        </label><br/>

        <label>Mensagem<br/>
          <textarea name="mensagem">${data.mensagem || ''}</textarea>
        </label><br/>

        <button type="submit">Enviar</button>
        <div id="form-errors"></div>
      </form>
    </section>
  `
};
