const form_cartas = document.getElementById("form-cartas");

const nome_carta = document.getElementById("nome-carta");
const classe_carta = document.getElementById("classe-carta");
const jogo_carta = document.getElementById("jogo-carta");
const preço_carta = document.getElementById("preço-carta");
const raridade_carta = document.getElementById("raridade-carta");
const quantidade_carta = document.getElementById("quantiade-carta");

let produtosLoja = JSON.parse(localStorage.getItem("produtos")) || [];

if(form_cartas){
    form_cartas.addEventListener("submit", function(add_carta){
        if(produtosLoja.some(produto => produto.nome === nome_carta.value)){
            alert("ERRO: carta ja existente")
        }else{
            produtosLoja.push({
                tipo: `carta`,
                nome: nome_carta.value,
                classe: classe_carta.value,
                jogo: jogo_carta.value,
                preço: preço_carta.value,
                raridade: raridade_carta.value,
                quantidade: quantidade_carta.value
            })
            localStorage.setItem("produtos", JSON.stringify(produtosLoja));
            alert("Carta cadastrada com sucesso");
        }

    })
}


const loja = document.getElementById("loja-geral");
if(loja){
    let produtosLoja = JSON.parse(localStorage.getItem("produtos")) || [];
    produtosLoja.forEach((produto, index) => {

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
});
}