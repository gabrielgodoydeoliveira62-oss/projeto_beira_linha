const nome = document.getElementById("nome");
let descriçao = document.getElementById("descriçao");
let lista_de_comidas = document.querySelector(".lista_de_comidas");

//Cria um aray
let comidas = [];
//selecionar um elemento
let link = document.querySelector("#link");
//Selecionar um elemento
let input_com_imagem = document.getElementById("input_com_imagem");
//Utilizar o codigo sm precisar escrever varias vazes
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
    const nova_comida = Comida (nome.value, descriçao.value, urlImagem, link.value);
    comidas.push(nova_comida);
    

    lista_de_comidas.innerHTML = "";
//Comando de repetiçao
    for (let i = 0; i < comidas.length; i++) {

        const div = document.createElement("div");
        div.innerHTML =
         `
        <p>${comidas[i].nome}</p>
        <p>${comidas[i].descriçao}</p>
         <a href="${comidas[i].link}"> Acesse o link </a>
         <img width = "100px" src = "${comidas[i].imagem}">
         <button onclick="RemoverElemento(${i})">
        `;
        lista_de_comidas.appendChild(div);
       
      
    }
}

//Utilizar o codigo sm precisar escrever varias vazes
function RemoverElemento(indice) {
    comidas.splice(indice, 1);
}


const Comida = (nome, descriçao, imagem, link) => ({
    nome,
    descriçao,
    imagem,
    link,
})


