/*

# FRONT-END — consome nossa API local

Este script busca imagens de heróis
a partir da nossa API Node.js.
*/

// ==============================
// ELEMENTOS DO HTML
// ==============================

const heroImage = document.getElementById("heroImage");

const heroName = document.getElementById("heroName");

const randomBtn = document.getElementById("randomBtn");

const searchBtn = document.getElementById("searchBtn");

const heroInput = document.getElementById("heroInput");

const heroArea = document.querySelector(".hero-area");

// ==============================
// URL DA API
// ==============================

const API = "http://localhost:3000/api/marvel";

// ==============================
// FUNÇÃO PRINCIPAL
// ==============================

async function buscarHeroi(url){

heroArea.classList.add("loading");

try{

    const response = await fetch(url);

    const data = await response.json();

    console.log(data);

    // mostra imagem
    heroImage.src = data.imagem;

    // mostra grupo
    heroName.textContent = data.grupo;

}

catch(erro){

    console.error(erro);

    heroName.textContent =
    "⚠️ Servidor offline - rode : node server.js";

    heroImage.src = "";

}

finally{

    heroArea.classList.remove("loading");

}


}

// ==============================
// AÇÕES
// ==============================

// herói aleatório
function heroiAleatorio(){


buscarHeroi(`${API}/aleatorio`);


}

// buscar por grupo
function buscarGrupo(){


const grupo = heroInput.value.trim().toLowerCase();

if(!grupo){

    alert("Digite um grupo!");

    return;

}

buscarHeroi(`${API}/${grupo}`);


}

// ==============================
// EVENTOS
// ==============================

randomBtn.addEventListener("click", heroiAleatorio);

searchBtn.addEventListener("click", buscarGrupo);

heroImage.addEventListener("click", heroiAleatorio);

heroInput.addEventListener("keypress",(event)=>{


if(event.key === "Enter"){

    buscarGrupo();

}


});

// ==============================
// CARREGA AO ABRIR
// ==============================

heroiAleatorio();
