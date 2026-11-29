

Participantes:
- Lucas Missao
- Tárik Munhoz
- Nicolas Campos
- Maria Rubia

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





Pokebola icone:

<svg width="32" height="32" viewBox="0 0 100 100"> 
  <path d="M 5,50 A 45,45 0 0,1 95,50 Z" fill="#EE1515" stroke="#222" stroke-width="6"/>
  <path d="M 5,50 A 45,45 0 0,0 95,50 Z" fill="#FFFFFF" stroke="#222" stroke-width="6"/>
  <line x1="5" y1="50" x2="95" y2="50" stroke="#222" stroke-width="6"/>
  <circle cx="50" cy="50" r="14" fill="#FFFFFF" stroke="#222" stroke-width="6"/>
  <circle cx="50" cy="50" r="6" fill="#FFFFFF" stroke="#222" stroke-width="2"/>
</svg>