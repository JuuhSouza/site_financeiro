const inputs = document.querySelectorAll(".input-field");

inputs.forEach(inp =>{
    inp.addEventListener("focus", () => {
        inp.classList.add("active");
    });
    inp.addEventListener("blur", () => {
        if(inp.value != "") return;
        inp.classList.remove("active");
    })
});

/* SISTEMA DE LOGIN */
import { clienteSupabase } from "./conexao/supabase.js";

const formLogin = document.getElementById("formLogin");

formLogin.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
});

const mensagem = document.getElementById("mensagem");

formLogin.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    mensagem.textContent = "Entrando...";

    const { data, error } = await clienteSupabase.auth.signInWithPassword({
        email: email,
        password: senha
    });

    if (error) {
        console.log(error.code, error.message);
        mensagem.textContent = "Não foi possível entrar. Confira e-mail e senha.";
        return;
    }

    mensagem.textContent = "Login feito: " + data.user.email;
});