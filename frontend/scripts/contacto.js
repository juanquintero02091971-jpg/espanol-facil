document.addEventListener("DOMContentLoaded", function() {
    const contactForm = document.getElementById('contact-form');
    const feedback = document.getElementById('feedback-contacto');

    if (!contactForm) return;

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const nombreInput = document.getElementById('nombre');
        const emailInput = document.getElementById('email-contacto');
        const mensajeInput = document.getElementById('mensaje');

        const nombre = nombreInput ? nombreInput.value.trim() : "";
        const email = emailInput ? emailInput.value.trim() : "";
        const mensaje = mensajeInput ? mensajeInput.value.trim() : "";

        if (!nombre || !email || !mensaje) {
            if (feedback) {
                feedback.innerHTML = `
                    <p style="color: #721c24; background: #f8d7da; padding: 12px; border-radius: 6px; margin-top: 15px;">
                        Por favor completa todos los campos obligatorios.
                    </p>
                `;
            }
            return;
        }

        if (feedback) {
            feedback.innerHTML = `
                <p style="color: #155724; background: #d4edda; padding: 12px; border-radius: 6px; margin-top: 15px;">
                    ¡Gracias, <strong>${nombre}</strong>! Tu mensaje fue preparado correctamente.
                </p>
            `;
        }

        contactForm.reset();
    });
});