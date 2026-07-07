/* =====================================================
   CERRAR SESIÓN - ESPAÑOL FÁCIL
   Cierra la sesión sin mostrar aviso feo.
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const btnCerrarSesion = document.getElementById("btn-cerrar-sesion");
    const usuarioActivo = document.getElementById("usuario-activo");

    const nombreUsuario =
        localStorage.getItem("nombreUsuarioEsp") ||
        localStorage.getItem("nombreUsuario") ||
        localStorage.getItem("usuario") ||
        "Usuario conectado";

    if (usuarioActivo) {
        usuarioActivo.textContent = nombreUsuario;
    }

    if (btnCerrarSesion) {
        btnCerrarSesion.addEventListener("click", () => {
            localStorage.removeItem("usuarioRegistradoEsp");
            localStorage.removeItem("nombreUsuarioEsp");
            localStorage.removeItem("correoUsuarioEsp");
            localStorage.removeItem("nivelSeleccionadoEsp");

            localStorage.removeItem("usuarioRegistrado");
            localStorage.removeItem("usuarioAutorizado");
            localStorage.removeItem("accesoPermitido");
            localStorage.removeItem("nivelSeleccionado");
            localStorage.removeItem("nombreUsuario");
            localStorage.removeItem("usuario");
            localStorage.removeItem("nombre");
            localStorage.removeItem("correoUsuario");

            window.location.href = "index.html";
        });
    }
});