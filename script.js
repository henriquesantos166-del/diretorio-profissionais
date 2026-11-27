const nome = document.querySelector("#nome");
const username = document.querySelector("#usuario")
const email = document.querySelector("#email")
const telefone = document.querySelector("#telefone")
const site = document.querySelector("#site")
const botao = document.getElementById("btnConsultar");

botao.addEventListener("click", consultarProfissional);
async function consultarProfissional() {
    const mensagem = document.getElementById("mensagem");
    mensagem.textContent = "Consultando profissional..."; 
        const resposta = await fetch(
            "https://jsonplaceholder.typicode.com/users/1"
        );

        if (!resposta.ok) {
            throw new Error("Erro ao consultar a API.");
        }
        const profissional = await resposta.json();
        nome.textContent = profissional.name
        username.textContent = profissional.username
        email.textContent = profissional.username
        telefone.textContent = profissional.phone
        site.textContent = profissional.website




    }