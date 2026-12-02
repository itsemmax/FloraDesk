import { plantes } from "../data/state.js";
import {afficher_plantes, plante_mod_id ,reset_mod_id} from "./cards.js";
import {validation} from "./validation.js";
import {recherche_filter} from "./filters.js";


const form_plante = document.querySelector("#form-plante");
const nom = document.querySelector("#nom");
const nom_scientifique = document.querySelector("#nom_scientifique");
const categorie = document.querySelector("#categorie");
const exposition = document.querySelector("#exposition");
const prix = document.querySelector("#prix");
const quantite = document.querySelector("#quantite");
const image = document.querySelector("#image");
const modal_plante = document.querySelector("#modal-plante");
const form_header = document.querySelector("#form_header");
const submit_btn = document.querySelector("#submit_btn");


form_plante.addEventListener("submit",(e)=>{
    e.preventDefault();
    if(!validation()){
        return;
    }
    if(plante_mod_id === null){
        let plante ={
            id: crypto.randomUUID(),
            name: nom.value.trim(),
            scientificName: nom_scientifique.value.trim() || "",
            category: categorie.value,
            exposition: exposition.value,
            quantity: Number(quantite.value),
            price: Number(prix.value),
            image: image.value || "./assets/images/image.png"
        }
        plantes.push(plante);
    }
    else{
        const plante = plantes.find(plante=>plante.id === plante_mod_id);
        plante.name = nom.value.trim();
        plante.scientificName = nom_scientifique.value.trim()|| "";
        plante.category = categorie.value;
        plante.exposition = exposition.value;
        plante.quantity = Number(quantite.value);
        plante.price = Number(prix.value);
        plante.image = image.value || "./assets/images/image.png";
    }
    localStorage.setItem("plantes",JSON.stringify(plantes));
    afficher_plantes(recherche_filter(plantes));
    reset_mod_id();
    form_header.textContent = "Ajouter une plante";
    submit_btn.textContent = "Ajouter la plante";
    form_plante.reset();
    modal_plante.close();
})
afficher_plantes(recherche_filter(plantes));