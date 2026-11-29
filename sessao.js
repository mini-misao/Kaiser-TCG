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

            let btn_usuario = document.createElement("a");
            btn_usuario.textContent = usuario_atual.nome;
            btn_usuario.classList.add("btn-painel");
            btn_usuario.href = "perfil.html";
            botoes.appendChild(btn_usuario);
        }
    }
}

else if(sessao && sessao.logged === 2){

    let botoes = document.getElementById("btn-contas");

    if(botoes){
        botoes.innerHTML = "";

        let btn_adm = document.createElement("a");
        btn_adm.textContent = "Administrador";
        btn_adm.classList.add("btn-painel")
        btn_adm.href = "perfil adm.html";

        botoes.appendChild(btn_adm);
    }
}

const sair = document.getElementById("form-sair");

if(sair){
    sair.addEventListener("submit", function(encerrar){
        encerrar.preventDefault();
        sessionStorage.setItem("login", JSON.stringify({
            logged:0,
            email: ""
        }));
        alert("Sessão encerrada")
        window.location.href = "index.html";
    })
}

const perfil = document.getElementById("perfil-usuario")

if (perfil) {
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    let usuario_atual = usuarios.find(u => u.email === sessao.email);

    if (usuario_atual) {
        let nome = document.createElement("h1");
        let titulo = document.getElementById("perfil-usuario");

        nome.textContent = `Bem-vindo! ${usuario_atual.nome}`;
        titulo.appendChild(nome);
    }
}
