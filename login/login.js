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