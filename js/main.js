import {charger_plantes} from "./plants.js"
import {afficher_plantes} from "./cards.js"

async function afficher(){
    try{
        const data =  await charger_plantes();
        afficher_plantes(data);
    }catch(error){
        console.error("impossible de charger les plantes");
    }
}
afficher();