
const LIMITE_CARTAS = 60;
const LIMITE_REPETIDAS = 4;

const nomeDeckInput = document.getElementById("nomeDeck");
const botaoCriarDeck = document.getElementById("criarDeck");
const listaDecks = document.getElementById("listaDecks");

const editor = document.getElementById("deckEditor");
const deckNomeAtual = document.getElementById("deckNomeAtual");
const deckContagem = document.getElementById("deckContagem");
const deckBarra = document.getElementById("deckBarra");

const listaDisponiveis = document.getElementById("listaCartasDisponiveis");
const listaCartasDeck = document.getElementById("listaCartasDeck");
const pesquisaCarta = document.getElementById("pesquisaCarta");

const botaoSalvar = document.getElementById("salvarDeck");
const botaoExcluir = document.getElementById("excluirDeckAtual");
const botaoFechar = document.getElementById("fecharEditor");

// Verifica o usuário logado
const sessaoDeck = JSON.parse(sessionStorage.getItem("login") || "null");

if (!sessaoDeck || sessaoDeck.logged !== 1) {
    alert("Faça login para criar e gerenciar seus decks.");
    window.location.href = "login.html";
}

// Identifica o usuário
const usuarioDeck = sessaoDeck.email;

// Recupera os decks salvos
let todosDecks = JSON.parse(
    localStorage.getItem("decks-cadastrados") || "[]"
);

if (!Array.isArray(todosDecks)) {
    todosDecks = [];
}

let deckSelecionado = null;

// Busca os produtos existentes da loja
function carregarCartas() {
    let produtos = JSON.parse(localStorage.getItem("produtos") || "[]");

    if (!Array.isArray(produtos)) {
        produtos = [];
    }

    return produtos.map((carta, index) => ({
        id: String(carta.id ?? index),
        nome: carta.nome || carta.name || "Carta sem nome",
        imagem: carta.imagem || carta.image || "",
        categoria: carta.categoria || carta.category || "TCG",
        raridade: carta.raridade || carta.rarity || "",
    }));
}

const cartasDisponiveis = carregarCartas();

// Salva todos os decks
function salvarTodosDecks() {
    localStorage.setItem(
        "decks-cadastrados",
        JSON.stringify(todosDecks)
    );
}

// Retorna apenas os decks do usuário atual
function decksDoUsuario() {
    return todosDecks.filter(deck => deck.usuario === usuarioDeck);
}

// Encontra o deck selecionado
function encontrarDeckSelecionado() {
    return todosDecks.find(deck =>
        deck.id === deckSelecionado &&
        deck.usuario === usuarioDeck
    );
}

// Cria um novo deck
function criarDeck() {
    const nome = nomeDeckInput.value.trim();

    if (!nome) {
        alert("Digite um nome para o deck.");
        return;
    }

    const novoDeck = {
        id: Date.now().toString(),
        usuario: usuarioDeck,
        nome: nome,
        cartas: []
    };

    todosDecks.push(novoDeck);

    salvarTodosDecks();
    renderizarDecks();

    nomeDeckInput.value = "";
}

// Renderiza os decks do usuário
function renderizarDecks() {
    listaDecks.innerHTML = "";

    const decks = decksDoUsuario();

    if (decks.length === 0) {
        listaDecks.innerHTML = `
            <p class="deck-vazio">
                Você ainda não criou nenhum deck.
            </p>
        `;
        return;
    }

    decks.forEach(deck => {
        const total = deck.cartas.reduce(
            (soma, carta) => soma + carta.quantidade,
            0
        );

        const card = document.createElement("article");
        card.classList.add("deck-card-salvo");

        const titulo = document.createElement("h3");
        titulo.textContent = deck.nome;

        const quantidade = document.createElement("p");
        quantidade.textContent = `${total} / ${LIMITE_CARTAS} cartas`;

        const botao = document.createElement("button");
        botao.textContent = "Abrir deck";
        botao.className = "deck-btn";
        botao.addEventListener("click", () => abrirDeck(deck.id));

        card.appendChild(titulo);
        card.appendChild(quantidade);
        card.appendChild(botao);

        listaDecks.appendChild(card);
    });
}

// Abre o editor de deck
function abrirDeck(id) {
    deckSelecionado = id;

    const deck = encontrarDeckSelecionado();

    if (!deck) return;

    editor.style.display = "block";
    deckNomeAtual.textContent = deck.nome;

    pesquisaCarta.value = "";

    renderizarCartasDisponiveis();
    renderizarCartasDoDeck();
    atualizarContagem();
}

// Renderiza as cartas disponíveis
function renderizarCartasDisponiveis() {
    listaDisponiveis.innerHTML = "";

    const pesquisa = pesquisaCarta.value.toLowerCase();

    const cartasFiltradas = cartasDisponiveis.filter(carta =>
        carta.nome.toLowerCase().includes(pesquisa)
    );

    if (cartasFiltradas.length === 0) {
        listaDisponiveis.innerHTML = `
            <p class="deck-vazio">
                Nenhuma carta encontrada.
            </p>
        `;
        return;
    }

    cartasFiltradas.forEach(carta => {
        const card = document.createElement("article");
        card.className = "deck-carta";

        const titulo = document.createElement("h3");
        titulo.textContent = carta.nome;

        const categoria = document.createElement("p");
        categoria.textContent = carta.categoria;

        const botao = document.createElement("button");
        botao.textContent = "Adicionar";
        botao.className = "deck-btn";

        botao.addEventListener("click", () => adicionarCarta(carta.id));

        card.appendChild(titulo);
        card.appendChild(categoria);

        if (carta.raridade) {
            const raridade = document.createElement("p");
            raridade.textContent = carta.raridade;
            card.appendChild(raridade);
        }

        card.appendChild(botao);

        listaDisponiveis.appendChild(card);
    });
}

// Adiciona carta ao deck
function adicionarCarta(idCarta) {
    const deck = encontrarDeckSelecionado();

    if (!deck) return;

    const total = deck.cartas.reduce(
        (soma, carta) => soma + carta.quantidade,
        0
    );

    if (total >= LIMITE_CARTAS) {
        alert("Seu deck já possui 60 cartas.");
        return;
    }

    let cartaDeck = deck.cartas.find(carta => carta.id === idCarta);

    if (cartaDeck && cartaDeck.quantidade >= LIMITE_REPETIDAS) {
        alert("Você só pode ter 4 cópias dessa carta.");
        return;
    }

    if (cartaDeck) {
        cartaDeck.quantidade++;
    } else {
        const cartaOriginal = cartasDisponiveis.find(
            carta => carta.id === idCarta
        );

        if (!cartaOriginal) return;

        deck.cartas.push({
            id: cartaOriginal.id,
            nome: cartaOriginal.nome,
            imagem: cartaOriginal.imagem,
            categoria: cartaOriginal.categoria,
            quantidade: 1
        });
    }

    salvarTodosDecks();
    renderizarCartasDoDeck();
    atualizarContagem();
}

// Renderiza cartas dentro do deck
function renderizarCartasDoDeck() {
    listaCartasDeck.innerHTML = "";

    const deck = encontrarDeckSelecionado();

    if (!deck) return;

    if (deck.cartas.length === 0) {
        listaCartasDeck.innerHTML = `
            <p class="deck-vazio">
                Adicione cartas ao seu deck.
            </p>
        `;
        return;
    }

    deck.cartas.forEach(carta => {
        const card = document.createElement("article");
        card.className = "deck-carta deck-carta-adicionada";

        const titulo = document.createElement("h3");
        titulo.textContent = carta.nome;

        const quantidade = document.createElement("p");
        quantidade.textContent = `Quantidade: ${carta.quantidade}`;

        const controles = document.createElement("div");
        controles.className = "deck-controles";

        const menos = document.createElement("button");
        menos.textContent = "-";
        menos.className = "deck-btn-secundario";

        menos.addEventListener("click", () => alterarQuantidade(carta.id, -1));

        const mais = document.createElement("button");
        mais.textContent = "+";
        mais.className = "deck-btn-secundario";

        mais.addEventListener("click", () => alterarQuantidade(carta.id, 1));

        controles.appendChild(menos);
        controles.appendChild(mais);

        card.appendChild(titulo);
        card.appendChild(quantidade);
        card.appendChild(controles);

        listaCartasDeck.appendChild(card);
    });
}

// Altera quantidade de uma carta
function alterarQuantidade(idCarta, valor) {
    const deck = encontrarDeckSelecionado();

    if (!deck) return;

    const carta = deck.cartas.find(c => c.id === idCarta);

    if (!carta) return;

    if (valor > 0) {
        const total = deck.cartas.reduce(
            (soma, c) => soma + c.quantidade,
            0
        );

        if (total >= LIMITE_CARTAS) {
            alert("Seu deck já possui 60 cartas.");
            return;
        }

        if (carta.quantidade >= LIMITE_REPETIDAS) {
            alert("Você só pode ter 4 cópias dessa carta.");
            return;
        }

        carta.quantidade++;
    } else {
        carta.quantidade--;

        if (carta.quantidade <= 0) {
            deck.cartas = deck.cartas.filter(c => c.id !== idCarta);
        }
    }

    salvarTodosDecks();
    renderizarCartasDoDeck();
    atualizarContagem();
}

// Atualiza contador e barra de progresso
function atualizarContagem() {
    const deck = encontrarDeckSelecionado();

    if (!deck) return;

    const total = deck.cartas.reduce(
        (soma, carta) => soma + carta.quantidade,
        0
    );

    deckContagem.textContent = `${total} / ${LIMITE_CARTAS} cartas`;

    const porcentagem = (total / LIMITE_CARTAS) * 100;

    deckBarra.style.width = `${porcentagem}%`;
}

// Salvar deck
function salvarDeckAtual() {
    const deck = encontrarDeckSelecionado();

    if (!deck) return;

    const total = deck.cartas.reduce(
        (soma, carta) => soma + carta.quantidade,
        0
    );

    if (total !== LIMITE_CARTAS) {
        alert(`Seu deck precisa ter exatamente 60 cartas. Atualmente possui ${total}.`);
        return;
    }

    salvarTodosDecks();
    alert("Deck salvo com sucesso!");
    renderizarDecks();
}

// Excluir deck
function excluirDeckAtual() {
    const deck = encontrarDeckSelecionado();

    if (!deck) return;

    if (!confirm(`Deseja excluir o deck "${deck.nome}"?`)) {
        return;
    }

    todosDecks = todosDecks.filter(deck =>
        deck.id !== deckSelecionado ||
        deck.usuario !== usuarioDeck
    );

    deckSelecionado = null;

    salvarTodosDecks();
    renderizarDecks();

    editor.style.display = "none";
}

// Eventos
botaoCriarDeck.addEventListener("click", criarDeck);

nomeDeckInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        criarDeck();
    }
});

pesquisaCarta.addEventListener("input", renderizarCartasDisponiveis);

botaoSalvar.addEventListener("click", salvarDeckAtual);

botaoExcluir.addEventListener("click", excluirDeckAtual);

botaoFechar.addEventListener("click", () => {
    editor.style.display = "none";
    deckSelecionado = null;
});

// Inicialização
editor.style.display = "none";
renderizarDecks();
