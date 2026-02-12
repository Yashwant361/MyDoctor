// navbar.js

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        if (navLinks.className === "nav-links") {
            navLinks.className = "nav-links active";
        } else {
            navLinks.className = "nav-links";
        }
    });
}
