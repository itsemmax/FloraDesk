const message_chargement = document.querySelector("#message-chargement");
const message_erreur = document.querySelector("#message-erreur");

export async function charger_plantes(){
    try{
    const response = await fetch("../data/plants.json");
    if (!response.ok){
        throw new Error("Impossible de charger les plantes");
    }
    const data = await response.json();
    return data.plants;
    }catch(error){
        throw error;
    }
}