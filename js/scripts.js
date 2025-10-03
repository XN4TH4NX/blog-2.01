const menuToggle = document.getElementById("mobile-menu");
const navList = document.querySelector(".nav-list");

if(menuToggle){
    menuToggle.addEventListener("click", () => {
        navList.classList.toggle("active");
    });
}

document.querySelectorAll(".btn-secondary").forEach(boton => {
    boton.addEventListener("click", () => {
        const recetaDestino = boton.getAttribute("data-receta");
        if (recetaDestino) window.location.href = recetaDestino;
    });
});

const newsletterForm = document.querySelector(".newsletter-form");
if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        alert(`¡Gracias por suscribirte con ${emailInput.value}!`);
        emailInput.value = '';
    });
}

// Modo oscuro
const modoOscuroBtn = document.querySelectorAll(".modo-oscuro-btn");
modoOscuroBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        document.body.classList.toggle("modo-oscuro");
        if(document.body.classList.contains("modo-oscuro")){
            btn.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            btn.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
});
