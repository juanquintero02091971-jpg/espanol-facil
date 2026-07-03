document.addEventListener("DOMContentLoaded", function() {
    const registerForm = document.getElementById('form-registro-spa');
    const inputNombre = document.getElementById('input-spa-nombre');
    const inputEmail = document.getElementById('email');
    const systemSelector = document.getElementById('select-spa-nivel');
    const registerFeedback = document.getElementById('feedback-registro-spa');

    if (!registerForm) return;

    const parametros = new URLSearchParams(window.location.search);
    const nivelUrl = parametros.get("nivel");

    const usuarioRegistrado = localStorage.getItem("usuarioRegistradoEsp");
    const usuarioNombre = localStorage.getItem("usuarioNombreEsp");

    if (nivelUrl && systemSelector) {
        systemSelector.value = nivelUrl;
    }

    if (usuarioRegistrado === "true") {
        if (registerFeedback) {
            registerFeedback.innerHTML = `
                <div style="
                    background: #e0f7fa;
                    color: #064e3b;
                    padding: 18px;
                    border-radius: 12px;
                    margin-top: 15px;
                    text-align: center;
                    border: 1px solid #99f6e4;
                ">
                    <h3 style="margin-bottom: 8px;">✅ Ya estás registrado</h3>
                    <p style="margin-bottom: 14px;">
                        Hola ${usuarioNombre || "estudiante"}, ya puedes acceder a todos los módulos del curso.
                    </p>

                    <a href="descripcion.html?nivel=primeros-pasos" style="
                        display: inline-block;
                        background: #00bcd4;
                        color: white;
                        padding: 10px 18px;
                        border-radius: 8px;
                        text-decoration: none;
                        font-weight: bold;
                        margin: 5px;
                    ">
                        Entrar a Primeros Pasos
                    </a>

                    <a href="descripcion.html?nivel=basico" style="
                        display: inline-block;
                        background: #2ecc71;
                        color: white;
                        padding: 10px 18px;
                        border-radius: 8px;
                        text-decoration: none;
                        font-weight: bold;
                        margin: 5px;
                    ">
                        Entrar a Básico
                    </a>

                    <a href="descripcion.html?nivel=intermedio" style="
                        display: inline-block;
                        background: #ffa213;
                        color: white;
                        padding: 10px 18px;
                        border-radius: 8px;
                        text-decoration: none;
                        font-weight: bold;
                        margin: 5px;
                    ">
                        Entrar a Intermedio
                    </a>

                    <a href="descripcion.html?nivel=avanzado" style="
                        display: inline-block;
                        background: #4B75FF;
                        color: white;
                        padding: 10px 18px;
                        border-radius: 8px;
                        text-decoration: none;
                        font-weight: bold;
                        margin: 5px;
                    ">
                        Entrar a Avanzado
                    </a>

                    <br><br>

                    <button id="btn-nuevo-registro" style="
                        background: transparent;
                        color: #b91c1c;
                        border: 1px solid #fecaca;
                        padding: 8px 14px;
                        border-radius: 8px;
                        cursor: pointer;
                        font-weight: bold;
                    ">
                        Registrar otro usuario
                    </button>
                </div>
            `;
        }

        registerForm.style.display = "none";

        const botonNuevoRegistro = document.getElementById("btn-nuevo-registro");

        if (botonNuevoRegistro) {
            botonNuevoRegistro.addEventListener("click", function() {
                localStorage.removeItem("usuarioRegistradoEsp");
                localStorage.removeItem("usuarioNombreEsp");
                localStorage.removeItem("usuarioEmailEsp");
                localStorage.removeItem("usuarioNivelEsp");

                registerForm.style.display = "block";

                if (registerFeedback) {
                    registerFeedback.innerHTML = "";
                }
            });
        }

        return;
    }

    registerForm.addEventListener('submit', async function(event) {
        event.preventDefault();

        const nombre = inputNombre ? inputNombre.value.trim() : "";
        const email = inputEmail ? inputEmail.value.trim() : "";
        const nivel = systemSelector ? systemSelector.value : "primeros-pasos";

        if (!nombre || !email || !nivel) {
            if (registerFeedback) {
                registerFeedback.innerHTML = `
                    <p style="
                        color: #721c24;
                        background: #f8d7da;
                        padding: 12px;
                        border-radius: 8px;
                        margin-top: 15px;
                        text-align: center;
                    ">
                        Por favor completa todos los campos obligatorios.
                    </p>
                `;
            }
            return;
        }

        try {
            const respuesta = await fetch("http://127.0.0.1:4000/registro", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nombre: nombre,
                    email: email,
                    nivel: nivel
                })
            });

            const datos = await respuesta.json();

            if (respuesta.ok) {
                localStorage.setItem("usuarioRegistradoEsp", "true");
                localStorage.setItem("usuarioNombreEsp", nombre);
                localStorage.setItem("usuarioEmailEsp", email);
                localStorage.setItem("usuarioNivelEsp", nivel);

                const enlaceCurso = `descripcion.html?nivel=${nivel}`;

                if (registerFeedback) {
                    registerFeedback.innerHTML = `
                        <div style="
                            color: #155724;
                            background: #d4edda;
                            padding: 18px;
                            border-radius: 10px;
                            margin-top: 15px;
                            text-align: center;
                            border: 1px solid #bbf7d0;
                        ">
                            <h3 style="margin-bottom: 8px;">✅ Registro completado</h3>

                            <p style="margin-bottom: 12px;">
                                ${datos.mensaje}
                            </p>

                            <p style="margin-bottom: 15px;">
                                Ahora puedes acceder a todos los módulos del curso.
                            </p>

                            <a href="${enlaceCurso}" style="
                                display: inline-block;
                                background: #1D4ED8;
                                color: white;
                                padding: 11px 20px;
                                border-radius: 8px;
                                text-decoration: none;
                                font-weight: bold;
                                margin: 5px;
                            ">
                                Entrar al curso
                            </a>

                            <a href="descripcion.html?nivel=primeros-pasos" style="
                                display: inline-block;
                                background: #00bcd4;
                                color: white;
                                padding: 11px 20px;
                                border-radius: 8px;
                                text-decoration: none;
                                font-weight: bold;
                                margin: 5px;
                            ">
                                Ver todos los módulos
                            </a>
                        </div>
                    `;
                }

                registerForm.reset();

                if (nivelUrl && systemSelector) {
                    systemSelector.value = nivelUrl;
                }

            } else {
                if (registerFeedback) {
                    registerFeedback.innerHTML = `
                        <p style="
                            color: #721c24;
                            background: #f8d7da;
                            padding: 12px;
                            border-radius: 8px;
                            margin-top: 15px;
                            text-align: center;
                        ">
                            ${datos.mensaje || "Error al guardar la inscripción."}
                        </p>
                    `;
                }
            }

        } catch (error) {
            console.error("Error al conectar con el servidor:", error);

            if (registerFeedback) {
                registerFeedback.innerHTML = `
                    <p style="
                        color: #721c24;
                        background: #f8d7da;
                        padding: 12px;
                        border-radius: 8px;
                        margin-top: 15px;
                        text-align: center;
                    ">
                        No se pudo conectar con el servidor. Verifica que el backend esté encendido.
                    </p>
                `;
            }
        }
    });
});