export async function chercher_ville(ville){
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&language=fr&count=1&format=json`);
    if(!response.ok){
        throw new Error("Impossible de rechercher la ville.");
    }
    const data = await response.json();
    if (!data.results || data.results.length === 0){
        throw new Error("Ville introuvable.");
    }
    return data.results[0];
}

export async function charger_meteo(latitude,longitude){
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code`);
    if(!response.ok){
        throw new Error("Impossible de récupérer la météo.");
    }
    const data = await response.json();
    return data.current;
}