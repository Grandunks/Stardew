<?php
session_start();

require_once __DIR__ . '/includes/datos.php';
require_once __DIR__ . '/includes/funciones.php';

$allCultivos = obtenerCultivos();

if (!isset($_SESSION['plan_siembras']) || !is_array($_SESSION['plan_siembras'])) {
    $_SESSION['plan_siembras'] = [];
}

// Leer parámetros actuales de GET
$configurado = isset($_GET['configurado']) && $_GET['configurado'] === '1';
$ubicacionActiva = ($_GET['ubicacion'] ?? 'Granja') === 'Invernadero' ? 'Invernadero' : 'Granja';
$temporadasValidas = ['primavera', 'verano', 'otoño', 'invierno'];
$temporadaRaw = (string)($_GET['temporada'] ?? 'primavera');
$filtroTemporada = in_array($temporadaRaw, $temporadasValidas, true)
    ? $temporadaRaw
    : 'primavera';
$diaSeleccionado = max(1, min(28, (int)($_GET['dia'] ?? 1)));
$aceleradoresValidos = ['0', '0.10', '0.25', '0.35'];
$aceleradorRaw = (string)($_GET['acelerador'] ?? '0');
$acelerador = in_array($aceleradorRaw, $aceleradoresValidos, true)
    ? $aceleradorRaw
    : '0';
$cantidad = max(1, (int)($_GET['cantidad'] ?? 1));
$agricultor = isset($_GET['agricultor']) && $_GET['agricultor'] === '1';
$labrador = isset($_GET['labrador']) && $_GET['labrador'] === '1';

$categoriasValidas = ['Todos', 'Compradas', 'Especial', 'Recogidas'];
$categoriasActivas = $_GET['cats'] ?? ['Todos'];
if (!is_array($categoriasActivas)) {
    $categoriasActivas = ['Todos'];
}
$categoriasActivas = array_values(array_intersect($categoriasActivas, $categoriasValidas));
if (empty($categoriasActivas)) {
    $categoriasActivas = ['Todos'];
}

// Helper para construir la URL actual limpia
$buildUrl = function (array $overrides = []) use (
    $configurado,
    $ubicacionActiva,
    $filtroTemporada,
    $diaSeleccionado,
    $acelerador,
    $cantidad,
    $agricultor,
    $labrador,
    $categoriasActivas
): string {
    $params = [
        'ubicacion' => $overrides['ubicacion'] ?? $ubicacionActiva,
        'temporada' => $overrides['temporada'] ?? $filtroTemporada,
        'dia' => $overrides['dia'] ?? $diaSeleccionado,
        'acelerador' => $overrides['acelerador'] ?? $acelerador,
        'cantidad' => $overrides['cantidad'] ?? $cantidad,
        'cats' => $overrides['cats'] ?? $categoriasActivas,
    ];
    $estaConfigurado = array_key_exists('configurado', $overrides)
        ? (bool)$overrides['configurado']
        : $configurado;
    if ($estaConfigurado) {
        $params['configurado'] = '1';
    }
    if ($agricultor) {
        $params['agricultor'] = '1';
    }
    if ($labrador) {
        $params['labrador'] = '1';
    }
    return 'planificador.php?' . http_build_query($params);
};

// Manejar toggle de categoría (PRG para URL limpia)
if (isset($_GET['toggle_cat']) && in_array($_GET['toggle_cat'], $categoriasValidas, true)) {
    $cat = $_GET['toggle_cat'];
    if ($cat === 'Todos') {
        $nuevasCats = ['Todos'];
    } else {
        $nuevasCats = array_values(array_filter($categoriasActivas, fn($c) => $c !== 'Todos'));
        if (in_array($cat, $nuevasCats, true)) {
            $nuevasCats = array_values(array_filter($nuevasCats, fn($c) => $c !== $cat));
        } else {
            $nuevasCats[] = $cat;
        }
        if (empty($nuevasCats)) {
            $nuevasCats = ['Todos'];
        }
    }
    header('Location: ' . $buildUrl(['cats' => $nuevasCats, 'configurado' => true]));
    exit;
}

// Manejar acciones POST del calendario
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
    $accion = $_POST['accion'] ?? '';

    if ($accion === 'plantar_cultivo') {
        $nombreCultivo = $_POST['cultivo'] ?? '';
        $diaInicio = max(1, min(28, (int)($_POST['dia_inicio'] ?? $diaSeleccionado)));
        $cosechasDeseadas = max(1, (int)($_POST['cosechas'] ?? 1));
        $cObj = buscarCultivoPorNombre($allCultivos, $nombreCultivo);

        if ($cObj !== null) {
            // Calcular límite hasta la siguiente siembra (si existe) o fin de mes (28)
            $diaLimite = 28;
            foreach ($_SESSION['plan_siembras'] as $s) {
                if ((int)$s['dia_inicio'] > $diaInicio && (int)$s['dia_inicio'] < $diaLimite) {
                    $diaLimite = (int)$s['dia_inicio'];
                }
            }

            $stats = calcularStatsPorCosechas(
                $cObj,
                $acelerador,
                $agricultor,
                $labrador,
                $cantidad,
                $diaInicio,
                $diaLimite,
                $cosechasDeseadas,
                false
            );

            if ($stats['cosechas'] > 0) {
                // Reemplazar si ya había una siembra empezando exactamente ese mismo día
                $_SESSION['plan_siembras'] = array_values(array_filter(
                    $_SESSION['plan_siembras'],
                    fn($s) => (int)$s['dia_inicio'] !== $diaInicio
                ));

                $_SESSION['plan_siembras'][] = [
                    'nombre' => $nombreCultivo,
                    'dia_inicio' => $diaInicio,
                    'cosechas' => $stats['cosechas'],
                ];

                usort($_SESSION['plan_siembras'], fn($a, $b) => (int)$a['dia_inicio'] <=> (int)$b['dia_inicio']);

                // Mover selección al día en que termina (para poder replantar ese mismo día o elegir el siguiente)
                $siguienteDia = min(28, max(1, $stats['diaFin']));
                header('Location: ' . $buildUrl(['configurado' => true, 'dia' => $siguienteDia]));
                exit;
            }
        }
    } elseif ($accion === 'eliminar_siembra') {
        $idx = (int)($_POST['index'] ?? -1);
        if (isset($_SESSION['plan_siembras'][$idx])) {
            $diaEliminado = (int)$_SESSION['plan_siembras'][$idx]['dia_inicio'];
            array_splice($_SESSION['plan_siembras'], $idx, 1);
            header('Location: ' . $buildUrl(['configurado' => true, 'dia' => $diaEliminado]));
            exit;
        }
    } elseif ($accion === 'limpiar_plan') {
        $_SESSION['plan_siembras'] = [];
        header('Location: ' . $buildUrl(['configurado' => true, 'dia' => 1]));
        exit;
    }

    header('Location: ' . $buildUrl(['configurado' => true]));
    exit;
}

$nombresAcelerador = [
    '0' => 'Sin acelerador',
    '0.10' => 'Acelerador básico (10%)',
    '0.25' => 'Acelerador de lujo (25%)',
    '0.35' => 'Hipersuministro (35%)',
];

$nombresTemporada = [
    'primavera' => 'Primavera',
    'verano' => 'Verano',
    'otoño' => 'Otoño',
    'invierno' => 'Invierno',
];

$siembras = $_SESSION['plan_siembras'];
$urlCambiarConfig = $buildUrl(['configurado' => false]);
$actionBaseUrl = $buildUrl(['configurado' => true]);

$mapaDias = [];
$sugerencias = [];
$top5 = [];
$otrosCultivos = [];
$diaLimite = 28;
$resumenSiembras = [];
$totalInversionMes = 0;
$totalOroMes = 0;
$totalProfitMes = 0;
$costoFertilizanteMes = ($acelerador === '0.10') ? (100 * $cantidad) : (($acelerador === '0.25') ? (150 * $cantidad) : 0);

if ($configurado) {
    $mapaDias = simularMapaPlan($siembras, $acelerador, $agricultor, $allCultivos);

    // Determinar límite hasta la siguiente siembra existente (si hay una después de $diaSeleccionado)
    foreach ($siembras as $s) {
        if ((int)$s['dia_inicio'] > $diaSeleccionado && (int)$s['dia_inicio'] < $diaLimite) {
            $diaLimite = (int)$s['dia_inicio'];
        }
    }

    $sugerencias = calcularSugerenciasDia(
        $diaSeleccionado,
        $diaLimite,
        $ubicacionActiva,
        $filtroTemporada,
        $categoriasActivas,
        $acelerador,
        $agricultor,
        $labrador,
        $cantidad,
        $allCultivos
    );

    $top5 = array_slice($sugerencias, 0, 5);
    $otrosCultivos = array_slice($sugerencias, 5);

    // Calcular resumen del carrito mensual
    foreach ($siembras as $idx => $s) {
        $cObj = buscarCultivoPorNombre($allCultivos, $s['nombre']);
        if ($cObj === null) {
            continue;
        }
        $statsS = calcularStatsPorCosechas(
            $cObj,
            $acelerador,
            $agricultor,
            $labrador,
            $cantidad,
            (int)$s['dia_inicio'],
            28,
            (int)$s['cosechas'],
            false
        );
        $totalInversionMes += $statsS['inversionSemillas'];
        $totalOroMes += $statsS['oroBrutoTotal'];
        $resumenSiembras[] = [
            'index' => $idx,
            'nombre' => $s['nombre'],
            'dia_inicio' => (int)$s['dia_inicio'],
            'dia_fin' => $statsS['diaFin'],
            'cosechas' => $statsS['cosechas'],
            'semillas_total' => $statsS['semillasPorParcela'] * $cantidad,
            'inversion' => $statsS['inversionSemillas'],
            'oro' => $statsS['oroBrutoTotal'],
            'profit' => $statsS['profitTotal'],
        ];
    }

    if (!empty($resumenSiembras)) {
        $totalInversionMes += $costoFertilizanteMes;
    }
    $totalProfitMes = $totalOroMes - $totalInversionMes;
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Planificador de Cultivos - Steardew Valley</title>
    <link rel="stylesheet" href="css/styles.css">
</head>
<body class="planner-body">

<div class="planner-shell">
    <header class="planner-topbar">
        <a href="index.php" class="btn-volver-sutil">← Volver al inicio</a>
        <div class="planner-heading">
            <h1>Planificador de Cultivos</h1>
            <?php if ($configurado): ?>
                <span class="planner-period-badge">
                    <?= $ubicacionActiva === 'Granja' ? e($nombresTemporada[$filtroTemporada]) : 'Invernadero / Isla' ?>
                </span>
            <?php endif; ?>
        </div>
    </header>

    <?php if (!$configurado): ?>
        <!-- PASO 1: CONFIGURACIÓN INICIAL GUIADA -->
        <form method="GET" action="planificador.php" class="setup-wizard">
            <input type="hidden" name="configurado" value="1">
            <input type="hidden" name="temporada" value="<?= e($filtroTemporada) ?>">
            <input type="hidden" name="cantidad" value="<?= $cantidad ?>">
            <?php foreach ($categoriasActivas as $catActiva): ?>
                <input type="hidden" name="cats[]" value="<?= e($catActiva) ?>">
            <?php endforeach; ?>

            <div class="setup-intro">
                <h2>Configura tu siembra</h2>
                <p>Elige dónde vas a plantar, si usarás fertilizante acelerador, tus perks y el día de inicio.</p>
            </div>

            <fieldset class="setup-step">
                <legend><span class="step-num">1</span> ¿Dónde vas a plantar?</legend>
                <div class="setup-options-grid setup-grid-2">
                    <label class="setup-option-card">
                        <input type="radio" name="ubicacion" value="Granja" <?= $ubicacionActiva === 'Granja' ? 'checked' : '' ?>>
                        <img class="setup-option-icon" src="Imagenes/Planificador/Granja.png" alt="Granja del Abuelo">
                        <div class="setup-option-body">
                            <strong>Granja del Abuelo</strong>
                            <span>Cultivos por estación (ciclos de 28 días)</span>
                        </div>
                    </label>

                    <label class="setup-option-card">
                        <input type="radio" name="ubicacion" value="Invernadero" <?= $ubicacionActiva === 'Invernadero' ? 'checked' : '' ?>>
                        <img class="setup-option-icon" src="Imagenes/Planificador/invernadero.png" alt="Invernadero">
                        <div class="setup-option-body">
                            <strong>Invernadero / Isla Jengibre</strong>
                            <span>Cualquier cultivo todo el año (sin cambio de estación)</span>
                        </div>
                    </label>
                </div>
            </fieldset>

            <fieldset class="setup-step">
                <legend><span class="step-num">2</span> ¿Vas a utilizar algún acelerador?</legend>
                <div class="setup-options-grid setup-grid-4">
                    <label class="setup-option-card">
                        <input type="radio" name="acelerador" value="0" <?= $acelerador === '0' ? 'checked' : '' ?>>
                        <span class="setup-option-noicon" aria-hidden="true">—</span>
                        <div class="setup-option-body">
                            <strong>Ninguno</strong>
                            <span>Velocidad normal</span>
                        </div>
                    </label>

                    <label class="setup-option-card">
                        <input type="radio" name="acelerador" value="0.10" <?= $acelerador === '0.10' ? 'checked' : '' ?>>
                        <img class="setup-option-icon" src="Imagenes/Fases/Basic_Speed-Gro.png" alt="">
                        <div class="setup-option-body">
                            <strong>Acelerador básico</strong>
                            <span>+10% velocidad de crecimiento</span>
                        </div>
                    </label>

                    <label class="setup-option-card">
                        <input type="radio" name="acelerador" value="0.25" <?= $acelerador === '0.25' ? 'checked' : '' ?>>
                        <img class="setup-option-icon" src="Imagenes/Fases/Deluxe_Speed-Gro.png" alt="">
                        <div class="setup-option-body">
                            <strong>Acelerador de lujo</strong>
                            <span>+25% velocidad de crecimiento</span>
                        </div>
                    </label>

                    <label class="setup-option-card">
                        <input type="radio" name="acelerador" value="0.35" <?= $acelerador === '0.35' ? 'checked' : '' ?>>
                        <img class="setup-option-icon" src="Imagenes/Fases/Hyper_Speed-Gro.png" alt="">
                        <div class="setup-option-body">
                            <strong>Hipersuministro</strong>
                            <span>+35% velocidad de crecimiento</span>
                        </div>
                    </label>
                </div>
            </fieldset>

            <fieldset class="setup-step">
                <legend><span class="step-num">3</span> ¿Tienes perks de profesión activos?</legend>
                <div class="setup-options-grid setup-grid-2">
                    <label class="setup-option-card">
                        <input type="checkbox" name="agricultor" value="1" <?= $agricultor ? 'checked' : '' ?>>
                        <img class="setup-option-icon" src="Imagenes/Planificador/Agricultor.png" alt="Agricultor">
                        <div class="setup-option-body">
                            <strong>Agricultor</strong>
                            <span>Los cultivos crecen un 10% más rápido</span>
                        </div>
                    </label>

                    <label class="setup-option-card">
                        <input type="checkbox" name="labrador" value="1" <?= $labrador ? 'checked' : '' ?>>
                        <img class="setup-option-icon" src="Imagenes/Planificador/Labrador.png" alt="Labrador">
                        <div class="setup-option-body">
                            <strong>Labrador</strong>
                            <span>Los cultivos se venden un 10% más caros</span>
                        </div>
                    </label>
                </div>
            </fieldset>

            <fieldset class="setup-step">
                <legend><span class="step-num">4</span> ¿Qué día vas a empezar a cultivar?</legend>
                <div class="setup-dia-box">
                    <label for="setupDia">Día de inicio (1 - 28):</label>
                    <input type="number" id="setupDia" name="dia" value="<?= $diaSeleccionado ?>" min="1" max="28" class="setup-dia-input">
                    <span class="setup-dia-hint">Luego podrás hacer clic en cualquier día del calendario para ir armando el mes.</span>
                </div>
            </fieldset>

            <div class="setup-actions">
                <button type="submit" class="btn-setup-submit">Iniciar planificador →</button>
            </div>
        </form>

    <?php else: ?>
        <!-- PASO 2: CALENDARIO INTERACTIVO + TOP 5 RENTABLES -->
        <div class="config-summary-bar">
            <div class="summary-chips">
                <span class="summary-chip chip-ubi">
                    <?= $ubicacionActiva === 'Granja' ? 'Granja del Abuelo' : 'Invernadero / Isla Jengibre' ?>
                </span>
                <span class="summary-chip"><?= e($nombresAcelerador[$acelerador]) ?></span>
                <?php if ($agricultor): ?>
                    <span class="summary-chip chip-perk">Agricultor (+10% crec.)</span>
                <?php endif; ?>
                <?php if ($labrador): ?>
                    <span class="summary-chip chip-perk">Labrador (+10% venta)</span>
                <?php endif; ?>
            </div>
            <a href="<?= e($urlCambiarConfig) ?>" class="btn-cambiar-config">⚙ Cambiar configuración</a>
        </div>

        <form method="GET" action="planificador.php" class="planner-controls-bar">
            <input type="hidden" name="configurado" value="1">
            <input type="hidden" name="ubicacion" value="<?= e($ubicacionActiva) ?>">
            <input type="hidden" name="acelerador" value="<?= e($acelerador) ?>">
            <input type="hidden" name="dia" value="<?= $diaSeleccionado ?>">
            <?php if ($agricultor): ?>
                <input type="hidden" name="agricultor" value="1">
            <?php endif; ?>
            <?php if ($labrador): ?>
                <input type="hidden" name="labrador" value="1">
            <?php endif; ?>
            <?php foreach ($categoriasActivas as $catActiva): ?>
                <input type="hidden" name="cats[]" value="<?= e($catActiva) ?>">
            <?php endforeach; ?>

            <div class="controls-row controls-inputs-row">
                <?php if ($ubicacionActiva === 'Granja'): ?>
                    <div class="control-item">
                        <label for="selectTemporada">Estación</label>
                        <select id="selectTemporada" name="temporada">
                            <option value="primavera" <?= $filtroTemporada === 'primavera' ? 'selected' : '' ?>>Primavera</option>
                            <option value="verano" <?= $filtroTemporada === 'verano' ? 'selected' : '' ?>>Verano</option>
                            <option value="otoño" <?= $filtroTemporada === 'otoño' ? 'selected' : '' ?>>Otoño</option>
                            <option value="invierno" <?= $filtroTemporada === 'invierno' ? 'selected' : '' ?>>Invierno</option>
                        </select>
                    </div>
                <?php else: ?>
                    <input type="hidden" name="temporada" value="<?= e($filtroTemporada) ?>">
                <?php endif; ?>

                <div class="control-item">
                    <label for="inputCantidad">Cantidad de parcelas / semillas</label>
                    <input type="number" id="inputCantidad" name="cantidad" value="<?= $cantidad ?>" min="1">
                </div>

                <div class="pill-group" id="contenedorFiltros">
                    <button type="submit" name="toggle_cat" value="Todos"
                            class="pill-btn <?= in_array('Todos', $categoriasActivas, true) ? 'active-green' : '' ?>">Todos</button>
                    <button type="submit" name="toggle_cat" value="Compradas"
                            class="pill-btn <?= in_array('Compradas', $categoriasActivas, true) ? 'active-blue' : '' ?>">Compradas</button>
                    <button type="submit" name="toggle_cat" value="Especial"
                            class="pill-btn <?= in_array('Especial', $categoriasActivas, true) ? 'active-purple' : '' ?>">Especial</button>
                    <button type="submit" name="toggle_cat" value="Recogidas"
                            class="pill-btn <?= in_array('Recogidas', $categoriasActivas, true) ? 'active-brown' : '' ?>">Recogidas</button>
                </div>

                <button type="submit" class="btn-calcular-sutil">Actualizar</button>
            </div>
        </form>

        <div class="planner-workspace">
            <!-- COLUMNA IZQUIERDA: CALENDARIO + RESUMEN DEL MES -->
            <div class="workspace-calendar-col">
                <div class="workspace-card">
                    <div class="workspace-card-head">
                        <div>
                            <h2>Calendario del Mes</h2>
                            <p>Haz clic en un día libre o en el día de cosecha para elegir tu siguiente cultivo.</p>
                        </div>
                        <?php if (!empty($siembras)): ?>
                            <form method="POST" action="<?= e($actionBaseUrl) ?>" style="margin:0;">
                                <input type="hidden" name="accion" value="limpiar_plan">
                                <button type="submit" class="btn-limpiar-plan">Limpiar mes</button>
                            </form>
                        <?php endif; ?>
                    </div>

                    <?= renderCalendarioInteractivo(
                        $mapaDias,
                        $diaSeleccionado,
                        fn(int $d) => $buildUrl(['configurado' => true, 'dia' => $d]),
                        ($ubicacionActiva === 'Granja' ? $nombresTemporada[$filtroTemporada] : 'Invernadero') . ' — Día ' . $diaSeleccionado . ' seleccionado'
                    ) ?>

                    <div class="cal-legend">
                        <span class="legend-item"><i class="leg-dot leg-sel"></i> Día seleccionado</span>
                        <span class="legend-item"><i class="leg-dot leg-plant"></i> Día de siembra</span>
                        <span class="legend-item"><i class="leg-dot leg-free"></i> Casilla libre</span>
                    </div>
                </div>

                <div class="workspace-card">
                    <div class="workspace-card-head">
                        <h2>Tu Plan del Mes y Carrito</h2>
                    </div>

                    <?php if (empty($resumenSiembras)): ?>
                        <p class="empty-plan-msg">
                            Aún no has agregado cultivos al calendario. Selecciona un cultivo sugerido a la derecha para rellenar desde el <strong>Día <?= $diaSeleccionado ?></strong>.
                        </p>
                    <?php else: ?>
                        <div class="plan-list">
                            <?php foreach ($resumenSiembras as $item): ?>
                                <div class="plan-list-item">
                                    <div class="plan-item-left">
                                        <img src="<?= e(getIconUrl($item['nombre'])) ?>" alt="" class="plan-item-icon">
                                        <div>
                                            <strong><?= e($item['nombre']) ?></strong>
                                            <div class="plan-item-meta">
                                                Día <?= $item['dia_inicio'] ?> → <?= $item['dia_fin'] ?>
                                                • <?= $item['cosechas'] ?> <?= $item['cosechas'] === 1 ? 'cosecha' : 'cosechas' ?>
                                                • Semillas: x<?= $item['semillas_total'] ?>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="plan-item-right">
                                        <span class="plan-item-profit">+$<?= number_format($item['profit'], 0, '.', '') ?></span>
                                        <form method="POST" action="<?= e($actionBaseUrl) ?>" style="margin:0;">
                                            <input type="hidden" name="accion" value="eliminar_siembra">
                                            <input type="hidden" name="index" value="<?= $item['index'] ?>">
                                            <button type="submit" class="btn-quitar-siembra" title="Quitar siembra">✕</button>
                                        </form>
                                    </div>
                                </div>
                            <?php endforeach; ?>
                        </div>

                        <div class="resumen-caja plan-totals-box">
                            <?php if ($costoFertilizanteMes > 0): ?>
                                <div class="resumen-fila resumen-inversion">
                                    <span>Fertilizante (x<?= $cantidad ?>):</span>
                                    <span>-$<?= $costoFertilizanteMes ?></span>
                                </div>
                            <?php endif; ?>
                            <div class="resumen-fila resumen-inversion">
                                <span>Inversión Total:</span>
                                <span><strong>$<?= number_format($totalInversionMes, 0, '.', '') ?></strong></span>
                            </div>
                            <div class="resumen-fila resumen-venta">
                                <span>Venta Total:</span>
                                <span><strong>$<?= number_format($totalOroMes, 0, '.', '') ?></strong></span>
                            </div>
                            <hr class="resumen-hr">
                            <div class="resumen-fila resumen-profit">
                                <span><strong>Profit Neto del Mes:</strong></span>
                                <span class="resumen-profit-val">$<?= number_format($totalProfitMes, 0, '.', '') ?></span>
                            </div>
                        </div>
                    <?php endif; ?>
                </div>
            </div>

            <!-- COLUMNA DERECHA: TOP 5 CULTIVOS MÁS RENTABLES -->
            <div class="workspace-suggestions-col">
                <div class="workspace-card">
                    <div class="workspace-card-head">
                        <div>
                            <h2>Top 5 más rentables — Día <?= $diaSeleccionado ?></h2>
                            <p>
                                Ordenados por mayor <strong>Profit Neto</strong> hasta el Día <?= $diaLimite ?>
                                (<?= max(0, $diaLimite - $diaSeleccionado) ?> días disponibles).
                            </p>
                        </div>
                    </div>

                    <?php if (empty($top5)): ?>
                        <div class="no-crops-alert">
                            <strong>No alcanza el tiempo desde el Día <?= $diaSeleccionado ?></strong>
                            <p>Ningún cultivo alcanza a madurar antes del Día <?= $diaLimite ?>. Haz clic en un día anterior o limpia el mes.</p>
                        </div>
                    <?php else: ?>
                        <div class="top5-suggestions-list">
                            <?php foreach ($top5 as $rank => $c): ?>
                                <div class="sug-card">
                                    <div class="sug-card-top">
                                        <div class="sug-rank">#<?= $rank + 1 ?></div>
                                        <img src="<?= e(getIconUrl($c['nombre'])) ?>" alt="<?= e($c['nombre']) ?>" class="sug-icon">
                                        <div class="sug-info">
                                            <strong><?= e($c['nombre']) ?></strong>
                                            <span>
                                                <?= e($c['descripcion']) ?> •
                                                <?= $c['diasCrecimientoEfectivo'] ?>d crec.
                                                <?= !empty($c['rebrote']) ? '• Rebrote ' . (int)$c['dias_rebrote'] . 'd' : '' ?>
                                            </span>
                                        </div>
                                        <div class="sug-profit-badge">
                                            <small>Profit máx.</small>
                                            <strong>$<?= number_format($c['profitTotal'], 0, '.', '') ?></strong>
                                        </div>
                                    </div>

                                    <div class="sug-metrics-strip">
                                        <span>Inversión: <strong>$<?= number_format($c['inversionSemillas'], 0, '.', '') ?></strong></span>
                                        <span>Oro/día: <strong>$<?= e($c['gpd']) ?></strong></span>
                                        <span>Máx: <strong><?= $c['maxCosechas'] ?> <?= $c['maxCosechas'] === 1 ? 'cosecha' : 'cosechas' ?></strong></span>
                                    </div>

                                    <form method="POST" action="<?= e($actionBaseUrl) ?>" class="sug-plant-form">
                                        <input type="hidden" name="accion" value="plantar_cultivo">
                                        <input type="hidden" name="cultivo" value="<?= e($c['nombre']) ?>">
                                        <input type="hidden" name="dia_inicio" value="<?= $diaSeleccionado ?>">

                                        <div class="sug-harvest-select">
                                            <label for="cos-top-<?= $rank ?>">Cosechar:</label>
                                            <select id="cos-top-<?= $rank ?>" name="cosechas">
                                                <?php for ($k = 1; $k <= $c['maxCosechas']; $k++): ?>
                                                    <?php
                                                        $stK = calcularStatsPorCosechas(
                                                            $c,
                                                            $acelerador,
                                                            $agricultor,
                                                            $labrador,
                                                            $cantidad,
                                                            $diaSeleccionado,
                                                            $diaLimite,
                                                            $k,
                                                            false
                                                        );
                                                    ?>
                                                    <option value="<?= $k ?>" <?= $k === $c['maxCosechas'] ? 'selected' : '' ?>>
                                                        <?= $k ?> <?= $k === 1 ? 'vez' : 'veces' ?> (hasta día <?= $stK['diaFin'] ?> • +$<?= number_format($stK['profitTotal'], 0, '.', '') ?>)
                                                    </option>
                                                <?php endfor; ?>
                                            </select>
                                        </div>

                                        <button type="submit" class="btn-plantar-sug">
                                            Plantar Día <?= $diaSeleccionado ?> →
                                        </button>
                                    </form>
                                </div>
                            <?php endforeach; ?>
                        </div>

                        <?php if (!empty($otrosCultivos)): ?>
                            <details class="otros-cultivos-details">
                                <summary>Ver otros cultivos disponibles (<?= count($otrosCultivos) ?>)</summary>
                                <div class="otros-cultivos-list">
                                    <?php foreach ($otrosCultivos as $idxOtro => $c): ?>
                                        <div class="sug-card sug-card-compact">
                                            <div class="sug-card-top">
                                                <img src="<?= e(getIconUrl($c['nombre'])) ?>" alt="<?= e($c['nombre']) ?>" class="sug-icon">
                                                <div class="sug-info">
                                                    <strong><?= e($c['nombre']) ?></strong>
                                                    <span><?= $c['diasCrecimientoEfectivo'] ?>d • Máx <?= $c['maxCosechas'] ?> cos. • Inv: $<?= number_format($c['inversionSemillas'], 0, '.', '') ?></span>
                                                </div>
                                                <div class="sug-profit-badge">
                                                    <strong>$<?= number_format($c['profitTotal'], 0, '.', '') ?></strong>
                                                </div>
                                            </div>
                                            <form method="POST" action="<?= e($actionBaseUrl) ?>" class="sug-plant-form">
                                                <input type="hidden" name="accion" value="plantar_cultivo">
                                                <input type="hidden" name="cultivo" value="<?= e($c['nombre']) ?>">
                                                <input type="hidden" name="dia_inicio" value="<?= $diaSeleccionado ?>">
                                                <div class="sug-harvest-select">
                                                    <select name="cosechas">
                                                        <?php for ($k = 1; $k <= $c['maxCosechas']; $k++): ?>
                                                            <option value="<?= $k ?>" <?= $k === $c['maxCosechas'] ? 'selected' : '' ?>>
                                                                <?= $k ?> <?= $k === 1 ? 'vez' : 'veces' ?>
                                                            </option>
                                                        <?php endfor; ?>
                                                    </select>
                                                </div>
                                                <button type="submit" class="btn-plantar-sug">Plantar Día <?= $diaSeleccionado ?></button>
                                            </form>
                                        </div>
                                    <?php endforeach; ?>
                                </div>
                            </details>
                        <?php endif; ?>
                    <?php endif; ?>
                </div>
            </div>
        </div>
    <?php endif; ?>
</div>

</body>
</html>
