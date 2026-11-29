const nome_usuario = document.getElementById("usnome");
const email = document.getElementById("usemail");
const senha = document.getElementById("senha");
const senha2 = document.getElementById("confirmar-senha");
const form_cadastrar = document.getElementById("form-cadastro");

let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

/*
nomeus = nome_usuario = usnome
emailus = email = usemail
senha1 = senha = senha
senhaconfir = senha2 = confirmar-senha

COMANDOS PARA TEXTAR NO CONSOLE DO NAVEGADOR:

EXCLUIR OS USUARIOS:
localStorage.setItem("usuarios", JSON.stringify([]));

EXIBE OS USUARIOS:
console.log(JSON.parse(localStorage.getItem("usuarios")) || []);
*/

if(form_cadastrar){
    form_cadastrar.addEventListener("submit", function(cadastrar){
        cadastrar.preventDefault();

        /* Atualiza os dados do localStorage */
        usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        if(senha2.value != senha.value){
            alert("As senhas são diferentes");
            return;
        }

        else if(usuarios.some(u => u.email == email.value || email.value == "adm@gmail.com")){
            alert("E-mail já cadastrado");
            return;
        }

        else{
            usuarios.push({
                nome: nome_usuario.value,
                email: email.value,
                senha: senha.value
            });

            localStorage.setItem("usuarios", JSON.stringify(usuarios));

            alert("Cadastro Concluido! Entre na pagina de login");
            window.location.href = "login.html";
        }
    });
}
