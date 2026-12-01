import {charger_plantes} from "./plants.js"
import {afficher_plantes} from "./cards.js"

const message_chargement = document.querySelector("#message-chargement");
const message_erreur = document.querySelector("#message-erreur");
const form_plante = document.querySelector("#form-plante");
const nom = document.querySelector("#nom");
const nom_scientifique = document.querySelector("#nom_scientifique");
const categorie = document.querySelector("#categorie");
const exposition = document.querySelector("#exposition");
const prix = document.querySelector("#prix");
const quantite = document.querySelector("#quantite");
const image = document.querySelector("#image");
const cancel_modal = document.querySelector("#cancel-modal");
const modal_plante = document.querySelector("#modal-plante");

let plantes = [];

if(!localStorage.getItem("plantes")) {
    afficher();
}else {
    plantes = JSON.parse(localStorage.getItem("plantes"));
    afficher_plantes(plantes);
}

async function afficher(){
    try{
        message_chargement.classList.remove("hidden");
        message_erreur.classList.add("hidden");
        const data =  await charger_plantes();
        plantes = data;
        afficher_plantes(plantes);
        localStorage.setItem("plantes",JSON.stringify(plantes));
    }catch(error){
        message_erreur.classList.remove("hidden");
        console.error("impossible de charger les plantes");
    }finally{
        message_chargement.classList.add("hidden");
    }
}
afficher_plantes(plantes);