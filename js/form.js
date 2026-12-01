const modal_plante = document.querySelector("#modal-plante");
const close_modal = document.querySelector("#close-modal");
const cancel_modal = document.querySelector("#cancel-modal");
const btn_ajouter = document.querySelector("#btn-ajouter");
const form_plante = document.querySelector("#form-plante");

btn_ajouter.addEventListener("click",()=>{
    form_plante.reset();
    modal_plante.showModal();
})
close_modal.addEventListener("click",()=>{
    modal_plante.close();
})
cancel_modal.addEventListener("click",()=>{
    modal_plante.close();
})