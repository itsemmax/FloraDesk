import {charger_plantes} from "./plants.js"
import {afficher_plantes} from "./cards.js"
import {validation} from "./validation.js"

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
const modal_plante = document.querySelector("#modal-plante");

let plantes = [];

if(!localStorage.getItem("plantes")) {
    afficher();
}else {
    plantes = JSON.parse(localStorage.getItem("plantes"));
    afficher_plantes(plantes);
}

export async function afficher(){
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
form_plante.addEventListener("submit",(e)=>{
    e.preventDefault();
    if(!validation()){
        return;
    }
    let plante ={
        id: crypto.randomUUID(),
        name: nom.value.trim(),
        scientificName: nom_scientifique.value.trim(),
        category: categorie.value,
        exposition: exposition.value,
        quantity: Number(quantite.value),
        price: Number(prix.value),
        image: image.value || "./assets/images/image.png"
    }
    plantes.push(plante);
    localStorage.setItem("plantes",JSON.stringify(plantes));
    afficher_plantes(plantes);
    form_plante.reset();
    modal_plante.close();
})