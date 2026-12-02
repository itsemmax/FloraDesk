import { plantes } from "../data/state.js";

const total_references = document.querySelector("#total-references");
const total_stock = document.querySelector("#total-stock");
const valeur_stock = document.querySelector("#valeur-stock");


function fill_kpis(plantes){
    if (!total_references || !total_stock || !valeur_stock) {
        return;
    }

    total_references.textContent = plantes.length;

    let total1 = plantes.reduce((total, plante) => {
        return total + plante.quantity;
    }, 0);
    total_stock.textContent = total1;

    let total2 = plantes.reduce((total, plante) => {
        return total + (plante.price * plante.quantity);
    }, 0);
    valeur_stock.textContent = `${total2} DH`;
}
fill_kpis(plantes);