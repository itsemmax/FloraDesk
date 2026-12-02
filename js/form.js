import {reset_mod_id} from "./cards.js"

const modal_plante = document.querySelector("#modal-plante");
const close_modal = document.querySelector("#close-modal");
const cancel_modal = document.querySelector("#cancel-modal");
const btn_ajouter = document.querySelector("#btn-ajouter");
const form_plante = document.querySelector("#form-plante");
const erreur_nom = document.querySelector("#erreur-nom");
const erreur_nom_scientifique = document.querySelector("#erreur-nom-scientifique");
const erreur_categorie = document.querySelector("#erreur-categorie");
const erreur_exposition = document.querySelector("#erreur-exposition");
const erreur_prix = document.querySelector("#erreur-prix");
const erreur_quantite = document.querySelector("#erreur-quantite");
const erreur_image = document.querySelector("#erreur-image");
const form_header = document.querySelector("#form_header");
const submit_btn = document.querySelector("#submit_btn");
const nom = document.querySelector("#nom");
const nom_scientifique = document.querySelector("#nom_scientifique");
const exposition = document.querySelector("#exposition");
const image = document.querySelector("#image");

function reset_validation(){
    nom.readOnly = false;
    nom_scientifique.readOnly = false;
    exposition.disabled = false;
    image.readOnly = false;
    erreur_nom.classList.add("hidden");
    erreur_nom_scientifique.classList.add("hidden");
    erreur_categorie.classList.add("hidden");
    erreur_exposition.classList.add("hidden");
    erreur_prix.classList.add("hidden");
    erreur_quantite.classList.add("hidden");
    erreur_image.classList.add("hidden");
}
btn_ajouter.addEventListener("click",()=>{
    reset_validation();
    form_plante.reset();
    modal_plante.showModal();
})
close_modal.addEventListener("click",()=>{
    reset_validation();
    reset_mod_id();
    form_header.textContent = "Ajouter une plante";
    submit_btn.textContent = "Ajouter la plante";
    modal_plante.close();
})
cancel_modal.addEventListener("click",()=>{
    reset_validation();
    reset_mod_id();
    form_header.textContent = "Ajouter une plante";
    submit_btn.textContent = "Ajouter la plante";
    modal_plante.close();
})