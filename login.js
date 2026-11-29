const email = document.getElementById("email-login");
const senha = document.getElementById("senha-login");
const form_login = document.getElementById("form-login");

const adm_email = "adm@gmail.com"
const adm_senha = "admadm123"


let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

if(form_login){
    form_login.addEventListener("submit", function(event){
        event.preventDefault();
        if(email.value == adm_email){
            if(adm_senha == senha.value){
                alert("Acesso de administrador concedido")
                        sessionStorage.setItem("login", JSON.stringify({
                        logged: 2,
                        email: "adm@gmail.com"
                }));
                window.location.href = "perfil adm.html";
            }
        }else{
        let usuario_login = usuarios.find(function(u){
            return u.email.trim().toLowerCase() ===
                email.value.trim().toLowerCase();
        });

        // Verifica se o usuário existe
        if(!usuario_login){
            alert("Email ou senha incorretos");
            return;
        }

        // Verifica a senha
        if(senha.value != usuario_login.senha){
            alert("Email ou senha incorretos");
            return;
        }

        // Registra a sessão
        sessionStorage.setItem("login", JSON.stringify({
        logged: 1,
        email: usuario_login.email.trim().toLowerCase()
        }));

        alert("LOGIN REALIZADO");
        window.location.href = "perfil.html";
    }
    });
}
