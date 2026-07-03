document.addEventListener("DOMContentLoaded", function() {
    const urlParams = new URLSearchParams(window.location.search);
    let nivelDetectado = urlParams.get('nivel') || 'introduccion';

    if (nivelDetectado === 'primeros-pasos') {
        nivelDetectado = 'introduccion';
    }

    if (nivelDetectado === 'intermedio') {
        nivelDetectado = 'intensivo';
    }

    generarAbecedarioInteractivo();
    crearZonaJuegosPrimerosPasos();
    cargarVideoCurso(nivelDetectado);
    activarModuloCursos(nivelDetectado);
});

/* =========================
   ABECEDARIO INTERACTIVO
========================= */

function generarAbecedarioInteractivo() {
    const contenedorGrid = document.getElementById('box-letras-dinamicas');

    if (!contenedorGrid) return;

    const letrasData = [
        { l: "A", n: "a", v: true, p: "a" },
        { l: "B", n: "be", v: false, p: "b" },
        { l: "C", n: "ce", v: false, p: "c" },
        { l: "D", n: "de", v: false, p: "d" },
        { l: "E", n: "e", v: true, p: "e" },
        { l: "F", n: "efe", v: false, p: "f" },
        { l: "G", n: "ge", v: false, p: "g" },
        { l: "H", n: "ache", v: false, p: "h" },
        { l: "I", n: "i", v: true, p: "i" },
        { l: "J", n: "jota", v: false, p: "jota" },
        { l: "K", n: "ka", v: false, p: "k" },
        { l: "L", n: "ele", v: false, p: "l" },
        { l: "M", n: "eme", v: false, p: "m" },
        { l: "N", n: "ene", v: false, p: "n" },
        { l: "Ñ", n: "eñe", v: false, ene: true, p: "enye" },
        { l: "O", n: "o", v: true, p: "o" },
        { l: "P", n: "pe", v: false, p: "p" },
        { l: "Q", n: "cu", v: false, p: "q" },
        { l: "R", n: "erre", v: false, p: "r" },
        { l: "S", n: "ese", v: false, p: "s" },
        { l: "T", n: "te", v: false, p: "t" },
        { l: "U", n: "u", v: true, p: "u" },
        { l: "V", n: "ve", v: false, p: "v" },
        { l: "W", n: "doble ve", v: false, p: "w" },
        { l: "X", n: "equis", v: false, p: "x" },
        { l: "Y", n: "ye", v: false, p: "y" },
        { l: "Z", n: "zeta", v: false, p: "z" }
    ];

    contenedorGrid.innerHTML = letrasData.map(item => `
        <button class="letra-btn ${item.v ? 'es-vocal' : (item.ene ? 'es-ene' : '')}" onclick="reproducirSonidoLetra('${item.p}')">
            <span class="letra-principal">${item.l}</span>
            <span class="letra-pronunciacion">${item.n}</span>
            <span style="font-size: 0.75rem; margin-top: 5px;">🔊 Escuchar</span>
        </button>
    `).join('');
}

/* =========================
   CAMBIO DE MÓDULOS
========================= */

function activarModuloCursos(nivel) {
    document.querySelectorAll('.panel-contenido').forEach(panel => {
        panel.style.display = 'none';
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    const panel = document.getElementById(`panel-${nivel}`);
    const boton = document.getElementById(`btn-${nivel}`);

    if (panel) {
        panel.style.display = 'block';
    } else {
        const panelIntroduccion = document.getElementById('panel-introduccion');

        if (panelIntroduccion) {
            panelIntroduccion.style.display = 'block';
        }
    }

    if (boton) {
        boton.classList.add('active');
    }
}

document.addEventListener("click", function(event) {
    const boton = event.target.closest(".tab-btn");

    if (!boton) return;

    const nivel = boton.getAttribute("data-nivel");

    if (nivel) {
        activarModuloCursos(nivel);
        cargarVideoCurso(nivel);
    }
});

/* =========================
   VIDEO DEL CURSO
========================= */

function cargarVideoCurso(nivel) {
    const videoContainer = document.querySelector('.video-responsive-container');

    if (!videoContainer) return;

    let videoUrl = "https://www.youtube.com/embed/S9V9X66v0wU";

    if (typeof bibliotecaCursos !== "undefined" && bibliotecaCursos[nivel] && bibliotecaCursos[nivel].videoUrl) {
        videoUrl = bibliotecaCursos[nivel].videoUrl;
    }

    videoContainer.innerHTML = `
        <iframe 
            src="${videoUrl}?rel=0"
            title="Clase de Español"
            style="width: 100%; height: 380px; border-radius: 12px; border: none;"
            allowfullscreen>
        </iframe>
    `;
}

/* =========================
   SONIDO Y PRONUNCIACIÓN
========================= */

let audioActual = null;

const pronunciacionLetras = {
    a: "a",
    b: "be",
    c: "ce",
    d: "de",
    e: "e",
    f: "efe",
    g: "ge",
    h: "ache",
    i: "i",
    jota: "jota",
    k: "ka",
    l: "ele",
    m: "eme",
    n: "ene",
    enye: "eñe",
    o: "o",
    p: "pe",
    q: "cu",
    r: "erre",
    s: "ese",
    t: "te",
    u: "u",
    v: "ve",
    w: "doble ve",
    x: "equis",
    y: "ye",
    z: "zeta"
};

function reproducirSonidoLetra(nombreArchivo) {
    if (audioActual) audioActual.pause();

    const rutaAudio = `audio/${nombreArchivo}.mp3`;
    audioActual = new Audio(rutaAudio);

    audioActual.play().catch(() => {
        const textoLetra = pronunciacionLetras[nombreArchivo] || nombreArchivo;
        reproducirTexto(textoLetra);
        console.warn("Audio no encontrado, usando voz automática:", rutaAudio);
    });
}

function reproducirTexto(texto) {
    window.speechSynthesis.cancel();

    const locucion = new SpeechSynthesisUtterance(texto);
    locucion.lang = 'es-ES';
    locucion.rate = 0.85;

    window.speechSynthesis.speak(locucion);
}

function voltearYHablar(tarjetaElemento, textoEs, textoFr) {
    window.speechSynthesis.cancel();

    const yaEstaVolteada = tarjetaElemento.classList.contains('flipped');

    const textoALeer = !yaEstaVolteada ? textoEs : textoFr;
    const idiomaALeer = !yaEstaVolteada ? 'es-ES' : 'fr-FR';

    tarjetaElemento.classList.toggle('flipped');

    const locucion = new SpeechSynthesisUtterance(textoALeer);
    locucion.lang = idiomaALeer;
    locucion.rate = 0.85;

    window.speechSynthesis.speak(locucion);
}

/* =========================
   JUEGOS PRIMEROS PASOS
========================= */

const palabrasPrimerosPasos = [
    { es: "Hola", fr: "Bonjour", emoji: "👋" },
    { es: "Gracias", fr: "Merci", emoji: "🙏" },
    { es: "Casa", fr: "Maison", emoji: "🏠" },
    { es: "Perro", fr: "Chien", emoji: "🐶" },
    { es: "Gato", fr: "Chat", emoji: "🐱" },
    { es: "Sol", fr: "Soleil", emoji: "☀️" },
    { es: "Agua", fr: "Eau", emoji: "💧" },
    { es: "Libro", fr: "Livre", emoji: "📘" }
];

let primeraTarjetaMemoria = null;
let segundaTarjetaMemoria = null;
let bloqueoMemoria = false;
let parejasEncontradas = 0;

let palabraActualUnir = null;
let preguntaActualTest = 0;
let puntosTest = 0;

function crearZonaJuegosPrimerosPasos() {
    const panelIntroduccion = document.getElementById('panel-introduccion');

    if (!panelIntroduccion) return;

    if (document.getElementById('zona-juegos-primeros-pasos')) return;

    insertarEstilosJuegosPrimerosPasos();

    panelIntroduccion.insertAdjacentHTML('beforeend', `
        <section id="zona-juegos-primeros-pasos" class="zona-juegos-primeros">
            <h2>🎮 Aprende jugando</h2>
            <p class="texto-intro-juegos">
                Practica tus primeras palabras en español con sonido, memoria y ejercicios sencillos.
            </p>

            <div class="bloque-juego">
                <h3>🔊 Escucha y repite</h3>
                <p>Haz clic en una palabra para escuchar su pronunciación.</p>

                <div class="grid-palabras-sonido">
                    ${palabrasPrimerosPasos.map(palabra => `
                        <button class="palabra-sonido" onclick="reproducirTexto('${palabra.es}')">
                            <span class="emoji-palabra">${palabra.emoji}</span>
                            <strong>${palabra.es}</strong>
                            <small>${palabra.fr}</small>
                            <span>🔊</span>
                        </button>
                    `).join('')}
                </div>
            </div>

            <div class="bloque-juego">
                <h3>🧠 Juego de memoria</h3>
                <p>Encuentra la pareja correcta: palabra + imagen.</p>

                <div id="juego-memoria" class="juego-memoria"></div>

                <p id="feedback-memoria" class="feedback-juego"></p>

                <button class="btn-juego" onclick="iniciarJuegoMemoria()">
                    Reiniciar memoria
                </button>
            </div>

            <div class="bloque-juego">
                <h3>🔗 Une palabra e imagen</h3>
                <p>Elige la palabra correcta para la imagen.</p>

                <div id="juego-unir" class="juego-unir"></div>

                <p id="feedback-unir" class="feedback-juego"></p>
            </div>

            <div class="bloque-juego">
                <h3>✅ Mini test</h3>
                <p>Responde preguntas muy fáciles de Primeros Pasos.</p>

                <div id="mini-test-primeros" class="mini-test-primeros"></div>

                <p id="feedback-test-primeros" class="feedback-juego"></p>
            </div>
        </section>
    `);

    iniciarJuegoMemoria();
    nuevaPreguntaUnir();
    iniciarMiniTestPrimeros();
}

function iniciarJuegoMemoria() {
    const contenedor = document.getElementById('juego-memoria');
    const feedback = document.getElementById('feedback-memoria');

    if (!contenedor) return;

    primeraTarjetaMemoria = null;
    segundaTarjetaMemoria = null;
    bloqueoMemoria = false;
    parejasEncontradas = 0;

    if (feedback) {
        feedback.textContent = "";
    }

    const palabras = palabrasPrimerosPasos.slice(0, 6);
    const tarjetas = [];

    palabras.forEach(palabra => {
        tarjetas.push({
            valor: palabra.es,
            contenido: palabra.es,
            tipo: "palabra"
        });

        tarjetas.push({
            valor: palabra.es,
            contenido: palabra.emoji,
            tipo: "imagen"
        });
    });

    mezclarArray(tarjetas);

    contenedor.innerHTML = tarjetas.map(tarjeta => `
        <button 
            class="memoria-card" 
            data-valor="${tarjeta.valor}" 
            data-tipo="${tarjeta.tipo}" 
            onclick="seleccionarTarjetaMemoria(this)">
            <span class="memoria-tapa">?</span>
            <span class="memoria-contenido">${tarjeta.contenido}</span>
        </button>
    `).join('');
}

function seleccionarTarjetaMemoria(tarjeta) {
    if (bloqueoMemoria) return;
    if (tarjeta.classList.contains('descubierta')) return;
    if (tarjeta.classList.contains('volteada')) return;

    tarjeta.classList.add('volteada');

    if (tarjeta.dataset.tipo === "palabra") {
        reproducirTexto(tarjeta.dataset.valor);
    }

    if (!primeraTarjetaMemoria) {
        primeraTarjetaMemoria = tarjeta;
        return;
    }

    segundaTarjetaMemoria = tarjeta;
    bloqueoMemoria = true;

    if (primeraTarjetaMemoria.dataset.valor === segundaTarjetaMemoria.dataset.valor) {
        primeraTarjetaMemoria.classList.add('descubierta');
        segundaTarjetaMemoria.classList.add('descubierta');

        parejasEncontradas++;

        primeraTarjetaMemoria = null;
        segundaTarjetaMemoria = null;
        bloqueoMemoria = false;

        const feedback = document.getElementById('feedback-memoria');

        if (parejasEncontradas === 6 && feedback) {
            feedback.textContent = "¡Muy bien! Encontraste todas las parejas.";
            reproducirTexto("Muy bien");
        }

    } else {
        setTimeout(() => {
            primeraTarjetaMemoria.classList.remove('volteada');
            segundaTarjetaMemoria.classList.remove('volteada');

            primeraTarjetaMemoria = null;
            segundaTarjetaMemoria = null;
            bloqueoMemoria = false;
        }, 900);
    }
}

function nuevaPreguntaUnir() {
    const contenedor = document.getElementById('juego-unir');
    const feedback = document.getElementById('feedback-unir');

    if (!contenedor) return;

    if (feedback) {
        feedback.textContent = "";
        feedback.className = "feedback-juego";
    }

    palabraActualUnir = palabrasPrimerosPasos[Math.floor(Math.random() * palabrasPrimerosPasos.length)];

    let opciones = [palabraActualUnir];

    while (opciones.length < 4) {
        const candidata = palabrasPrimerosPasos[Math.floor(Math.random() * palabrasPrimerosPasos.length)];

        if (!opciones.find(opcion => opcion.es === candidata.es)) {
            opciones.push(candidata);
        }
    }

    mezclarArray(opciones);

    contenedor.innerHTML = `
        <div class="pregunta-unir">
            <div class="emoji-grande">${palabraActualUnir.emoji}</div>
            <p>¿Cuál es la palabra correcta?</p>
        </div>

        <div class="opciones-unir">
            ${opciones.map(opcion => `
                <button onclick="verificarRespuestaUnir('${opcion.es}')">
                    ${opcion.es}
                </button>
            `).join('')}
        </div>
    `;
}

function verificarRespuestaUnir(respuesta) {
    const feedback = document.getElementById('feedback-unir');

    if (!feedback || !palabraActualUnir) return;

    if (respuesta === palabraActualUnir.es) {
        feedback.textContent = "Correcto ✅";
        feedback.className = "feedback-juego correcto";
        reproducirTexto(palabraActualUnir.es);

        setTimeout(() => {
            nuevaPreguntaUnir();
        }, 1000);

    } else {
        feedback.textContent = "Intenta otra vez ❌";
        feedback.className = "feedback-juego incorrecto";
    }
}

const preguntasMiniTest = [
    {
        pregunta: "¿Cómo se dice Bonjour en español?",
        opciones: ["Hola", "Casa", "Perro"],
        correcta: "Hola"
    },
    {
        pregunta: "¿Qué palabra corresponde a 🏠?",
        opciones: ["Casa", "Agua", "Libro"],
        correcta: "Casa"
    },
    {
        pregunta: "¿Qué palabra corresponde a ☀️?",
        opciones: ["Sol", "Gato", "Gracias"],
        correcta: "Sol"
    },
    {
        pregunta: "¿Cómo se dice Merci en español?",
        opciones: ["Gracias", "Hola", "Perro"],
        correcta: "Gracias"
    }
];

function iniciarMiniTestPrimeros() {
    preguntaActualTest = 0;
    puntosTest = 0;
    mostrarPreguntaMiniTest();
}

function mostrarPreguntaMiniTest() {
    const contenedor = document.getElementById('mini-test-primeros');
    const feedback = document.getElementById('feedback-test-primeros');

    if (!contenedor) return;

    if (feedback) {
        feedback.textContent = "";
        feedback.className = "feedback-juego";
    }

    if (preguntaActualTest >= preguntasMiniTest.length) {
        contenedor.innerHTML = `
            <div class="resultado-test">
                <h4>Resultado final</h4>
                <p>Tu puntuación: ${puntosTest} / ${preguntasMiniTest.length}</p>
                <button class="btn-juego" onclick="iniciarMiniTestPrimeros()">
                    Repetir test
                </button>
            </div>
        `;

        if (puntosTest >= 3) {
            reproducirTexto("Excelente trabajo");
        } else {
            reproducirTexto("Puedes intentarlo otra vez");
        }

        return;
    }

    const pregunta = preguntasMiniTest[preguntaActualTest];

    contenedor.innerHTML = `
        <div class="pregunta-test">
            <h4>Pregunta ${preguntaActualTest + 1} de ${preguntasMiniTest.length}</h4>
            <p>${pregunta.pregunta}</p>

            <div class="opciones-test">
                ${pregunta.opciones.map(opcion => `
                    <button onclick="responderMiniTest('${opcion}')">
                        ${opcion}
                    </button>
                `).join('')}
            </div>
        </div>
    `;
}

function responderMiniTest(respuesta) {
    const feedback = document.getElementById('feedback-test-primeros');
    const pregunta = preguntasMiniTest[preguntaActualTest];

    if (!feedback) return;

    if (respuesta === pregunta.correcta) {
        puntosTest++;
        feedback.textContent = "Correcto ✅";
        feedback.className = "feedback-juego correcto";
        reproducirTexto(respuesta);
    } else {
        feedback.textContent = `Incorrecto ❌ La respuesta correcta es: ${pregunta.correcta}`;
        feedback.className = "feedback-juego incorrecto";
        reproducirTexto(pregunta.correcta);
    }

    preguntaActualTest++;

    setTimeout(() => {
        mostrarPreguntaMiniTest();
    }, 1200);
}

function mezclarArray(array) {
    array.sort(() => Math.random() - 0.5);
}

/* =========================
   ESTILOS DE LOS JUEGOS
========================= */

function insertarEstilosJuegosPrimerosPasos() {
    if (document.getElementById('estilos-juegos-primeros-pasos')) return;

    const estilos = document.createElement('style');
    estilos.id = 'estilos-juegos-primeros-pasos';

    estilos.textContent = `
        .zona-juegos-primeros {
            margin-top: 40px;
            padding: 30px;
            background: #f8fbff;
            border-radius: 18px;
            border: 1px solid #dbeafe;
        }

        .zona-juegos-primeros h2 {
            text-align: center;
            color: #0f172a;
            font-size: 2rem;
            margin-bottom: 10px;
        }

        .texto-intro-juegos {
            text-align: center;
            color: #475569;
            margin-bottom: 25px;
        }

        .bloque-juego {
            background: white;
            padding: 25px;
            border-radius: 16px;
            box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08);
            margin-bottom: 25px;
        }

        .bloque-juego h3 {
            color: #1d4ed8;
            margin-bottom: 8px;
        }

        .grid-palabras-sonido {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
            gap: 15px;
            margin-top: 20px;
        }

        .palabra-sonido {
            border: none;
            background: linear-gradient(135deg, #e0f2fe, #dbeafe);
            border-radius: 14px;
            padding: 18px 10px;
            cursor: pointer;
            display: flex;
            flex-direction: column;
            gap: 5px;
            align-items: center;
            font-size: 1rem;
        }

        .palabra-sonido:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 18px rgba(37, 99, 235, 0.18);
        }

        .emoji-palabra {
            font-size: 2.2rem;
        }

        .palabra-sonido small {
            color: #64748b;
        }

        .juego-memoria {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
            gap: 12px;
            margin: 20px 0;
        }

        .memoria-card {
            height: 85px;
            border: none;
            border-radius: 12px;
            background: #2563eb;
            color: white;
            font-weight: bold;
            font-size: 1.1rem;
            cursor: pointer;
        }

        .memoria-contenido {
            display: none;
        }

        .memoria-card.volteada,
        .memoria-card.descubierta {
            background: #fef3c7;
            color: #0f172a;
        }

        .memoria-card.volteada .memoria-tapa,
        .memoria-card.descubierta .memoria-tapa {
            display: none;
        }

        .memoria-card.volteada .memoria-contenido,
        .memoria-card.descubierta .memoria-contenido {
            display: inline;
        }

        .memoria-card.descubierta {
            background: #dcfce7;
        }

        .juego-unir {
            margin-top: 20px;
        }

        .pregunta-unir {
            text-align: center;
            background: #f1f5f9;
            padding: 20px;
            border-radius: 14px;
        }

        .emoji-grande {
            font-size: 4rem;
            margin-bottom: 8px;
        }

        .opciones-unir,
        .opciones-test {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: 12px;
            margin-top: 18px;
        }

        .opciones-unir button,
        .opciones-test button,
        .btn-juego {
            border: none;
            background: #f97316;
            color: white;
            padding: 12px 16px;
            border-radius: 10px;
            cursor: pointer;
            font-weight: bold;
        }

        .opciones-unir button:hover,
        .opciones-test button:hover,
        .btn-juego:hover {
            background: #ea580c;
        }

        .feedback-juego {
            margin-top: 15px;
            font-weight: bold;
            text-align: center;
        }

        .feedback-juego.correcto {
            color: #15803d;
        }

        .feedback-juego.incorrecto {
            color: #b91c1c;
        }

        .pregunta-test {
            background: #f8fafc;
            padding: 20px;
            border-radius: 14px;
        }

        .resultado-test {
            text-align: center;
            background: #ecfdf5;
            padding: 20px;
            border-radius: 14px;
        }

        @media (max-width: 600px) {
            .zona-juegos-primeros {
                padding: 18px;
            }

            .emoji-grande {
                font-size: 3rem;
            }
        }
    `;

    document.head.appendChild(estilos);
}