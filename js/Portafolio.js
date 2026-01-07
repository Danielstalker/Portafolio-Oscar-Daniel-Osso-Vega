// ====== MENU RESPONSIVE ======
let menuVisible = false;

function mostrarOcultarMenu() {
    const nav = document.getElementById("nav");
    menuVisible = !menuVisible;
    nav.className = menuVisible ? "responsive" : "";
}

// Cerrar menú al hacer click en una opción
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', () => {
        const nav = document.getElementById("nav");
        nav.className = "";
        menuVisible = false;
    });
});

// ====== ANIMACIÓN DE SKILLS DINÁMICA ======
let skillsAnimadas = false;

function efectoHabilidades() {
    const skillsSection = document.getElementById("skills");
    if (!skillsSection) return;

    const habitacionHabilidades = skillsSection.getBoundingClientRect().top;
    const pantallaEstatica = window.innerHeight * 0.8; // Se activa al llegar al 80% de la pantalla

    if (habitacionHabilidades < pantallaEstatica && !skillsAnimadas) {
        const barras = document.querySelectorAll(".progreso");
        
        barras.forEach(barra => {
            const tipoSkill = barra.getAttribute("data-skill");
            if (tipoSkill) {
                barra.classList.add(tipoSkill);
            }
        });

        skillsAnimadas = true; // Solo se anima una vez
    }
}

// Detectar scroll para disparar la animación
window.onscroll = function() {
    efectoHabilidades();
};

// ====== SMOOTH SCROLL SEGURO ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});