import { plantes } from "../data/state.js";
import {afficher_plantes} from "./cards.js"

const recherche = document.querySelector("#recherche");
const filtre_categorie = document.querySelector("#filtre-categorie");
const tri = document.querySelector("#tri");
const btn_reinitialiser = document.querySelector("#btn-reinitialiser");

function rechercher(plantes){
    const text = recherche.value.toLowerCase().trim();
    const lists = plantes.filter(list => {
        return (list.name.toLowerCase().includes(text) || (list.scientificName || "").toLowerCase().includes(text));
    })
    return lists;
}
function filter(plantes){
    const lists = plantes.filter(list=>{
        return(filtre_categorie.value === "" || list.category === filtre_categorie.value);
    })
    return lists;
}

function tri_fct(plantes){
    if(tri.value === "nom-asc"){
        return plantes.sort((a,b)=>a.name.localeCompare(b.name));
    }
    if(tri.value === "nom-desc"){
        return plantes.sort((a,b)=>b.name.localeCompare(a.name));
    }
    if(tri.value === "prix-asc"){
        return plantes.sort((a,b)=>a.price - b.price);
    }
    if(tri.value === "prix-desc"){
        return plantes.sort((a,b)=>b.price - a.price);
    }
    if(tri.value === "quantite-asc"){
        return plantes.sort((a,b)=>a.quantity - b.quantity);
    }
    if(tri.value === "quantite-desc"){
        return plantes.sort((a,b)=>b.quantity - a.quantity);
    }
    return plantes;
}

export function recherche_filter(plantes){
    let lists = [...plantes];
    lists = rechercher(lists);
    lists = filter(lists);
    lists = tri_fct(lists);
    return lists;
}

recherche.addEventListener("input",()=>{
    afficher_plantes(recherche_filter(plantes));
})

filtre_categorie.addEventListener("change",()=>{
    afficher_plantes(recherche_filter(plantes));
})
tri.addEventListener("change",()=>{
    afficher_plantes(recherche_filter(plantes));
})

btn_reinitialiser.addEventListener("click",()=>{
    recherche.value = "";
    filtre_categorie.value = "";
    tri.value = "";
    afficher_plantes(recherche_filter(plantes));
})