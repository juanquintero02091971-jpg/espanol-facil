// CONTROL DE PESTAÑAS Y RESPUESTAS DEL TEST EXPRESS
function alternarHerramienta(panelId) {
    document.querySelectorAll('.panel-contenido').forEach(panel => {
        panel.style.display = 'none';
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.style.background = '#e2e8f0';
        btn.style.color = '#333';
        btn.classList.remove('active');
    });

    const targetPanel = document.getElementById(`panel-${panelId}`);
    if (targetPanel) {
        targetPanel.style.display = 'block';
    }
    
    if (event && event.currentTarget) {
        event.currentTarget.style.background = '#4B75FF';
        event.currentTarget.style.color = 'white';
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
            quizFeedbackBox.innerHTML = "🎉 Excellent ! « Soy » définit votre origine permanente de Paris, et « estoy » exprime votre emplacement temporaire en vacances à Barcelone.";
            quizFeedbackBox.style.coQlor = "#155724";
        }
    } else {
        buttonElement.style.background = '#f8d7da';
        buttonElement.style.borderColor = '#dc3545';
        buttonElement.style.color = '#721c24';
        if (quizFeedbackBox) {
            quizFeedbackBox.innerHTML = "❌ Mauvaise réponse. Réessayez ! Pensez à la différence entre l'origine permanente (SER) et la situation actuelle (ESTAR).";
            quizFeedbackBox.style.color = "#dc3545";
        }
    }
}