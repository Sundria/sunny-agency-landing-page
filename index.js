document.getElementById("menu-mobile").addEventListener("click", (e) => {
    e.preventDefault();
    var menu = document.querySelector(".modal-mobile")
    if (menu) {
        menu.classList.toggle("active")
    }
})