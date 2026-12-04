import { plantes } from "../data/state.js";

const liste_plantes = document.querySelector("#liste-plantes");
const nombre_plantes = document.querySelector("#nombre-plantes");
const etat_vide = document.querySelector("#etat-vide");
const modal_plante = document.querySelector("#modal-plante");
const nom = document.querySelector("#nom");
const nom_scientifique = document.querySelector("#nom_scientifique");
const categorie = document.querySelector("#categorie");
const exposition = document.querySelector("#exposition");
const prix = document.querySelector("#prix");
const quantite = document.querySelector("#quantite");
const image = document.querySelector("#image");
const submit_btn = document.querySelector("#submit_btn");
const form_header = document.querySelector("#form_header");
const nombre_stock_critique = document.querySelector("#nombre-stock-critique");
const liste_stock_critique = document.querySelector("#liste-stock-critique");
const table_stock_critique = document.querySelector("#table-stock-critique");
const etat_vide_stock_critique = document.querySelector("#etat-vide-stock-critique");

export let plante_mod_id = null;

export function reset_mod_id(){
    plante_mod_id = null;
}

export function afficher_plantes(lists) {
    liste_plantes.innerHTML = "";
    nombre_plantes.textContent = `${lists.length} plantes affichées`;

    if (lists.length === 0) {
        etat_vide.classList.remove("hidden");
        return;
    }

    etat_vide.classList.add("hidden");

    lists.forEach((plante) => {
        let article = document.createElement("article");
        article.className = "bg-white rounded-xl";

        let img = document.createElement("img");
        img.src = plante.image || "./assets/images/image.png";
        img.alt = plante.name;
        img.className = "w-full h-60 object-cover";

        let div1 = document.createElement("div");
        div1.className = "p-5";

        let div2 = document.createElement("div");
        div2.className = "flex flex-wrap items-center justify-between gap-2";

        let span1 = document.createElement("span");
        span1.className = "bg-[#C4D7C5] text-[#244D3D] text-xs rounded-full px-3 py-1";
        span1.textContent = plante.category;

        div2.append(span1);

        if (plante.quantity <= 5) {
            let span2 = document.createElement("span");
            span2.className = "bg-red-100 text-red-700 text-xs rounded-full px-3 py-1";
            span2.textContent = "Stock critique";
            div2.append(span2);
        }

        let h2 = document.createElement("h2");
        h2.className = "text-xl font-bold mt-3 text-[#244D3D]";
        h2.textContent = plante.name;

        let p1 = document.createElement("p");
        p1.className = "text-[#487B65]  text-sm mt-1";
        p1.textContent = plante.scientificName || "Non renseigné";

        let p2 = document.createElement("p");
        p2.className = "text-[#487B65] text-sm mt-3";

        let i1 = document.createElement("i");

        if (plante.exposition === "Plein soleil") {
            i1.className = "fa-solid fa-sun mr-2";
        } else if (plante.exposition === "Mi-ombre") {
            i1.className = "fa-solid fa-cloud-sun mr-2";
        } else {
            i1.className = "fa-solid fa-cloud mr-2";
        }

        p2.append(i1, plante.exposition);

        let div3 = document.createElement("div");
        div3.className = "flex items-center justify-between border-t border-[#C4D7C5] mt-4 pt-4";

        let p3 = document.createElement("p");
        p3.className = "text-[#244D3D] text-2xl font-bold";
        p3.textContent = `${plante.price} DH`;

        let p4 = document.createElement("p");
        p4.className = "text-[#487B65] text-sm";
        if (plante.quantity <= 5) {
            p4.className = "text-red-600 text-sm font-semibold";
        }
        p4.textContent = `Stock : ${plante.quantity}`;

        div3.append(p3, p4);

        let div4 = document.createElement("div");
        div4.className = "flex gap-3 mt-5";

        let button1 = document.createElement("button");
        button1.type = "button";
        button1.className = "flex-1 text-center bg-[#C4D7C5] text-[#244D3D] rounded-lg py-2 hover:bg-[#E5D6BE] cursor-pointer";
        let i2 = document.createElement("i");
        i2.className = "fa-solid fa-pen mr-2";
        button1.append(i2, "Modifier");
        button1.addEventListener("click",()=>{
            nom.value = plante.name;
            nom_scientifique.value = plante.scientificName || "";
            categorie.value = plante.category;
            exposition.value = plante.exposition;
            quantite.value = Number(plante.quantity);
            prix.value = Number(plante.price);
            if(plante.image === "./assets/images/image.png") {
                image.value = "";
            }else{
                image.value = plante.image || "";
            }
        
            plante_mod_id = plante.id;
            form_header.textContent = "Modifier une plante";
            submit_btn.textContent = "modifier la plante";
            nom.readOnly = true;
            nom_scientifique.readOnly = true;
            exposition.disabled = true;
            image.readOnly = true;
            modal_plante.showModal();
        })
        let button2 = document.createElement("button");
        button2.type = "button";
        button2.className = "btn-supprimer bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-200 cursor-pointer";
        let i3 = document.createElement("i");
        i3.className = "fa-solid fa-trash";
        button2.append(i3);
        button2.addEventListener("click", async () => {
            const confirmation = await Swal.fire({
                title: "Supprimer cette plante ?",
                text: "Cette action est irréversible.",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#dc2626",
                cancelButtonColor: "#6b7280",
                confirmButtonText: "Supprimer",
                cancelButtonText: "Annuler"
            });

            if (!confirmation.isConfirmed) {
                return;
            }

            const index = plantes.findIndex(list => list.id === plante.id);

            if (index === -1) {
                return;
            }

            plantes.splice(index, 1);
            localStorage.setItem("plantes", JSON.stringify(plantes));

            const nouvelles_lists = lists.filter(list => list.id !== plante.id);
            afficher_plantes(nouvelles_lists);

            Swal.fire({
                title: "Plante supprimée !",
                text: "La plante a été supprimée avec succès.",
                icon: "success",
                confirmButtonColor: "#15803d"
            });
        });
        // button2.addEventListener("click",()=>{
        //     const confirmation = confirm("Êtes-vous sûr de vouloir supprimer cette plante ?");
        //     if(!confirmation){
        //         return;
        //     }
        //     const index = plantes.findIndex(list => list.id === plante.id);
        //     plantes.splice(index,1);
        //     localStorage.setItem("plantes",JSON.stringify(plantes));
            
        //     const nouvelles_lists = lists.filter(list => list.id !== plante.id);
        //     afficher_plantes(nouvelles_lists);
        // })
        div4.append(button1, button2);
        div1.append(div2, h2, p1, p2, div3, div4);
        article.append(img, div1);
        liste_plantes.append(article);
    });
}
export function afficher_stock_critique(plantes){

    const plantes_critiques = plantes.filter(plante => plante.quantity <= 5);

    liste_stock_critique.textContent = "";
    nombre_stock_critique.textContent = `${plantes_critiques.length} références`;
    if (plantes_critiques.length === 0) {
        table_stock_critique.classList.add("hidden");
        etat_vide_stock_critique.classList.remove("hidden");
        return;
    }
    table_stock_critique.classList.remove("hidden");
    etat_vide_stock_critique.classList.add("hidden");

    plantes_critiques.forEach(plante => {

        const tr = document.createElement("tr");
        tr.className = "p-2";

        const td1 = document.createElement("td");
        td1.className = "p-3 font-semibold";
        td1.textContent = plante.name;

        const td2 = document.createElement("td");
        td2.className = "p-3 text-[#487B65]";
        td2.textContent = plante.category;

        const td3 = document.createElement("td");
        td3.className = "p-3 text-red-600 font-semibold";
        td3.textContent = plante.quantity;

        const td4 = document.createElement("td");
        td4.className = "p-3";

        const span = document.createElement("span");
        span.className = "bg-red-100 text-red-600 rounded-full px-3 py-1 text-xs";

        if(plante.quantity === 0) {
            span.textContent = "Rupture de stock";
        }else{
            span.textContent = "Stock critique";
        }
        td4.append(span);
        tr.append(td1, td2, td3, td4);
        liste_stock_critique.append(tr);
    });
}