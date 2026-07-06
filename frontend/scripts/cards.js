document.addEventListener("DOMContentLoaded", () => {
    const contenedorCursos = document.querySelector(".grid-cursos");

    if (!contenedorCursos) return;

    const usuarioRegistrado = localStorage.getItem("usuarioRegistradoEsp") === "true";

    const programas = [
        {
            titulo: "Primeros Pasos",
            descripcion: "Empieza desde cero con abecedario, pronunciación, primeras palabras, sonido y juegos sencillos.",
            icon: "auto_stories",
            colorTema: "#00bcd4",
            nivel: "primeros-pasos",
            libre: true,
            etiqueta: "Libre sin registro"
        },
        {
            titulo: "Básico (A1-A2)",
            descripcion: "Aprende a presentarte, saludar, hablar de tu familia, números, colores y frases simples.",
            icon: "school",
            colorTema: "#2ecc71",
            nivel: "basico",
            libre: false,
            etiqueta: "Registro necesario"
        },
        {
            titulo: "Intermedio (B1-B2)",
            descripcion: "Practica diálogos reales, pasado, futuro, viajes, restaurante y comprensión.",
            icon: "trending_up",
            colorTema: "#ffa213",
            nivel: "intermedio",
            libre: false,
            etiqueta: "Registro necesario"
        },
        {
            titulo: "Avanzado (C1)",
            descripcion: "Perfecciona tu expresión oral, conectores, opiniones, debates y producción escrita.",
            icon: "verified",
            colorTema: "#4B75FF",
            nivel: "avanzado",
            libre: false,
            etiqueta: "Registro necesario"
        }
    ];

    contenedorCursos.innerHTML = "";

    programas.forEach(prog => {
        let enlaceDestino = "";
        let textoBoton = "";

        if (prog.libre) {
            enlaceDestino = `descripcion.html?nivel=${prog.nivel}`;
            textoBoton = "Entrar al módulo";
        } else {
            if (usuarioRegistrado) {
                enlaceDestino = `descripcion.html?nivel=${prog.nivel}`;
                textoBoton = "Entrar al módulo";
            } else {
                enlaceDestino = `registro.html?nivel=${prog.nivel}`;
                textoBoton = "Inscribirme para entrar";
            }
        }

        const textoEstado = usuarioRegistrado && !prog.libre
            ? "Acceso activo"
            : prog.etiqueta;

        contenedorCursos.innerHTML += `
            <div class="tarjeta-programa-dinamica" style="
                background: white;
                border-radius: 20px;
                padding: 35px 25px;
                box-shadow: 0 10px 28px rgba(15, 23, 42, 0.12);
                border-top: 6px solid ${prog.colorTema};
                display: flex;
                flex-direction: column;
                align-items: center;
                text-align: center;
                justify-content: space-between;
                min-height: 315px;
                transition: transform 0.25s ease, box-shadow 0.25s ease;
            "
            onmouseover="this.style.transform='translateY(-8px)'; this.style.boxShadow='0 18px 38px rgba(15, 23, 42, 0.18)'"
            onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 10px 28px rgba(15, 23, 42, 0.12)'"
            >
                <div>
                    <div style="
                        width: 78px;
                        height: 78px;
                        margin: 0 auto 15px;
                        border-radius: 22px;
                        background: ${prog.colorTema}22;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    ">
                        <span class="material-icons" style="
                            color: ${prog.colorTema};
                            font-size: 3rem;
                        ">
                            ${prog.icon}
                        </span>
                    </div>

                    <span style="
                        display: inline-block;
                        background: ${prog.colorTema}18;
                        color: ${prog.colorTema};
                        padding: 6px 12px;
                        border-radius: 20px;
                        font-size: 0.8rem;
                        font-weight: bold;
                        margin-bottom: 15px;
                    ">
                        ${textoEstado}
                    </span>

                    <h3 style="
                        font-size: 1.35rem;
                        color: #1e293b;
                        margin-bottom: 15px;
                    ">
                        ${prog.titulo}
                    </h3>

                    <p style="
                        font-size: 0.92rem;
                        color: #64748b;
                        line-height: 1.7;
                        margin-bottom: 25px;
                    ">
                        ${prog.descripcion}
                    </p>
                </div>

                <a href="${enlaceDestino}" class="btn-acceder-dinamico" style="
                    display: inline-block;
                    width: 100%;
                    padding: 13px;
                    background-color: ${prog.colorTema};
                    color: white;
                    text-decoration: none;
                    border-radius: 12px;
                    font-weight: bold;
                    box-shadow: 0 6px 14px ${prog.colorTema}44;
                ">
                    ${textoBoton}
                </a>
            </div>
        `;
    });
});