const form_deck = document.getElementById("selecao-carta");
const cartas_disponiveis = document.getElementById("cartas-disponiveis");
const carta_selecionada = document.getElementById("carta-selecionada");

let decks = JSON.parse(localStorage.getItem("decks-cadastrados"));
let usuarioAtual = JSON.parse(localStorage.getItem("login"));
let cartas_loja = JSON.parse(localStorage.getItem("produtos"));

if(form_deck){
    form_deck.addEventListener("submit", funcition(separar){
        
    })
}


