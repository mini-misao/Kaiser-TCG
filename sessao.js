
let sessao = JSON.parse(sessionStorage.getItem("login"));

if(sessao && sessao.logged === 1){

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    let usuario_atual = usuarios.find(function(u){
        return u.email == sessao.email;
    });

    if(usuario_atual){

        let botoes = document.getElementById("btn-contas");

        if(botoes){
            botoes.innerHTML = "";

            let btn_usuario = document.createElement("button");
            btn_usuario.textContent = usuario_atual.nome;

            botoes.appendChild(btn_usuario);
        }
    }
}

else if(sessao && sessao.logged === 2){

    let botoes = document.getElementById("btn-contas");

    if(botoes){
        botoes.innerHTML = "";

        let btn_adm = document.createElement("button");
        btn_adm.textContent = "Administrador";

        botoes.appendChild(btn_adm);
    }
}
