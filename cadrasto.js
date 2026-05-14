const nome = document.getElementById("nome");
let descriçao = document.getElementById("descriçao");
let lista_de_comidas = document.querySelector(".lista_de_comidas");

let comidas = [];



function cadastrar_comida() {
    nova_comida = comida(nome.value, descriçao.value);
    comidas.push(nova_comida);
    console.log(nova_comida);

    lista_de_comidas.innerHTML = "";
    // const comida = comidas.map = (function (comida) {
    //     const div = document.createElement("div");
    //     div.innerHTML =
    //         `
    //     <p>${comida[posiçao_array].nome}</p>
    //     <p>${comida[posiçao_array].descriçao}</p>
    //     `;
    //     lista_de_comidas.appendChild(div);
    // })

    for (let i = 0; i < comida.length; i++) {
        const nome = document.createElement("h3");
        const descriçao = document.createElement("p");

        nome.textContent = comida[i].nome;
        descriçao.textContent = comida[i].descriçao;

        lista_de_comidas.appendChild(nome)
        lista_de_comidas.appendChild(descriçao)
    }
}


const comida = (nome, descriçao) => ({
    nome,
    descriçao
})
