export async function charger_plantes(){
    try{
    const response = await fetch("../data/plants.json");
    const data = await response.json();
    return data.plants;
    }catch(error){
        throw error;
    }
}