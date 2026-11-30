/*REGISTRO DE CARTAS */
const form_cartas = document.getElementById("form-cartas");

const nome_carta = document.getElementById("nome-carta");
const classe_carta = document.getElementById("classe-carta");
const jogo_carta = document.getElementById("jogo-carta");
const preço_carta = document.getElementById("preço-carta");
const raridade_carta = document.getElementById("raridade-carta");
const quantidade_carta = document.getElementById("quantidade-carta");

let produtosLoja = JSON.parse(localStorage.getItem("produtos")) || [];

const pokebolas_dificuldade = {
    "Iniciante": 1,
    "Mediano": 2,
    "Veterano": 3
};

if(form_cartas){
    form_cartas.addEventListener("submit", function(add_carta){
        add_carta.preventDefault();
        if(produtosLoja.some(produto => produto.nome === nome_carta.value)){
            alert("ERRO: carta ja existente")
        }else{
            produtosLoja.push({
                tipo: `carta`,
                nome: nome_carta.value,
                classe: classe_carta.value,
                jogo: jogo_carta.value,
                preço: Number(preço_carta.value),
                raridade: raridade_carta.value,
                quantidade: Number(quantidade_carta.value)
            })
            localStorage.setItem("produtos", JSON.stringify(produtosLoja));
            alert("Carta cadastrada com sucesso");
        }

    })
}
/*FIM REGISTRO DE CARTAS */

/*REGISTRO DE DECKS*/
const form_decks = document.getElementById("form-decks-prontos");

const nome_deck = document.getElementById("nome-deck");
const jogo_deck = document.getElementById("jogo-deck");
const preço_deck = document.getElementById("preço-deck");
const dificuldade_deck = document.getElementById("dificuldade-deck");
const quantidade_deck = document.getElementById("quantidade-deck");

if(form_decks){
    form_decks.addEventListener("submit", function(add_deck){
        add_deck.preventDefault();
        if(produtosLoja.some(produto => produto.nome === nome_deck.value)){
            alert("ERRO: deck ja existente")
        }else{
            produtosLoja.push({
                tipo: `deck`,
                nome: nome_deck.value,
                jogo: jogo_deck.value,
                preço: Number(preço_deck.value),
                dificuldade: dificuldade_deck.value,
                pokebolas: pokebolas_dificuldade[dificuldade_deck.value],
                quantidade: Number(quantidade_deck.value)
            })
            localStorage.setItem("produtos", JSON.stringify(produtosLoja));
            alert("deck cadastrada com sucesso");
        }

    })
}

/*CRIAR ITEMS NA LOJA */
const loja = document.getElementById("loja-geral");



if(loja){
    let produtosLoja = JSON.parse(localStorage.getItem("produtos")) || [];
    produtosLoja.forEach((produto, index) => {

    const pokebolaSVG = `
<svg width="32" height="32" viewBox="0 0 100 100">
    <path d="M 5,50 A 45,45 0 0,1 95,50 Z" fill="#EE1515" stroke="#222" stroke-width="6"/>
    <path d="M 5,50 A 45,45 0 0,0 95,50 Z" fill="#FFFFFF" stroke="#222" stroke-width="6"/>
    <line x1="5" y1="50" x2="95" y2="50" stroke="#222" stroke-width="6"/>
    <circle cx="50" cy="50" r="14" fill="#FFFFFF" stroke="#222" stroke-width="6"/>
    <circle cx="50" cy="50" r="6" fill="#FFFFFF" stroke="#222" stroke-width="2"/>
</svg>
`;
    
    if (produto.tipo === "carta") {
        
        const secao = document.getElementById(produto.jogo);

        if (secao) {

            const artigo = document.createElement("article");

            artigo.classList.add("TCG-carta");

            artigo.innerHTML = `
                <h3>${produto.nome}</h3>
                <p>Raridade: ${produto.raridade}</p>
                <p>Preço: R$ ${produto.preço}</p>
                <p>Quantidade: ${produto.quantidade}</p>
                <button class="btn-comprar" type="button" data-index="${index}">
                    Comprar
                </button>
            `;

            secao.appendChild(artigo);
        }

    }
    else if(produto.tipo === "deck"){
        const pokebolas = pokebolaSVG.repeat(produto.pokebolas);
        const secao = document.getElementById("decks");

        if(secao){
            const artigo = document.createElement("article");

            artigo.classList.add("TCG-carta");

            artigo.innerHTML = `
                <h3>${produto.nome}</h3>
                <p>${produto.jogo}</p>
                <p>Dificuldade: ${produto.dificuldade}</p>
                <div class="pokebolas">
                    ${pokebolas}
                </div>
                <p>Preço: R$ ${produto.preço}</p>
                <p>Quantidade: ${produto.quantidade}</p>
                <button class="btn-comprar" type="button" data-nome="${produto.nome}">
                Comprar
                </button>
`;

            secao.appendChild(artigo);
        }
    }
});
}

/*
DELETA TODOS OS PRODUTOS REGISTRADOS: 
localStorage.removeItem("produtos");

VERIFICA TODOS OS PRODUTOS:
console.log(localStorage.getItem("produtos"));
*/


/* GERENCIAR PRODUTOS */

const tabelaProdutos = document.getElementById("tabela-produtos");


/* EXCLUIR PRODUTO */

function excluirProduto(index) {

    let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

    if (index < 0 || index >= produtos.length) {
        alert("Produto não encontrado!");
        return;
    }

    const confirmar = confirm(
        `Deseja realmente excluir "${produtos[index].nome}"?`
    );

    if (!confirmar) return;

    produtos.splice(index, 1);

    localStorage.setItem("produtos", JSON.stringify(produtos));

    carregarTabela();

    alert("Produto excluído com sucesso!");

}


function carregarTabela() {

    if (!tabelaProdutos) return;

    tabelaProdutos.innerHTML = "";

    let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

    produtos.forEach((produto, index) => {

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${produto.nome}</td>

            <td>${produto.tipo === "carta" ? produto.classe : "Deck"}</td>

            <td>${produto.jogo}</td>

            <td>R$ ${produto.preço}</td>

            <td>${produto.tipo === "carta" ? produto.raridade : produto.dificuldade}</td>

            <td>${produto.quantidade}</td>

            <td>
                <button onclick="editarProduto(${index})">
                    Editar
                </button>

                <button onclick="excluirProduto(${index})">
                    Excluir
                </button>
            </td>
        `;

        tabelaProdutos.appendChild(linha);

    });
}

/* EDITAR PRODUTO */


/* EDITAR PRODUTO */

function editarProduto(index) {

    let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

    let produto = produtos[index];

    // Criar formulário de edição
    const formulario = document.createElement("div");

    formulario.innerHTML = `
        <h3>Editar produto</h3>

        <label>Nome:</label>
        <input type="text" id="edit-nome" value="${produto.nome}">

        <label>Jogo:</label>
        <select id="edit-jogo">
            <option ${produto.jogo === "Pokemon TCG" ? "selected" : ""}>Pokemon TCG</option>
            <option ${produto.jogo === "My Little Pony TCG" ? "selected" : ""}>My Little Pony TCG</option>
        </select>

        <label>Preço:</label>
        <input type="number" id="edit-preco" value="${produto.preço}" min="0" step="0.01">

        <label>Quantidade:</label>
        <input type="number" id="edit-quantidade" value="${produto.quantidade}" min="0" step="1">

        ${produto.tipo === "carta" ? `
            <label>Tipo da carta:</label>
            <select id="edit-classe">
                ${[
                    "Item",
                    "Pokémon básico",
                    "Estágio 1",
                    "Estágio 2",
                    "Energia básica",
                    "Ferramenta pokémon",
                    "Apoiador",
                    "Energia/Energia Especial",
                    "Estádio",
                    "Personagem Principal",
                    "Personagem",
                    "Cena",
                    "História",
                    "Evento"
                ].map(opcao => `
                    <option ${produto.classe === opcao ? "selected" : ""}>${opcao}</option>
                `).join("")}
            </select>

            <label>Raridade:</label>
            <select id="edit-raridade">
                ${[
                    "Básica",
                    "Incomum",
                    "Rara",
                    "Ultra Rara",
                    "Foil",
                    "Full Art",
                    "Full Art Foil",
                    "Golden"
                ].map(opcao => `
                    <option ${produto.raridade === opcao ? "selected" : ""}>${opcao}</option>
                `).join("")}
            </select>
        ` : `
            <label>Dificuldade:</label>
            <select id="edit-dificuldade">
                <option ${produto.dificuldade === "Iniciante" ? "selected" : ""}>Iniciante</option>
                <option ${produto.dificuldade === "Mediano" ? "selected" : ""}>Mediano</option>
                <option ${produto.dificuldade === "Veterano" ? "selected" : ""}>Veterano</option>
            </select>
        `}

        <button type="button" id="salvar-edicao">Salvar alterações</button>
        <button type="button" id="cancelar-edicao">Cancelar</button>
    `;

    // Exibir formulário
    const tabela = document.querySelector(".gerenciar-produtos");

    tabela.appendChild(formulario);

    // Cancelar edição
    document.getElementById("cancelar-edicao").onclick = function() {
        formulario.remove();
    };

    // Salvar edição
    document.getElementById("salvar-edicao").onclick = function() {

        const nome = document.getElementById("edit-nome").value.trim();
        const jogo = document.getElementById("edit-jogo").value;
        const preco = Number(document.getElementById("edit-preco").value);
        const quantidade = Number(document.getElementById("edit-quantidade").value);

        if (
            nome === "" ||
            !Number.isFinite(preco) ||
            preco < 0 ||
            document.getElementById("edit-preco").value === "" ||
            !Number.isInteger(quantidade) ||
            quantidade < 0 ||
            document.getElementById("edit-quantidade").value === ""
        ) {
            alert("Preencha os campos corretamente!");
            return;
        }

        produto.nome = nome;
        produto.jogo = jogo;
        produto.preço = preco;
        produto.quantidade = quantidade;

        if (produto.tipo === "carta") {

            produto.classe = document.getElementById("edit-classe").value;

            produto.raridade = document.getElementById("edit-raridade").value;

        } else if (produto.tipo === "deck") {

            produto.dificuldade = document.getElementById("edit-dificuldade").value;

            produto.pokebolas = pokebolas_dificuldade[produto.dificuldade];

        }

        produtos[index] = produto;

        localStorage.setItem("produtos", JSON.stringify(produtos));

        formulario.remove();

        carregarTabela();

        alert("Produto atualizado com sucesso!");

    };

}


/* CARREGAR TABELA AO ABRIR A PÁGINA */

carregarTabela();

/* FIM GERENCIAR PRODUTOS */
