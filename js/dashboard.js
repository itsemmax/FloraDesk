import { plantes ,ville_rech} from "../data/state.js";
import {chercher_ville, charger_meteo} from "./wheater.js";
import {afficher_stock_critique} from "./cards.js";

const ville = document.querySelector("#ville");
const total_references = document.querySelector("#total-references");
const total_stock = document.querySelector("#total-stock");
const valeur_stock = document.querySelector("#valeur-stock");
const temperature = document.querySelector("#temperature");
const description_meteo = document.querySelector("#description-meteo");
const vent = document.querySelector("#vent");
const precipitations = document.querySelector("#precipitations");
const conseil_meteo = document.querySelector("#conseil-meteo");
const message_chargement_meteo = document.querySelector("#message-chargement-meteo");
const erreur_meteo = document.querySelector("#erreur-meteo");
const meteo = document.querySelector("#meteo");
const icon_meteo = document.querySelector("#icon-meteo");


export function fill_kpis(plantes){
    total_references.textContent = plantes.filter(plante=> plante.quantity != 0).length;

    let total1 = plantes.reduce((total, plante) => {
        return total + plante.quantity;
    }, 0);
    total_stock.textContent = total1;

    let total2 = plantes.reduce((total, plante) => {
        return total + (plante.price * plante.quantity);
    }, 0);
    valeur_stock.textContent = `${total2} DH`;
}

function conseil_meteo_fct(data) {
    let conseils = [];

    const temperature = data.temperature_2m;
    const vent = data.wind_speed_10m;
    const pluie = data.precipitation;
    const code = data.weather_code;

    if (temperature >= 35) {
        conseils.push("Risque de stress thermique. Protégez les plantes sensibles du soleil direct et surveillez l'humidité du substrat.");
    }
    else if (temperature >= 28) {
        conseils.push("Privilégiez un arrosage matinal et utilisez un paillage pour limiter l'évaporation.");
    }
    else if (temperature <= 0) {
        conseils.push("Risque de gel. Protégez les végétaux fragiles à l'aide d'un voile d'hivernage.");
    }
    else if (temperature <= 5) {
        conseils.push("Températures basses. Placez les plantes sensibles au froid dans un espace abrité.");
    }

    if (vent >= 40) {
        conseils.push("Vent fort. Sécurisez les pots et les tuteurs, et protégez les plantes exposées.");
    }
    else if (vent >= 20) {
        conseils.push("Surveillez le dessèchement du substrat lié au vent.");
    }

    if (pluie > 0) {
        conseils.push("Adaptez l'irrigation aux précipitations et vérifiez le drainage des pots.");
    }

    if ([95, 96, 99].includes(code)) {
        conseils.push("Conditions orageuses. Évitez les interventions extérieures pendant l'orage.");
    }

    if (conseils.length === 0) {
        conseils.push("Conditions favorables à l'entretien des végétaux. Maintenez une irrigation adaptée aux besoins de chaque espèce.");
    }

    return conseils.join(" ");
}
function description_meteo_fct(code) {
    if (code === 0) {
        return "Ciel dégagé";
    }
    if (code === 1) {
        return "Principalement dégagé";
    }
    if (code === 2) {
        return "Partiellement nuageux";
    }
    if (code === 3) {
        return "Ciel couvert";
    }
    if ([45, 48].includes(code)) {
        return "Brouillard";
    }
    if ([51, 53, 55].includes(code)) {
        return "Bruine";
    }
    if ([56, 57].includes(code)) {
        return "Bruine verglaçante";
    }
    if ([61, 63, 65].includes(code)) {
        return "Pluie";
    }
    if ([66, 67].includes(code)) {
        return "Pluie verglaçante";
    }
    if ([71, 73, 75, 77].includes(code)) {
        return "Neige";
    }
    if ([80, 81, 82].includes(code)) {
        return "Averses de pluie";
    }
    if ([85, 86].includes(code)) {
        return "Averses de neige";
    }
    if ([95, 96, 99].includes(code)) {
        return "Orage";
    }
    return "Conditions inconnues";
}
function icon_meteo_fct(code) {
    if (code === 0) {
        return "fa-sun text-yellow-500";
    }
    if (code === 1) {
        return "fa-cloud-sun text-yellow-400";
    }
    if (code === 2) {
        return "fa-cloud-sun text-gray-400";
    }
    if (code === 3) {
        return "fa-cloud text-gray-500";
    }
    if ([45, 48].includes(code)) {
        return "fa-smog text-gray-400";
    }
    if ([51, 53, 55].includes(code)) {
        return "fa-cloud-sun-rain text-blue-400";
    }
    if ([56, 57].includes(code)) {
        return "fa-cloud-rain text-blue-300";
    }
    if ([61, 63, 65].includes(code)) {
        return "fa-cloud-rain text-blue-500";
    }
    if ([66, 67].includes(code)) {
        return "fa-cloud-showers-heavy text-blue-300";
    }
    if ([71, 73, 75, 77].includes(code)) {
        return "fa-snowflake text-sky-300";
    }
    if ([80, 81, 82].includes(code)) {
        return "fa-cloud-showers-heavy text-blue-600";
    }
    if ([85, 86].includes(code)) {
        return "fa-snowflake text-sky-400";
    }
    if (code === 95) {
        return "fa-cloud-bolt text-gray-600";
    }
    if ([96, 99].includes(code)) {
        return "fa-cloud-bolt text-gray-800";
    }
    return "fa-question text-gray-400";
}
async function afficher_meteo(ville){
    meteo.classList.add("hidden");
    message_chargement_meteo.classList.remove("hidden");
    erreur_meteo.classList.add("hidden");
    try{
        if (ville.trim() === "") {
            erreur_meteo.classList.add("hidden");
            throw new Error("Veuillez saisir une ville.");
        }
        const response = await chercher_ville(ville);
        const latitude =  response.latitude;
        const longitude =  response.longitude;
        const data = await charger_meteo(latitude,longitude);
        temperature.textContent = `${data.temperature_2m}°C`;
        vent.textContent = `${data.wind_speed_10m} km/h`;
        precipitations.textContent =`${data.precipitation} mm`;
        description_meteo.textContent = description_meteo_fct(data.weather_code);
        conseil_meteo.textContent = conseil_meteo_fct(data);
        icon_meteo.className = `fa-solid ${icon_meteo_fct(data.weather_code)} text-4xl`;
        meteo.classList.remove("hidden");
    }catch(error){
        erreur_meteo.textContent = error.message;
        erreur_meteo.classList.remove("hidden");
        meteo.classList.remove("hidden");
        temperature.textContent = `0 °C`;
        vent.textContent = `0 km/h`;
        precipitations.textContent =`0 mm`;
        description_meteo.textContent = "--" ;
        conseil_meteo.textContent = "--";
        icon_meteo.className = `fa-solid fa-question text-5xl`;
        console.error(error);
    }finally{
        message_chargement_meteo.classList.add("hidden");
    }
}
ville.addEventListener("change",async()=>{
    await afficher_meteo(ville.value);
})
fill_kpis(plantes);
afficher_stock_critique(plantes);
await afficher_meteo(ville.value);
