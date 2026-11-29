/*
esse código foi feito originalmente pelo Nicolas, como o sistema de adicionar cartas e decks foi colocado depois, o carrinho parou de funcionar
então eu so pedi pro chat gpt deixar o codigo do carrinho compativel com o "adicionar produtos.js" para que ele voltasse a funcionar
*/

/* ========================================
   KAISERTCG - SISTEMA DE CARRINHO
======================================== */

// Produtos cadastrados na loja
let produtoscarrinho = JSON.parse(localStorage.getItem("produtos")) || [];

// Recupera a sessão
const dadosSessaoCarrinho = JSON.parse(sessionStorage.getItem("login")) || {
    logged: 0,
    email: ""
};

// Verifica se existe um usuário comum conectado
const usuarioLogado = dadosSessaoCarrinho.logged === 1;

// Define a chave exclusiva do carrinho
const chaveCarrinho = usuarioLogado
    ? "kaiser_carrinho_" + sessao.email.trim().toLowerCase()
    : null;

// Recupera o carrinho do usuário conectado
let carrinho = chaveCarrinho
    ? JSON.parse(localStorage.getItem(chaveCarrinho)) || []
    : [];

// ========================================
// SALVAR CARRINHO
// ========================================

function salvarCarrinho() {

    if (!chaveCarrinho) return;

    localStorage.setItem(
        chaveCarrinho,
        JSON.stringify(carrinho)
    );
}

// ========================================
// ATUALIZAR PRODUTOS
// ========================================

function atualizarProdutos() {
    produtoscarrinho = JSON.parse(localStorage.getItem("produtos")) || [];
}

// ========================================
// ADICIONAR PRODUTO
// ========================================

function adicionarCarrinho(nome) {

    atualizarProdutos();

    const produto = produtoscarrinho.find(
        p => p.nome === nome
    );
    if (!usuarioLogado) {
    alert("Entre em uma conta para adicionar produtos ao carrinho.");
    window.location.href = "login.html";
    return;
    }

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    // Verifica o estoque cadastrado
    const estoque = Number(produto.quantidade) || 0;

    if (estoque <= 0) {
        alert("Produto sem estoque disponível!");
        return;
    }

    const existente = carrinho.find(
        item => item.nome === nome
    );

    if (existente) {

        if (existente.quantidade >= estoque) {
            alert("Quantidade máxima disponível atingida!");
            return;
        }

        existente.quantidade++;

        // Atualiza o estoque armazenado no carrinho
        existente.estoque = estoque;

    } else {

        carrinho.push({
            ...produto,

            // Guarda o estoque separadamente
            estoque: estoque,

            // Quantidade adicionada ao carrinho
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

function removerProduto(nome) {

    carrinho = carrinho.filter(
        item => item.nome !== nome
    );

    salvarCarrinho();
    renderizarCarrinho();
}

// ========================================
// ALTERAR QUANTIDADE
// ========================================

function alterarQuantidade(nome, valor) {

    const produto = carrinho.find(
        item => item.nome === nome
    );

    if (!produto) return;

    const novaQuantidade = produto.quantidade + valor;

    if (novaQuantidade <= 0) {
        removerProduto(nome);
        return;
    }

    if (novaQuantidade > produto.estoque) {
        alert("Estoque máximo atingido!");
        return;
    }

    produto.quantidade = novaQuantidade;

    salvarCarrinho();
    renderizarCarrinho();
}

// ========================================
// FORMATAR PREÇO
// ========================================

function formatarPreco(valor) {

    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// ========================================
// DESCRIÇÃO DO PRODUTO
// ========================================

function obterCategoria(produto) {

    if (produto.tipo === "carta") {

        return `Carta | ${produto.classe || ""} | ${produto.jogo || ""} | ${produto.raridade || ""}`;

    }

    if (produto.tipo === "deck") {

        return `Deck | ${produto.jogo || ""} | ${produto.dificuldade || ""}`;

    }

    return produto.tipo || "Produto";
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

    // Percorre os produtos
    carrinho.forEach(produto => {

        // Compatibilidade com os dois formatos de preço
        const precoUnitario = Number(
            produto.preco ?? produto.preço ?? 0
        );

        const subtotal = precoUnitario * produto.quantidade;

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
        categoria.textContent = obterCategoria(produto);

        // Preço unitário
        const preco = document.createElement("p");
        preco.textContent = "Preço: " + formatarPreco(precoUnitario);

        // Subtotal
        const sub = document.createElement("p");
        sub.textContent = "Subtotal: " + formatarPreco(subtotal);

        // Controle de quantidade
        const controle = document.createElement("div");
        controle.className = "carrinho-quantidade";

        const diminuir = document.createElement("button");
        diminuir.textContent = "-";

        diminuir.addEventListener("click", () => {
            alterarQuantidade(produto.nome, -1);
        });

        const quantidade = document.createElement("span");
        quantidade.textContent = produto.quantidade;

        const aumentar = document.createElement("button");
        aumentar.textContent = "+";

        aumentar.addEventListener("click", () => {
            alterarQuantidade(produto.nome, 1);
        });

        controle.appendChild(diminuir);
        controle.appendChild(quantidade);
        controle.appendChild(aumentar);

        // Botão remover
        const remover = document.createElement("button");

        remover.className = "carrinho-remover";
        remover.textContent = "Remover produto";

        remover.addEventListener("click", () => {
            removerProduto(produto.nome);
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
        ?.classList.add("aberto");

    document.getElementById("carrinhoOverlay")
        ?.classList.add("ativo");
}

// ========================================
// FECHAR CARRINHO
// ========================================

function fecharCarrinho() {

    document.getElementById("carrinhoPainel")
        ?.classList.remove("aberto");

    document.getElementById("carrinhoOverlay")
        ?.classList.remove("ativo");
}

// ========================================
// EVENTOS DOS BOTÕES DO CARRINHO
// ========================================

document.getElementById("abrirCarrinho")
    ?.addEventListener("click", abrirCarrinho);

document.getElementById("fecharCarrinho")
    ?.addEventListener("click", fecharCarrinho);

document.getElementById("carrinhoOverlay")
    ?.addEventListener("click", fecharCarrinho);

// ========================================
// BOTÕES COMPRAR
// ========================================

// Delegação de eventos:
// Funciona mesmo quando os produtos são
// criados dinamicamente pelo JavaScript.

document.addEventListener("click", function(evento) {

    const botao = evento.target.closest(".btn-comprar");

    if (!botao) return;

    let nome = botao.dataset.nome;

    // Compatibilidade com os botões antigos
    // que utilizam data-id ou data-index

    if (!nome && botao.dataset.id) {
        nome = botao.dataset.id;
    }

    if (!nome && botao.dataset.index !== undefined) {

        atualizarProdutos();

        const produto = produtoscarrinho[
            Number(botao.dataset.index)
        ];

        if (produto) {
            nome = produto.nome;
        }
    }

    if (nome) {
        adicionarCarrinho(nome);
    }

});

// ========================================
// FINALIZAR COMPRA
// ========================================

document.getElementById("finalizarCompra")
    ?.addEventListener("click", function() {

        if (!usuarioLogado) {
            alert("Entre em uma conta para finalizar a compra!");
            window.location.href = "login.html";
            return;
        }

        if (carrinho.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }

        window.location.href = "pagamento.html";

    });
// ========================================
// INICIALIZAÇÃO
// ========================================

renderizarCarrinho();
