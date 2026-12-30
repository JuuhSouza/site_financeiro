import { clienteSupabase } from "../conexao/supabase.js";

/* QUEM JÁ ESTÁ LOGADO NÃO FICA NO LOGIN */
const { data: sessao } = await clienteSupabase.auth.getUser();

if (sessao.user) {
    window.location.replace("../dashboard/dashboard.html");
} else {
    document.body.style.visibility = "visible";
}

/* SISTEMA DE LOGIN */
const formLogin = document.getElementById("formLogin");
const mensagem = document.getElementById("mensagem");

formLogin.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    mensagem.textContent = "Entrando...";

    const { error } = await clienteSupabase.auth.signInWithPassword({
        email: email,
        password: senha
    });

    if (error) {
        console.log(error.code, error.message);
        mensagem.textContent = "Não foi possível entrar. Confira e-mail e senha.";
        return;
    }

    window.location.replace("../dashboard/dashboard.html");
});

const formCadastro = document.getElementById("formCadastro");
const mensagemCadastro = document.getElementById("mensagemCadastro");

formCadastro.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    const nome = document.getElementById("cadastroNome").value.trim();
    const email = document.getElementById("cadastroEmail").value.trim();
    const senha = document.getElementById("cadastroSenha").value;

    if(nome === ""){
        alert("Nome não pode ter espaços em branco");
        return;
    }

    mensagemCadastro.textContent = "Cadastrando...";

    const { data, error } = await clienteSupabase.auth.signUp({
        email: email,
        password: senha,
        options: {
            data: {
                nome: nome,
                display_name: nome
            }
        }
    });
    if (error) {
        console.log(error.code, error.message);
        mensagemCadastro.textContent = "Não foi possível cadastrar. Confira os dados.";
        return;
    }
    if (data.session) {
        window.location.replace("../dashboard/dashboard.html");
    } else {
        mensagemCadastro.textContent = "Cadastro realizado com sucesso. Verifique seu e-mail para ativar a conta.";
    }
});

/* ANIMAÇÃO DOS CAMPOS */
const inputs = document.querySelectorAll(".input-field");

inputs.forEach(inp => {
    inp.addEventListener("focus", () => {
        inp.classList.add("active");
    });
    inp.addEventListener("blur", () => {
        if (inp.value != "") return;
        inp.classList.remove("active");
    });
});

const toggle_btn = document.querySelectorAll(".toggle");
const main = document.querySelector("main");

// ANIMAÇÃO login | cadastro
toggle_btn.forEach(btn => {
    btn.addEventListener("click", () => {
        main.classList.toggle("sign-up-mode");
    })
})

// ANIMAÇÃO CARROSSEL
const bullets = document.querySelectorAll(".bullets span");
const imagens = document.querySelectorAll(".imagem");

function moveSlider(){
    let index = this.dataset.value;

    let currentImage = document.querySelector(`.img-${index}`);
    imagens.forEach(img => img.classList.remove("show"));
    currentImage.classList.add("show");

    const textSlider = document.querySelector(".texto-grupo");
    textSlider.style.transform = `translateY(${-(index - 1) * 2.2}rem)`;


    bullets.forEach(bull => bull.classList.remove("ativo"));
    this.classList.add("ativo");
}

bullets.forEach(bullet => {
    bullet.addEventListener("click", moveSlider);
});
