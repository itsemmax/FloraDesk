const nav_bar = document.querySelector("#nav-bar");
const btn_menu = document.querySelector("#btn-menu");

btn_menu.addEventListener("click", () => {
    nav_bar.classList.toggle("hidden");
});