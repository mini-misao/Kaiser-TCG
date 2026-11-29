const opcoesMetodo = document.querySelectorAll(".metodo-opcao");
const painelPix = document.getElementById("painel-pix");
const painelCartao = document.getElementById("painel-cartao");
const formPagamento = document.getElementById("form-pagamento");
const listaResumo = document.getElementById("lista-resumo");
const valorTotalEl = document.getElementById("valor-total");

const numCartaoInput = document.getElementById("num-cartao");
const validadeCartaoInput = document.getElementById("validade-cartao");
const cvvCartaoInput = document.getElementById("cvv-cartao");


opcoesMetodo.forEach((opcao) => {
  opcao.addEventListener("click", () => {
    opcoesMetodo.forEach((item) => item.classList.remove("ativo"));
    opcao.classList.add("ativo");

    const radio = opcao.querySelector('input[type="radio"]');
    if (radio) radio.checked = true;

    const metodo = opcao.dataset.metodo;
    painelPix.classList.toggle("oculto", metodo !== "pix");
    painelCartao.classList.toggle("oculto", metodo !== "cartao");
  });
});


if (validadeCartaoInput) {
  validadeCartaoInput.addEventListener("input", () => {
    const digitos = validadeCartaoInput.value.replace(/\D/g, "").slice(0, 4);
    validadeCartaoInput.value =
      digitos.length > 2 ? `${digitos.slice(0, 2)}/${digitos.slice(2)}` : digitos;
  });
}

if (cvvCartaoInput) {
  cvvCartaoInput.addEventListener("input", () => {
    cvvCartaoInput.value = cvvCartaoInput.value.replace(/\D/g, "").slice(0, 4);
  });
}

// Isso converte preço em texto pra numero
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

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });   
}

// Isso aq vai buscar o q ta salvo no carrinho com as seguintes possiveis chaves (se forem alterar, mudem o nome de alguma delas q esteje aq)
function obterCarrinhoSalvo() {
  const chavesPossiveis = ["carrinho", "kaiserTcgCarrinho", "carrinhoKaiserTCG", "kaiser_carrinho"];

  for (const chave of chavesPossiveis) {
    const bruto = localStorage.getItem(chave);
    if (!bruto) continue;

    try {
      const dados = JSON.parse(bruto);
      if (Array.isArray(dados)) {
        return { chave, itens: dados };
      }
    } catch (_) {
      // Isso aq ignora tudo caso o JSON nn seja válido
    }
  }

  return { chave: "carrinho", itens: [] };
}

function carregarResumo() {
  const { itens } = obterCarrinhoSalvo();

  if (itens.length === 0) {
    listaResumo.innerHTML =
      '<p class="pagamento-mutado">Seu carrinho está vazio.</p>';
    valorTotalEl.textContent = formatarMoeda(0);
    return;
  }

  let total = 0;

  listaResumo.innerHTML = itens
    .map((item) => {
      const nome = item.nome || item.titulo || "Carta";
      const qtd = Number(item.quantidade ?? item.qtd ?? 1) || 1;
      const precoUnit = parsePreco(item.preco ?? item.valor ?? 0);
      const subtotal = precoUnit * qtd;
      total += subtotal;

      return `
        <div class="item-resumo">
          <div>
            <strong>${nome}</strong>
            <small class="pagamento-mutado">Qtd: ${qtd}</small>
          </div>
          <span>${formatarMoeda(subtotal)}</span>
        </div>
      `;
    })
    .join("");

  valorTotalEl.textContent = formatarMoeda(total);
}

// Isso aq finaliza o pagamento
formPagamento.addEventListener("submit", (e) => {
  e.preventDefault();

  const { chave, itens } = obterCarrinhoSalvo();
  if (itens.length === 0) {
    alert("Não há itens no carrinho para finalizar.");
    return;
  }

  const metodo =
    document.querySelector('input[name="metodo"]:checked')?.value || "pix";

  if (metodo === "cartao") {
    const numeroLimpo = numCartaoInput.value.replace(/\D/g, "");
    const nomeCartao = document.getElementById("nome-cartao").value.trim();
    const validade = validadeCartaoInput.value.trim();
    const cvv = cvvCartaoInput.value.trim();

    if (numeroLimpo.length < 13 || !nomeCartao || validade.length < 5 || cvv.length < 3) {
      alert("Preencha os dados do cartão corretamente antes de confirmar.");
      return;
    }
  }

  if (metodo === "pix") {
    alert("Pedido confirmado! Código Pix gerado (simulação).");
  } else {
    alert("Pedido confirmado no cartão! Obrigado por comprar na KaiserTCG.");
  }

/* Isso aqui limpa o carrinho dps de confirmar */
  localStorage.removeItem(chave);
  localStorage.removeItem("carrinho");
  localStorage.removeItem("kaiserTcgCarrinho");

  window.location.href = "loja.html";
});

carregarResumo();