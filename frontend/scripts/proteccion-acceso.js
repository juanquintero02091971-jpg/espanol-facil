/* =====================================================
   PROTECCIÓN DE ACCESO A MÓDULOS - ESPAÑOL FÁCIL
   Primeros Pasos: libre.
   Básico, Intermedio y Avanzado: requieren inscripción.
===================================================== */

(function () {
    const nivelesProtegidos = ["basico", "intermedio", "intensivo", "avanzado"];

    function usuarioEstaRegistrado() {
        return localStorage.getItem("usuarioRegistradoEsp") === "true";
    }

    function convertirNivelParaRegistro(nivel) {
        if (nivel === "intensivo") return "intermedio";
        return nivel;
    }

    function redirigirARegistro(nivel) {
        const nivelRegistro = convertirNivelParaRegistro(nivel);
        window.location.href = `registro.html?nivel=${nivelRegistro}`;
    }

    const parametros = new URLSearchParams(window.location.search);
    const nivelUrl = parametros.get("nivel");

    if (nivelUrl && nivelesProtegidos.includes(nivelUrl) && !usuarioEstaRegistrado()) {
        redirigirARegistro(nivelUrl);
        return;
    }

    document.addEventListener("DOMContentLoaded", () => {
        const botonesNivel = document.querySelectorAll(".tab-btn");

        botonesNivel.forEach((boton) => {
            boton.addEventListener("click", (evento) => {
                const nivel = boton.dataset.nivel;

                if (nivelesProtegidos.includes(nivel) && !usuarioEstaRegistrado()) {
                    evento.preventDefault();
                    evento.stopImmediatePropagation();
                    redirigirARegistro(nivel);
                }
            }, true);
        });
    });
})();