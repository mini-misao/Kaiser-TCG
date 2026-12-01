

Participantes e suas funções:
- Lucas Missao - Estilização das paginas e desenvolvimento de javascript (página de cadastro e login, página de adm e correção de erros importantes)
- Tárik Munhoz - Páginas de HTML (página inicial, montagem de decks, loja página de pagamento) e desenvolvimento de javascript (parte da página de pagamentos)
- Nicolas Campos - Desenvolvimento de javascript (istema de carrinho e montagem de decks) e css dos mesmos
- Maria Rubia - Olha... sendo bem sincero, ninguém sabe o que ela fez porque ninguém viu nenhum commit dela ou uma contribuição dela para este projeto

INFORMAÇÕES:
conta de administrador:
Email:
adm@gmail.com

Senha:
admadm123

PARA USAR COMO USUARIO COMUM, CRIE A CONTA NA PAGINA DE CADASTRO


COMANDOS DE TESTE PARA O CONSOLE DO NAVEGADOR: 

DELETA TODOS OS PRODUTOS REGISTRADOS: 
localStorage.removeItem("produtos");

VERIFICA TODOS OS PRODUTOS:
console.log(localStorage.getItem("produtos"));

EXCLUIR OS USUARIOS:
localStorage.setItem("usuarios", JSON.stringify([]));

EXIBE OS USUARIOS:
console.log(JSON.parse(localStorage.getItem("usuarios")) || []);





Pokebola icone: \* Essa parte foi feita pelo Tárik, e a explicação em partes é: */

<svg width="32" height="32" viewBox="0 0 100 100"> // width e height definem que o tamanho deve ser 32 fixo, e o viewBox cria um sistema de coordenadas 
  <path d="M 5,50 A 45,45 0 0,1 95,50 Z" fill="#EE1515" stroke="#222" stroke-width="6"/> // move o eixo da parte de cima da pokébola (e colore ela de vermelha)
  <path d="M 5,50 A 45,45 0 0,0 95,50 Z" fill="#FFFFFF" stroke="#222" stroke-width="6"/> // faz a curva branca da parte de baixo da pokébola (e colore ela de branco tb) 
  <line x1="5" y1="50" x2="95" y2="50" stroke="#222" stroke-width="6"/> // traça a linha preta no meio da pokébola
  <circle cx="50" cy="50" r="14" fill="#FFFFFF" stroke="#222" stroke-width="6"/> // cria o detalhe do botão presente no meio da pokébola 
  <circle cx="50" cy="50" r="6" fill="#FFFFFF" stroke="#222" stroke-width="2"/> // cria o mesmo detalhe, so que um pouco menor 
</svg>
