// 1. Control del Menú Lateral
const btnMenu = document.getElementById('btn-menu');
const btnCerrar = document.getElementById('btn-cerrar');
const sidebar = document.getElementById('sidebar');
const enlacesMenu = document.querySelectorAll('.sidebar ul li a');

btnMenu.addEventListener('click', () => {
    sidebar.classList.add('activo');
});

btnCerrar.addEventListener('click', () => {
    sidebar.classList.remove('activo');
});

// Cerrar el menú automáticamente cuando se hace clic en un enlace
enlacesMenu.forEach(enlace => {
    enlace.addEventListener('click', () => {
        sidebar.classList.remove('activo');
    });
});

// 2. Lluvia de Tulipanes
function crearTulipanes() {
    const contenedor = document.getElementById('contenedor-tulipanes');
    const cantidadTulipanes = 15;

    for (let i = 0; i < cantidadTulipanes; i++) {
        let tulipan = document.createElement('div');
        tulipan.innerText = '🌷';
        tulipan.classList.add('tulipan');
        tulipan.style.left = Math.random() * 100 + 'vw';
        tulipan.style.animationDuration = (Math.random() * 6 + 6) + 's';
        tulipan.style.opacity = Math.random() * 0.4 + 0.1; 
        tulipan.style.fontSize = (Math.random() * 15 + 15) + 'px';
        contenedor.appendChild(tulipan);
    }
}
crearTulipanes();

// 3. Cuenta Regresiva de Aniversario (19 de Junio de 2026)
const fechaAniversario = new Date('2026-06-19T00:00:00').getTime();

const reloj = setInterval(() => {
    const ahora = new Date().getTime();
    const tiempoRestante = fechaAniversario - ahora;

    const divCuenta = document.getElementById('cuenta-regresiva');
    const divMensaje = document.getElementById('mensaje-aniversario');

    if (tiempoRestante < 0) {
        clearInterval(reloj);
        divCuenta.classList.add('oculto');
        divMensaje.classList.remove('oculto');
    } else {
        const dias = Math.floor(tiempoRestante / (1000 * 60 * 60 * 24));
        const horas = Math.floor((tiempoRestante % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((tiempoRestante % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((tiempoRestante % (1000 * 60)) / 1000);
        
        divCuenta.innerHTML = `<p style="color: #666; font-size: 16px;">
            Nuestro primer aniversario será en:<br><br>
            <strong>${dias} días, ${horas} hrs, ${minutos} min, y ${segundos} seg</strong>
        </p>`;
    }
}, 1000);

// 4. Voltear Tarjetas
function voltearCarta(elemento) {
    elemento.classList.toggle('volteada');
}