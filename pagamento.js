
const opcoesMetodo = document.querySelectorAll(".metodo-opcao");
const painelPix = document.getElementById("painel-pix");
const painelCartao = document.getElementById("painel-cartao");
const formPagamento = document.getElementById("form-pagamento");
const listaResumo = document.getElementById("lista-resumo");
const valorTotalEl = document.getElementById("valor-total");

const numCartaoInput = document.getElementById("num-cartao");
const validadeCartaoInput = document.getElementById("validade-cartao");
const cvvCartaoInput = document.getElementById("cvv-cartao");

// ========================================
// SELEÇÃO DO MÉTODO DE PAGAMENTO
// ========================================

opcoesMetodo.forEach((opcao) => {
    opcao.addEventListener("click", () => {

        opcoesMetodo.forEach((item) =>
            item.classList.remove("ativo")
        );

        opcao.classList.add("ativo");

        const radio = opcao.querySelector('input[type="radio"]');

        if (radio) radio.checked = true;

        const metodo = opcao.dataset.metodo;

        painelPix.classList.toggle("oculto", metodo !== "pix");
        painelCartao.classList.toggle("oculto", metodo !== "cartao");
    });
});

// ========================================
// FORMATAÇÃO DOS DADOS DO CARTÃO
// ========================================

if (validadeCartaoInput) {

    validadeCartaoInput.addEventListener("input", () => {

        const digitos = validadeCartaoInput.value
            .replace(/\D/g, "")
            .slice(0, 4);

        validadeCartaoInput.value =
            digitos.length > 2
                ? `${digitos.slice(0, 2)}/${digitos.slice(2)}`
                : digitos;
    });
}

if (cvvCartaoInput) {

    cvvCartaoInput.addEventListener("input", () => {

        cvvCartaoInput.value = cvvCartaoInput.value
            .replace(/\D/g, "")
            .slice(0, 4);
    });
}

// ========================================
// CONVERTER PREÇO
// ========================================

function parsePreco(preco) {

    if (typeof preco === "number") return preco;

    if (!preco) return 0;

    const limpo = String(preco)
        .replace("R$", "")
        .replace(/\s/g, "")
        .replace(/\./g, "")
        .replace(",", ".");

    const valor = parseFloat(limpo);

    return Number.isNaN(valor) ? 0 : valor;
}

// ========================================
// FORMATAR MOEDA
// ========================================

function formatarMoeda(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}

// ========================================
// RECUPERAR CARRINHO
// ========================================

function obterCarrinhoSalvo() {

    const sessao = JSON.parse(
        sessionStorage.getItem("login")
    );

    if (!sessao || sessao.logged !== 1) {
        return {
            chave: null,
            itens: []
        };
    }

    const email = sessao.email.trim().toLowerCase();

    const chave = "kaiser_carrinho_" + email;

    try {

        const dados = JSON.parse(
            localStorage.getItem(chave)
        ) || [];

        return {
            chave: chave,
            itens: Array.isArray(dados) ? dados : []
        };

    } catch (erro) {

        return {
            chave: chave,
            itens: []
        };

    }
}

// ========================================
// CARREGAR RESUMO DA COMPRA
// ========================================

function carregarResumo() {

    const { itens } = obterCarrinhoSalvo();

    if (itens.length === 0) {

        listaResumo.innerHTML =
            '<p class="pagamento-mutado">Seu carrinho está vazio.</p>';

        valorTotalEl.textContent = formatarMoeda(0);

        return;
    }

    let total = 0;

    listaResumo.innerHTML = itens.map((item) => {

        const nome = item.nome || item.titulo || "Produto";

        const qtd = Number(item.quantidade ?? item.qtd ?? 1) || 1;

        // Aceita tanto preco quanto preço
        const precoUnit = parsePreco(
            item.preco ?? item.preço ?? item.valor ?? 0
        );

        const subtotal = precoUnit * qtd;

        total += subtotal;

        return `
            <div class="item-resumo">
                <div>
                    <strong>${nome}</strong>
                    <small class="pagamento-mutado">
                        Qtd: ${qtd}
                    </small>
                </div>

                <span>${formatarMoeda(subtotal)}</span>
            </div>
        `;

    }).join("");

    valorTotalEl.textContent = formatarMoeda(total);
}

// ========================================
// FINALIZAR PAGAMENTO
// ========================================

if (formPagamento) {

    formPagamento.addEventListener("submit", (e) => {

        e.preventDefault();

        const { chave, itens } = obterCarrinhoSalvo();

        if (!usuarioLogado) {
            alert("Entre em uma conta para finalizar a compra!");
            window.location.href = "login.html";
            return;
        }

        if (carrinho.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }

        
        if (itens.length === 0) {

            alert("Não há itens no carrinho para finalizar.");

            return;
        }

        const metodo =
            document.querySelector('input[name="metodo"]:checked')?.value || "pix";

        if (metodo === "pix") {

            alert("Pedido confirmado! Código Pix gerado (simulação).");

        } else {

            alert("Pedido confirmado no cartão! Obrigado por comprar na KaiserTCG.");

        }

        // Limpa o carrinho
  if (!chave) {
      alert("Sessão inválida. Entre novamente.");
      window.location.href = "login.html";
      return;
  }

  localStorage.removeItem(chave);

      });
  }

// ========================================
// INICIALIZAÇÃO
// ========================================

carregarResumo();
