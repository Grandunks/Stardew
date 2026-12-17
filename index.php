<?php
// Página principal de sTEArdew Valley
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Steardew Valley - Inicio</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Silkscreen:wght@400;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.css">
</head>
<body class="stardew-home-body">

<div class="stardew-shell">
    <header class="wood-sign">
        <div class="sign-nails" aria-hidden="true">
            <span></span><span></span>
        </div>
        <div class="sign-badge">PUEBLO PELÍCANO • GUÍA DE GRANJA</div>
        <h1 class="stardew-title">Steardew Valley</h1>
        <p class="stardew-subtitle">Planifica tus cosechas, amistades y lotes del Centro Cívico</p>
        <div class="season-strip" aria-hidden="true">
            <span class="season-pill spring">Primavera</span>
            <span class="season-pill summer">Verano</span>
            <span class="season-pill fall">Otoño</span>
            <span class="season-pill winter">Invierno</span>
        </div>
    </header>

    <main class="stardew-menu-grid">
        <a href="planificador.php" class="parchment-card card-cultivos">
            <div class="card-ribbon ribbon-green">Disponible</div>
            <div class="parchment-icon-frame">
                <img src="Imagenes/Carambola.png" alt="Planificador de cultivos">
            </div>
            <h2>Planificador de Cultivos</h2>
            <p>Calcula oro por día, profit neto, fertilizantes, calendarios de crecimiento y secuencias de recultivo.</p>
            <div class="mini-crops-preview" aria-hidden="true">
                <img src="Imagenes/Chirivia.png" alt="">
                <img src="Imagenes/Fresa.png" alt="">
                <img src="Imagenes/Arandano.png" alt="">
                <img src="Imagenes/Calabaza.png" alt="">
            </div>
            <span class="wood-btn">Abrir Planificador →</span>
        </a>

        <a href="aldeanos.php" class="parchment-card card-aldeanos">
            <div class="card-ribbon ribbon-blue">Próximamente</div>
            <div class="parchment-icon-frame">
                <img src="Imagenes/aldeanos_icono.png" alt="Aldeanos del Pueblo">
            </div>
            <h2>Aldeanos del Pueblo</h2>
            <p>Consulta cumpleaños, regalos favoritos, horarios diarios y eventos de corazones con cada vecino.</p>
            <div class="mini-crops-preview" aria-hidden="true">
                <img src="Imagenes/Aldeanos/Pierre.png" alt="">
                <img src="Imagenes/Aldeanos/Robin.png" alt="">
                <img src="Imagenes/Aldeanos/Abigail.png" alt="">
            </div>
            <span class="wood-btn">Ver Aldeanos →</span>
        </a>

        <a href="centro_civico.php" class="parchment-card card-centro">
            <div class="card-ribbon ribbon-gold">Próximamente</div>
            <div class="parchment-icon-frame">
                <img src="Imagenes/centro_civico.png" alt="Centro Cívico">
            </div>
            <h2>Centro Cívico</h2>
            <p>Lleva el control de los lotes por sala, objetos necesarios de cada temporada y sus recompensas.</p>
            <span class="wood-btn">Ver Centro Cívico →</span>
        </a>
    </main>
</div>

</body>
</html>
