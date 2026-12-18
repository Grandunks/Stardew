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
        esperarVenta: true,
        estacionAmpliada: null,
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

    function calcularStatsPorCosechas(
        c,
        diaInicio,
        diaLimite = 28,
        cosechasDeseadas = null,
        incluirFertilizante = true,
        cantidadOverride = null
    ) {
        const cant = Math.max(1, cantidadOverride !== null ? cantidadOverride : state.cantidad);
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
        const inversionSemillas = (c.precio_semilla || 0) * semillasPorParcela * cant;
        const inversionTotal = inversionSemillas + costoFertilizante * cant;

        const multiplicador = Number(c.multiplicador || 1);
        const oroBrutoTotal = cosechas * precioVentaEfectivo * multiplicador * cant;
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
            costoFertilizante: costoFertilizante * cant,
            inversionTotal,
            oroBrutoTotal,
            profitTotal,
            gpd: (profitTotal / diasUsados / cant).toFixed(2),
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

    function simularMapaAnual() {
        const mapaAnual = {};
        for (let i = 1; i <= 112; i++) {
            mapaAnual[i] = {
                c: null,
                fase: null,
                cosecha: false,
                cAnterior: null,
                cosechaAnterior: false,
                plantado: false,
                ocupado: false,
            };
        }

        const ordenadas = [...state.siembras].sort((a, b) => a.dia_inicio - b.dia_inicio);
        for (let idx = 0; idx < ordenadas.length; idx++) {
            const siembra = ordenadas[idx];
            const cObj = buscarCultivoPorNombre(siembra.nombre);
            if (!cObj) continue;

            const bonoTotal = parseFloat(state.acelerador) + (state.agricultor ? 0.10 : 0);
            const redDias = Math.ceil(Number((cObj.dias_crecimiento * bonoTotal).toFixed(10)));
            const limite = idx < ordenadas.length - 1 ? ordenadas[idx + 1].dia_inicio : 112;
            const stAnual = calcularStatsPorCosechas(cObj, siembra.dia_inicio, limite, null, false);
            const cosechasHastaLimite = idx < ordenadas.length - 1 ? siembra.cosechas : stAnual.cosechas;

            const fases = cObj.fases || [1, 1, 1, 1];
            const fasesEfectivas = [...fases];
            let reduccionPendiente = Math.min(redDias, cObj.dias_crecimiento - 1);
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

            let dia = siembra.dia_inicio;
            const esRebrote = Boolean(cObj.rebrote);
            const diasRebrote = Number(cObj.dias_rebrote || 1);

            for (let cIdx = 0; cIdx < cosechasHastaLimite; cIdx++) {
                const esCicloRebrote = cIdx > 0 && esRebrote;
                if (cIdx > 0 && !esRebrote && state.esperarVenta) {
                    dia++;
                }
                const iter = esCicloRebrote ? diasRebrote : spritesAUsar.length;
                if (dia + iter > 112) break;

                if (cIdx === 0 || !esRebrote) {
                    mapaAnual[dia].plantado = true;
                }

                for (let k = 0; k < iter; k++) {
                    if (dia <= 112) {
                        if (mapaAnual[dia].cosecha) {
                            mapaAnual[dia].cosechaAnterior = true;
                            mapaAnual[dia].cAnterior = mapaAnual[dia].c;
                        }
                        mapaAnual[dia].c = cObj;
                        mapaAnual[dia].fase = esCicloRebrote ? 'Rebrote' : spritesAUsar[k];
                        mapaAnual[dia].cosecha = false;
                        mapaAnual[dia].ocupado = true;
                    }
                    dia++;
                }

                if (dia <= 112) {
                    mapaAnual[dia].c = cObj;
                    mapaAnual[dia].cosecha = true;
                    mapaAnual[dia].fase = null;
                    mapaAnual[dia].ocupado = true;
                }
            }
        }

        return mapaAnual;
    }

    function renderProyeccion4Estaciones() {
        const mapaAnual = simularMapaAnual();
        const estaciones = [
            { nombre: 'Primavera', clase: 's-spring', offset: 0 },
            { nombre: 'Verano', clase: 's-summer', offset: 28 },
            { nombre: 'Otoño', clase: 's-fall', offset: 56 },
            { nombre: 'Invierno', clase: 's-winter', offset: 84 },
        ];

        return `
            <div class="workspace-card">
                <div class="workspace-card-head">
                    <div>
                        <h2>Proyección 4 Estaciones (1 Año)</h2>
                        <p>Haz clic en cualquier calendario para agrandarlo y ver los días exactos de cosecha.</p>
                    </div>
                </div>

                <div class="mini-seasons-grid">
                    ${estaciones
                        .map((est, sIdx) => {
                            const estaAmpliada = state.estacionAmpliada === sIdx;
                            let cosechasEstacion = 0;
                            let celdasHtml = '';

                            for (let d = 1; d <= 28; d++) {
                                const diaGlobal = est.offset + d;
                                const info = mapaAnual[diaGlobal];
                                if (info.cosecha || info.cosechaAnterior) cosechasEstacion++;

                                let contenido = '';
                                if (info.c || info.cAnterior) {
                                    const currentC = info.c || info.cAnterior;
                                    const baseName = currentC.nombre.split(' (')[0];
                                    const urlFaseBase = `Imagenes/Fases/${encodeURIComponent(baseName)}_Fase`;

                                    if (info.cosecha || info.cosechaAnterior) {
                                        const iconName = info.cosechaAnterior ? info.cAnterior.nombre : currentC.nombre;
                                        contenido = `<img src="${escapeHtml(getIconUrl(iconName))}" class="${estaAmpliada ? 'cal-img' : 'mini-cal-img'} cosecha-anim" title="Cosecha Día ${d}">`;
                                    } else if (estaAmpliada && info.fase === 'Rebrote') {
                                        const lastFase = (currentC.fases && currentC.fases.length) || 4;
                                        contenido = `<img src="${escapeHtml(urlFaseBase)}_Rebrote.png" onerror="this.onerror=null;this.src='${escapeHtml(urlFaseBase)}_${lastFase}.png'" class="cal-img" title="Rebrote">`;
                                    } else if (estaAmpliada && info.fase !== null) {
                                        contenido = `<img src="${escapeHtml(urlFaseBase)}_${info.fase}.png" class="cal-img" title="Fase ${info.fase}">`;
                                    }
                                }

                                const clases = ['mini-cal-cell'];
                                if (info.plantado) clases.push('plantado');
                                if (info.cosecha || info.cosechaAnterior) clases.push('is-harvest');
                                else if (info.ocupado) clases.push('is-growing');

                                celdasHtml += `
                                    <div class="${clases.join(' ')}">
                                        <span class="mini-cal-num">${d}</span>
                                        ${contenido}
                                    </div>
                                `;
                            }

                            return `
                                <div class="mini-season-card ${estaAmpliada ? 'expanded' : ''}" data-expand-season="${sIdx}" role="button" tabindex="0" title="${estaAmpliada ? 'Clic para achicar' : 'Clic para agrandar'}">
                                    <div class="mini-season-head ${est.clase}">
                                        <strong>${est.nombre}</strong>
                                        <span>${cosechasEstacion} ${cosechasEstacion === 1 ? 'cosecha' : 'cosechas'} ${estaAmpliada ? '▾' : '▸'}</span>
                                    </div>
                                    <div class="mini-cal-grid ${estaAmpliada ? 'expanded-grid' : ''}">
                                        ${
                                            estaAmpliada
                                                ? '<div class="cal-header">Lu</div><div class="cal-header">Ma</div><div class="cal-header">Mi</div><div class="cal-header">Ju</div><div class="cal-header">Vi</div><div class="cal-header">Sá</div><div class="cal-header">Do</div>'
                                                : ''
                                        }
                                        ${celdasHtml}
                                    </div>
                                </div>
                            `;
                        })
                        .join('')}
                </div>
            </div>
        `;
    }

    function renderCalendarioHTML(mapaDias, tituloCalendario) {
        let seasonClass = 'cal-season-greenhouse';
        if (state.ubicacion === 'Granja') {
            if (state.temporada === 'primavera') seasonClass = 'cal-season-spring';
            else if (state.temporada === 'verano') seasonClass = 'cal-season-summer';
            else if (state.temporada === 'otoño') seasonClass = 'cal-season-fall';
            else if (state.temporada === 'invierno') seasonClass = 'cal-season-winter';
        }
        let html = `
            <div class="cal-interactive-wrap">
                <div class="calendario-container cal-interactive-container ${seasonClass}">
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

                if (dataDia.cosechaAnterior && dataDia.fase === 'Rebrote') {
                    const prevName = dataDia.cAnterior.nombre;
                    contenido = `<img src="${escapeHtml(getIconUrl(prevName))}" title="Cosecha de ${escapeHtml(prevName)} (continúa rebrotando)" class="cal-img cosecha-anim">`;
                } else if (dataDia.cosechaAnterior && dataDia.fase !== null) {
                    const prevName = dataDia.cAnterior.nombre;
                    contenido = `
                        <img src="${escapeHtml(getIconUrl(prevName))}" title="Cosecha de ${escapeHtml(prevName)}" class="cal-img cosecha-anim">
                        <img src="${escapeHtml(urlFaseBase)}_1.png" class="cal-img-small" title="Plantando ${escapeHtml(currentC.nombre)}" alt="">
                    `;
                } else if (dataDia.cosecha) {
                    contenido = `<img src="${escapeHtml(getIconUrl(currentC.nombre))}" title="Cosecha ${escapeHtml(currentC.nombre)} (clic para replantar este día)" class="cal-img cosecha-anim">`;
                } else if (dataDia.fase === 'Rebrote') {
                    const lastFase = (currentC.fases && currentC.fases.length) || 4;
                    contenido = `<img src="${escapeHtml(urlFaseBase)}_Rebrote.png" onerror="this.onerror=null;this.src='${escapeHtml(urlFaseBase)}_${lastFase}.png'" title="${escapeHtml(currentC.nombre)} (Rebrote)" class="cal-img">`;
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
                    <legend>¿Dónde vas a plantar?</legend>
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
                    <legend>¿Vas a utilizar algún acelerador?</legend>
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
                    <legend>¿Tienes perks de profesión activos?</legend>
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
                    <legend>¿Cómo compras tus semillas al replantar?</legend>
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
        if (state.ubicacion === 'Granja' && state.temporada === 'invierno') {
            state.temporada = 'primavera';
        }

        const mapaDias = simularMapaPlan();

        let diaLimite = 28;
        for (const s of state.siembras) {
            if (s.dia_inicio > state.diaSeleccionado && s.dia_inicio < diaLimite) {
                diaLimite = s.dia_inicio;
            }
        }

        const esInvernaderoContinuo = state.ubicacion === 'Invernadero' && diaLimite === 28;
        const diaLimiteSugerencias = esInvernaderoContinuo ? 112 + (state.diaSeleccionado - 1) : diaLimite;

        const sugerencias = calcularSugerenciasDia(state.diaSeleccionado, diaLimiteSugerencias);
        const top5 = sugerencias.slice(0, 5);
        const otrosCultivos = sugerencias.slice(5);

        const costoFertUnitario =
            state.acelerador === '0.10'
                ? 100
                : state.acelerador === '0.25'
                  ? 150
                  : 0;

        let totalInversionMes = 0;
        let totalOroMes = 0;
        const resumenSiembras = [];

        const esModoInvernadero = state.ubicacion === 'Invernadero';
        state.siembras.forEach((s, idx) => {
            const cObj = buscarCultivoPorNombre(s.nombre);
            if (!cObj) return;
            const parcelasSiembra = Math.max(1, Number(s.parcelas || state.cantidad));
            const limiteCalc = esModoInvernadero ? 112 + (s.dia_inicio - 1) : 28;
            const st = calcularStatsPorCosechas(cObj, s.dia_inicio, limiteCalc, s.cosechas, false, parcelasSiembra);
            const cantSemillas = st.semillasPorParcela * parcelasSiembra;
            totalInversionMes += st.inversionSemillas;
            totalOroMes += st.oroBrutoTotal;
            resumenSiembras.push({
                index: idx,
                nombre: s.nombre,
                dia_inicio: s.dia_inicio,
                dia_fin: st.diaFin,
                cosechas: st.cosechas,
                parcelas: parcelasSiembra,
                semillas_total: cantSemillas,
                profit: st.profitTotal,
            });
        });

        const maxParcelas = resumenSiembras.reduce((m, r) => Math.max(m, r.parcelas), 1);
        const costoFertilizanteMes = costoFertUnitario * maxParcelas;

        if (resumenSiembras.length > 0) {
            totalInversionMes += costoFertilizanteMes;
        }
        const totalProfitMes = totalOroMes - totalInversionMes;

        const tituloCal = `${state.ubicacion === 'Granja' ? NOMBRES_TEMPORADA[state.temporada] : 'Invernadero'} — Día ${state.diaSeleccionado} seleccionado`;

        return `
            <div class="planner-hud">
                <div class="hud-row hud-config-row">
                    <div class="summary-chips">
                        <span class="summary-chip chip-ubi">${state.ubicacion === 'Granja' ? 'Granja del Abuelo' : 'Invernadero / Isla Jengibre'}</span>
                        <span class="summary-chip chip-accel">${escapeHtml(NOMBRES_ACELERADOR[state.acelerador])}</span>
                        ${state.agricultor ? '<span class="summary-chip chip-perk">Agricultor (+10% crec.)</span>' : ''}
                        ${state.labrador ? '<span class="summary-chip chip-perk">Labrador (+10% venta)</span>' : ''}
                        <span class="summary-chip chip-buy">${state.esperarVenta ? 'Compra al día siguiente (+1d)' : 'Compra inmediata (mismo día)'}</span>
                    </div>
                    <a href="index.html" class="btn-menu-principal">Menú principal</a>
                </div>

                <div class="hud-row hud-controls-row">
                    <div class="toolbar-inputs">
                        ${
                            state.ubicacion === 'Granja'
                                ? `
                            <div class="season-btn-group" id="contenedorEstaciones" role="group" aria-label="Estación">
                                <button type="button" data-season="primavera" class="season-btn s-spring ${state.temporada === 'primavera' ? 'active' : ''}"><img src="Imagenes/Estaciones/Primavera.png" alt="" class="season-mini-icon"><span>Primavera</span></button>
                                <button type="button" data-season="verano" class="season-btn s-summer ${state.temporada === 'verano' ? 'active' : ''}"><img src="Imagenes/Estaciones/Verano.png" alt="" class="season-mini-icon"><span>Verano</span></button>
                                <button type="button" data-season="otoño" class="season-btn s-fall ${state.temporada === 'otoño' ? 'active' : ''}"><img src="Imagenes/Estaciones/Otono.png" alt="" class="season-mini-icon"><span>Otoño</span></button>
                            </div>
                        `
                                : ''
                        }
                    </div>

                    <div class="segmented-tabs" id="contenedorFiltros">
                        <button type="button" data-cat="Todos" class="seg-btn ${state.categorias.includes('Todos') ? 'active-green' : ''}">Todos</button>
                        <button type="button" data-cat="Compradas" class="seg-btn ${state.categorias.includes('Compradas') ? 'active-blue' : ''}">Compradas</button>
                        <button type="button" data-cat="Especial" class="seg-btn ${state.categorias.includes('Especial') ? 'active-purple' : ''}">Especial</button>
                        <button type="button" data-cat="Recogidas" class="seg-btn ${state.categorias.includes('Recogidas') ? 'active-brown' : ''}">Recogidas</button>
                    </div>
                </div>

                <div class="hud-kpi-bar">
                    <div class="hud-kpi-item">
                        <span class="kpi-label">Inversión Total</span>
                        <strong class="kpi-val kpi-inv">$${totalInversionMes.toFixed(0)}</strong>
                    </div>
                    <div class="hud-kpi-item">
                        <span class="kpi-label">Venta Estimada</span>
                        <strong class="kpi-val kpi-gold">$${totalOroMes.toFixed(0)}</strong>
                    </div>
                    <div class="hud-kpi-item hud-kpi-profit">
                        <span class="kpi-label">${esModoInvernadero ? 'Profit Neto (1 año)' : 'Profit Neto del Mes'}</span>
                        <strong class="kpi-val kpi-profit">$${totalProfitMes.toFixed(0)}</strong>
                    </div>
                </div>
            </div>

            <section class="plan-summary-top">
                <div class="summary-top-head">
                    <div>
                        <h2>${esModoInvernadero ? 'Resumen Anual y Semillas (1 año)' : 'Resumen del Mes y Semillas'}</h2>
                        <p>Cantidad total de semillas que necesitas comprar para tu plan actual</p>
                    </div>
                    ${
                        state.siembras.length > 0
                            ? '<button type="button" id="btnLimpiarPlan" class="btn-limpiar-plan">Limpiar mes</button>'
                            : ''
                    }
                </div>

                ${
                    resumenSiembras.length === 0
                        ? `<p class="empty-plan-msg">Aún no has agregado cultivos al calendario. Elige un cultivo del Top 5 para plantar desde el <strong>Día ${state.diaSeleccionado}</strong>.</p>`
                        : `
                        <div class="summary-plan-grid">
                            ${resumenSiembras
                                .map(
                                    (item) => `
                                <div class="summary-crop-card">
                                    <div class="summary-crop-top">
                                        <span class="plan-day-pill">Día ${item.dia_inicio} → ${item.dia_fin}</span>
                                        <button type="button" class="btn-quitar-siembra" data-remove-idx="${item.index}" title="Quitar siembra">✕</button>
                                    </div>
                                    <div class="summary-crop-main">
                                        <img src="${escapeHtml(getIconUrl(item.nombre))}" alt="${escapeHtml(item.nombre)}" class="summary-crop-icon">
                                        <div class="summary-crop-info">
                                            <strong>${escapeHtml(item.nombre)}</strong>
                                            <span>${item.cosechas} ${item.cosechas === 1 ? 'cosecha' : 'cosechas'} • Comprar: <strong>x${item.semillas_total}</strong></span>
                                        </div>
                                        <span class="summary-crop-profit">+$${item.profit.toFixed(0)}</span>
                                    </div>
                                    <div class="summary-crop-footer">
                                        <span class="stepper-label">Semillas a plantar:</span>
                                        <div class="qty-stepper">
                                            <button type="button" class="stepper-btn" data-step-idx="${item.index}" data-step-delta="-1" aria-label="Disminuir semillas">−</button>
                                            <input type="number" min="1" value="${item.parcelas}" class="stepper-input" data-siembra-qty="${item.index}" aria-label="Cantidad de semillas de ${escapeHtml(item.nombre)}">
                                            <button type="button" class="stepper-btn" data-step-idx="${item.index}" data-step-delta="1" aria-label="Aumentar semillas">+</button>
                                        </div>
                                    </div>
                                </div>
                            `
                                )
                                .join('')}
                        </div>
                        ${
                            costoFertilizanteMes > 0
                                ? `<div class="plan-fert-note">Incluye fertilizante (x${maxParcelas}): <strong>-$${costoFertilizanteMes}</strong> en la Inversión Total.</div>`
                                : ''
                        }
                    `
                }
            </section>

            <div class="planner-workspace">
                <div class="workspace-calendar-col">
                    <div class="workspace-card workspace-cal-card">
                        <div class="workspace-card-head">
                            <div>
                                <h2>Calendario del Mes</h2>
                                <p>Haz clic en cualquier día para plantar, o pasa el cursor para quitar cosechas.</p>
                            </div>
                        </div>

                        ${renderCalendarioHTML(mapaDias, tituloCal)}

                        <div class="cal-legend">
                            <span class="legend-item"><i class="leg-dot leg-sel"></i> Día seleccionado</span>
                            <span class="legend-item"><i class="leg-dot leg-plant"></i> Día de siembra</span>
                            <span class="legend-item"><i class="leg-dot leg-free"></i> Casilla libre</span>
                        </div>
                    </div>

                    ${state.ubicacion === 'Invernadero' && state.siembras.length > 0 ? renderProyeccion4Estaciones() : ''}
                </div>

                <div class="workspace-suggestions-col">
                    <div class="workspace-card">
                        <div class="workspace-card-head">
                            <div>
                                <h2>Top 5 más rentables</h2>
                                <p>${
                                    esInvernaderoContinuo
                                        ? `Proyección anual en Invernadero (<strong>112 días</strong> continuos sin cambio de estación)`
                                        : `Desde el <strong>Día ${state.diaSeleccionado}</strong> hasta el Día ${diaLimite} (${Math.max(0, diaLimite - state.diaSeleccionado)} días libres)`
                                }</p>
                            </div>
                            <span class="day-focus-badge">Día ${state.diaSeleccionado}</span>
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
                                            return `
                                                <div class="sug-card">
                                                    <div class="sug-card-top">
                                                        <div class="sug-rank rank-${rank + 1}">#${rank + 1}</div>
                                                        <div class="sug-icon-wrap">
                                                            <img src="${escapeHtml(getIconUrl(c.nombre))}" alt="${escapeHtml(c.nombre)}" class="sug-icon">
                                                        </div>
                                                        <div class="sug-info">
                                                            <div class="sug-title-line">
                                                                <strong>${escapeHtml(c.nombre)}</strong>
                                                                <span class="sug-origin-tag">${escapeHtml(c.descripcion)}</span>
                                                            </div>
                                                            <div class="sug-growth-badges">
                                                                <span class="growth-pill">⏱ Crece en ${c.diasCrecimientoEfectivo} ${c.diasCrecimientoEfectivo === 1 ? 'día' : 'días'}</span>
                                                                ${c.rebrote ? `<span class="regrow-pill">♻ Rebrote cada ${c.dias_rebrote} ${c.dias_rebrote === 1 ? 'día' : 'días'}</span>` : ''}
                                                            </div>
                                                        </div>
                                                        <div class="sug-profit-badge">
                                                            <small>${esInvernaderoContinuo ? 'Profit (1 año)' : 'Profit máx.'}</small>
                                                            <strong>$${c.profitTotal.toFixed(0)}</strong>
                                                        </div>
                                                    </div>
                                                    <div class="sug-footer-bar">
                                                        <div class="sug-inline-stats">
                                                            <span>Coste: <strong>$${c.precio_semilla || 0}</strong></span>
                                                            <span>Oro/d: <strong>$${c.gpd}</strong></span>
                                                            <span>Máx: <strong>${c.maxCosechas} cos.</strong></span>
                                                        </div>
                                                        <button type="button" class="btn-plantar-sug" data-plant-crop="${escapeHtml(c.nombre)}" data-cosechas="${c.maxCosechas}">Plantar Día ${state.diaSeleccionado} →</button>
                                                    </div>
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
                                                    return `
                                                        <div class="sug-card sug-card-compact">
                                                            <div class="sug-card-top">
                                                                <div class="sug-icon-wrap sug-icon-wrap-sm">
                                                                    <img src="${escapeHtml(getIconUrl(c.nombre))}" alt="${escapeHtml(c.nombre)}" class="sug-icon">
                                                                </div>
                                                                <div class="sug-info">
                                                                    <div class="sug-title-line">
                                                                        <strong>${escapeHtml(c.nombre)}</strong>
                                                                        <span class="sug-origin-tag">${escapeHtml(c.descripcion)}</span>
                                                                    </div>
                                                                    <div class="sug-growth-badges">
                                                                        <span class="growth-pill">⏱ ${c.diasCrecimientoEfectivo} ${c.diasCrecimientoEfectivo === 1 ? 'día' : 'días'}</span>
                                                                        ${c.rebrote ? `<span class="regrow-pill">♻ Rebrote ${c.dias_rebrote}d</span>` : ''}
                                                                    </div>
                                                                </div>
                                                                <div class="sug-profit-badge"><strong>$${c.profitTotal.toFixed(0)}</strong></div>
                                                            </div>
                                                            <div class="sug-footer-bar">
                                                                <div class="sug-inline-stats">
                                                                    <span>Coste: <strong>$${c.precio_semilla || 0}</strong></span>
                                                                    <span>Oro/d: <strong>$${c.gpd}</strong></span>
                                                                    <span>Máx: <strong>${c.maxCosechas} cos.</strong></span>
                                                                </div>
                                                                <button type="button" class="btn-plantar-sug" data-plant-crop="${escapeHtml(c.nombre)}" data-cosechas="${c.maxCosechas}">Plantar Día ${state.diaSeleccionado} →</button>
                                                            </div>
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
        const topbarLeft = document.getElementById('topbarLeftAction');
        const root = document.getElementById('plannerApp');
        if (!root) return;

        if (topbarLeft) {
            topbarLeft.innerHTML = state.configurado
                ? '<button type="button" id="btnCambiarConfig" class="villagers-home-btn">← Configuración</button>'
                : '<a href="index.html" class="villagers-home-btn">← Menú principal</a>';
        }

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
            const nuevaUbicacion = fd.get('ubicacion') === 'Invernadero' ? 'Invernadero' : 'Granja';
            if (nuevaUbicacion !== state.ubicacion) {
                state.siembras = [];
                state.diaSeleccionado = 1;
                state.estacionAmpliada = null;
                guardarSiembras();
            }
            state.ubicacion = nuevaUbicacion;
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

        document.querySelectorAll('#contenedorEstaciones [data-season]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const nuevaTemp = btn.getAttribute('data-season');
                if (nuevaTemp !== state.temporada) {
                    state.temporada = nuevaTemp;
                    state.siembras = state.siembras.filter((s) => {
                        const cObj = buscarCultivoPorNombre(s.nombre);
                        return cObj && cObj.temporada.some((t) => t.toLowerCase() === nuevaTemp);
                    });
                    guardarSiembras();
                }
                render();
            });
        });

        document.querySelectorAll('[data-step-idx]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-step-idx'), 10);
                const delta = parseInt(btn.getAttribute('data-step-delta'), 10);
                if (!Number.isNaN(idx) && state.siembras[idx]) {
                    const actual = Math.max(1, Number(state.siembras[idx].parcelas || state.cantidad));
                    state.siembras[idx].parcelas = Math.max(1, actual + delta);
                    guardarSiembras();
                    render();
                }
            });
        });

        document.querySelectorAll('[data-siembra-qty]').forEach((input) => {
            input.addEventListener('change', (e) => {
                const idx = parseInt(input.getAttribute('data-siembra-qty'), 10);
                const val = Math.max(1, parseInt(e.target.value, 10) || 1);
                if (!Number.isNaN(idx) && state.siembras[idx]) {
                    state.siembras[idx].parcelas = val;
                    guardarSiembras();
                    render();
                }
            });
        });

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

        document.querySelectorAll('[data-expand-season]').forEach((card) => {
            card.addEventListener('click', () => {
                const sIdx = parseInt(card.getAttribute('data-expand-season'), 10);
                state.estacionAmpliada = state.estacionAmpliada === sIdx ? null : sIdx;
                render();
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

        document.querySelectorAll('[data-plant-crop]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const nombre = btn.getAttribute('data-plant-crop');
                const cosechas = parseInt(btn.getAttribute('data-cosechas'), 10) || 1;
                const cObj = buscarCultivoPorNombre(nombre);
                if (!cObj) return;

                let diaLimite = state.ubicacion === 'Invernadero' ? 112 + (state.diaSeleccionado - 1) : 28;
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
                        parcelas: state.cantidad,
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
