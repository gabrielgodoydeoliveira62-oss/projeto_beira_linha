const nome = document.getElementById("nome");
let descriçao = document.getElementById("descriçao");
let lista_de_comidas = document.querySelector(".lista_de_comidas");
let texto_pesquisar = document.getElementById("texto_pesquisar")
//selecionar um elemento
let link = document.querySelector("#link");
//Selecionar um elemento
let input_com_imagem = document.getElementById("input_com_imagem");
//Utilizar o codigo sm precisar escrever varias vazes

//Cria um aray
let comidas = [];

texto_pesquisar.addEventListener("input", function () {
    ListaComFiltro();
});

limpar_filtro.addEventListener("click", function () {
    ListaSemFiltro();
});

function VerificarCampos(comida) {
    if (comida.nome != "" && comida.descriçao != "" && comida.link !== "") {
        return true;
    }

    return falso;
}

function PegarURLImagem() {
    //Verdadeiro 
    if (input_com_imagem.files.length === 0) {
        return "";
    }
    return URL.createObjectURL(input_com_imagem.files[0]);
}

//Utilizar o codigo sm precisar escrever varias vazes
function cadastrar_comida() {
    const urlImagem = PegarURLImagem();
    const nova_comida = Comida(nome.value, descriçao.value, urlImagem, link.value);
    ListaSemFiltro()
    if (VerificarCampos(nova_comida)) {
        comidas.push(nova_comida);
        ListaSemFiltro();
    }
    else {
        alert("Preencha todos os campos obrigatórios!");
    }
}

//Utilizar o codigo sm precisar escrever varias vazes
function RemoverElemento(indice) {
    comidas.splice(indice, 1);
    //Código alterado aqui
    lista_de_comidas.innerHTML = "";
    //Comando de repetiçao
    ListaSemFiltro();
}


const Comida = (nome, descriçao, imagem, link) => ({
    nome,
    descriçao,
    imagem,
    link,
})

function ListaSemFiltro() {
    lista_de_comidas.innerHTML59 = "";
    //Comando de repetiçao
    for (let i = 0; i < comidas.length; i++) {

        const div = document.createElement("div");
        div.innerHTML =
            `
        <p>${comidas[i].nome}</p>
        <p>${comidas[i].descriçao}</p>
         <a href="${comidas[i].link}"> Acesse o link </a>
         <img width = "100px" src = "${comidas[i].imagem}">
         <button onclick="RemoverElemento(${i})"> Remover </button>
         `

        lista_de_comidas.appendChild(div);

    }

}

function ListaComFiltro() {
    lista_de_comidas.innerHTML = "";
    //Comando de repetiçao
    for (let i = 0; i < comidas.length; i++) {
        if (comidas[i].nome === texto_pesquisar.value) {
            const div = document.createElement("div");
            div.classList.add("card_comida");
            div.innerHTML = `
        <p>${comidas[i].nome}</p>
        <p>${comidas[i].descriçao}</p>
         <a href="${comidas[i].link}"> Acesse o link </a>
         <img width = "100px" src = "${comidas[i].imagem}">
         ${/* 🔴 Código alterado aqui */ ""}
         <button onclick="RemoverElemento(${i})"> Remover elemento </button>
        `;
            lista_de_comidas.appendChild(div);
        }
    }
}





