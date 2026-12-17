(() => {
    const STORAGE_KEY = 'steardew_plan_siembras_v1';

    const NOMBRES_ACELERADOR = {
        '0': 'Sin acelerador',
        '0.10': 'Acelerador básico (10%)',
        '0.25': 'Acelerador de lujo (25%)',
        '0.35': 'Hipersuministro (35%)',
    };

    const NOMBRES_TEMPORADA = {
        primavera: 'Primavera',
        verano: 'Verano',
        otoño: 'Otoño',
        invierno: 'Invierno',
    };

    const state = {
        configurado: false,
        ubicacion: 'Granja',
        temporada: 'primavera',
        diaSeleccionado: 1,
        acelerador: '0',
        cantidad: 1,
        agricultor: false,
        labrador: false,
        esperarVenta: false,
        categorias: ['Todos'],
        siembras: cargarSiembras(),
    };

    function cargarSiembras() {
        try {
            const raw = sessionStorage.getItem(STORAGE_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }

    function guardarSiembras() {
        try {
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state.siembras));
        } catch {
            // Ignorar si sessionStorage no está disponible
        }
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function getIconUrl(nombre) {
        const baseName = nombre.split(' (')[0];
        return `Imagenes/${encodeURIComponent(baseName)}.png`;
    }

    function buscarCultivoPorNombre(nombre) {
        return CULTIVOS_DATA.find((c) => c.nombre === nombre) || null;
    }

    function filtrarCultivos() {
        const tempLower = state.temporada.toLowerCase();
        let filtrados = CULTIVOS_DATA.filter((c) => {
            const temps = c.temporada.map((t) => t.toLowerCase());
            if (state.ubicacion === 'Granja') {
                return temps.includes(tempLower);
            }
            return temps.includes('invernadero');
        });

        if (!state.categorias.includes('Todos')) {
            filtrados = filtrados.filter((c) => state.categorias.includes(c.tipo));
        }

        return filtrados;
    }

    function calcularStatsPorCosechas(c, diaInicio, diaLimite = 28, cosechasDeseadas = null, incluirFertilizante = true) {
        const bonoTotal = parseFloat(state.acelerador) + (state.agricultor ? 0.10 : 0);
        const reduccionDias = Math.ceil(Number((c.dias_crecimiento * bonoTotal).toFixed(10)));
        const diasCrecimientoEfectivo = Math.max(1, c.dias_crecimiento - reduccionDias);
        const precioVentaEfectivo = Math.floor(c.precio_venta * (state.labrador ? 1.1 : 1.0));
        const costoFertilizante =
            incluirFertilizante && state.acelerador === '0.10'
                ? 100
                : incluirFertilizante && state.acelerador === '0.25'
                  ? 150
                  : 0;

        const diasDisponibles = Math.max(0, diaLimite - diaInicio);
        const esRebrote = Boolean(c.rebrote);
        const diasRebrote = Number(c.dias_rebrote || 1);
        const pasoEntreCiclos = esRebrote
            ? diasRebrote
            : diasCrecimientoEfectivo + (state.esperarVenta ? 1 : 0);

        let maxCosechas = 0;
        if (diasDisponibles >= diasCrecimientoEfectivo) {
            maxCosechas = 1 + Math.floor((diasDisponibles - diasCrecimientoEfectivo) / pasoEntreCiclos);
        }

        let cosechas = 0;
        let diaFin = diaInicio;
        if (maxCosechas > 0) {
            cosechas =
                cosechasDeseadas !== null
                    ? Math.min(maxCosechas, Math.max(1, cosechasDeseadas))
                    : maxCosechas;
            diaFin = diaInicio + diasCrecimientoEfectivo + (cosechas - 1) * pasoEntreCiclos;
        }

        const semillasPorParcela = cosechas === 0 ? 0 : esRebrote ? 1 : cosechas;
        const inversionSemillas = (c.precio_semilla || 0) * semillasPorParcela * state.cantidad;
        const inversionTotal = inversionSemillas + costoFertilizante * state.cantidad;

        const multiplicador = Number(c.multiplicador || 1);
        const oroBrutoTotal = cosechas * precioVentaEfectivo * multiplicador * state.cantidad;
        const profitTotal = oroBrutoTotal - inversionTotal;
        const diasUsados = Math.max(1, diaFin - diaInicio);

        return {
            cosechas,
            maxCosechas,
            semillasPorParcela,
            diaFin,
            diasCrecimientoEfectivo,
            reduccionAplicada: reduccionDias,
            inversionSemillas,
            costoFertilizante: costoFertilizante * state.cantidad,
            inversionTotal,
            oroBrutoTotal,
            profitTotal,
            gpd: (profitTotal / diasUsados / Math.max(1, state.cantidad)).toFixed(2),
        };
    }

    function calcularSugerenciasDia(diaInicio, diaLimite) {
        const filtrados = filtrarCultivos();
        const validos = [];

        for (const c of filtrados) {
            const stats = calcularStatsPorCosechas(c, diaInicio, diaLimite, null, true);
            if (stats.cosechas > 0) {
                validos.push({ ...c, ...stats });
            }
        }

        validos.sort((a, b) => b.profitTotal - a.profitTotal);
        return validos;
    }

    function aplicarSiembraConLimite(mapaDias, cultivoObj, diaInicio, reduccionDias, cosechasMax, siembraIndex) {
        const fases = cultivoObj.fases || [1, 1, 1, 1];
        const fasesEfectivas = [...fases];
        let reduccionPendiente = Math.min(reduccionDias, cultivoObj.dias_crecimiento - 1);

        let iteraciones = 0;
        while (reduccionPendiente > 0 && iteraciones < 3) {
            for (let i = 0; i < fasesEfectivas.length; i++) {
                if ((i > 0 || fasesEfectivas[i] > 1) && fasesEfectivas[i] !== 1000) {
                    fasesEfectivas[i]--;
                    reduccionPendiente--;
                }
                if (reduccionPendiente <= 0) break;
            }
            iteraciones++;
        }

        const spritesAUsar = [];
        for (let i = 0; i < fasesEfectivas.length; i++) {
            for (let d = 0; d < fasesEfectivas[i]; d++) {
                spritesAUsar.push(i + 1);
            }
        }

        let dia = diaInicio;
        const esRebrote = Boolean(cultivoObj.rebrote);
        const diasRebrote = Number(cultivoObj.dias_rebrote || 1);

        for (let cIdx = 0; cIdx < cosechasMax; cIdx++) {
            const esCicloRebrote = cIdx > 0 && esRebrote;
            if (cIdx > 0 && !esRebrote && state.esperarVenta) {
                dia++;
            }
            const iter = esCicloRebrote ? diasRebrote : spritesAUsar.length;
            if (dia + iter > 28) break;

            if (cIdx === 0 || !esRebrote) {
                mapaDias[dia].plantado = true;
            }

            for (let k = 0; k < iter; k++) {
                if (dia <= 28) {
                    if (mapaDias[dia].cosecha) {
                        mapaDias[dia].cosechaAnterior = true;
                        mapaDias[dia].cAnterior = mapaDias[dia].c;
                        mapaDias[dia].cosechaAnteriorMeta = mapaDias[dia].siembraMeta;
                    }
                    mapaDias[dia].c = cultivoObj;
                    mapaDias[dia].fase = esCicloRebrote ? 'Rebrote' : spritesAUsar[k];
                    mapaDias[dia].cosecha = false;
                    mapaDias[dia].siembraMeta = {
                        siembraIndex,
                        cosechaNum: cIdx + 1,
                        totalCosechas: cosechasMax,
                        esCosecha: false,
                    };
                    mapaDias[dia].ocupado = true;
                }
                dia++;
            }

            if (dia <= 28) {
                mapaDias[dia].c = cultivoObj;
                mapaDias[dia].cosecha = true;
                mapaDias[dia].siembraMeta = {
                    siembraIndex,
                    cosechaNum: cIdx + 1,
                    totalCosechas: cosechasMax,
                    esCosecha: true,
                };
                mapaDias[dia].fase = null;
                mapaDias[dia].ocupado = true;
            }
        }
    }

    function simularMapaPlan() {
        const mapaDias = {};
        for (let i = 1; i <= 28; i++) {
            mapaDias[i] = {
                c: null,
                fase: null,
                cosecha: false,
                siembraMeta: null,
                cAnterior: null,
                cosechaAnterior: false,
                cosechaAnteriorMeta: null,
                plantado: false,
                ocupado: false,
            };
        }

        const ordenadas = state.siembras
            .map((s, originalIndex) => ({ ...s, originalIndex }))
            .sort((a, b) => a.dia_inicio - b.dia_inicio);

        for (const siembra of ordenadas) {
            const cObj = buscarCultivoPorNombre(siembra.nombre);
            if (!cObj) continue;
            const bonoTotal = parseFloat(state.acelerador) + (state.agricultor ? 0.10 : 0);
            const redDias = Math.ceil(Number((cObj.dias_crecimiento * bonoTotal).toFixed(10)));
            aplicarSiembraConLimite(
                mapaDias,
                cObj,
                siembra.dia_inicio,
                redDias,
                siembra.cosechas,
                siembra.originalIndex
            );
        }

        return mapaDias;
    }

    function renderCalendarioHTML(mapaDias, tituloCalendario) {
        let html = `
            <div class="cal-interactive-wrap">
                <div class="calendario-container cal-interactive-container">
                    <div class="calendario-header-top cal-interactive-header">${escapeHtml(tituloCalendario)}</div>
                    <div class="calendario-grid cal-interactive-grid">
                        <div class="cal-header">Lu</div><div class="cal-header">Ma</div><div class="cal-header">Mi</div>
                        <div class="cal-header">Ju</div><div class="cal-header">Vi</div><div class="cal-header">Sá</div><div class="cal-header">Do</div>
        `;

        for (let i = 1; i <= 28; i++) {
            const dataDia = mapaDias[i];
            const clases = ['cal-celda', 'cal-celda-link'];
            if (i === state.diaSeleccionado) clases.push('selected-day');
            if (dataDia.plantado) clases.push('plantado');
            if (!dataDia.ocupado) clases.push('libre');

            let contenido = '';
            if (dataDia.c || dataDia.cAnterior) {
                const currentC = dataDia.c || dataDia.cAnterior;
                const baseName = currentC.nombre.split(' (')[0];
                const nombreCodi = encodeURIComponent(baseName);
                const urlFaseBase = `Imagenes/Fases/${nombreCodi}_Fase`;

                if (dataDia.cosechaAnterior && dataDia.fase !== null) {
                    const prevName = dataDia.cAnterior.nombre;
                    contenido = `
                        <img src="${escapeHtml(getIconUrl(prevName))}" title="Cosecha de ${escapeHtml(prevName)}" class="cal-img cosecha-anim">
                        <img src="${escapeHtml(urlFaseBase)}_1.png" class="cal-img-small" title="Plantando ${escapeHtml(currentC.nombre)}" alt="">
                    `;
                } else if (dataDia.cosecha) {
                    contenido = `<img src="${escapeHtml(getIconUrl(currentC.nombre))}" title="Cosecha ${escapeHtml(currentC.nombre)} (clic para replantar este día)" class="cal-img cosecha-anim">`;
                } else if (dataDia.fase === 'Rebrote') {
                    contenido = `<img src="${escapeHtml(urlFaseBase)}_Rebrote.png" title="${escapeHtml(currentC.nombre)} (Rebrote)" class="cal-img">`;
                } else if (dataDia.fase !== null) {
                    contenido = `<img src="${escapeHtml(urlFaseBase)}_${dataDia.fase}.png" title="${escapeHtml(currentC.nombre)} - Fase ${dataDia.fase}" class="cal-img">`;
                }
            } else {
                contenido = '<span class="cal-add-hint" aria-hidden="true">+</span>';
            }

            let trimBtnHtml = '';
            const meta = dataDia.cosechaAnterior && dataDia.cosechaAnteriorMeta
                ? dataDia.cosechaAnteriorMeta
                : dataDia.siembraMeta;
            if (meta) {
                const mantenerActual = meta.esCosecha && meta.cosechaNum < meta.totalCosechas;
                const nuevasCosechas = mantenerActual ? meta.cosechaNum : meta.cosechaNum - 1;
                const tooltip = mantenerActual
                    ? `Eliminar cosechas siguientes a partir del Día ${i}`
                    : `Eliminar cultivo/cosecha desde el Día ${i}`;
                trimBtnHtml = `<button type="button" class="cal-trim-btn" data-trim-siembra="${meta.siembraIndex}" data-trim-cosechas="${nuevasCosechas}" data-trim-day="${i}" title="${tooltip}">✕</button>`;
            }

            html += `
                <div class="${clases.join(' ')}" data-select-day="${i}" role="button" tabindex="0" title="Seleccionar Día ${i}">
                    <span class="cal-num">${i}</span>
                    ${trimBtnHtml}
                    ${contenido}
                </div>
            `;
        }

        html += '</div></div></div>';
        return html;
    }

    function renderSetupWizard() {
        return `
            <form id="setupWizardForm" class="setup-wizard">
                <div class="setup-intro">
                    <h2>Configura tu siembra</h2>
                    <p>Elige dónde vas a plantar, si usarás fertilizante acelerador y tus perks activos.</p>
                </div>

                <fieldset class="setup-step">
                    <legend><span class="step-num">1</span> ¿Dónde vas a plantar?</legend>
                    <div class="setup-options-grid setup-grid-2">
                        <label class="setup-option-card">
                            <input type="radio" name="ubicacion" value="Granja" ${state.ubicacion === 'Granja' ? 'checked' : ''}>
                            <img class="setup-option-icon" src="Imagenes/Planificador/Granja.png" alt="Granja del Abuelo">
                            <div class="setup-option-body">
                                <strong>Granja del Abuelo</strong>
                                <span>Cultivos por estación (ciclos de 28 días)</span>
                            </div>
                        </label>

                        <label class="setup-option-card">
                            <input type="radio" name="ubicacion" value="Invernadero" ${state.ubicacion === 'Invernadero' ? 'checked' : ''}>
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
                            <input type="radio" name="acelerador" value="0" ${state.acelerador === '0' ? 'checked' : ''}>
                            <span class="setup-option-noicon" aria-hidden="true">—</span>
                            <div class="setup-option-body">
                                <strong>Ninguno</strong>
                                <span>Velocidad normal</span>
                            </div>
                        </label>

                        <label class="setup-option-card">
                            <input type="radio" name="acelerador" value="0.10" ${state.acelerador === '0.10' ? 'checked' : ''}>
                            <img class="setup-option-icon" src="Imagenes/Fases/Basic_Speed-Gro.png" alt="">
                            <div class="setup-option-body">
                                <strong>Acelerador básico</strong>
                                <span>+10% velocidad de crecimiento</span>
                            </div>
                        </label>

                        <label class="setup-option-card">
                            <input type="radio" name="acelerador" value="0.25" ${state.acelerador === '0.25' ? 'checked' : ''}>
                            <img class="setup-option-icon" src="Imagenes/Fases/Deluxe_Speed-Gro.png" alt="">
                            <div class="setup-option-body">
                                <strong>Acelerador de lujo</strong>
                                <span>+25% velocidad de crecimiento</span>
                            </div>
                        </label>

                        <label class="setup-option-card">
                            <input type="radio" name="acelerador" value="0.35" ${state.acelerador === '0.35' ? 'checked' : ''}>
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
                            <input type="checkbox" name="agricultor" value="1" ${state.agricultor ? 'checked' : ''}>
                            <img class="setup-option-icon" src="Imagenes/Planificador/Agricultor.png" alt="Agricultor">
                            <div class="setup-option-body">
                                <strong>Agricultor</strong>
                                <span>Los cultivos crecen un 10% más rápido</span>
                            </div>
                        </label>

                        <label class="setup-option-card">
                            <input type="checkbox" name="labrador" value="1" ${state.labrador ? 'checked' : ''}>
                            <img class="setup-option-icon" src="Imagenes/Planificador/Labrador.png" alt="Labrador">
                            <div class="setup-option-body">
                                <strong>Labrador</strong>
                                <span>Los cultivos se venden un 10% más caros</span>
                            </div>
                        </label>
                    </div>
                </fieldset>

                <fieldset class="setup-step">
                    <legend><span class="step-num">4</span> ¿Cómo compras tus semillas al replantar?</legend>
                    <div class="setup-options-grid setup-grid-2">
                        <label class="setup-option-card">
                            <input type="radio" name="esperarVenta" value="0" ${!state.esperarVenta ? 'checked' : ''}>
                            <div class="setup-option-body">
                                <strong>Tengo fondos suficientes</strong>
                                <span>Compro todas las semillas de una y replanto el mismo día de cosecha</span>
                            </div>
                        </label>

                        <label class="setup-option-card">
                            <input type="radio" name="esperarVenta" value="1" ${state.esperarVenta ? 'checked' : ''}>
                            <div class="setup-option-body">
                                <strong>Vender y comprar al día siguiente (+1 día)</strong>
                                <span>Vendo la cosecha en la noche y compro la siguiente semilla al día siguiente</span>
                            </div>
                        </label>
                    </div>
                </fieldset>

                <div class="setup-actions">
                    <button type="submit" class="btn-setup-submit">Iniciar planificador →</button>
                </div>
            </form>
        `;
    }

    function renderWorkspace() {
        const mapaDias = simularMapaPlan();

        let diaLimite = 28;
        for (const s of state.siembras) {
            if (s.dia_inicio > state.diaSeleccionado && s.dia_inicio < diaLimite) {
                diaLimite = s.dia_inicio;
            }
        }

        const sugerencias = calcularSugerenciasDia(state.diaSeleccionado, diaLimite);
        const top5 = sugerencias.slice(0, 5);
        const otrosCultivos = sugerencias.slice(5);

        const costoFertilizanteMes =
            state.acelerador === '0.10'
                ? 100 * state.cantidad
                : state.acelerador === '0.25'
                  ? 150 * state.cantidad
                  : 0;

        let totalInversionMes = 0;
        let totalOroMes = 0;
        const resumenSiembras = [];

        state.siembras.forEach((s, idx) => {
            const cObj = buscarCultivoPorNombre(s.nombre);
            if (!cObj) return;
            const st = calcularStatsPorCosechas(cObj, s.dia_inicio, 28, s.cosechas, false);
            totalInversionMes += st.inversionSemillas;
            totalOroMes += st.oroBrutoTotal;
            resumenSiembras.push({
                index: idx,
                nombre: s.nombre,
                dia_inicio: s.dia_inicio,
                dia_fin: st.diaFin,
                cosechas: st.cosechas,
                semillas_total: st.semillasPorParcela * state.cantidad,
                profit: st.profitTotal,
            });
        });

        if (resumenSiembras.length > 0) {
            totalInversionMes += costoFertilizanteMes;
        }
        const totalProfitMes = totalOroMes - totalInversionMes;

        const tituloCal = `${state.ubicacion === 'Granja' ? NOMBRES_TEMPORADA[state.temporada] : 'Invernadero'} — Día ${state.diaSeleccionado} seleccionado`;

        return `
            <div class="config-summary-bar">
                <div class="summary-chips">
                    <span class="summary-chip chip-ubi">${state.ubicacion === 'Granja' ? 'Granja del Abuelo' : 'Invernadero / Isla Jengibre'}</span>
                    <span class="summary-chip">${escapeHtml(NOMBRES_ACELERADOR[state.acelerador])}</span>
                    ${state.agricultor ? '<span class="summary-chip chip-perk">Agricultor (+10% crec.)</span>' : ''}
                    ${state.labrador ? '<span class="summary-chip chip-perk">Labrador (+10% venta)</span>' : ''}
                    <span class="summary-chip">${state.esperarVenta ? 'Compra al día siguiente (+1d)' : 'Compra inmediata (mismo día)'}</span>
                </div>
                <button type="button" id="btnCambiarConfig" class="btn-cambiar-config">⚙ Cambiar configuración</button>
            </div>

            <div class="planner-controls-bar">
                <div class="controls-row controls-inputs-row">
                    ${
                        state.ubicacion === 'Granja'
                            ? `
                        <div class="control-item">
                            <label for="selectTemporada">Estación</label>
                            <select id="selectTemporada">
                                <option value="primavera" ${state.temporada === 'primavera' ? 'selected' : ''}>Primavera</option>
                                <option value="verano" ${state.temporada === 'verano' ? 'selected' : ''}>Verano</option>
                                <option value="otoño" ${state.temporada === 'otoño' ? 'selected' : ''}>Otoño</option>
                                <option value="invierno" ${state.temporada === 'invierno' ? 'selected' : ''}>Invierno</option>
                            </select>
                        </div>
                    `
                            : ''
                    }

                    <div class="control-item">
                        <label for="inputCantidad">Cantidad de parcelas / semillas</label>
                        <input type="number" id="inputCantidad" value="${state.cantidad}" min="1">
                    </div>

                    <div class="pill-group" id="contenedorFiltros">
                        <button type="button" data-cat="Todos" class="pill-btn ${state.categorias.includes('Todos') ? 'active-green' : ''}">Todos</button>
                        <button type="button" data-cat="Compradas" class="pill-btn ${state.categorias.includes('Compradas') ? 'active-blue' : ''}">Compradas</button>
                        <button type="button" data-cat="Especial" class="pill-btn ${state.categorias.includes('Especial') ? 'active-purple' : ''}">Especial</button>
                        <button type="button" data-cat="Recogidas" class="pill-btn ${state.categorias.includes('Recogidas') ? 'active-brown' : ''}">Recogidas</button>
                    </div>
                </div>
            </div>

            <div class="planner-workspace">
                <div class="workspace-calendar-col">
                    <div class="workspace-card">
                        <div class="workspace-card-head">
                            <div>
                                <h2>Calendario del Mes</h2>
                                <p>Haz clic en un día libre o en el día de cosecha para elegir tu siguiente cultivo.</p>
                            </div>
                            ${
                                state.siembras.length > 0
                                    ? '<button type="button" id="btnLimpiarPlan" class="btn-limpiar-plan">Limpiar mes</button>'
                                    : ''
                            }
                        </div>

                        ${renderCalendarioHTML(mapaDias, tituloCal)}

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

                        ${
                            resumenSiembras.length === 0
                                ? `<p class="empty-plan-msg">Aún no has agregado cultivos al calendario. Selecciona un cultivo sugerido a la derecha para rellenar desde el <strong>Día ${state.diaSeleccionado}</strong>.</p>`
                                : `
                                <div class="plan-list">
                                    ${resumenSiembras
                                        .map(
                                            (item) => `
                                        <div class="plan-list-item">
                                            <div class="plan-item-left">
                                                <img src="${escapeHtml(getIconUrl(item.nombre))}" alt="" class="plan-item-icon">
                                                <div>
                                                    <strong>${escapeHtml(item.nombre)}</strong>
                                                    <div class="plan-item-meta">
                                                        Día ${item.dia_inicio} → ${item.dia_fin}
                                                        • ${item.cosechas} ${item.cosechas === 1 ? 'cosecha' : 'cosechas'}
                                                        • Semillas: x${item.semillas_total}
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="plan-item-right">
                                                <span class="plan-item-profit">+$${item.profit.toFixed(0)}</span>
                                                <button type="button" class="btn-quitar-siembra" data-remove-idx="${item.index}" title="Quitar siembra">✕</button>
                                            </div>
                                        </div>
                                    `
                                        )
                                        .join('')}
                                </div>

                                <div class="resumen-caja plan-totals-box">
                                    ${
                                        costoFertilizanteMes > 0
                                            ? `<div class="resumen-fila resumen-inversion"><span>Fertilizante (x${state.cantidad}):</span><span>-$${costoFertilizanteMes}</span></div>`
                                            : ''
                                    }
                                    <div class="resumen-fila resumen-inversion">
                                        <span>Inversión Total:</span>
                                        <span><strong>$${totalInversionMes.toFixed(0)}</strong></span>
                                    </div>
                                    <div class="resumen-fila resumen-venta">
                                        <span>Venta Total:</span>
                                        <span><strong>$${totalOroMes.toFixed(0)}</strong></span>
                                    </div>
                                    <hr class="resumen-hr">
                                    <div class="resumen-fila resumen-profit">
                                        <span><strong>Profit Neto del Mes:</strong></span>
                                        <span class="resumen-profit-val">$${totalProfitMes.toFixed(0)}</span>
                                    </div>
                                </div>
                            `
                        }
                    </div>
                </div>

                <div class="workspace-suggestions-col">
                    <div class="workspace-card">
                        <div class="workspace-card-head">
                            <div>
                                <h2>Top 5 más rentables — Día ${state.diaSeleccionado}</h2>
                                <p>Ordenados por mayor <strong>Profit Neto</strong> hasta el Día ${diaLimite} (${Math.max(0, diaLimite - state.diaSeleccionado)} días disponibles).</p>
                            </div>
                        </div>

                        ${
                            top5.length === 0
                                ? `
                                <div class="no-crops-alert">
                                    <strong>No alcanza el tiempo desde el Día ${state.diaSeleccionado}</strong>
                                    <p>Ningún cultivo alcanza a madurar antes del Día ${diaLimite}. Haz clic en un día anterior o limpia el mes.</p>
                                </div>
                            `
                                : `
                                <div class="top5-suggestions-list">
                                    ${top5
                                        .map((c, rank) => {
                                            let optionsHtml = '';
                                            for (let k = 1; k <= c.maxCosechas; k++) {
                                                const stK = calcularStatsPorCosechas(c, state.diaSeleccionado, diaLimite, k, false);
                                                optionsHtml += `<option value="${k}" ${k === c.maxCosechas ? 'selected' : ''}>${k} ${k === 1 ? 'vez' : 'veces'} (hasta día ${stK.diaFin} • +$${stK.profitTotal.toFixed(0)})</option>`;
                                            }
                                            return `
                                                <div class="sug-card">
                                                    <div class="sug-card-top">
                                                        <div class="sug-rank">#${rank + 1}</div>
                                                        <img src="${escapeHtml(getIconUrl(c.nombre))}" alt="${escapeHtml(c.nombre)}" class="sug-icon">
                                                        <div class="sug-info">
                                                            <strong>${escapeHtml(c.nombre)}</strong>
                                                            <span>${escapeHtml(c.descripcion)} • ${c.diasCrecimientoEfectivo}d crec.${c.rebrote ? ` • Rebrote ${c.dias_rebrote}d` : ''}</span>
                                                        </div>
                                                        <div class="sug-profit-badge">
                                                            <small>Profit máx.</small>
                                                            <strong>$${c.profitTotal.toFixed(0)}</strong>
                                                        </div>
                                                    </div>
                                                    <div class="sug-metrics-strip">
                                                        <span>Inversión: <strong>$${c.inversionSemillas.toFixed(0)}</strong></span>
                                                        <span>Oro/día: <strong>$${c.gpd}</strong></span>
                                                        <span>Máx: <strong>${c.maxCosechas} ${c.maxCosechas === 1 ? 'cosecha' : 'cosechas'}</strong></span>
                                                    </div>
                                                    <form class="sug-plant-form" data-plant-crop="${escapeHtml(c.nombre)}">
                                                        <div class="sug-harvest-select">
                                                            <label for="cos-top-${rank}">Cosechar:</label>
                                                            <select id="cos-top-${rank}" name="cosechas">${optionsHtml}</select>
                                                        </div>
                                                        <button type="submit" class="btn-plantar-sug">Plantar Día ${state.diaSeleccionado} →</button>
                                                    </form>
                                                </div>
                                            `;
                                        })
                                        .join('')}
                                </div>

                                ${
                                    otrosCultivos.length > 0
                                        ? `
                                    <details class="otros-cultivos-details">
                                        <summary>Ver otros cultivos disponibles (${otrosCultivos.length})</summary>
                                        <div class="otros-cultivos-list">
                                            ${otrosCultivos
                                                .map((c) => {
                                                    let opts = '';
                                                    for (let k = 1; k <= c.maxCosechas; k++) {
                                                        opts += `<option value="${k}" ${k === c.maxCosechas ? 'selected' : ''}>${k} ${k === 1 ? 'vez' : 'veces'}</option>`;
                                                    }
                                                    return `
                                                        <div class="sug-card sug-card-compact">
                                                            <div class="sug-card-top">
                                                                <img src="${escapeHtml(getIconUrl(c.nombre))}" alt="${escapeHtml(c.nombre)}" class="sug-icon">
                                                                <div class="sug-info">
                                                                    <strong>${escapeHtml(c.nombre)}</strong>
                                                                    <span>${c.diasCrecimientoEfectivo}d • Máx ${c.maxCosechas} cos. • Inv: $${c.inversionSemillas.toFixed(0)}</span>
                                                                </div>
                                                                <div class="sug-profit-badge"><strong>$${c.profitTotal.toFixed(0)}</strong></div>
                                                            </div>
                                                            <form class="sug-plant-form" data-plant-crop="${escapeHtml(c.nombre)}">
                                                                <div class="sug-harvest-select">
                                                                    <select name="cosechas">${opts}</select>
                                                                </div>
                                                                <button type="submit" class="btn-plantar-sug">Plantar Día ${state.diaSeleccionado}</button>
                                                            </form>
                                                        </div>
                                                    `;
                                                })
                                                .join('')}
                                        </div>
                                    </details>
                                `
                                        : ''
                                }
                            `
                        }
                    </div>
                </div>
            </div>
        `;
    }

    function render() {
        const badge = document.getElementById('plannerPeriodBadge');
        const root = document.getElementById('plannerApp');
        if (!root) return;

        if (badge) {
            if (state.configurado) {
                badge.style.display = 'inline-block';
                badge.textContent =
                    state.ubicacion === 'Granja'
                        ? NOMBRES_TEMPORADA[state.temporada]
                        : 'Invernadero / Isla';
            } else {
                badge.style.display = 'none';
            }
        }

        if (!state.configurado) {
            root.innerHTML = renderSetupWizard();
            attachSetupEvents();
        } else {
            root.innerHTML = renderWorkspace();
            attachWorkspaceEvents();
        }
    }

    function attachSetupEvents() {
        const form = document.getElementById('setupWizardForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(form);
            state.ubicacion = fd.get('ubicacion') === 'Invernadero' ? 'Invernadero' : 'Granja';
            state.acelerador = String(fd.get('acelerador') || '0');
            state.agricultor = fd.get('agricultor') === '1';
            state.labrador = fd.get('labrador') === '1';
            state.esperarVenta = fd.get('esperarVenta') === '1';
            state.configurado = true;
            render();
        });
    }

    function attachWorkspaceEvents() {
        const btnConfig = document.getElementById('btnCambiarConfig');
        if (btnConfig) {
            btnConfig.addEventListener('click', () => {
                state.configurado = false;
                render();
            });
        }

        const selectTemp = document.getElementById('selectTemporada');
        if (selectTemp) {
            selectTemp.addEventListener('change', (e) => {
                state.temporada = e.target.value;
                render();
            });
        }

        const inputCant = document.getElementById('inputCantidad');
        if (inputCant) {
            inputCant.addEventListener('change', (e) => {
                state.cantidad = Math.max(1, parseInt(e.target.value, 10) || 1);
                render();
            });
        }

        document.querySelectorAll('#contenedorFiltros [data-cat]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const cat = btn.getAttribute('data-cat');
                if (cat === 'Todos') {
                    state.categorias = ['Todos'];
                } else {
                    state.categorias = state.categorias.filter((c) => c !== 'Todos');
                    if (state.categorias.includes(cat)) {
                        state.categorias = state.categorias.filter((c) => c !== cat);
                    } else {
                        state.categorias.push(cat);
                    }
                    if (state.categorias.length === 0) {
                        state.categorias = ['Todos'];
                    }
                }
                render();
            });
        });

        document.querySelectorAll('[data-trim-siembra]').forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const idx = parseInt(btn.getAttribute('data-trim-siembra'), 10);
                const nuevasCosechas = parseInt(btn.getAttribute('data-trim-cosechas'), 10);
                const diaCorte = parseInt(btn.getAttribute('data-trim-day'), 10);
                if (!Number.isNaN(idx) && state.siembras[idx]) {
                    if (nuevasCosechas <= 0) {
                        state.diaSeleccionado = state.siembras[idx].dia_inicio;
                        state.siembras.splice(idx, 1);
                    } else {
                        state.siembras[idx].cosechas = nuevasCosechas;
                        if (!Number.isNaN(diaCorte)) {
                            state.diaSeleccionado = diaCorte;
                        }
                    }
                    guardarSiembras();
                    render();
                }
            });
        });

        document.querySelectorAll('[data-select-day]').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.diaSeleccionado = parseInt(btn.getAttribute('data-select-day'), 10) || 1;
                render();
            });
        });

        const btnLimpiar = document.getElementById('btnLimpiarPlan');
        if (btnLimpiar) {
            btnLimpiar.addEventListener('click', () => {
                state.siembras = [];
                state.diaSeleccionado = 1;
                guardarSiembras();
                render();
            });
        }

        document.querySelectorAll('[data-remove-idx]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-remove-idx'), 10);
                if (!Number.isNaN(idx) && state.siembras[idx]) {
                    state.diaSeleccionado = state.siembras[idx].dia_inicio;
                    state.siembras.splice(idx, 1);
                    guardarSiembras();
                    render();
                }
            });
        });

        document.querySelectorAll('[data-plant-crop]').forEach((form) => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const nombre = form.getAttribute('data-plant-crop');
                const cosechas = parseInt(form.querySelector('select[name="cosechas"]').value, 10) || 1;
                const cObj = buscarCultivoPorNombre(nombre);
                if (!cObj) return;

                let diaLimite = 28;
                for (const s of state.siembras) {
                    if (s.dia_inicio > state.diaSeleccionado && s.dia_inicio < diaLimite) {
                        diaLimite = s.dia_inicio;
                    }
                }

                const stats = calcularStatsPorCosechas(cObj, state.diaSeleccionado, diaLimite, cosechas, false);
                if (stats.cosechas > 0) {
                    state.siembras = state.siembras.filter((s) => s.dia_inicio !== state.diaSeleccionado);
                    state.siembras.push({
                        nombre,
                        dia_inicio: state.diaSeleccionado,
                        cosechas: stats.cosechas,
                    });
                    state.siembras.sort((a, b) => a.dia_inicio - b.dia_inicio);
                    const siguienteDia = state.esperarVenta ? stats.diaFin + 1 : stats.diaFin;
                    state.diaSeleccionado = Math.min(28, Math.max(1, siguienteDia));
                    guardarSiembras();
                    render();
                }
            });
        });
    }

    document.addEventListener('DOMContentLoaded', render);
})();
