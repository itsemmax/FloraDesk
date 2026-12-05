import { charger_plantes } from "../src/plants.js";

const message_chargement = document.querySelector("#message-chargement");
const message_erreur = document.querySelector("#message-erreur");
const ville = document.querySelector("#ville");

export let plantes = [];
export let ville_rech = null;
try{
    if(localStorage.getItem("plantes")) {
        plantes = JSON.parse(localStorage.getItem("plantes"));
    }
    else{
        message_chargement?.classList.remove("hidden");
        message_erreur?.classList.add("hidden");
        plantes = await charger_plantes();
        localStorage.setItem("plantes", JSON.stringify(plantes));

    }
}catch (error){
    message_erreur?.classList.remove("hidden");
    console.error(error);
}finally{
    message_chargement?.classList.add("hidden");
}