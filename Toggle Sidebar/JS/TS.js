document.addEventListener("DOMContentLoaded", () => {
    const menu = document.querySelector(".menu");
    const menuBtn = document.getElementById("menuBtn");

    menuBtn.addEventListener("click", () => {
        menu.classList.toggle("open");
    });
});
