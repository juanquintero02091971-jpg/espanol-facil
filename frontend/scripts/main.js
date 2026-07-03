document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. LÓGICA EXCLUSIVA DEL HOME (index.html) ---
    const gridCursos = document.querySelector('.grid-cursos');
    if (gridCursos) {
        // Tu código de generación de tarjetas aquí...
        console.log("Cargando tarjetas del Home...");
    }

    // --- 2. LÓGICA EXCLUSIVA DE DESCRIPCIÓN (descripcion.html) ---
    const contenedorAbecedario = document.getElementById('box-letras-dinamicas');
    if (contenedorAbecedario) {
        // Tu código del abecedario y video aquí...
        generarAbecedarioInteractivo();
        console.log("Cargando contenido dinámico de descripción...");
    }

    // --- 3. LÓGICA GLOBAL (Se ejecuta siempre) ---
    console.log("Sistema Espa-Facil iniciado.");
});

// --- FUNCIONES GLOBALES (Pueden vivir fuera del DOMContentLoaded) ---
function alternarHerramientaManual(panelId) {
    // ... lógica de pestañas ...
}

function reproducirSonidoLetra(nombre) {
    // ... lógica de audio ...
}