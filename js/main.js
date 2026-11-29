// Año actual en el footer
const year = document.getElementById('year');
year.textContent = new Date().getFullYear();


// Cierra el menú móvil al hacer clic en un enlace
const menu = document.getElementById('menu');
document.querySelectorAll('#menu .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (menu.classList.contains('show')) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});