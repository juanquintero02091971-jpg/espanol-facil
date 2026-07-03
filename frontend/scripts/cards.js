document.addEventListener("DOMContentLoaded", () => {
    const contenedorCursos = document.querySelector(".grid-cursos");

    if (!contenedorCursos) return;

    const programas = [
        {
            titulo: "Primeros Pasos",
            descripcion: "Entra gratis y aprende desde cero: abecedario, pronunciación, primeras palabras, sonido y juegos sencillos.",
            icon: "auto_stories",
            colorTema: "#00bcd4",
            nivel: "primeros-pasos",
            libre: true
        },
        {
            titulo: "Básico (A1-A2)",
            descripcion: "Aprende a presentarte, entablar diálogos simples y dominar el vocabulario de supervivencia.",
            icon: "school",
            colorTema: "#2ecc71",
            nivel: "basico",
            libre: false
        },
        {
            titulo: "Intermedio (B1-B2)",
            descripcion: "Mejora tu fluidez verbal, amplía tu vocabulario práctico y domina la gramática.",
            icon: "trending_up",
            colorTema: "#ffa213",
            nivel: "intermedio",
            libre: false
        },
        {
            titulo: "Avanzado (C1)",
            descripcion: "Perfecciona tu acento, elimina errores comunes y domina expresiones complejas.",
            icon: "verified",
            colorTema: "#4B75FF",
            nivel: "avanzado",
            libre: false
        }
    ];

    contenedorCursos.innerHTML = "";

    programas.forEach(prog => {
        const enlaceDestino = prog.libre
            ? `descripcion.html?nivel=${prog.nivel}`
            : `registro.html?nivel=${prog.nivel}`;

        const textoBoton = prog.libre
            ? "Entrar gratis"
            : "Inscribirme";

        const etiquetaLibre = prog.libre
            ? `<span style="
                    display: inline-block;
                    background: #e0f7fa;
                    color: #00838f;
                    padding: 6px 12px;
                    border-radius: 20px;
                    font-size: 0.8rem;
                    font-weight: bold;
                    margin-bottom: 15px;
                ">
                    Libre sin inscripción
               </span>`
            : `<span style="
                    display: inline-block;
                    background: #f1f5f9;
                    color: #475569;
                    padding: 6px 12px;
                    border-radius: 20px;
                    font-size: 0.8rem;
                    font-weight: bold;
                    margin-bottom: 15px;
                ">
                    Requiere inscripción
               </span>`;

        contenedorCursos.innerHTML += `
            <div class="tarjeta-programa-dinamica" style="
                background: white;
                border-radius: 12px;
                padding: 35px 25px;
                box-shadow: 0 4px 15px rgba(0,0,0,0.06);
                border-top: 5px solid ${prog.colorTema};
                display: flex;
                flex-direction: column;
                align-items: center;
                text-align: center;
                justify-content: space-between;
            ">
                <div>
                    <span class="material-icons" style="
                        color: ${prog.colorTema};
                        font-size: 3rem;
                        margin-bottom: 15px;
                    ">
                        ${prog.icon}
                    </span>

                    ${etiquetaLibre}

                    <h3 style="
                        font-size: 1.3rem;
                        color: #1e293b;
                        margin-bottom: 15px;
                    ">
                        ${prog.titulo}
                    </h3>

                    <p style="
                        font-size: 0.9rem;
                        color: #64748b;
                        line-height: 1.6;
                        margin-bottom: 25px;
                    ">
                        ${prog.descripcion}
                    </p>
                </div>

                <a href="${enlaceDestino}" class="btn-acceder-dinamico" style="
                    display: inline-block;
                    width: 100%;
                    padding: 12px;
                    background-color: ${prog.colorTema};
                    color: white;
                    text-decoration: none;
                    border-radius: 6px;
                    font-weight: bold;
                ">
                    ${textoBoton}
                </a>
            </div>
        `;
    });
});