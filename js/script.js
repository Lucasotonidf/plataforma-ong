// Conteúdos das páginas
const pages = {
  inicio: `
    <section>
      <h2>Quem Somos</h2>
      <img src="imagens/quem somos.jpg" alt="Voluntários da ONG em ação">
      <p>Somos uma organização sem fins lucrativos dedicada a ajudar famílias em situação de vulnerabilidade.</p>
    </section>
  `,
  projetos: `
    <section>
      <h2>Projetos Sociais</h2>
      <div class="grid-projetos">
        <div class="card">
          <img src="imagens/oficinas.jpg" alt="Oficinas">
          <h3>Oficinas</h3>
          <p>Oferecemos oficinas educativas e recreativas para crianças e adultos.</p>
        </div>
        <div class="card">
          <img src="imagens/plantando mudas.jpg" alt="Plantando Mudas">
          <h3>Plantando Mudas</h3>
          <p>Projeto de preservação ambiental e educação ecológica.</p>
        </div>
        <div class="card">
          <img src="imagens/cestas basicas.jpg" alt="Cestas Básicas">
          <h3>Cestas Básicas</h3>
          <p>Distribuição de alimentos e itens essenciais para famílias carentes.</p>
        </div>
      </div>
    </section>
  `,
  cadastro: `
    <section>
      <h2>Formulário de Cadastro</h2>
      <form id="form-cadastro">
        <label for="nome">Nome Completo:</label>
        <input type="text" id="nome" name="nome" required>

        <label for="email">E-mail:</label>
        <input type="email" id="email" name="email" required>

        <label for="cpf">CPF:</label>
        <input type="text" id="cpf" name="cpf" placeholder="000.000.000-00" pattern="\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}" required>

        <label for="telefone">Telefone:</label>
        <input type="tel" id="telefone" name="telefone" placeholder="(00) 00000-0000" pattern="\\(\\d{2}\\) \\d{4,5}-\\d{4}" required>

        <label for="dataNascimento">Data de Nascimento:</label>
        <input type="date" id="dataNascimento" name="dataNascimento" required>

        <label for="endereco">Endereço:</label>
        <input type="text" id="endereco" name="endereco" required>

        <label for="cep">CEP:</label>
        <input type="text" id="cep" name="cep" placeholder="00000-000" pattern="\\d{5}-\\d{3}" required>

        <label for="cidade">Cidade:</label>
        <input type="text" id="cidade" name="cidade" required>

        <label for="estado">Estado:</label>
        <input type="text" id="estado" name="estado" required>

        <button type="submit">Enviar Cadastro</button>
      </form>
    </section>
  `
};

// Função para carregar página
function loadPage(page) {
  const container = document.getElementById('conteudo');
  container.innerHTML = pages[page];

  // Se for a página de cadastro, adiciona validação
  const form = document.getElementById('form-cadastro');
  if(form) {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      if(!form.checkValidity()){
        alert('Preencha todos os campos corretamente.');
        return;
      }
      alert('Cadastro enviado com sucesso!');
      form.reset();
    });
  }
}

// Inicializa página inicial
loadPage('inicio');

// Navegação SPA
document.querySelectorAll('.menu a[data-page]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const page = link.getAttribute('data-page');
    loadPage(page);
  });
});
