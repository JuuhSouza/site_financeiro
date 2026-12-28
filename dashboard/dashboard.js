import { clienteSupabase } from "../conexao/supabase.js";

const LOGIN = "../login/index.html"; // use o caminho que funcionou no seu Sair

const { data } = await clienteSupabase.auth.getUser();

if (!data.user) {
    window.location.replace(LOGIN);
} else {
    document.getElementById("userName").textContent =
        data.user.user_metadata.nome || data.user.email;
    document.getElementById("userEmail").textContent = data.user.email;
    document.body.style.visibility = "visible"; // só aparece para quem está logado
}

document.getElementById("botaoSair").addEventListener("click", async () => {
    await clienteSupabase.auth.signOut();
    window.location.replace(LOGIN);
});