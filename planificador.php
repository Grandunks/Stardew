<?php
session_start();

require_once __DIR__ . '/includes/datos.php';
require_once __DIR__ . '/includes/funciones.php';

$allCultivos = obtenerCultivos();

if (!isset($_SESSION['replantes']) || !is_array($_SESSION['replantes'])) {
    $_SESSION['replantes'] = [];
}

// Leer parámetros actuales de GET
$ubicacionActiva = ($_GET['ubicacion'] ?? 'Granja') === 'Invernadero' ? 'Invernadero' : 'Granja';
$temporadasValidas = ['primavera', 'verano', 'otoño', 'invierno'];
$temporadaRaw = (string)($_GET['temporada'] ?? 'primavera');
$filtroTemporada = in_array($temporadaRaw, $temporadasValidas, true)
    ? $temporadaRaw
    : 'primavera';
$diaActual = max(1, min(28, (int)($_GET['dia'] ?? 1)));
$aceleradoresValidos = ['0', '0.10', '0.25', '0.35'];
$aceleradorRaw = (string)($_GET['acelerador'] ?? '0');
$acelerador = in_array($aceleradorRaw, $aceleradoresValidos, true)
    ? $aceleradorRaw
    : '0';
$cantidad = max(1, (int)($_GET['cantidad'] ?? 1));
$agricultor = isset($_GET['agricultor']) && $_GET['agricultor'] === '1';
$labrador = isset($_GET['labrador']) && $_GET['labrador'] === '1';
$cultivoAbierto = $_GET['abierto'] ?? '';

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
    $ubicacionActiva,
    $filtroTemporada,
    $diaActual,
    $acelerador,
    $cantidad,
    $agricultor,
    $labrador,
    $categoriasActivas
): string {
    $params = [
        'ubicacion' => $overrides['ubicacion'] ?? $ubicacionActiva,
        'temporada' => $overrides['temporada'] ?? $filtroTemporada,
        'dia' => $overrides['dia'] ?? $diaActual,
        'acelerador' => $overrides['acelerador'] ?? $acelerador,
        'cantidad' => $overrides['cantidad'] ?? $cantidad,
        'cats' => $overrides['cats'] ?? $categoriasActivas,
    ];
    if ($agricultor) {
        $params['agricultor'] = '1';
    }
    if ($labrador) {
        $params['labrador'] = '1';
    }
    if (!empty($overrides['abierto'])) {
        $params['abierto'] = $overrides['abierto'];
    }
    return 'planificador.php?' . http_build_query($params);
};

// Manejar botones de Ubicación o Categoría (PRG para URL limpia)
if (isset($_GET['set_ubicacion']) && in_array($_GET['set_ubicacion'], ['Granja', 'Invernadero'], true)) {
    header('Location: ' . $buildUrl(['ubicacion' => $_GET['set_ubicacion']]));
    exit;
}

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
    header('Location: ' . $buildUrl(['cats' => $nuevasCats]));
    exit;
}

// Manejar acciones POST de replantes
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
    $accion = $_POST['accion'] ?? '';
    $nombreCultivo = $_POST['cultivo'] ?? '';

    if ($nombreCultivo !== '' && buscarCultivoPorNombre($allCultivos, $nombreCultivo) !== null) {
        if ($accion === 'agregar_replante') {
            if (!isset($_SESSION['replantes'][$nombreCultivo])) {
                $_SESSION['replantes'][$nombreCultivo] = [];
            }
            $lista = $_SESSION['replantes'][$nombreCultivo];
            if (!empty($lista)) {
                $ultimoDia = (int)$lista[count($lista) - 1]['dia'];
                $diaSugerido = $ultimoDia + 5;
            } else {
                $diaSugerido = $diaActual + 10;
            }
            $diaSugerido = min(28, max(1, $diaSugerido));
            $_SESSION['replantes'][$nombreCultivo][] = ['dia' => $diaSugerido, 'seleccionado' => null];
        } elseif ($accion === 'eliminar_replante') {
            $idx = (int)($_POST['index'] ?? -1);
            if (isset($_SESSION['replantes'][$nombreCultivo][$idx])) {
                array_splice($_SESSION['replantes'][$nombreCultivo], $idx, 1);
                if (empty($_SESSION['replantes'][$nombreCultivo])) {
                    unset($_SESSION['replantes'][$nombreCultivo]);
                }
            }
        } elseif ($accion === 'cambiar_dia') {
            $idx = (int)($_POST['index'] ?? -1);
            $nuevoDia = max(1, min(28, (int)($_POST['nuevo_dia'] ?? 1)));
            if (isset($_SESSION['replantes'][$nombreCultivo][$idx])) {
                $_SESSION['replantes'][$nombreCultivo][$idx]['dia'] = $nuevoDia;
                $_SESSION['replantes'][$nombreCultivo][$idx]['seleccionado'] = null;
            }
        } elseif ($accion === 'seleccionar_replante') {
            $idx = (int)($_POST['index'] ?? -1);
            $seleccionado = $_POST['seleccionado'] ?? '';
            if (
                isset($_SESSION['replantes'][$nombreCultivo][$idx])
                && buscarCultivoPorNombre($allCultivos, $seleccionado) !== null
            ) {
                $_SESSION['replantes'][$nombreCultivo][$idx]['seleccionado'] = $seleccionado;
            }
        }
    }

    $anchor = $nombreCultivo !== '' ? '#fila-' . slugCultivo($nombreCultivo) : '';
    header('Location: ' . $buildUrl(['abierto' => $nombreCultivo]) . $anchor);
    exit;
}

$estadoReplantes = $_SESSION['replantes'];

// Calcular días disponibles según ubicación
$indiceTemporada = array_search($filtroTemporada, $temporadasValidas, true);
$diasDisponibles = ($ubicacionActiva === 'Granja')
    ? (28 - $diaActual)
    : (112 - (($indiceTemporada * 28) + $diaActual));
$tituloOroTotal = ($ubicacionActiva === 'Granja') ? 'Oro Total fin de mes' : 'Oro Total fin de año';

// Filtrar y calcular estadísticas
$filtrados = filtrarCultivos($allCultivos, $ubicacionActiva, $filtroTemporada, $categoriasActivas);
$calculados = [];
foreach ($filtrados as $c) {
    $replantesCultivo = $estadoReplantes[$c['nombre']] ?? [];
    $stats = calcularStats(
        $c,
        $acelerador,
        $agricultor,
        $labrador,
        $cantidad,
        $diasDisponibles,
        $diaActual,
        $ubicacionActiva,
        $allCultivos,
        $replantesCultivo
    );
    $calculados[] = array_merge($c, $stats);
}

usort($calculados, fn($a, $b) => $b['profitTotal'] <=> $a['profitTotal']);
$actionBaseUrl = $buildUrl();
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>sTEArdew Valley Planificador</title>
    <link rel="stylesheet" href="css/styles.css">
</head>
<body>

<div class="container">
    <div class="top-nav">
        <a href="index.php" class="btn-volver">← Volver al inicio</a>
    </div>
    <h1>Planificador de Cosechas para TEAS</h1>

    <form method="GET" action="planificador.php" class="controles">
        <input type="hidden" name="ubicacion" value="<?= e($ubicacionActiva) ?>">
        <?php foreach ($categoriasActivas as $catActiva): ?>
            <input type="hidden" name="cats[]" value="<?= e($catActiva) ?>">
        <?php endforeach; ?>

        <div class="filtros-ubicacion" id="contenedorUbicacion">
            <button type="submit" name="set_ubicacion" value="Granja"
                    class="btn-ubicacion <?= $ubicacionActiva === 'Granja' ? 'active' : '' ?>"
                    data-ubi="Granja">Granja del Abuelo</button>
            <button type="submit" name="set_ubicacion" value="Invernadero"
                    class="btn-ubicacion <?= $ubicacionActiva === 'Invernadero' ? 'active' : '' ?>"
                    data-ubi="Invernadero">Invernadero / Isla</button>
        </div>

        <div class="filtros-obtencion" id="contenedorFiltros">
            <button type="submit" name="toggle_cat" value="Todos"
                    class="btn-filtro <?= in_array('Todos', $categoriasActivas, true) ? 'active' : '' ?>"
                    data-cat="Todos">Todos los Cultivos</button>
            <button type="submit" name="toggle_cat" value="Compradas"
                    class="btn-filtro <?= in_array('Compradas', $categoriasActivas, true) ? 'active' : '' ?>"
                    data-cat="Compradas">Compradas (Oro)</button>
            <button type="submit" name="toggle_cat" value="Especial"
                    class="btn-filtro <?= in_array('Especial', $categoriasActivas, true) ? 'active' : '' ?>"
                    data-cat="Especial">Especial (Festivales/Isla)</button>
            <button type="submit" name="toggle_cat" value="Recogidas"
                    class="btn-filtro <?= in_array('Recogidas', $categoriasActivas, true) ? 'active' : '' ?>"
                    data-cat="Recogidas">Recogidas/Encontradas</button>
        </div>

        <div class="control-group">
            <label for="selectTemporada">Temporada Inicial:</label>
            <select id="selectTemporada" name="temporada">
                <option value="primavera" <?= $filtroTemporada === 'primavera' ? 'selected' : '' ?>>Primavera</option>
                <option value="verano" <?= $filtroTemporada === 'verano' ? 'selected' : '' ?>>Verano</option>
                <option value="otoño" <?= $filtroTemporada === 'otoño' ? 'selected' : '' ?>>Otoño</option>
                <option value="invierno" <?= $filtroTemporada === 'invierno' ? 'selected' : '' ?>>Invierno</option>
            </select>
        </div>

        <div class="control-group">
            <label for="inputDia">Día de Siembra (1-28):</label>
            <input type="number" id="inputDia" name="dia" value="<?= $diaActual ?>" min="1" max="28">
        </div>

        <div class="control-group">
            <label for="selectAcelerador">Fertilizante:</label>
            <select id="selectAcelerador" name="acelerador">
                <option value="0" <?= $acelerador === '0' ? 'selected' : '' ?>>Ninguno</option>
                <option value="0.10" <?= $acelerador === '0.10' ? 'selected' : '' ?>>Acelerador básico (10%)</option>
                <option value="0.25" <?= $acelerador === '0.25' ? 'selected' : '' ?>>Acelerador de lujo (25%)</option>
                <option value="0.35" <?= $acelerador === '0.35' ? 'selected' : '' ?>>Hipersuministro (35%)</option>
            </select>
        </div>

        <div class="control-group">
            <label for="inputCantidad">Cantidad:</label>
            <input type="number" id="inputCantidad" name="cantidad" value="<?= $cantidad ?>" min="1">
        </div>

        <div class="control-group control-group-inline">
            <input type="checkbox" id="checkAgricultor" name="agricultor" value="1" <?= $agricultor ? 'checked' : '' ?>>
            <label for="checkAgricultor">Agricultor (+10% crec.)</label>
        </div>

        <div class="control-group control-group-inline">
            <input type="checkbox" id="checkLabrador" name="labrador" value="1" <?= $labrador ? 'checked' : '' ?>>
            <label for="checkLabrador">Labrador (+10% venta)</label>
        </div>

        <button type="submit" class="btn-aplicar">Calcular</button>
    </form>

    <table id="tablaCultivos">
        <thead>
            <tr>
                <th>Cultivo</th>
                <th>Cosechas</th>
                <th>Inversión</th>
                <th>Oro por dia</th>
                <th id="tituloOroTotal"><?= e($tituloOroTotal) ?></th>
                <th>Profit Neto</th>
                <th>Obtención</th>
            </tr>
        </thead>
        <?php foreach ($calculados as $c): ?>
            <?php
                $noDaTiempo = ($c['cosechas'] === 0);
                $slug = slugCultivo($c['nombre']);
                $estaAbierto = ($cultivoAbierto === $c['nombre']);
                $replantesCultivo = $estadoReplantes[$c['nombre']] ?? [];
            ?>
            <tbody class="cultivo-grupo" id="fila-<?= e($slug) ?>">
                <tr class="fila-principal <?= $noDaTiempo ? 'sin-tiempo' : '' ?>">
                    <td>
                        <input type="checkbox" id="det-<?= e($slug) ?>" class="toggle-det" <?= $estaAbierto ? 'checked' : '' ?>>
                        <label for="det-<?= e($slug) ?>" class="row-trigger">
                            <div class="crop-info">
                                <img class="crop-icon" src="<?= e(getIconUrl($c['nombre'])) ?>" alt="<?= e($c['nombre']) ?>">
                                <strong><?= e($c['nombre']) ?></strong>
                            </div>
                        </label>
                    </td>
                    <td class="cosecha-count">
                        <label for="det-<?= e($slug) ?>" class="row-trigger"><?= $noDaTiempo ? '0' : $c['cosechas'] ?></label>
                    </td>
                    <td>
                        <label for="det-<?= e($slug) ?>" class="row-trigger">
                            <span class="inversion-badge">$ <?= number_format($c['inversionTotal'], 0, '.', '') ?></span>
                        </label>
                    </td>
                    <td>
                        <label for="det-<?= e($slug) ?>" class="row-trigger">
                            <span class="gpd-badge">$ <?= e($c['gpd']) ?></span>
                        </label>
                    </td>
                    <td>
                        <label for="det-<?= e($slug) ?>" class="row-trigger">
                            <span class="gold-badge">$ <?= number_format($c['oroBrutoTotal'], 0, '.', '') ?></span>
                        </label>
                    </td>
                    <td>
                        <label for="det-<?= e($slug) ?>" class="row-trigger">
                            <span class="profit-badge">$ <?= number_format($c['profitTotal'], 0, '.', '') ?></span>
                        </label>
                    </td>
                    <td class="desc">
                        <label for="det-<?= e($slug) ?>" class="row-trigger"><?= e($c['descripcion']) ?></label>
                    </td>
                </tr>
                <tr class="fila-detalles">
                    <td colspan="7">
                        <div class="contenido-detalles">
                            <div class="panel-calendario">
                                <?= generarCalendarioHTML($c, $diaActual, $replantesCultivo, $acelerador, $agricultor, $allCultivos) ?>
                            </div>
                            <div class="panel-desglose">
                                <?= renderDesgloseInversion(
                                    $c,
                                    $acelerador,
                                    $cantidad,
                                    $ubicacionActiva,
                                    $filtroTemporada,
                                    $categoriasActivas,
                                    $agricultor,
                                    $labrador,
                                    $estadoReplantes,
                                    $allCultivos,
                                    $actionBaseUrl
                                ) ?>
                            </div>
                        </div>
                    </td>
                </tr>
            </tbody>
        <?php endforeach; ?>
    </table>
</div>

</body>
</html>
