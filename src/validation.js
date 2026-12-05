const nom = document.querySelector("#nom");
const nom_scientifique = document.querySelector("#nom_scientifique");
const categorie = document.querySelector("#categorie");
const exposition = document.querySelector("#exposition");
const prix = document.querySelector("#prix");
const quantite = document.querySelector("#quantite");
const image = document.querySelector("#image");
const erreur_nom = document.querySelector("#erreur-nom");
const erreur_nom_scientifique = document.querySelector("#erreur-nom-scientifique");
const erreur_categorie = document.querySelector("#erreur-categorie");
const erreur_exposition = document.querySelector("#erreur-exposition");
const erreur_prix = document.querySelector("#erreur-prix");
const erreur_quantite = document.querySelector("#erreur-quantite");
const erreur_image = document.querySelector("#erreur-image");

export function validation(){
    let valide =true;
    const regex_nom = /^[\p{L} '-]{2,50}$/u;
    const regex_nom_scientifique = /^[\p{L} .-]{2,80}$/u;
    const regex_prix = /^\d+(\.\d{1,2})?$/;
    const regex_quantite = /^\d+$/;
    const regex_image = /^https?:\/\/\S+$/i;
    
    if(!regex_nom.test(nom.value.trim())){
        erreur_nom.classList.remove("hidden");
        erreur_nom.textContent = "Le nom doit contenir entre 2 et 50 caractères.";
        valide =false;
    }
    else{
        erreur_nom.classList.add("hidden");
    }
    if(nom_scientifique.value.trim() != "" && !regex_nom_scientifique.test(nom_scientifique.value.trim())){
        erreur_nom_scientifique.classList.remove("hidden");
        erreur_nom_scientifique.textContent = "Veuillez saisir un nom scientifique valide.";
        valide = false;
    }
    else{
        erreur_nom_scientifique.classList.add("hidden");
    }
    if(categorie.value.trim() == ""){
        erreur_categorie.classList.remove("hidden");
        erreur_categorie.textContent = "Veuillez sélectionner une catégorie.";
        valide =false;
    }
    else{
        erreur_categorie.classList.add("hidden");
    }
    if(exposition.value.trim() == ""){
        erreur_exposition.classList.remove("hidden");
        erreur_exposition.textContent = "Veuillez sélectionner une exposition.";
        valide =false;
    }
    else{
        erreur_exposition.classList.add("hidden");
    }
    if(!regex_prix.test(prix.value.trim()) || Number(prix.value.trim()) === 0){
        erreur_prix.classList.remove("hidden");
        erreur_prix.textContent = "Veuillez saisir un prix positif ou nul.";
        valide =false;
    }
    else{
        erreur_prix.classList.add("hidden");
    }
    if(!regex_quantite.test(quantite.value.trim())){
        erreur_quantite.classList.remove("hidden");
        erreur_quantite.textContent = "Veuillez saisir un nombre entier positif ou nul.";
        valide =false;
    }
    else{
        erreur_quantite.classList.add("hidden");
    }
    if(image.value.trim() != "" && !regex_image.test(image.value.trim())){
        erreur_image.classList.remove("hidden");
        erreur_image.textContent = "Veuillez saisir une URL valide.";
        valide =false;
    }
    else{
        erreur_image.classList.add("hidden");
    }
    return valide;
}
nom.addEventListener("input",()=>{
    const regex_nom = /^[\p{L} '-]{2,50}$/u;
    erreur_nom.classList.add("hidden");
    if(!regex_nom.test(nom.value.trim())){
        erreur_nom.classList.remove("hidden");
        erreur_nom.textContent = "Le nom doit contenir entre 2 et 50 caractères.";
    }
})
nom_scientifique.addEventListener("input",()=>{
    const regex_nom_scientifique = /^[\p{L} .-]{2,80}$/u;
    erreur_nom_scientifique.classList.add("hidden");
    if(nom_scientifique.value.trim() != "" && !regex_nom_scientifique.test(nom_scientifique.value.trim())){
        erreur_nom_scientifique.classList.remove("hidden");
        erreur_nom_scientifique.textContent = "Veuillez saisir un nom scientifique valide.";
    }
})
categorie.addEventListener("change",()=>{
    erreur_categorie.classList.add("hidden");
})
exposition.addEventListener("change",()=>{
    erreur_exposition.classList.add("hidden");
})
prix.addEventListener("input",()=>{
    erreur_prix.classList.add("hidden");
    const regex_prix = /^\d+(\.\d{1,2})?$/;
    if((!regex_prix.test(prix.value.trim()) || Number(prix.value.trim()) === 0)){
        erreur_prix.classList.remove("hidden");
        erreur_prix.textContent = "Veuillez saisir un prix positif ou nul.";
    }
})
quantite.addEventListener("input",()=>{
    const regex_quantite = /^\d+$/;
    erreur_quantite.classList.add("hidden");
    if(!regex_quantite.test(quantite.value.trim())){
        erreur_quantite.classList.remove("hidden");
        erreur_quantite.textContent = "Veuillez saisir un nombre entier positif ou nul.";
    }
})
image.addEventListener("input",()=>{
    const regex_image = /^https?:\/\/\S+$/i;
    erreur_image.classList.add("hidden");
    if(image.value.trim() != "" && !regex_image.test(image.value.trim())){
        erreur_image.classList.remove("hidden");
        erreur_image.textContent = "Veuillez saisir une URL valide.";
    }
})