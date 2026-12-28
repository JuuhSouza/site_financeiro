const inputs = document.querySelectorAll(".input-field");
const toggle_btn = document.querySelectorAll(".toggle");
const main = document.querySelector("main");

inputs.forEach(inp =>{
    inp.addEventListener("focus", () => {
        inp.classList.add("active");
    });
    inp.addEventListener("blur", () => {
        if(inp.value != "") return;
        inp.classList.remove("active");
    })
});

// ANIMAÇÃO login | cadastro
toggle_btn.forEach(btn => {
    btn.addEventListener("click", () => {
        main.classList.toggle("sign-up-mode");
    })
})


// CADASTRO
import { clienteSupabase } from "../conexao/supabase.js";

// /* QUEM JÁ ESTÁ LOGADO NÃO FICA NO LOGIN */
// const { data: sessao } = await clienteSupabase.auth.getUser();

// if (sessao.user) {
//     window.location.replace("../dashboard/dashboard.html");
// } else {
//     document.body.style.visibility = "visible";
// }

// const formCadastro = document.getElementById("formCadastro");
// const mensagem = document.getElementById("mensagem");

// formCadastro.addEventListener("submit", async (evento) => {
//     evento.preventDefault();

//     const nome = document.getElementById("nome").value.trim();
//     const email = document.getElementById("email").value.trim();
//     const senha = document.getElementById("senha").value;

//     // barra o nome feito só de espaços
//     if (nome === "") {
//         mensagem.textContent = "Digite seu nome.";
//         return;
//     }

//     mensagem.textContent = "Cadastrando...";

//     const { data, error } = await clienteSupabase.auth.signUp({
//         email: email,
//         password: senha,
//         options: { data: { nome: nome } }
//     });

//     if (error) {
//         console.log(error.code, error.message);
//         mensagem.textContent = "Não foi possível cadastrar.";
//         return;
//     }

//     if (data.session) {
//         mensagem.textContent = "Conta criada! Você já está conectado.";
//     } else {
//         mensagem.textContent = "Verifique seu e-mail para continuar.";
//     }
//     window.location.replace("../dashboard/dashboard.html");
// });