import {afficher_plantes} from "./cards.js"

const recherche = document.querySelector("#recherche");
const filtre_categorie = document.querySelector("#filtre-categorie");
const tri = document.querySelector("#tri");
const btn_reinitialiser = document.querySelector("#btn-reinitialiser");

function rechercher(plantes){
    const text = recherche.value.toLowerCase().trim();
    const lists = plantes.filter(list => {
        return (list.name.toLowerCase().startsWith(text) || (list.scientificName || "").toLowerCase().startsWith(text));
    })
    return lists;
}
function filter(plantes){
    const lists = plantes.filter(list=>{
        return(filtre_categorie.value === "" || list.category === filtre_categorie.value);
    })
    return lists;
}


function recherche_filter(plantes){
    let lists = [...plantes];
    lists = rechercher(lists);
    lists = filter(lists);
    return lists;
}

recherche.addEventListener("input",()=>{
    const plantes = JSON.parse(localStorage.getItem("plantes"));
    afficher_plantes(recherche_filter(plantes));
})

filtre_categorie.addEventListener("change",()=>{
    const plantes = JSON.parse(localStorage.getItem("plantes"));
    afficher_plantes(recherche_filter(plantes));
})
tri.addEventListener("change",()=>{
    const plantes = JSON.parse(localStorage.getItem("plantes"));
    afficher_plantes(recherche_filter(plantes));
})