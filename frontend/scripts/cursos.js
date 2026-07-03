// CONTROL INTERACTIVO DE LAS TARJETAS DE CURSOS
document.addEventListener("DOMContentLoaded", function() {
    const gridCursos = document.querySelector('.grid-cursos');
    
    // Lista de cursos con la identidad visual de Español Fácil
   const coursesList = [
    {
        title: "Primeros Pasos?",
        icon: "emoji_flags",
        color: "#22c55e", 
        tier: "introduccion",
        description: "El punto de partida ideal para quienes inician su aventura. Aprende el abecedario y saludos básicos."
    },
    {
        title: "Básico (A1-A2)",
        icon: "school",
        color: "#4B75FF", 
        tier: "basico",
        description: "Ideal para quienes no tienen conocimientos previos. Aprende a presentarte y el vocabulario de supervivencia."
    },
    {
        title: "Intermedio (B1-B2)",
        icon: "trending_up",
        color: "#ffa213", 
        tier: "intermedio",
        description: "Mejora tu fluidez y tu gramática para mantener conversaciones reales con nativos."
    },
    {
        title: "Avanzado (C1)",
        icon: "workspace_premium", 
        color: "#b72818", 
        tier: "avanzado",
        description: "Perfecciona tu acento y domina las expresiones idiomáticas más complejas del mundo hispánico."
    }
];

    if (gridCursos) {
        gridCursos.innerHTML = ""; 
        let htmlAcumulado = "";
        
        coursesList.forEach(course => {
            htmlAcumulado += `
                <div class="card" style="border-top: 5px solid ${course.color}; text-align: center; display: flex; flex-direction: column; justify-content: space-between;">
                    <div>
                        <span class="material-icons" style="font-size: 3.2rem; color: ${course.color}; margin-bottom: 15px; display: inline-block;">${course.icon}</span>
                        <h3 style="font-size: 1.4rem; color: #1e293b; margin-bottom: 10px; font-weight: 600;">${course.title}</h3>
                        <p style="color: #64748b; font-size: 0.95rem; line-height: 1.6; margin-bottom: 20px;">${course.description}</p>
                    </div>
                    <div>
                        <a href="#registro-directo" 
                           class="cta-button btn-inscripcion-tarjeta" 
                           data-nivel="${course.tier}" 
                           style="background: ${course.color}; text-decoration: none; display: inline-block; padding: 12px 24px; color: white; border-radius: 6px; font-weight: bold; width: 100%; transition: opacity 0.2s ease;">
                           Inscribirme al curso
                        </a>
                    </div>
                </div>
            `;
        });
        
        gridCursos.innerHTML = htmlAcumulado;
    }
});