<?php
// Página principal de sTEArdew Valley
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>sTEArdew Valley - Inicio</title>
    <link rel="stylesheet" href="css/styles.css">
</head>
<body>

<div class="container home-container">
    <h1>sTEArdew Valley Guía</h1>
    <p class="home-subtitle">Selecciona una herramienta para planificar tu partida</p>

    <div class="menu-grid">
        <a href="planificador.php" class="menu-card card-cultivos">
            <div class="menu-icon">
                <img src="Imagenes/Carambola.png" alt="Planificador de cultivos">
            </div>
            <h2>Planificador de Cultivos</h2>
            <p>Calcula ganancias, oro por día, calendarios de crecimiento y secuencias de recultivo.</p>
            <span class="menu-cta">Abrir Planificador →</span>
        </a>

        <a href="aldeanos.php" class="menu-card card-aldeanos">
            <div class="menu-icon menu-emoji" aria-hidden="true">👥</div>
            <h2>Aldeanos del Pueblo</h2>
            <p>Consulta horarios, cumpleaños, regalos favoritos y eventos de amistad.</p>
            <span class="menu-cta">Ver Aldeanos →</span>
        </a>

        <a href="centro_civico.php" class="menu-card card-centro">
            <div class="menu-icon menu-emoji" aria-hidden="true">🏛️</div>
            <h2>Centro Cívico</h2>
            <p>Revisa los lotes, objetos necesarios por temporada y recompensas.</p>
            <span class="menu-cta">Ver Centro Cívico →</span>
        </a>
    </div>
</div>

</body>
</html>
