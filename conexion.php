/* =========================================
   ESTRUCTURA GLOBAL Y RESET
   ========================================= */
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: 'Segoe UI', Tahoma, sans-serif;
    background-color: #f0f4f8;
    color: #334155;
    overflow-x: hidden;
}

/* =========================================
   CONTENEDOR GENERAL DESCRIPCIÓN
   ========================================= */
.main-container {
    max-width: 1100px;
    width: 100%;
    margin: 20px auto;
    background: white;
    padding: 30px;
    border-radius: 20px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

/* =========================================
   NAVEGACIÓN GLOBAL
   ========================================= */
nav,
.navbar-principal {
    background: white;
    padding: 18px 40px;
    box-shadow: 0 4px 18px rgba(15, 23, 42, 0.08);
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo,
.logo-form {
    font-weight: 800;
    font-size: 1.5rem;
    color: #1D4ED8;
    text-align: center;
}

.destacado {
    color: #ffa213;
}

.nav-links {
    list-style: none;
    display: flex;
    align-items: center;
    gap: 22px;
}

.nav-links a {
    text-decoration: none;
    color: #334155;
    font-weight: 600;
}

.nav-links a.active,
.nav-links a:hover {
    color: #1D4ED8;
}

.btn-volver {
    text-decoration: none;
    color: #2563eb;
    font-weight: bold;
    font-size: 1rem;
    transition: color 0.2s;
}

.btn-volver:hover {
    color: #1d4ed8;
    text-decoration: underline;
}

/* =========================================
   BOTÓN REGISTRO ÚNICO
   ========================================= */
.btn-registro-navbar {
    background: linear-gradient(135deg, #f97316, #facc15);
    color: #111827 !important;
    padding: 10px 18px;
    border-radius: 999px;
    font-weight: 800;
    text-decoration: none;
    box-shadow: 0 6px 16px rgba(249, 115, 22, 0.25);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.btn-registro-navbar:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(249, 115, 22, 0.35);
}

/* =========================================
   LOGO ESPAÑOL FÁCIL
   ========================================= */
@keyframes balanceo-bandera {
    0% { transform: rotate(0deg) scale(1); }
    50% { transform: rotate(10deg) scale(1.15); }
    100% { transform: rotate(0deg) scale(1); }
}

.logo-contenedor {
    font-weight: 900;
    font-size: 1.6rem;
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    background: linear-gradient(45deg, #4B75FF, #ff4b4b);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.logo-bandera-animada {
    display: inline-block;
    animation: balanceo-bandera 2.5s infinite ease-in-out;
}

/* =========================================
   PORTADA BARCELONA - INDEX
   ========================================= */
.hero-barcelona {
    position: relative;
    width: 100%;
    min-height: 520px;

    background-image:
        linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.92) 0%,
            rgba(255, 255, 255, 0.80) 30%,
            rgba(255, 255, 255, 0.35) 55%,
            rgba(255, 255, 255, 0.05) 100%
        ),
        url("../img/unnamed (2).jpg");

    background-size: cover;
    background-position: center top;
    background-repeat: no-repeat;

    display: flex;
    align-items: center;
    justify-content: flex-start;

    padding: 0;
    overflow: hidden;
}

.hero-capa-estetica {
    width: 100%;
    min-height: 520px;
    display: flex;
    align-items: center;
    padding: 60px 7%;
}

.hero-contenido-elegante {
    max-width: 720px;
}

.etiqueta-hero {
    display: inline-block;
    border: 1px solid rgba(245, 158, 11, 0.45);
    color: #0f172a;
    background: rgba(255, 255, 255, 0.72);
    padding: 10px 22px;
    border-radius: 999px;
    font-weight: 700;
    font-size: 0.95rem;
    margin-bottom: 28px;
    box-shadow: 0 4px 14px rgba(15, 23, 42, 0.06);
}

.titulo-nubes {
    color: #071b4d;
    font-size: clamp(3rem, 7vw, 5.8rem);
    font-weight: 900;
    line-height: 0.95;
    margin-bottom: 22px;
    letter-spacing: -2px;
    text-shadow: none;
}

.titulo-nubes span {
    color: #f59e0b;
    font-style: italic;
    font-weight: 800;
}

.frase-hero {
    color: #071b4d;
    font-size: clamp(1.3rem, 2.4vw, 2rem);
    font-weight: 800;
    margin-bottom: 16px;
    letter-spacing: 0.3px;
}

.subtitulo-nubes {
    color: #334155;
    font-size: 1.15rem;
    line-height: 1.6;
    max-width: 560px;
    margin-bottom: 10px;
    font-weight: 500;
    text-shadow: none;
}

.btn-hero-principal {
    display: inline-block;
    margin-top: 18px;
    background: linear-gradient(135deg, #2563eb, #00bcd4);
    color: white;
    padding: 13px 26px;
    border-radius: 999px;
    text-decoration: none;
    font-weight: 800;
    box-shadow: 0 10px 24px rgba(37, 99, 235, 0.30);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.btn-hero-principal:hover {
    transform: translateY(-3px);
    box-shadow: 0 14px 32px rgba(37, 99, 235, 0.40);
}

/* =========================================
   HOME / INDEX
   ========================================= */
.seccion-home {
    padding: 60px 20px;
    max-width: 1200px;
    margin: 0 auto;
}

.titulo-seccion {
    text-align: center;
    font-size: 2rem;
    color: #1e293b;
    margin-bottom: 20px;
    font-weight: 800;
}

.texto-intro-home {
    color: #64748b;
    line-height: 1.7;
    font-size: 1rem;
}

/* =========================================
   ENCABEZADO PROGRAMAS
   ========================================= */
.encabezado-programas-moderno {
    max-width: 950px;
    margin: 0 auto 35px auto;
    text-align: center;
}

.etiqueta-plataforma {
    display: inline-block;
    background: #e0f2fe;
    color: #0369a1;
    padding: 7px 14px;
    border-radius: 999px;
    font-size: 0.85rem;
    font-weight: 800;
    margin-bottom: 12px;
    border: 1px solid #bae6fd;
}

.subtitulo-programas {
    max-width: 720px;
    margin: 10px auto 0 auto;
    color: #64748b;
    font-size: 1rem;
    line-height: 1.6;
}

/* =========================================
   GRID DE CURSOS
   ========================================= */
.grid-cursos {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 25px;
    margin-bottom: 50px;
}

.tarjeta-programa-dinamica,
.card {
    background: white;
    border-radius: 12px;
    padding: 35px 25px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.06);
    text-align: center;
}

/* =========================================
   SECCIÓN MÉTODO HOME
   ========================================= */
.seccion-metodo {
    padding-top: 40px;
    padding-bottom: 70px;
}

.contenedor-metodo-moderno {
    max-width: 1100px;
    margin: 0 auto;
    text-align: center;
    background: linear-gradient(135deg, #ffffff, #eef6ff);
    border-radius: 26px;
    padding: 45px 35px;
    box-shadow: 0 14px 35px rgba(15, 23, 42, 0.10);
    border: 1px solid #dbeafe;
}

.texto-metodo-centrado {
    max-width: 780px;
    margin: 0 auto 30px auto;
    text-align: center;
    color: #64748b;
    line-height: 1.7;
}

.bloques-metodo-home {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
    margin-top: 30px;
}

.bloque-metodo {
    background: white;
    padding: 30px 24px;
    border-radius: 22px;
    box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
    border: 1px solid #e2e8f0;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    text-align: center;
}

.bloque-metodo:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 34px rgba(15, 23, 42, 0.14);
}

.bloque-metodo .material-icons {
    font-size: 3rem;
    color: #2563eb;
    background: #dbeafe;
    padding: 16px;
    border-radius: 20px;
    margin-bottom: 15px;
}

.bloque-metodo h3 {
    color: #0f172a;
    font-size: 1.25rem;
    margin-bottom: 10px;
}

.bloque-metodo p {
    color: #64748b;
    line-height: 1.6;
    margin: 0;
}

/* =========================================
   FORMULARIOS
   ========================================= */
.body-registro {
    min-height: 80vh;
    background: transparent;
    display: flex;
    justify-content: center;
    align-items: center;
}

.formulario-container,
.form-contenedor,
#form-registro-spa {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    padding: 40px;
    border-radius: 12px;
    max-width: 550px;
    width: 100%;
    margin: 0 auto 40px auto;
    box-shadow: 0 4px 10px rgba(0,0,0,0.02);
}

.form-grupo,
.input-group {
    margin-bottom: 20px;
}

.form-grupo label,
.input-group label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
    color: #334155;
}

.form-control,
.input-group input,
.input-group textarea {
    width: 100%;
    padding: 12px;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    box-sizing: border-box;
    font-size: 1rem;
    font-family: inherit;
}

.mensaje-area {
    width: 100%;
}

.btn-enviar {
    width: 100%;
    padding: 14px;
    border: none;
    border-radius: 6px;
    font-weight: bold;
    font-size: 1rem;
    cursor: pointer;
    transition: background 0.2s;
    background: #ffa213;
    color: white;
}

.btn-enviar:hover {
    background: #e89108;
}

#feedback-registro-spa,
#feedback-contacto {
    margin-top: 15px;
}

/* =========================================
   PESTAÑAS DESCRIPCIÓN
   ========================================= */
.tabs-navigation {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 30px;
    justify-content: center;
}

.tab-btn {
    padding: 10px 20px;
    border: none;
    background-color: #f1f5f9;
    color: #475569;
    border-radius: 8px;
    cursor: pointer;
    font-weight: bold;
    transition: all 0.3s ease;
}

.tab-btn.active,
.tab-btn:hover {
    background-color: #3b82f6;
    color: white;
}

.panel-contenido {
    width: 100%;
}

/* =========================================
   MÓDULO ABECEDARIO
   ========================================= */
.header-modulo {
    text-align: center;
    margin-bottom: 30px;
}

.header-modulo h1 {
    font-size: 2rem;
    color: #1e293b;
    margin-bottom: 10px;
}

.header-modulo p {
    color: #64748b;
}

.grid-alfabeto {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(95px, 1fr));
    gap: 15px;
    width: 100%;
    margin-bottom: 30px;
}

.letra-btn {
    background: #fff;
    border: 1px solid #cbd5e1;
    padding: 12px 8px;
    border-radius: 10px;
    cursor: pointer;
    text-align: center;
    transition: all 0.2s ease;
    color: #334155;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 80px;
}

.letra-btn:hover {
    background: #f8fafc;
    border-color: #3b82f6;
    transform: translateY(-3px);
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
}

.letra-principal {
    font-size: 1.4rem;
    font-weight: 800;
    color: #1e293b;
}

.letra-pronunciacion {
    font-size: 0.85rem;
    color: #64748b;
    font-weight: 500;
}

.es-vocal {
    border-color: #ffa213;
}

.es-ene {
    border-color: #00bcd4;
}

/* =========================================
   SECCIONES INTERNAS
   ========================================= */
.seccion-vocabulario-visual,
.seccion-tarjetas,
.seccion-video,
.seccion-quiz {
    background-color: #ffffff;
    padding: 30px;
    margin: 30px 0;
    border-radius: 16px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

h2 {
    color: #1e293b;
    margin-bottom: 15px;
    text-align: center;
}

/* =========================================
   VOCABULARIO VISUAL
   ========================================= */
.grid-vocabulario-visual {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 20px;
    margin-top: 20px;
}

.tarjeta-visual {
    background-color: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 20px;
    text-align: center;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.tarjeta-visual:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 16px rgba(0,0,0,0.1);
}

.letra-guia {
    font-size: 1.2rem;
    font-weight: bold;
    color: #64748b;
    margin-bottom: 15px;
}

.contenedor-foto img {
    width: 80px;
    height: 80px;
    object-fit: contain;
    margin-bottom: 10px;
}

.palabra-espanol {
    font-size: 1.1rem;
    font-weight: bold;
    color: #1e293b;
    margin-bottom: 15px;
}

.btn-audio-pequeno {
    background-color: #eff6ff;
    color: #2563eb;
    border: none;
    padding: 8px 12px;
    border-radius: 20px;
    cursor: pointer;
    font-size: 0.85rem;
    font-weight: bold;
    width: 100%;
    transition: background-color 0.2s ease;
}

.btn-audio-pequeno:hover {
    background-color: #dbeafe;
}

/* =========================================
   FLASHCARDS
   ========================================= */
.flashcards-container {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    justify-content: center;
    margin-top: 20px;
}

.flashcard {
    background-color: transparent;
    width: 220px;
    height: 150px;
    perspective: 1000px;
    cursor: pointer;
}

.card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    text-align: center;
    transition: transform 0.6s;
    transform-style: preserve-3d;
}

.flashcard.flipped .card-inner {
    transform: rotateY(180deg);
}

.card-face {
    position: absolute;
    width: 100%;
    height: 100%;

    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    border-radius: 12px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    padding: 15px;
}

.card-front {
    background-color: #ffffff;
    border: 2px solid #e2e8f0;
}

.card-back {
    background-color: #eff6ff;
    border: 2px solid #3b82f6;
    transform: rotateY(180deg);
}

.idioma-tag {
    font-size: 0.8rem;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 10px;
}

.palabra {
    font-size: 1.5rem;
    font-weight: bold;
    color: #1e293b;
    margin-bottom: 15px;
}

.icono-audio {
    font-size: 0.9rem;
    color: #3b82f6;
    background: #f1f5f9;
    padding: 5px 12px;
    border-radius: 20px;
}

/* =========================================
   VIDEO Y QUIZ
   ========================================= */
.video-responsive-container {
    position: relative;
    padding-bottom: 56.25%;
    height: 0;
    overflow: hidden;
    max-width: 100%;
    background: #000;
    border-radius: 12px;
}

.video-responsive-container iframe,
.video-responsive-container video {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100% !important;
    border-radius: 12px;
}

.quiz-box {
    text-align: center;
    margin-top: 20px;
}

.pregunta {
    font-size: 1.1rem;
    font-weight: bold;
    margin-bottom: 15px;
    color: #1e293b;
}

.quiz-btn {
    background: #3b82f6;
    color: white;
    border: none;
    padding: 10px 20px;
    margin: 5px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 1rem;
    transition: 0.2s;
}

.quiz-btn:hover {
    background: #2563eb;
}

#quiz-feedback-box {
    margin-top: 15px;
    font-size: 1rem;
    font-weight: bold;
}

/* =========================================
   FOOTER
   ========================================= */
footer {
    background: #1D4ED8;
    color: #f1f5f9;
    text-align: center;
    padding: 25px;
    font-size: 0.9rem;
}

/* =========================================
   RESPONSIVE
   ========================================= */
@media (max-width: 900px) {
    .bloques-metodo-home {
        grid-template-columns: 1fr;
    }

    .contenedor-metodo-moderno {
        padding: 30px 20px;
    }
}

@media (max-width: 600px) {
    body {
        padding: 0;
    }

    nav,
    .navbar-principal {
        flex-direction: column;
        gap: 15px;
        padding: 20px;
    }

    .nav-links {
        flex-direction: column;
        gap: 10px;
        text-align: center;
    }

    .main-container {
        margin: 10px;
        padding: 15px;
    }

    .hero-barcelona {
        min-height: 460px;
        background-image:
            linear-gradient(
                rgba(255, 255, 255, 0.88),
                rgba(255, 255, 255, 0.70)
            ),
            url("../img/unnamed (2).jpg");
        background-position: center top;
    }

    .hero-capa-estetica {
        min-height: 460px;
        padding: 45px 7%;
        text-align: center;
        justify-content: center;
    }

    .hero-contenido-elegante {
        max-width: 100%;
    }

    .etiqueta-hero {
        font-size: 0.85rem;
        padding: 9px 18px;
        margin-bottom: 20px;
    }

    .titulo-nubes {
        font-size: 3rem;
        letter-spacing: -1px;
    }

    .frase-hero {
        font-size: 1.25rem;
    }

    .subtitulo-nubes {
        font-size: 1rem;
        margin-left: auto;
        margin-right: auto;
    }

    .header-modulo h1 {
        font-size: 1.5rem;
    }

    .grid-alfabeto {
        grid-template-columns: repeat(auto-fill, minmax(65px, 1fr));
    }

    .grid-vocabulario-visual {
        grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
        gap: 10px;
    }

    .seccion-vocabulario-visual,
    .seccion-tarjetas,
    .seccion-video,
    .seccion-quiz {
        padding: 20px 15px;
        margin: 20px 0;
    }

    .flashcard {
        width: 100%;
        max-width: 280px;
    }

    .formulario-container,
    .form-contenedor,
    #form-registro-spa {
        padding: 25px;
    }
}