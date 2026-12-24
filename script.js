
const senha = document.getElementById("senha");
const togglePassword = document.getElementById("toggle-password");
const loginForm = document.getElementById("login-form");

// Mostrar ou esconder senha
togglePassword.addEventListener("click", () => {
    const senhaVisivel = senha.type === "text";

    senha.type = senhaVisivel ? "password" : "text";

    togglePassword.textContent = senhaVisivel
        ? "Mostrar"
        : "Ocultar";

    togglePassword.setAttribute(
        "aria-label",
        senhaVisivel ? "Mostrar senha" : "Ocultar senha"
    );
});

// Impedir envio enquanto não existe backend
loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    alert("Tela de login criada! A autenticação será implementada posteriormente.");
});
