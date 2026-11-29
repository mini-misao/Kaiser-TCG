
/* ========================================
   KAISERTCG - SISTEMA DE CARRINHO
======================================== */

// Produtos disponíveis na loja
const produtosLoja = [
    {
        id: "charizard",
        nome: "Charizard",
        categoria: "Pokémon TCG",
        raridade: "Ultra Rara",
        preco: 0
    },
    {
        id: "pikachu",
        nome: "Pikachu",
        categoria: "Pokémon TCG",
        raridade: "Rara",
        preco: 0
    },
    {
        id: "luffy",
        nome: "Monkey D. Luffy",
        categoria: "One Piece Card Game",
        raridade: "Super Rare",
        preco: 0
    },
    {
        id: "zoro",
        nome: "Roronoa Zoro",
        categoria: "One Piece Card Game",
        raridade: "Rare",
        preco: 0
    },
    {
        id: "dragapult",
        nome: "Deck Dragapult Ex",
        categoria: "Deck pronto",
        raridade: "Deck",
        preco: 0
    }
];

// Recupera o carrinho salvo
let carrinho = JSON.parse(localStorage.getItem("kaiser_carrinho")) || [];

// ========================================
// SALVAR CARRINHO
// ========================================

function salvarCarrinho() {
    localStorage.setItem(
        "kaiser_carrinho",
        JSON.stringify(carrinho)
    );
}

// ========================================
// ADICIONAR PRODUTO
// ========================================

function adicionarCarrinho(id) {

    const produto = produtosLoja.find(p => p.id === id);

    if (!produto) return;

    const existente = carrinho.find(item => item.id === id);

    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }

    salvarCarrinho();
    renderizarCarrinho();
    abrirCarrinho();
}

// ========================================
// REMOVER PRODUTO
// ========================================

function removerProduto(id) {

    carrinho = carrinho.filter(item => item.id !== id);

    salvarCarrinho();
    renderizarCarrinho();
}

// ========================================
// ALTERAR QUANTIDADE
// ========================================

function alterarQuantidade(id, valor) {

    const produto = carrinho.find(item => item.id === id);

    if (!produto) return;

    produto.quantidade += valor;

    if (produto.quantidade <= 0) {
        removerProduto(id);
        return;
    }

    salvarCarrinho();
    renderizarCarrinho();
}

// ========================================
// FORMATAR PREÇO
// ========================================

function formatarPreco(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// ========================================
// RENDERIZAR CARRINHO
// ========================================

function renderizarCarrinho() {

    const lista = document.getElementById("carrinhoItens");
    const contador = document.getElementById("contadorCarrinho");
    const totalElemento = document.getElementById("carrinhoTotal");

    if (!lista || !contador || !totalElemento) return;

    lista.innerHTML = "";

    let total = 0;
    let quantidadeTotal = 0;

    // Carrinho vazio
    if (carrinho.length === 0) {

        const mensagem = document.createElement("p");
        mensagem.className = "carrinho-vazio";
        mensagem.textContent = "Seu carrinho está vazio.";

        lista.appendChild(mensagem);
    }

    // Percorre os produtos do carrinho
    carrinho.forEach(produto => {

        const subtotal = produto.preco * produto.quantidade;

        total += subtotal;
        quantidadeTotal += produto.quantidade;

        // Card do produto
        const item = document.createElement("div");
        item.className = "carrinho-item";

        // Nome
        const nome = document.createElement("h3");
        nome.textContent = produto.nome;

        // Categoria
        const categoria = document.createElement("p");
        categoria.textContent = produto.categoria;

        // Preço unitário
        const preco = document.createElement("p");
        preco.textContent = "Preço: " + formatarPreco(produto.preco);

        // Subtotal
        const sub = document.createElement("p");
        sub.textContent = "Subtotal: " + formatarPreco(subtotal);

        // Controle de quantidade
        const controle = document.createElement("div");
        controle.className = "carrinho-quantidade";

        const diminuir = document.createElement("button");
        diminuir.textContent = "-";
        diminuir.addEventListener("click", () => {
            alterarQuantidade(produto.id, -1);
        });

        const quantidade = document.createElement("span");
        quantidade.textContent = produto.quantidade;

        const aumentar = document.createElement("button");
        aumentar.textContent = "+";
        aumentar.addEventListener("click", () => {
            alterarQuantidade(produto.id, 1);
        });

        controle.appendChild(diminuir);
        controle.appendChild(quantidade);
        controle.appendChild(aumentar);

        // Botão remover
        const remover = document.createElement("button");
        remover.className = "carrinho-remover";
        remover.textContent = "Remover produto";

        remover.addEventListener("click", () => {
            removerProduto(produto.id);
        });

        // Montagem
        item.appendChild(nome);
        item.appendChild(categoria);
        item.appendChild(preco);
        item.appendChild(controle);
        item.appendChild(sub);
        item.appendChild(remover);

        lista.appendChild(item);
    });

    // Atualiza contador e total
    contador.textContent = quantidadeTotal;
    totalElemento.textContent = formatarPreco(total);
}

// ========================================
// ABRIR CARRINHO
// ========================================

function abrirCarrinho() {

    document.getElementById("carrinhoPainel")
        .classList.add("aberto");

    document.getElementById("carrinhoOverlay")
        .classList.add("ativo");
}

// ========================================
// FECHAR CARRINHO
// ========================================

function fecharCarrinho() {

    document.getElementById("carrinhoPainel")
        .classList.remove("aberto");

    document.getElementById("carrinhoOverlay")
        .classList.remove("ativo");
}

// Botão de abrir
document.getElementById("abrirCarrinho")
    .addEventListener("click", abrirCarrinho);

// Botão de fechar
document.getElementById("fecharCarrinho")
    .addEventListener("click", fecharCarrinho);

// Clique no fundo fecha o painel
document.getElementById("carrinhoOverlay")
    .addEventListener("click", fecharCarrinho);

// ========================================
// BOTÕES COMPRAR
// ========================================

document.querySelectorAll(".btn-comprar").forEach(botao => {

    botao.addEventListener("click", function() {

        const id = this.dataset.id;

        adicionarCarrinho(id);

    });

});

// ========================================
// FINALIZAR COMPRA
// ========================================

document.getElementById("finalizarCompra")
    .addEventListener("click", function() {

        if (carrinho.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }

        alert("Seu pedido foi preparado!");

        carrinho = [];

        salvarCarrinho();
        renderizarCarrinho();
        fecharCarrinho();

    });

// ========================================
// INICIALIZAÇÃO
// ========================================

renderizarCarrinho();
