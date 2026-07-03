// CONTROL DE PESTAÑAS Y RESPUESTAS DEL TEST EXPRESS

function alternarHerramienta(event, panelId) {
    document.querySelectorAll('.panel-contenido').forEach(panel => {
        panel.style.display = 'none';
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    const targetPanel = document.getElementById(`panel-${panelId}`);
    if (targetPanel) {
        targetPanel.style.display = 'block';
    }
    
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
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
            quizFeedbackBox.innerHTML = "🎉 <strong>¡Excelente!</strong> «Soy» define tu origen permanente de París, y «estoy» expresa tu ubicación temporal de vacaciones en Barcelona.";
            quizFeedbackBox.style.color = "#155724";
        }
    } else {
        buttonElement.style.background = '#f8d7da';
        buttonElement.style.borderColor = '#dc3545';
        buttonElement.style.color = '#721c24';
        
        if (quizFeedbackBox) {
            quizFeedbackBox.innerHTML = "❌ <strong>Respuesta incorrecta.</strong> ¡Inténtalo de nuevo! Recuerda la diferencia entre origen permanente (SER) y situación actual o ubicación (ESTAR).";
            quizFeedbackBox.style.color = "#dc3545";
        }
    }
}