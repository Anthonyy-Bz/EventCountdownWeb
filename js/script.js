// Generador de marca de agua de fondo con múltiples frases
const containerFondo = document.getElementById('fondo-palabras');
if (containerFondo) {
    // Pon aquí todas las frases que quieras separadas por comillas y comas
    const frases = [
        "☆"
        
    ];
    
    let textoFondo = "";
    // Repetimos la lista de frases unas 100 veces para llenar toda la pantalla
    for (let i = 0; i < 100; i++) {
        // join(" • ") une las frases poniendo un puntito entre ellas
        textoFondo += frases.join(" • ") + " • ";
    }
    
    containerFondo.innerText = textoFondo; 
}

// Configuración del Temporizador
// En JS los meses van de 0 a 11
const targetDate = new Date(2028, 6, 16, 0, 0, 0).getTime();

const timerInterval = setInterval(() => {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
        clearInterval(timerInterval);
        document.getElementById('reloj').style.display = 'none';
        document.querySelector('.txt-faltan').innerText = "¡LLEGÓ EL DÍA!";
        document.getElementById('btn-revelar').style.display = 'inline-block';
        return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('dias').innerText = d < 10 ? '0'+d : d;
    document.getElementById('horas').innerText = h < 10 ? '0'+h : h;
    document.getElementById('minutos').innerText = m < 10 ? '0'+m : m;
    document.getElementById('segundos').innerText = s < 10 ? '0'+s : s;

}, 1000);

