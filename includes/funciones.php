<?php
/**
 * Funciones de cálculo y renderizado HTML para el planificador de Stardew Valley.
 */

function e(string $texto): string {
    return htmlspecialchars($texto, ENT_QUOTES, 'UTF-8');
}

function slugCultivo(string $nombre): string {
    $limpio = preg_replace('/[^a-zA-Z0-9_-]/', '-', $nombre);
    return $limpio . '-' . substr(md5($nombre), 0, 6);
}

function getIconUrl(string $nombre): string {
    $baseName = explode(' (', $nombre)[0];
    return 'Imagenes/' . rawurlencode($baseName) . '.png';
}

function getSeedIconUrl(string $nombre): string {
    $baseName = explode(' (', $nombre)[0];
    return 'Imagenes/Fases/' . rawurlencode($baseName) . '_Seeds.png';
}

function getFertilizerIconUrl(string $valor): string {
    $ferts = [
        '0.10' => 'Basic_Speed-Gro',
        '0.25' => 'Deluxe_Speed-Gro',
        '0.35' => 'Hyper_Speed-Gro',
    ];
    $name = $ferts[$valor] ?? 'Fertilizer';
    return 'Imagenes/Fases/' . $name . '.png';
}

function buscarCultivoPorNombre(array $cultivos, string $nombre): ?array {
    foreach ($cultivos as $c) {
        if ($c['nombre'] === $nombre) {
            return $c;
        }
    }
    return null;
}

function filtrarCultivos(array $cultivos, string $ubicacionActiva, string $filtroTemporada, array $categoriasActivas): array {
    $filtrados = array_filter($cultivos, function (array $c) use ($ubicacionActiva, $filtroTemporada) {
        $temps = array_map('mb_strtolower', $c['temporada']);
        if ($ubicacionActiva === 'Granja') {
            return in_array(mb_strtolower($filtroTemporada), $temps, true);
        }
        return in_array('invernadero', $temps, true);
    });

    if (!in_array('Todos', $categoriasActivas, true)) {
        $filtrados = array_filter($filtrados, function (array $c) use ($categoriasActivas) {
            return in_array($c['tipo'], $categoriasActivas, true);
        });
    }

    return array_values($filtrados);
}

function calcularStats(
    array $c,
    string $bonoAcelerador,
    bool $tieneAgricultor,
    bool $tieneLabrador,
    int $cantidad,
    int $diasDisponibles,
    int $diaActualInput,
    string $ubicacionActiva,
    array $allCultivos,
    array $replantes = []
): array {
    $bonoTotal = (float)$bonoAcelerador + ($tieneAgricultor ? 0.10 : 0.0);
    $reduccionDias = (int)ceil(round($c['dias_crecimiento'] * $bonoTotal, 10));
    $diasCrecimientoEfectivo = max(1, $c['dias_crecimiento'] - $reduccionDias);
    $precioVentaEfectivo = (int)floor($c['precio_venta'] * ($tieneLabrador ? 1.1 : 1.0));
    $costoFertilizante = ($bonoAcelerador === '0.10') ? 100 : (($bonoAcelerador === '0.25') ? 150 : 0);

    // Determinar límite de tiempo para la planta principal
    $diasParaPrincipal = $diasDisponibles;
    if (!empty($replantes)) {
        $ordenados = $replantes;
        usort($ordenados, fn($a, $b) => (int)$a['dia'] <=> (int)$b['dia']);
        $primerReplante = $ordenados[0];
        $diasParaPrincipal = max(0, (int)$primerReplante['dia'] - $diaActualInput);
    }

    $maxCosechasPrincipal = 0;
    $inversionSemillasPrincipal = 0;

    if ($diasParaPrincipal >= $diasCrecimientoEfectivo) {
        if (!empty($c['rebrote'])) {
            $diasRebrote = (int)($c['dias_rebrote'] ?? 1);
            $maxCosechasPrincipal = 1 + (int)floor(($diasParaPrincipal - $diasCrecimientoEfectivo) / $diasRebrote);
            $inversionSemillasPrincipal = (int)($c['precio_semilla'] ?? 0);
        } else {
            $maxCosechasPrincipal = (int)floor($diasParaPrincipal / $diasCrecimientoEfectivo);
            $inversionSemillasPrincipal = (int)($c['precio_semilla'] ?? 0) * $maxCosechasPrincipal;
        }
    }

    $multiplicador = (int)($c['multiplicador'] ?? 1);
    $oroBrutoPrincipal = $maxCosechasPrincipal * $precioVentaEfectivo * $multiplicador;

    // Cálculo de replantes
    $inversionReplantes = 0;
    $oroBrutoReplantes = 0;
    $totalCosechasReplantes = 0;

    if (!empty($replantes)) {
        foreach ($replantes as $index => $rep) {
            if (!empty($rep['seleccionado'])) {
                $cSec = buscarCultivoPorNombre($allCultivos, $rep['seleccionado']);
                if ($cSec !== null) {
                    $diaReplante = (int)$rep['dia'];
                    $siguienteDia = ($ubicacionActiva === 'Granja') ? 28 : 112;
                    if (isset($replantes[$index + 1])) {
                        $siguienteDia = (int)$replantes[$index + 1]['dia'];
                    }
                    $diasParaEsteReplante = max(0, $siguienteDia - $diaReplante);

                    $statsSec = calcularStats(
                        $cSec,
                        $bonoAcelerador,
                        $tieneAgricultor,
                        $tieneLabrador,
                        1,
                        $diasParaEsteReplante,
                        $diaReplante,
                        $ubicacionActiva,
                        $allCultivos,
                        []
                    );

                    $inversionReplantes += $statsSec['inversionTotal'];
                    $oroBrutoReplantes += $statsSec['oroBrutoTotal'];
                    $totalCosechasReplantes += $statsSec['cosechas'];
                }
            }
        }
    }

    $inversionTotal = ($inversionSemillasPrincipal * $cantidad) + ($costoFertilizante * $cantidad) + ($inversionReplantes * $cantidad);
    $oroBrutoTotal = ($oroBrutoPrincipal * $cantidad) + ($oroBrutoReplantes * $cantidad);
    $divisorDias = ($diasDisponibles > 0) ? $diasDisponibles : 1;

    return [
        'cosechas' => $maxCosechasPrincipal + $totalCosechasReplantes,
        'gpd' => number_format(($oroBrutoTotal - $inversionTotal) / $divisorDias / max(1, $cantidad), 2, '.', ''),
        'oroBrutoTotal' => $oroBrutoTotal,
        'inversionTotal' => $inversionTotal,
        'profitTotal' => $oroBrutoTotal - $inversionTotal,
        'reduccionAplicada' => $reduccionDias,
        'cantSemillasPrincipal' => $maxCosechasPrincipal,
    ];
}

function calcularTop5(
    int $diaReplante,
    string $ubicacionActiva,
    string $filtroTemporada,
    array $categoriasActivas,
    string $acelerador,
    bool $agricultor,
    bool $labrador,
    int $cantidad,
    array $allCultivos
): array {
    $diasDisponibles = ($ubicacionActiva === 'Granja') ? (28 - $diaReplante) : (112 - $diaReplante);
    $filtrados = filtrarCultivos($allCultivos, $ubicacionActiva, $filtroTemporada, $categoriasActivas);

    $calculados = [];
    foreach ($filtrados as $c) {
        $stats = calcularStats(
            $c,
            $acelerador,
            $agricultor,
            $labrador,
            $cantidad,
            $diasDisponibles,
            $diaReplante,
            $ubicacionActiva,
            $allCultivos,
            []
        );
        if ($stats['cosechas'] > 0) {
            $calculados[] = array_merge($c, $stats);
        }
    }

    usort($calculados, fn($a, $b) => $b['profitTotal'] <=> $a['profitTotal']);
    return array_slice($calculados, 0, 5);
}

function aplicarCultivoAlMapa(array &$mapaDias, array $cultivoObj, int $diaInicio, int $reduccionDias): void {
    $fases = $cultivoObj['fases'] ?? [1, 1, 1, 1];
    $fasesEfectivas = $fases;
    $reduccionPendiente = min($reduccionDias, $cultivoObj['dias_crecimiento'] - 1);

    $iteraciones = 0;
    while ($reduccionPendiente > 0 && $iteraciones < 3) {
        $countFases = count($fasesEfectivas);
        for ($i = 0; $i < $countFases; $i++) {
            if (($i > 0 || $fasesEfectivas[$i] > 1) && $fasesEfectivas[$i] !== 1000) {
                $fasesEfectivas[$i]--;
                $reduccionPendiente--;
            }
            if ($reduccionPendiente <= 0) {
                break;
            }
        }
        $iteraciones++;
    }

    $spritesAUsar = [];
    foreach ($fasesEfectivas as $idx => $duracion) {
        for ($d = 0; $d < $duracion; $d++) {
            $spritesAUsar[] = $idx + 1;
        }
    }

    $simularCiclo = function (int $diaIni, bool $esRebrote) use (&$mapaDias, $cultivoObj, $spritesAUsar): int {
        $iter = $esRebrote ? (int)($cultivoObj['dias_rebrote'] ?? 1) : count($spritesAUsar);
        $diaCosechaEsperado = $diaIni + $iter;
        if ($diaCosechaEsperado > 28) {
            return 999;
        }

        $dia = $diaIni;
        for ($k = 0; $k < $iter; $k++) {
            if ($dia <= 28) {
                if ($mapaDias[$dia]['cosecha']) {
                    $mapaDias[$dia]['cosechaAnterior'] = true;
                    $mapaDias[$dia]['cAnterior'] = $mapaDias[$dia]['c'];
                }
                $mapaDias[$dia]['c'] = $cultivoObj;
                $mapaDias[$dia]['fase'] = $esRebrote ? 'Rebrote' : $spritesAUsar[$k];
                $mapaDias[$dia]['cosecha'] = false;
            }
            $dia++;
        }

        if ($dia <= 28) {
            $mapaDias[$dia]['c'] = $cultivoObj;
            $mapaDias[$dia]['cosecha'] = true;
            $mapaDias[$dia]['fase'] = null;
        }
        return $dia;
    };

    $dSim = $simularCiclo($diaInicio, false);
    while ($dSim <= 28) {
        $dSim = $simularCiclo($dSim, !empty($cultivoObj['rebrote']));
    }
}

function generarCalendarioHTML(
    array $cPrincipal,
    int $diaSiembra1,
    array $arrayReplantes,
    string $acelerador,
    bool $checkAgri,
    array $allCultivos
): string {
    $mapaDias = [];
    for ($i = 0; $i <= 28; $i++) {
        $mapaDias[$i] = [
            'c' => null,
            'fase' => null,
            'cosecha' => false,
            'cAnterior' => null,
            'cosechaAnterior' => false,
        ];
    }

    aplicarCultivoAlMapa($mapaDias, $cPrincipal, $diaSiembra1, (int)$cPrincipal['reduccionAplicada']);

    if (!empty($arrayReplantes)) {
        $replantesOrdenados = $arrayReplantes;
        usort($replantesOrdenados, fn($a, $b) => (int)$a['dia'] <=> (int)$b['dia']);

        foreach ($replantesOrdenados as $rep) {
            if (!empty($rep['seleccionado'])) {
                $cSecundarioData = buscarCultivoPorNombre($allCultivos, $rep['seleccionado']);
                if ($cSecundarioData !== null) {
                    $bonoTotal = (float)$acelerador + ($checkAgri ? 0.10 : 0.0);
                    $redSec = (int)ceil(round($cSecundarioData['dias_crecimiento'] * $bonoTotal, 10));
                    $cSecundario = array_merge($cSecundarioData, ['reduccionAplicada' => $redSec]);

                    $diaRep = max(1, min(28, (int)$rep['dia']));
                    for ($d = $diaRep; $d <= 28; $d++) {
                        $hasCosecha = $mapaDias[$d]['cosecha'];
                        $oldC = $mapaDias[$d]['c'];
                        $mapaDias[$d] = [
                            'c' => null,
                            'fase' => null,
                            'cosecha' => false,
                            'cosechaAnterior' => false,
                            'cAnterior' => null,
                        ];
                        if ($hasCosecha && $d === $diaRep) {
                            $mapaDias[$d]['cosechaAnterior'] = true;
                            $mapaDias[$d]['cAnterior'] = $oldC;
                        }
                    }

                    aplicarCultivoAlMapa($mapaDias, $cSecundario, $diaRep, $redSec);
                }
            }
        }
    }

    $html = '<div>'
        . '<div class="calendario-container">'
        . '<div class="calendario-header-top">Línea de Tiempo Dinámica</div>'
        . '<div class="calendario-grid">'
        . '<div class="cal-header">Lu</div><div class="cal-header">Ma</div><div class="cal-header">Mi</div>'
        . '<div class="cal-header">Ju</div><div class="cal-header">Vi</div><div class="cal-header">Sá</div><div class="cal-header">Do</div>';

    for ($i = 1; $i <= 28; $i++) {
        $contenido = '';
        $claseCelda = ($i < $diaSiembra1) ? 'vacio' : '';

        $estaPlantando = ($i === $diaSiembra1);
        foreach ($arrayReplantes as $rep) {
            if (!empty($rep['seleccionado']) && $i === (int)$rep['dia']) {
                $estaPlantando = true;
            }
        }
        if ($estaPlantando) {
            $claseCelda = 'plantado';
        }

        $dataDia = $mapaDias[$i];

        if ($dataDia['c'] !== null || $dataDia['cAnterior'] !== null) {
            $currentC = $dataDia['c'] ?? $dataDia['cAnterior'];
            $baseName = explode(' (', $currentC['nombre'])[0];
            $nombreCodi = rawurlencode($baseName);
            $urlFaseBase = 'Imagenes/Fases/' . $nombreCodi . '_Fase';

            if ($dataDia['cosechaAnterior'] && $dataDia['fase'] !== null) {
                $prevName = $dataDia['cAnterior']['nombre'];
                $contenido = '<img src="' . e(getIconUrl($prevName)) . '" title="Cosecha de ' . e($prevName) . '" class="cal-img cosecha-anim">'
                    . '<img src="' . e($urlFaseBase . '_1.png') . '" class="cal-img-small" title="Plantando ' . e($currentC['nombre']) . '" alt="">';
            } elseif ($dataDia['cosecha'] && $dataDia['fase'] !== null && empty($dataDia['c']['rebrote'])) {
                $contenido = '<img src="' . e(getIconUrl($currentC['nombre'])) . '" title="Cosecha y Re-siembra" class="cal-img cosecha-anim">'
                    . '<img src="' . e($urlFaseBase . '_1.png') . '" class="cal-img-small" alt="">';
            } elseif ($dataDia['cosecha']) {
                $contenido = '<img src="' . e(getIconUrl($currentC['nombre'])) . '" title="Cosecha ' . e($currentC['nombre']) . '" class="cal-img cosecha-anim">';
            } elseif ($dataDia['fase'] === 'Rebrote') {
                $contenido = '<img src="' . e($urlFaseBase . '_Rebrote.png') . '" title="Rebrote" class="cal-img">';
            } elseif ($dataDia['fase'] !== null) {
                $fase = e((string)$dataDia['fase']);
                $contenido = '<img src="' . e($urlFaseBase . '_' . $dataDia['fase'] . '.png') . '" title="Fase ' . $fase . '" class="cal-img">';
            }
        }

        if ($i > $diaSiembra1 && !$dataDia['cosecha'] && $dataDia['fase'] === null && !$dataDia['cosechaAnterior']) {
            $claseCelda = 'vacio';
        }

        $html .= '<div class="cal-celda ' . $claseCelda . '">'
            . '<span class="cal-num">' . $i . '</span>'
            . $contenido
            . '</div>';
    }

    $html .= '</div></div></div>';
    return $html;
}

function renderPanelReplante(
    string $nombreCultivo,
    array $estadoReplantes,
    string $ubicacionActiva,
    string $filtroTemporada,
    array $categoriasActivas,
    string $acelerador,
    bool $agricultor,
    bool $labrador,
    int $cantidad,
    array $allCultivos,
    string $actionUrl
): string {
    $replantes = $estadoReplantes[$nombreCultivo] ?? [];
    $cultivoEsc = e($nombreCultivo);
    $urlEsc = e($actionUrl);

    $html = '<strong class="replante-titulo">Secuencia de Cultivos</strong>'
        . '<div class="replante-lista">';

    foreach ($replantes as $index => $rep) {
        $diaRep = (int)$rep['dia'];
        $html .= '<div class="replante-card">'
            . '<strong>Re-siembra ' . ($index + 1) . '</strong><br>'
            . '<form method="POST" action="' . $urlEsc . '" class="replante-dia-form">'
            . '<input type="hidden" name="accion" value="cambiar_dia">'
            . '<input type="hidden" name="cultivo" value="' . $cultivoEsc . '">'
            . '<input type="hidden" name="index" value="' . $index . '">'
            . '<label for="rep-dia-' . e(slugCultivo($nombreCultivo)) . '-' . $index . '">Día (1-28):</label>'
            . '<input id="rep-dia-' . e(slugCultivo($nombreCultivo)) . '-' . $index . '" type="number" name="nuevo_dia" min="1" max="28" value="' . $diaRep . '" class="replante-dia-input">'
            . '<button type="submit" class="replante-dia-btn">OK</button>'
            . '</form>';

        if (empty($rep['seleccionado'])) {
            $top5 = calcularTop5(
                $diaRep,
                $ubicacionActiva,
                $filtroTemporada,
                $categoriasActivas,
                $acelerador,
                $agricultor,
                $labrador,
                $cantidad,
                $allCultivos
            );

            $html .= '<div class="top5-list">';
            if (empty($top5)) {
                $html .= '<span style="color:red; font-size:0.9em;">¡Ya no da tiempo a nada!</span>';
            } else {
                foreach ($top5 as $tc) {
                    $html .= '<form method="POST" action="' . $urlEsc . '" style="margin:0;">'
                        . '<input type="hidden" name="accion" value="seleccionar_replante">'
                        . '<input type="hidden" name="cultivo" value="' . $cultivoEsc . '">'
                        . '<input type="hidden" name="index" value="' . $index . '">'
                        . '<input type="hidden" name="seleccionado" value="' . e($tc['nombre']) . '">'
                        . '<button type="submit" class="top5-card">'
                        . '<img src="' . e(getIconUrl($tc['nombre'])) . '" alt="">'
                        . '<strong>' . e($tc['nombre']) . '</strong>'
                        . '</button>'
                        . '</form>';
                }
            }
            $html .= '</div>';

            $html .= '<form method="POST" action="' . $urlEsc . '" style="margin:0;">'
                . '<input type="hidden" name="accion" value="eliminar_replante">'
                . '<input type="hidden" name="cultivo" value="' . $cultivoEsc . '">'
                . '<input type="hidden" name="index" value="' . $index . '">'
                . '<button type="submit" class="btn-eliminar-replante">❌ Cancelar</button>'
                . '</form>';
        } else {
            $tc = buscarCultivoPorNombre($allCultivos, $rep['seleccionado']);
            if ($tc !== null) {
                $html .= '<div class="replante-seleccionado">'
                    . '<img src="' . e(getIconUrl($tc['nombre'])) . '" alt=""> '
                    . '<strong>' . e($tc['nombre']) . '</strong>'
                    . '</div>';
            }
            $html .= '<form method="POST" action="' . $urlEsc . '" style="margin:0;">'
                . '<input type="hidden" name="accion" value="eliminar_replante">'
                . '<input type="hidden" name="cultivo" value="' . $cultivoEsc . '">'
                . '<input type="hidden" name="index" value="' . $index . '">'
                . '<button type="submit" class="btn-eliminar-replante">❌ Eliminar</button>'
                . '</form>';
        }

        $html .= '</div>';
    }

    $canAdd = empty($replantes) || !empty($replantes[count($replantes) - 1]['seleccionado']);
    if ($canAdd) {
        $html .= '<div class="replante-agregar-wrap">'
            . '<form method="POST" action="' . $urlEsc . '" style="margin:0;">'
            . '<input type="hidden" name="accion" value="agregar_replante">'
            . '<input type="hidden" name="cultivo" value="' . $cultivoEsc . '">'
            . '<button type="submit" class="btn-accion" style="margin:0;">+ Añadir recultivo</button>'
            . '</form>'
            . '</div>';
    }

    $html .= '</div>';
    return $html;
}

function renderDesgloseInversion(
    array $c,
    string $acelerador,
    int $cantidadBase,
    string $ubicacionActiva,
    string $filtroTemporada,
    array $categoriasActivas,
    bool $agricultor,
    bool $labrador,
    array $estadoReplantes,
    array $allCultivos,
    string $actionUrl
): string {
    $tieneFertilizante = ($acelerador !== '0');
    $replantes = $estadoReplantes[$c['nombre']] ?? [];

    $listaSemillas = [];
    $numSemillasPrincipal = !empty($c['rebrote'])
        ? ($c['cantSemillasPrincipal'] > 0 ? 1 : 0)
        : (int)$c['cantSemillasPrincipal'];

    $listaSemillas[] = [
        'nombre' => $c['nombre'],
        'cant' => $numSemillasPrincipal * $cantidadBase,
        'total' => $c['precio_semilla'] * $numSemillasPrincipal * $cantidadBase,
    ];

    foreach ($replantes as $rep) {
        if (!empty($rep['seleccionado'])) {
            $cSec = buscarCultivoPorNombre($allCultivos, $rep['seleccionado']);
            if ($cSec !== null) {
                $diaRep = (int)$rep['dia'];
                $diasLibres = ($ubicacionActiva === 'Granja') ? (28 - $diaRep) : (112 - $diaRep);
                $sSec = calcularStats(
                    $cSec,
                    $acelerador,
                    false,
                    false,
                    1,
                    $diasLibres,
                    $diaRep,
                    $ubicacionActiva,
                    $allCultivos,
                    []
                );
                $numSemillasSec = !empty($cSec['rebrote']) ? 1 : $sSec['cosechas'];
                $listaSemillas[] = [
                    'nombre' => $cSec['nombre'],
                    'cant' => $numSemillasSec * $cantidadBase,
                    'total' => $cSec['precio_semilla'] * $numSemillasSec * $cantidadBase,
                ];
            }
        }
    }

    $html = '<h3 class="carrito-titulo">Carrito de Compra</h3>'
        . '<div class="carrito-lista">';

    foreach ($listaSemillas as $item) {
        $html .= '<div class="carrito-item">'
            . '<div class="carrito-item-info">'
            . '<img src="' . e(getSeedIconUrl($item['nombre'])) . '" class="carrito-item-icon" alt="">'
            . '<span>' . e($item['nombre']) . ' <small>(x' . $item['cant'] . ')</small></span>'
            . '</div>'
            . '<span class="carrito-precio-neg">-$' . $item['total'] . '</span>'
            . '</div>';
    }

    if ($tieneFertilizante) {
        $costoFert = ($acelerador === '0.10' ? 100 : ($acelerador === '0.25' ? 150 : 0)) * $cantidadBase;
        $html .= '<div class="carrito-item carrito-item-fert">'
            . '<div class="carrito-item-info">'
            . '<img src="' . e(getFertilizerIconUrl($acelerador)) . '" class="carrito-item-icon" alt="">'
            . '<span>Fertilizante <small>(x' . $cantidadBase . ')</small></span>'
            . '</div>'
            . '<span class="carrito-precio-neg">-$' . $costoFert . '</span>'
            . '</div>';
    }

    $html .= '<div class="resumen-caja">'
        . '<div class="resumen-fila resumen-inversion">'
        . '<span>Inversión Total:</span>'
        . '<span><strong>$' . number_format($c['inversionTotal'], 0, '.', '') . '</strong></span>'
        . '</div>'
        . '<div class="resumen-fila resumen-venta">'
        . '<span>Venta Total:</span>'
        . '<span><strong>$' . number_format($c['oroBrutoTotal'], 0, '.', '') . '</strong></span>'
        . '</div>'
        . '<hr class="resumen-hr">'
        . '<div class="resumen-fila resumen-profit">'
        . '<span><strong>Profit Neto:</strong></span>'
        . '<span class="resumen-profit-val">$' . number_format($c['profitTotal'], 0, '.', '') . '</span>'
        . '</div>'
        . '</div>'
        . '</div>';

    $html .= '<div class="replante-seccion">'
        . renderPanelReplante(
            $c['nombre'],
            $estadoReplantes,
            $ubicacionActiva,
            $filtroTemporada,
            $categoriasActivas,
            $acelerador,
            $agricultor,
            $labrador,
            $cantidadBase,
            $allCultivos,
            $actionUrl
        )
        . '</div>';

    return $html;
}

function calcularStatsPorCosechas(
    array $c,
    string $bonoAcelerador,
    bool $tieneAgricultor,
    bool $tieneLabrador,
    int $cantidad,
    int $diaInicio,
    int $diaLimite = 28,
    ?int $cosechasDeseadas = null,
    bool $incluirFertilizante = true
): array {
    $bonoTotal = (float)$bonoAcelerador + ($tieneAgricultor ? 0.10 : 0.0);
    $reduccionDias = (int)ceil(round($c['dias_crecimiento'] * $bonoTotal, 10));
    $diasCrecimientoEfectivo = max(1, $c['dias_crecimiento'] - $reduccionDias);
    $precioVentaEfectivo = (int)floor($c['precio_venta'] * ($tieneLabrador ? 1.1 : 1.0));
    $costoFertilizante = ($incluirFertilizante && $bonoAcelerador === '0.10')
        ? 100
        : (($incluirFertilizante && $bonoAcelerador === '0.25') ? 150 : 0);

    $diasDisponibles = max(0, $diaLimite - $diaInicio);
    $esRebrote = !empty($c['rebrote']);
    $diasRebrote = (int)($c['dias_rebrote'] ?? 1);

    $maxCosechas = 0;
    if ($diasDisponibles >= $diasCrecimientoEfectivo) {
        if ($esRebrote) {
            $maxCosechas = 1 + (int)floor(($diasDisponibles - $diasCrecimientoEfectivo) / $diasRebrote);
        } else {
            $maxCosechas = (int)floor($diasDisponibles / $diasCrecimientoEfectivo);
        }
    }

    if ($maxCosechas === 0) {
        $cosechas = 0;
        $diaFin = $diaInicio;
    } else {
        $cosechas = ($cosechasDeseadas !== null)
            ? min($maxCosechas, max(1, $cosechasDeseadas))
            : $maxCosechas;
        $diaFin = $esRebrote
            ? ($diaInicio + $diasCrecimientoEfectivo + ($cosechas - 1) * $diasRebrote)
            : ($diaInicio + ($cosechas * $diasCrecimientoEfectivo));
    }

    $semillasPorParcela = ($cosechas === 0) ? 0 : ($esRebrote ? 1 : $cosechas);
    $inversionSemillas = ((int)($c['precio_semilla'] ?? 0) * $semillasPorParcela) * $cantidad;
    $inversionTotal = $inversionSemillas + ($costoFertilizante * $cantidad);

    $multiplicador = (int)($c['multiplicador'] ?? 1);
    $oroBrutoTotal = ($cosechas * $precioVentaEfectivo * $multiplicador) * $cantidad;
    $profitTotal = $oroBrutoTotal - $inversionTotal;
    $diasUsados = max(1, $diaFin - $diaInicio);

    return [
        'cosechas' => $cosechas,
        'maxCosechas' => $maxCosechas,
        'semillasPorParcela' => $semillasPorParcela,
        'diaFin' => $diaFin,
        'diasCrecimientoEfectivo' => $diasCrecimientoEfectivo,
        'reduccionAplicada' => $reduccionDias,
        'inversionSemillas' => $inversionSemillas,
        'costoFertilizante' => $costoFertilizante * $cantidad,
        'inversionTotal' => $inversionTotal,
        'oroBrutoTotal' => $oroBrutoTotal,
        'profitTotal' => $profitTotal,
        'gpd' => number_format($profitTotal / $diasUsados / max(1, $cantidad), 2, '.', ''),
    ];
}

function calcularSugerenciasDia(
    int $diaInicio,
    int $diaLimite,
    string $ubicacionActiva,
    string $filtroTemporada,
    array $categoriasActivas,
    string $acelerador,
    bool $agricultor,
    bool $labrador,
    int $cantidad,
    array $allCultivos
): array {
    $filtrados = filtrarCultivos($allCultivos, $ubicacionActiva, $filtroTemporada, $categoriasActivas);
    $validos = [];

    foreach ($filtrados as $c) {
        $stats = calcularStatsPorCosechas(
            $c,
            $acelerador,
            $agricultor,
            $labrador,
            $cantidad,
            $diaInicio,
            $diaLimite,
            null,
            true
        );
        if ($stats['cosechas'] > 0) {
            $validos[] = array_merge($c, $stats);
        }
    }

    usort($validos, fn($a, $b) => $b['profitTotal'] <=> $a['profitTotal']);
    return $validos;
}

function aplicarSiembraConLimite(
    array &$mapaDias,
    array $cultivoObj,
    int $diaInicio,
    int $reduccionDias,
    int $cosechasMax
): void {
    $fases = $cultivoObj['fases'] ?? [1, 1, 1, 1];
    $fasesEfectivas = $fases;
    $reduccionPendiente = min($reduccionDias, $cultivoObj['dias_crecimiento'] - 1);

    $iteraciones = 0;
    while ($reduccionPendiente > 0 && $iteraciones < 3) {
        $countFases = count($fasesEfectivas);
        for ($i = 0; $i < $countFases; $i++) {
            if (($i > 0 || $fasesEfectivas[$i] > 1) && $fasesEfectivas[$i] !== 1000) {
                $fasesEfectivas[$i]--;
                $reduccionPendiente--;
            }
            if ($reduccionPendiente <= 0) {
                break;
            }
        }
        $iteraciones++;
    }

    $spritesAUsar = [];
    foreach ($fasesEfectivas as $idx => $duracion) {
        for ($d = 0; $d < $duracion; $d++) {
            $spritesAUsar[] = $idx + 1;
        }
    }

    $dia = $diaInicio;
    $esRebrote = !empty($cultivoObj['rebrote']);
    $diasRebrote = (int)($cultivoObj['dias_rebrote'] ?? 1);

    for ($cIdx = 0; $cIdx < $cosechasMax; $cIdx++) {
        $esCicloRebrote = ($cIdx > 0 && $esRebrote);
        $iter = $esCicloRebrote ? $diasRebrote : count($spritesAUsar);
        if ($dia + $iter > 28) {
            break;
        }

        if ($cIdx === 0 || !$esRebrote) {
            $mapaDias[$dia]['plantado'] = true;
        }

        for ($k = 0; $k < $iter; $k++) {
            if ($dia <= 28) {
                if ($mapaDias[$dia]['cosecha']) {
                    $mapaDias[$dia]['cosechaAnterior'] = true;
                    $mapaDias[$dia]['cAnterior'] = $mapaDias[$dia]['c'];
                }
                $mapaDias[$dia]['c'] = $cultivoObj;
                $mapaDias[$dia]['fase'] = $esCicloRebrote ? 'Rebrote' : $spritesAUsar[$k];
                $mapaDias[$dia]['cosecha'] = false;
                $mapaDias[$dia]['ocupado'] = true;
            }
            $dia++;
        }

        if ($dia <= 28) {
            $mapaDias[$dia]['c'] = $cultivoObj;
            $mapaDias[$dia]['cosecha'] = true;
            $mapaDias[$dia]['fase'] = null;
            $mapaDias[$dia]['ocupado'] = true;
        }
    }
}

function simularMapaPlan(array $siembras, string $acelerador, bool $agricultor, array $allCultivos): array {
    $mapaDias = [];
    for ($i = 1; $i <= 28; $i++) {
        $mapaDias[$i] = [
            'c' => null,
            'fase' => null,
            'cosecha' => false,
            'cAnterior' => null,
            'cosechaAnterior' => false,
            'plantado' => false,
            'ocupado' => false,
        ];
    }

    $ordenadas = $siembras;
    usort($ordenadas, fn($a, $b) => (int)$a['dia_inicio'] <=> (int)$b['dia_inicio']);

    foreach ($ordenadas as $siembra) {
        $cObj = buscarCultivoPorNombre($allCultivos, $siembra['nombre']);
        if ($cObj === null) {
            continue;
        }
        $bonoTotal = (float)$acelerador + ($agricultor ? 0.10 : 0.0);
        $redDias = (int)ceil(round($cObj['dias_crecimiento'] * $bonoTotal, 10));
        aplicarSiembraConLimite(
            $mapaDias,
            $cObj,
            (int)$siembra['dia_inicio'],
            $redDias,
            (int)$siembra['cosechas']
        );
    }

    return $mapaDias;
}

function renderCalendarioInteractivo(
    array $mapaDias,
    int $diaSeleccionado,
    callable $buildDayUrl,
    string $tituloCalendario
): string {
    $html = '<div class="cal-interactive-wrap">'
        . '<div class="calendario-container cal-interactive-container">'
        . '<div class="calendario-header-top cal-interactive-header">' . e($tituloCalendario) . '</div>'
        . '<div class="calendario-grid cal-interactive-grid">'
        . '<div class="cal-header">Lu</div><div class="cal-header">Ma</div><div class="cal-header">Mi</div>'
        . '<div class="cal-header">Ju</div><div class="cal-header">Vi</div><div class="cal-header">Sá</div><div class="cal-header">Do</div>';

    for ($i = 1; $i <= 28; $i++) {
        $dataDia = $mapaDias[$i];
        $clases = ['cal-celda', 'cal-celda-link'];
        if ($i === $diaSeleccionado) {
            $clases[] = 'selected-day';
        }
        if ($dataDia['plantado']) {
            $clases[] = 'plantado';
        }
        if (!$dataDia['ocupado']) {
            $clases[] = 'libre';
        }

        $contenido = '';
        if ($dataDia['c'] !== null || $dataDia['cAnterior'] !== null) {
            $currentC = $dataDia['c'] ?? $dataDia['cAnterior'];
            $baseName = explode(' (', $currentC['nombre'])[0];
            $nombreCodi = rawurlencode($baseName);
            $urlFaseBase = 'Imagenes/Fases/' . $nombreCodi . '_Fase';

            if ($dataDia['cosechaAnterior'] && $dataDia['fase'] !== null) {
                $prevName = $dataDia['cAnterior']['nombre'];
                $contenido = '<img src="' . e(getIconUrl($prevName)) . '" title="Cosecha de ' . e($prevName) . '" class="cal-img cosecha-anim">'
                    . '<img src="' . e($urlFaseBase . '_1.png') . '" class="cal-img-small" title="Plantando ' . e($currentC['nombre']) . '" alt="">';
            } elseif ($dataDia['cosecha']) {
                $contenido = '<img src="' . e(getIconUrl($currentC['nombre'])) . '" title="Cosecha ' . e($currentC['nombre']) . ' (clic para replantar este día)" class="cal-img cosecha-anim">';
            } elseif ($dataDia['fase'] === 'Rebrote') {
                $contenido = '<img src="' . e($urlFaseBase . '_Rebrote.png') . '" title="' . e($currentC['nombre']) . ' (Rebrote)" class="cal-img">';
            } elseif ($dataDia['fase'] !== null) {
                $fase = e((string)$dataDia['fase']);
                $contenido = '<img src="' . e($urlFaseBase . '_' . $dataDia['fase'] . '.png') . '" title="' . e($currentC['nombre']) . ' - Fase ' . $fase . '" class="cal-img">';
            }
        } else {
            $contenido = '<span class="cal-add-hint" aria-hidden="true">+</span>';
        }

        $urlDia = e($buildDayUrl($i));
        $html .= '<a href="' . $urlDia . '" class="' . implode(' ', $clases) . '" title="Seleccionar Día ' . $i . '">'
            . '<span class="cal-num">' . $i . '</span>'
            . $contenido
            . '</a>';
    }

    $html .= '</div></div></div>';
    return $html;
}
