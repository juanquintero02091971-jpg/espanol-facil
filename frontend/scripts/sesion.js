document.addEventListener("DOMContentLoaded", () => {
    const usuarioRegistrado = localStorage.getItem("usuarioRegistradoEsp") === "true";

    if (!usuarioRegistrado) return;

    const nombreUsuario = localStorage.getItem("usuarioNombreEsp") || "Usuario";

    const barraSesion = document.createElement("div");
    barraSesion.className = "barra-sesion-usuario";

    barraSesion.innerHTML = `
        <div class="barra-sesion-contenido">
            <span class="texto-sesion-activa">
                Sesión activa: <strong>${nombreUsuario}</strong>
            </span>

            <button type="button" class="btn-salir-sesion">
                Salir / cambiar usuario
            </button>
        </div>
    `;

    document.body.insertBefore(barraSesion, document.body.firstChild);

    const botonSalir = barraSesion.querySelector(".btn-salir-sesion");

    botonSalir.addEventListener("click", () => {
        localStorage.removeItem("usuarioRegistradoEsp");
        localStorage.removeItem("usuarioNombreEsp");
        localStorage.removeItem("usuarioEmailEsp");
        localStorage.removeItem("usuarioNivelEsp");

        window.location.href = "index.html";
    });
});