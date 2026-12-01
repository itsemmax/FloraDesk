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

btn_ajouter.addEventListener("click",()=>{
    erreur_nom.classList.add("hidden");
    erreur_nom_scientifique.classList.add("hidden");
    erreur_categorie.classList.add("hidden");
    erreur_exposition.classList.add("hidden");
    erreur_prix.classList.add("hidden");
    erreur_quantite.classList.add("hidden");
    erreur_image.classList.add("hidden");
    form_plante.reset();
    modal_plante.showModal();
})
close_modal.addEventListener("click",()=>{
    modal_plante.close();
})
cancel_modal.addEventListener("click",()=>{
    modal_plante.close();
})