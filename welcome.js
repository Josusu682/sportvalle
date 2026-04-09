// Esperamos a que el DOM esté cargado por seguridad
document.addEventListener('DOMContentLoaded', function() {
    const boton = document.getElementById('btnSaludar');

    if (boton) {
        boton.addEventListener('click', function() {
            alert('¡Bienvenido al sistema del Club de Fútbol Sport Valle! ⚽');
        });
    }
});