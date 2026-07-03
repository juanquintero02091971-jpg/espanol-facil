// =================================================================
// ESPAÑOL FÁCIL - CORE DE INTERACTIVIDAD GLOBAL (UNIFICADO 2026)
// =================================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // ----------------------------------------------------------------
    // 1. GENERACIÓN OPTIMIZADA DE TARJETAS DE CURSOS (EN FRANCÉS)
    // ----------------------------------------------------------------
    const gridCursos = document.querySelector('.grid-cursos');
    
    const coursesList = [
        {
            title: "Basique (A1-A2)",
            icon: "school",
            color: "#28a745",
            tier: "basico",
            description: "Idéal pour ceux qui n'ont pas de connaissances préalables. Apprenez à vous présenter et le vocabulaire de survie."
        },
        {
            title: "Intermédiaire (B1-B2)",
            icon: "trending_up",
            color: "#ffa213",
            tier: "intermedio",
            description: "Améliorez votre fluidité et votre grammaire pour tenir des conversations réelles avec des natifs."
        },
        {
            title: "Avancé (C1)",
            icon: "gavel",
            color: "#4B75FF",
            tier: "avanzado",
            description: "Perfectionnez votre accent et maîtrisez les expressions idiomatiques les plus complexes du monde hispanique."
        }
    ];

    if (gridCursos) {
        gridCursos.innerHTML = ""; // Limpia el contenedor para evitar duplicados
        let htmlAcumulado = "";
        
        coursesList.forEach(course => {
            htmlAcumulado += `
                <div class="card" style="border-top: 5px solid ${course.color};">
                    <span class="material-icons" style="font-size: 3rem; color: ${course.color}; margin-bottom: 15px;">${course.icon}</span>
                    <h3 style="font-size: 1.4rem; color: #1e293b; margin-bottom: 10px;">${course.title}</h3>
                    <p style="color: #64748b; font-size: 0.95rem; line-height: 1.5; margin-bottom: 20px;">${course.description}</p>
                    <a href="#registro-directo" class="cta-button btn-inscripcion-tarjeta" data-nivel="${course.tier}" style="background: ${course.color}; text-decoration: none; display: inline-block; padding: 10px 20px; color: white; border-radius: 5px; font-weight: bold;">Inscribirme al Curso</a>
                </div>
            `;
        });
        gridCursos.innerHTML = htmlAcumulado;
    }

   // ----------------------------------------------------------------
    // 2. ENLACE INTELIGENTE DE TARJETAS Y SCROLL SUAVE (CORREGIDO)
    // ----------------------------------------------------------------
    const systemSelector = document.getElementById('select-spa-nivel');
    const registerForm = document.getElementById('form-registro-spa');

   document.body.addEventListener('click', function(event) {
    if (event.target.classList.contains('btn-inscripcion-tarjeta')) {
        const targetTier = event.target.getAttribute('data-nivel');
        
       // 1. Scroll al formulario
        if (registerForm) {
            if (systemSelector) systemSelector.value = targetTier;
            registerForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // --- AQUÍ ESTÁ LA CONEXIÓN ---
            // Enviamos SOLO el nivel (targetTier), NO el prefijo.
            // La función 'alternarHerramienta' ya se encarga de añadir el "panel-"
            alternarHerramienta(null, targetTier);
       } else {
            // 2. Si NO estamos en el index, navegamos a descripcion.html con el nivel
            // Esto le dice a la otra página qué panel abrir
            window.location.href = `descripcion.html?nivel=${targetTier}`;
        }
    }
});
});
    // ----------------------------------------------------------------
    // 3. VALIDACIÓN ESTREMA SIN CUADROS GRISES DEL NAVEGADOR
    // ----------------------------------------------------------------
    const formularios = document.querySelectorAll('form');
    
    formularios.forEach(form => {
        form.noValidate = true; // Bloquea los mensajes nativos del navegador

        form.addEventListener('submit', function(e) {
            // Saltamos la validación si es el formulario de inscripción directa (manejado en la sección 4)
            if (form.id === 'form-registro-spa') return;

            const nombreInput = form.querySelector('input[type="text"]');
            const emailInput = form.querySelector('input[type="email"]');
            
            const nombre = nombreInput ? nombreInput.value.trim() : "Usuario";
            const email = emailInput ? emailInput.value.trim() : "";

            if (email === "" || !email.includes("@")) {
                e.preventDefault();
                
                let mensajeError = document.createElement('div');
                mensajeError.innerHTML = "⚠️ Por favor, revisa tu correo electrónico.";
                mensajeError.style.cssText = "color:#721c24; background:#f8d7da; padding:12px; border-radius:8px; margin-bottom:15px; text-align:center; font-weight:bold; border: 1px solid #f5c6cb;";

                const errorViejo = form.querySelector('.error-visual');
                if (errorViejo) errorViejo.remove();

                mensajeError.classList.add('error-visual');
                form.prepend(mensajeError);
                
                setTimeout(() => { if(mensajeError) mensajeError.remove(); }, 3000);

            } else {
                e.preventDefault(); 
                if (form.id === 'newsletter-form-pro' || form.id === 'newsletter-form') {
                    alert("✅ Merci pour votre abonnement ! Vous recevrez votre premier cours interactif bientôt.");
                } else {
                    alert("✅ ¡Excelente " + nombre + "! Datos enviados correctamente.");
                }
                form.reset();
            }
        });
    });

    // ----------------------------------------------------------------
    // 4. PROCESAMIENTO DEL FORMULARIO DE INSCRIPCIÓN DIRECTA
    // ----------------------------------------------------------------
    const registerFeedback = document.getElementById('feedback-registro-spa');

    if (registerForm) {
        registerForm.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            const inputNombre = document.getElementById('input-spa-nombre');
            const studentName = inputNombre ? inputNombre.value.trim() : "Estudiante";
            const chosenLevel = systemSelector ? systemSelector.value : 'basico';

            let responseMessage = `✨ <strong>¡Bienvenido/a, ${studentName}!</strong> Tu inscripción al Nivel <strong>Básico</strong> ha sido registrada con éxito. 🚀`;
            
            if (chosenLevel === 'intermedio') {
                responseMessage = `📈 <strong>¡Excelente elección, ${studentName}!</strong> Prepárate para despegar tu fluidez en el nivel <strong>Intermedio</strong>. 💬`;
            } else if (chosenLevel === 'avanzado') {
                responseMessage = `🎓 <strong>¡Felicitaciones, ${studentName}!</strong> Vas a dominar el español como un nativo en el nivel <strong>Avanzado</strong>. 🔥`;
            }

            if (registerFeedback) {
                registerFeedback.innerHTML = responseMessage;
                registerFeedback.style.cssText = "color: #1e4620; background-color: #d1e7dd; border: 1px solid #a3cfbb; padding: 15px; border-radius: 8px; margin-top: 15px; text-align: center;";
                registerForm.reset();
            }
        });
    }

    // ----------------------------------------------------------------
    // 5. INTERACTIVIDAD DE LAS FLASHCARDS (Giro 3D)
    // ----------------------------------------------------------------
    const flashcards = document.querySelectorAll('.flashcard');
    flashcards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('flipped');
        });
    });

    // ----------------------------------------------------------------
    // 6. REPRODUCTOR DE VIDEO DINÁMICO
    // ----------------------------------------------------------------
    const videoContainer = document.querySelector('.video-responsive-container');
    if (videoContainer) {
        videoContainer.innerHTML = `
            <iframe 
                src="https://www.youtube.com/embed/wYkWLz67L9A?rel=0&modestbranding=1" 
                title="Clase de Español del Día" 
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
            </iframe>
        `;
    }

    // ----------------------------------------------------------------
    // 7. MULTIMEDIA: AUDIO EN CLICS (CORREGIDO CON RUTA RELATIVA)
    // ----------------------------------------------------------------
    // CORRECCIÓN: Apunta directamente a la carpeta audio de tu raíz
    const sonidoClick = new Audio('audio/click.mp3');
    sonidoClick.volume = 0.3;

    const botones = document.querySelectorAll('button, .cta-button, .nav-links a, .btn-enviar');
    botones.forEach(boton => {
        boton.addEventListener('click', () => {
            sonidoClick.currentTime = 0;
            sonidoClick.play().catch(() => {
                // Failsafe por si el navegador bloquea el audio sin interacción previa
                console.log("Audio temporalmente bloqueado por reproducción automática.");
            });
        });
    });

    // ----------------------------------------------------------------
    // 8. TRANSICIONES SUAVES DE ANCLAS INTERNAS
    // ----------------------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === "#registro-directo") return; 

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// =================================================================
// 9. CONTROL GLOBAL DE LAS PESTAÑAS Y EVALUACIÓN (FUERA DEL DOM)
// =================================================================

function alternarHerramienta(event, panelId) {
    document.querySelectorAll('.panel-contenido').forEach(panel => {
        panel.style.display = 'none';
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.style.background = '#e2e8f0';
        btn.style.color = '#333';
    });

    const targetPanel = document.getElementById(`panel-${panelId}`);
    if (targetPanel) {
        targetPanel.style.display = 'block';
    }
    
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
        event.currentTarget.style.background = '#4B75FF';
        event.currentTarget.style.color = 'white';
    }
}

function evaluarTestExpress(buttonElement, isCorrectOption) {
    const quizFeedbackBox = document.getElementById('quiz-feedback-box');
    
    buttonElement.parentElement.querySelectorAll('button').forEach(btn => {
        btn.style.background = 'white';
        btn.style.borderColor = '#cbd5e1';
        btn.style.color = '#333';
    });

    if (isCorrectOption) {
        buttonElement.style.background = '#d4edda';
        buttonElement.style.borderColor = '#28a745';
        buttonElement.style.color = '#155724';
        if (quizFeedbackBox) {
            quizFeedbackBox.innerHTML = "🎉 <strong>Excellent !</strong> « Soy » définit votre origine permanente de Paris, et « estoy » exprime votre emplacement temporaire en vacances à Barcelone.";
            quizFeedbackBox.style.color = "#155724";
        }
    } else {
        buttonElement.style.background = '#f8d7da';
        buttonElement.style.borderColor = '#dc3545';
        buttonElement.style.color = '#721c24';
        if (quizFeedbackBox) {
            quizFeedbackBox.innerHTML = "❌ <strong>Mauvaise réponse.</strong> Réessayez ! Pensez à la différence entre l'origine permanente (SER) et la situation actuelle (ESTAR).";
            quizFeedbackBox.style.color = "#dc3545";
        }
    }
}