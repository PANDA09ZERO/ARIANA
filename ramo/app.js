// ===== CONFIGURACIÓN - ¡EDITA AQUÍ! =====
const config = {
    nombreChica: 'Ari',                                // "Dear [Nombre]"
    remitente: 'Cristian',                             // "Sincerely, [Nombre]"
    mensajePersonal: 'Estas flores crecen para ti porque me encantas. Y además, estas no se marchitarán, así que tendrás un poquito de mí por mucho tiempo ;) mua'
};

// ===== NOTA PERSONALIZADA =====
function llenarNota() {
    document.getElementById('para').textContent = config.nombreChica;
    document.getElementById('mensaje').textContent = config.mensajePersonal;
    document.getElementById('de').textContent = config.remitente;
}

// ===== TOAST =====
let toastTimer = null;
function mostrarToast(texto) {
    const toast = document.getElementById('toast');
    toast.textContent = texto;
    toast.classList.add('mostrar');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('mostrar'), 2200);
}

// ===== MÚSICA (suena automáticamente) =====
function toggleMusica() {
    const audio = document.getElementById('musica');
    const btn = document.getElementById('btnMusica');
    if (audio.paused) {
        audio.play().catch(() => mostrarToast('Toca la pantalla para activar el audio 🔊'));
        btn.textContent = '🎶';
    } else {
        audio.pause();
        btn.textContent = '🎵';
    }
}

function iniciarMusica() {
    const audio = document.getElementById('musica');
    const btn = document.getElementById('btnMusica');
    let sonando = false;

    const tocar = () => {
        audio.play().then(() => {
            sonando = true;
            btn.textContent = '🎶';
        }).catch(() => {});
    };

    // Intento de autoplay; si el navegador lo bloquea,
    // arranca con el primer toque en cualquier parte de la pantalla.
    tocar();

    const resume = () => {
        if (!sonando) tocar();
        document.removeEventListener('touchstart', resume);
        document.removeEventListener('click', resume);
        document.removeEventListener('keydown', resume);
    };
    document.addEventListener('touchstart', resume);
    document.addEventListener('click', resume);
    document.addEventListener('keydown', resume);

    document.getElementById('btnMusica').addEventListener('click', toggleMusica);
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function () {
    llenarNota();
    iniciarMusica();
});
