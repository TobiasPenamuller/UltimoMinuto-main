// ========================================
// ICONOS SVG
// ========================================
const ICONS = {
    code:     '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
    layout:   '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    cpu:      '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    file:     '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
    check:    '<polyline points="20 6 9 17 4 12"/>',
    message:  '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    bell:     '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    users:    '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>',
    folder:   '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    plus:     '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    copy:     '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    edit:     '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    trash:    '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    clock:    '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    bellSmall:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    book:     '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    send:     '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    arrowLeft:'<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    trophy:   '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    compass:  '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    sun:      '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    bulb:     '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3v1h6v-1c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/>'
};

function icon(path, size = 20) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}">${path}</svg>`;
}

// Tildes de estado de mensaje
function tildeEstado(estado) {
    if (estado === 'enviando') {
        // Relojito (mensaje en cola de envío)
        return `<svg class="msg-tilde" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="7" r="5.5"/><polyline points="7 4 7 7 9 8.5"/></svg>`;
    }
    if (estado === 'enviado') {
        return `<svg class="msg-tilde" viewBox="0 0 16 11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 6 4 9 14 1"/></svg>`;
    }
    if (estado === 'entregado') {
        return `<svg class="msg-tilde" viewBox="0 0 20 11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 6 4 9 13 1"/><polyline points="7 6 10 9 19 1"/></svg>`;
    }
    if (estado === 'leido') {
        return `<svg class="msg-tilde leido" viewBox="0 0 20 11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 6 4 9 13 1"/><polyline points="7 6 10 9 19 1"/></svg>`;
    }
    return '';
}

function estadoTextoChat(status) {
    const map = {
        'online':        { texto: 'En línea',                clase: 'online' },
        'writing':       { texto: 'Escribiendo…',            clase: 'writing' },
        'last-seen-2h':  { texto: 'Última vez hace 2 horas', clase: '' },
        'last-seen-1d':  { texto: 'Última vez ayer',         clase: '' },
        'away':          { texto: 'Ausente',                 clase: '' }
    };
    return map[status] || { texto: 'Sin conexión', clase: '' };
}

// ========================================
// RENDER: CLASES
// ========================================
function renderClases(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const items = clasesData;

    if (items.length === 0) {
        container.innerHTML = emptyStateHTML({
            icon: ICONS.book,
            title: 'Todavía no tenés clases',
            text: 'Creá una clase o unite a una con el código que te compartió tu profesor.'
        });
        return;
    }

    container.innerHTML = items.map(c => `
        <div class="class-tile ${c.color}" onclick="cambiarVista('clase-detalle', '${c.id}')">
            <div class="class-tile-head">
                <div class="class-tile-icon">${icon(ICONS[c.iconKey] || ICONS.book)}</div>
                <span class="class-tile-badge ${c.esCreador ? '' : 'member'}">
                    ${c.esCreador ? 'Sos creador' : 'Miembro'}
                </span>
            </div>
            <div class="class-tile-body">
                <h3>${c.nombre}</h3>
                <span class="class-tile-year">${c.año}</span>
                <div class="class-tile-creator">
                    <span class="class-tile-avatar">${c.creadorIniciales}</span>
                    <span>${c.creador}</span>
                </div>
            </div>
            <div class="class-tile-foot">
                <span class="stat-icon">${icon(ICONS.users, 13)} ${c.alumnos}</span>
                <span class="stat-icon">${icon(ICONS.folder, 13)} ${c.proyectos} proyectos</span>
            </div>
        </div>
    `).join('');
}

function renderClasesResumen(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const items = clasesData.slice(0, 3);

    container.innerHTML = items.map(c => {
        // Próxima entrega de esta clase (si hay)
        const proxima = proyectosData
            .filter(p => p.claseId === c.id && p.estado !== 'Entregado')
            .sort((a, b) => a.entrega.localeCompare(b.entrega))[0];

        const meta = proxima
            ? `Próxima: <strong>${proxima.entrega}</strong>`
            : `${c.proyectos} proyectos`;

        return `
            <div class="class-mini ${c.color}" onclick="cambiarVista('clase-detalle', '${c.id}')">
                <div class="class-mini-icon">${icon(ICONS[c.iconKey] || ICONS.book)}</div>
                <div class="class-mini-body">
                    <h3>${c.nombre}</h3>
                    <div class="class-mini-meta">${meta}</div>
                </div>
            </div>
        `;
    }).join('');
}

// ========================================
// RENDER: DETALLE DE CLASE (compacto, sin tab Info)
// ========================================
function renderClaseDetalle(claseId) {
    const container = document.getElementById('clase-detalle-content');
    if (!container) return;
    const clase = clasesData.find(c => c.id === claseId) || clasesData[0];
    const miembros = miembrosPorClase[clase.id] || [];
    const proyectos = proyectosData.filter(p => p.claseId === clase.id);
    window.__claseActivaId = clase.id;

    container.innerHTML = `
        <div class="page-head">
            <div class="page-head-text">
                <h1>${clase.nombre}</h1>
                <p>${clase.año} · Creada por ${clase.creador}</p>
            </div>
            <div class="page-head-actions">
                <button class="btn-secondary" onclick="cambiarVista('clases')">
                    ${icon(ICONS.arrowLeft, 16)} Volver a clases
                </button>
                ${clase.esCreador ? `
                    <button class="btn-primary" onclick="abrirModalCrearProyecto('${clase.id}')">
                        ${icon(ICONS.plus, 16)} Nuevo proyecto
                    </button>
                ` : ''}
            </div>
        </div>

        <div class="class-detail-header ${clase.color}">
            <div class="class-detail-icon">${icon(ICONS[clase.iconKey] || ICONS.book, 32)}</div>
            <div class="class-detail-info">
                <div class="class-detail-title-row">
                    <h1>${clase.nombre}</h1>
                    <div class="class-code-chip" id="class-code-chip-${clase.id}">
                        <span class="class-code-chip-label">Código</span>
                        <code>${clase.codigo}</code>
                        <button class="class-code-chip-copy" onclick="copiarCodigoChip('${clase.codigo}', this)" aria-label="Copiar código">
                            ${icon(ICONS.copy, 12)}
                        </button>
                    </div>
                </div>
                <div class="class-detail-meta">
                    <span>${clase.año}</span>
                    <span class="dot-sep"></span>
                    <span>${icon(ICONS.users, 14)} ${clase.alumnos} alumnos</span>
                    <span class="dot-sep"></span>
                    <span>${icon(ICONS.folder, 14)} ${clase.proyectos} proyectos</span>
                    <span class="dot-sep"></span>
                    <span class="class-tile-badge ${clase.esCreador ? '' : 'member'}" style="position:static;">
                        ${clase.esCreador ? 'Sos creador' : 'Miembro'}
                    </span>
                </div>
                <p class="class-detail-desc">${clase.descripcion}</p>
            </div>
        </div>

        <div class="filters" style="margin-bottom:var(--space-5);">
            <button class="filter-tab active" data-clase-tab="comunicados" onclick="cambiarTabClase('comunicados')">Novedades</button>
            <button class="filter-tab" data-clase-tab="proyectos" onclick="cambiarTabClase('proyectos')">Proyectos</button>
            <button class="filter-tab" data-clase-tab="miembros" onclick="cambiarTabClase('miembros')">Miembros</button>
            ${clase.esCreador ? `<button class="filter-tab" data-clase-tab="entregas" onclick="cambiarTabClase('entregas')">Entregas</button>` : ''}
        </div>

        <div id="clase-tab-content"></div>
    `;

    renderTabClase('comunicados', clase.id, proyectos, miembros);
}

function renderTabClase(tab, claseId, proyectos, miembros) {
    const container = document.getElementById('clase-tab-content');
    if (!container) return;

    if (tab === 'comunicados') {
        container.innerHTML = renderComunicados(claseId);
        return;
    }

    if (tab === 'entregas') {
        container.innerHTML = renderTabEntregasClase(claseId);
        return;
    }

    if (tab === 'proyectos') {
        if (proyectos.length === 0) {
            container.innerHTML = emptyStateHTML({
                icon: ICONS.folder,
                title: 'Todavía no hay proyectos',
                text: 'Cuando el creador de la clase asigne un proyecto, aparecerá acá.'
            });
            return;
        }
        container.innerHTML = `<div class="projects-list">${proyectos.map(p => `
            <div class="project-row ${p.urgencia}" onclick="cambiarVista('proyecto-trabajo', '${p.id}')">
                <div class="project-row-icon">${icon(ICONS.folder)}</div>
                <div class="project-row-body">
                    <div class="project-row-title">${p.nombre}</div>
                    <div class="project-row-meta"><span>Entrega: ${p.entrega}</span></div>
                </div>
                <div class="project-row-progress-wrap">
                    <div class="project-row-progress"><div style="width:${p.progreso}%"></div></div>
                    <span class="project-row-pct">${p.progreso}%</span>
                </div>
                <span class="tag ${p.urgencia === 'urgent' ? 'red' : p.urgencia === 'attention' ? 'amber' : 'green'}">${p.estado.toUpperCase()}</span>
            </div>
        `).join('')}</div>`;
    }

    if (tab === 'miembros') {
        container.innerHTML = `
            <div class="members-list">
                ${miembros.map(m => `
                    <div class="member-row">
                        <div class="member-avatar">${m.iniciales}</div>
                        <div class="member-info">
                            <div class="member-name">${m.nombre}</div>
                            <div class="member-role">${m.rol === 'creador' ? 'Creador de la clase' : 'Miembro'}</div>
                        </div>
                        ${m.rol === 'creador' ? `<span class="member-badge">Creador</span>` : ''}
                    </div>
                `).join('')}
            </div>
        `;
    }
}

// ========================================
// RENDER: PROYECTOS
// ========================================
let proyectosFiltro = 'todos';

function renderProyectos(filtro = proyectosFiltro) {
    proyectosFiltro = filtro;
    const container = document.getElementById('proyectos-lista');
    if (!container) return;

    document.querySelectorAll('.filter-tab[data-filter]').forEach(t => {
        t.classList.toggle('active', t.dataset.filter === filtro);
    });

    const filtrados = proyectosData.filter(p => {
        if (filtro === 'todos') return true;
        if (filtro === 'progreso') return p.estado === 'En progreso' || p.estado === 'Urgente' || p.estado === 'Pendiente';
        if (filtro === 'entregados') return p.estado === 'Entregado';
        return true;
    });

    if (filtrados.length === 0) {
        container.innerHTML = emptyStateHTML({
            icon: ICONS.folder,
            title: 'No hay proyectos en este filtro',
            text: 'Probá con otro filtro o esperá a que tu profesor asigne nuevos proyectos.'
        });
        return;
    }

    container.innerHTML = filtrados.map(p => `
        <div class="project-row ${p.urgencia}" onclick="cambiarVista('proyecto-trabajo', '${p.id}')">
            <div class="project-row-icon">${icon(ICONS.folder)}</div>
            <div class="project-row-body">
                <div class="project-row-title">${p.nombre}</div>
                <div class="project-row-meta">
                    <span>${p.clase}</span>
                    <span class="dot-sep"></span>
                    <span>Entrega: ${p.entrega}</span>
                </div>
            </div>
            <div class="project-row-progress-wrap">
                <div class="project-row-progress"><div style="width:${p.progreso}%"></div></div>
                <span class="project-row-pct">${p.progreso}%</span>
            </div>
            <span class="tag ${p.urgencia === 'urgent' ? 'red' : p.urgencia === 'attention' ? 'amber' : 'green'}">${p.estado.toUpperCase()}</span>
        </div>
    `).join('');
}

// ========================================
// RENDER: PROYECTO TRABAJO (espacio de trabajo)
// ========================================
let proyectoActivoId = null;
let etapaActivaKey = 'idea';
let _profeFiltroEntrega = 'todas';

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function calcularDiasRestantes(fechaStr) {
    if (!fechaStr) return null;
    const p = fechaStr.split('/');
    if (p.length !== 3) return null;
    const fecha = new Date(parseInt(p[2]), parseInt(p[1]) - 1, parseInt(p[0]));
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    fecha.setHours(0, 0, 0, 0);
    return Math.round((fecha - hoy) / (1000 * 60 * 60 * 24));
}

function urgenciaTexto(dias) {
    if (dias === null) return { clase: '', texto: '' };
    if (dias < 0)  return { clase: 'urgent-text',    texto: `Venció hace ${Math.abs(dias)} días` };
    if (dias === 0) return { clase: 'urgent-text',   texto: 'Vence hoy' };
    if (dias === 1) return { clase: 'urgent-text',   texto: 'Vence mañana' };
    if (dias <= 3)  return { clase: 'attention-text', texto: `Quedan ${dias} días` };
    return { clase: 'ontime-text', texto: `Quedan ${dias} días` };
}

function cargarProyectoPersistido() {
    try {
        const c = localStorage.getItem('um-proyecto-contenido');
        if (c) {
            const data = JSON.parse(c);
            Object.keys(data).forEach(pid => {
                if (!contenidoEtapasData[pid]) contenidoEtapasData[pid] = {};
                Object.assign(contenidoEtapasData[pid], data[pid]);
            });
        }
        const e = localStorage.getItem('um-proyecto-estado');
        if (e) {
            const data = JSON.parse(e);
            Object.keys(data).forEach(pid => {
                if (!estadoEtapasData[pid]) estadoEtapasData[pid] = {};
                Object.assign(estadoEtapasData[pid], data[pid]);
            });
        }
    } catch (err) { /* noop */ }
}

function persistirContenido() {
    try { localStorage.setItem('um-proyecto-contenido', JSON.stringify(contenidoEtapasData)); } catch (e) {}
}
function persistirEstado() {
    try { localStorage.setItem('um-proyecto-estado', JSON.stringify(estadoEtapasData)); } catch (e) {}
}

function etapaEstaCompleta(proyId, etapaKey) {
    return !!(estadoEtapasData[proyId] && estadoEtapasData[proyId][etapaKey]);
}

function contarEtapasCompletas(proyId) {
    return ETAPAS_PROYECTO.filter(e => etapaEstaCompleta(proyId, e.key)).length;
}

function renderProyectoTrabajo(proyectoId) {
    cargarProyectoPersistido();
    cargarCalificacionesPersistidas();

    let proy = proyectosData.find(p => p.id === proyectoId);
    if (!proy) proy = proyectosData[0];
    if (!proy) {
        const container = document.getElementById('proyecto-trabajo-content');
        if (container) {
            container.innerHTML = emptyStateHTML({
                icon: ICONS.folder,
                title: 'Proyecto no encontrado',
                text: 'Volvé a la lista de proyectos para elegir otro.'
            });
        }
        return;
    }

    // ⭐ BIFURCACIÓN: si sos creador de la clase, ves la vista del profe
    const claseDelProy = clasesData.find(c => c.id === proy.claseId);
    if (claseDelProy && claseDelProy.esCreador) {
        renderProyectoTrabajoProfe(proy);
        return;
    }

    // --- A partir de acá, el resto del cuerpo original ---
    const container = document.getElementById('proyecto-trabajo-content');
    if (!container) return;
    proyectoActivoId = proy.id;
    
    if (!proy) {
        container.innerHTML = emptyStateHTML({
            icon: ICONS.folder,
            title: 'Proyecto no encontrado',
            text: 'Volvé a la lista de proyectos para elegir otro.'
        });
        return;
    }

    proyectoActivoId = proy.id;
    if (!contenidoEtapasData[proy.id]) contenidoEtapasData[proy.id] = {};
    if (!estadoEtapasData[proy.id])    estadoEtapasData[proy.id] = {};
    if (!archivosProyectoData[proy.id]) archivosProyectoData[proy.id] = [];

    if (!ETAPAS_PROYECTO.find(e => e.key === etapaActivaKey)) etapaActivaKey = 'idea';

    const etapasCompletas = contarEtapasCompletas(proy.id);
    const totalEtapas = ETAPAS_PROYECTO.length;
    const pct = Math.round((etapasCompletas / totalEtapas) * 100);
    const dias = calcularDiasRestantes(proy.entrega);
    const urg = urgenciaTexto(dias);
    const etapaActiva = ETAPAS_PROYECTO.find(e => e.key === etapaActivaKey) || ETAPAS_PROYECTO[0];
    const idxEtapa = ETAPAS_PROYECTO.findIndex(e => e.key === etapaActiva.key);
    const etapaContenido = contenidoEtapasData[proy.id][etapaActiva.key] || '';
    const archivos = archivosProyectoData[proy.id] || [];
    const estaCompleta = etapaEstaCompleta(proy.id, etapaActiva.key);
    const urgenciaClass = proy.urgencia === 'urgent' ? 'urgent' : proy.urgencia === 'attention' ? 'attention' : proy.urgencia === 'done' ? 'done' : 'ontime';
    const planClass = urg.clase === 'urgent-text' ? 'urgent' : urg.clase === 'attention-text' ? 'attention' : 'ontime';

    container.innerHTML = `
        <div class="proyecto-workspace">
            <header class="proyecto-header ${urgenciaClass}">
                <div class="proyecto-header-main">
                    <button class="btn-back-icon" onclick="cambiarVista('proyectos')" aria-label="Volver">
                        ${icon(ICONS.arrowLeft, 18)}
                    </button>
                    <div class="proyecto-header-info">
                        <span class="proyecto-clase-badge">${proy.clase}</span>
                        <h1>${escapeHtml(proy.nombre)}</h1>
                        <div class="proyecto-meta">
                            <span>Entrega: ${proy.entrega}</span>
                            <span class="dot-sep"></span>
                            <span class="${urg.clase}">${urg.texto}</span>
                            <span class="dot-sep"></span>
                            <span>Individual</span>
                        </div>
                    </div>
                </div>
                <div class="proyecto-header-actions">
                    <div class="proyecto-progress">
                        <div class="proyecto-progress-top">
                            <span class="proyecto-progress-pct">${pct}%</span>
                            <span class="proyecto-progress-label">${etapasCompletas} de ${totalEtapas} etapas</span>
                        </div>
                        <div class="proyecto-progress-bar">
                            <div class="proyecto-progress-fill" style="width:${pct}%"></div>
                        </div>
                    </div>
                    <button class="btn-primary" onclick="abrirModalEntregarProyecto()">
                        ${icon(ICONS.send, 16)}
                        Entregar proyecto
                    </button>
                    <button class="btn-secondary" onclick="consultarAlProfe('${proy.id}')">
                        ${icon(ICONS.message, 16)}
                        Consultar al profe
                    </button>
                </div>
            </header>

            <div class="proyecto-body">
                <aside class="proyecto-stages">
                    <div class="stages-card">
                        <h3>Etapas del proyecto</h3>
                        <nav class="stages-nav">
                            ${ETAPAS_PROYECTO.map((e, i) => {
                                const completada = etapaEstaCompleta(proy.id, e.key);
                                const activa = e.key === etapaActivaKey;
                                return `
                                    <button class="stage-item ${completada ? 'completed' : ''} ${activa ? 'active' : ''}"
                                            onclick="seleccionarEtapa('${e.key}')">
                                        <span class="stage-num">${i + 1}</span>
                                        <div class="stage-item-body">
                                            <strong>${e.titulo}</strong>
                                            <span>${e.subtitulo}</span>
                                        </div>
                                        ${completada ? `<span class="stage-check">${icon(ICONS.check, 16)}</span>` : ''}
                                    </button>
                                `;
                            }).join('')}
                        </nav>
                    </div>

                    <div class="plan-card">
                        <h4>${icon(ICONS.clock, 16)} Plan de trabajo</h4>
                        <div class="plan-days ${planClass}">
                            <strong>${dias !== null && dias > 0 ? dias : (dias === 0 ? '0' : '—')}</strong>
                            <span>días<br>restantes</span>
                        </div>
                        <div class="plan-list">
                            ${ETAPAS_PROYECTO.map(e => `
                                <div class="plan-step ${etapaEstaCompleta(proy.id, e.key) ? 'done' : ''}">
                                    <span class="plan-step-dot"></span>
                                    <span>${e.titulo}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </aside>

                <main class="proyecto-main">
                    <section class="stage-panel">
                        <div class="stage-panel-head">
                            <div>
                                <span class="stage-step-badge">Etapa ${idxEtapa + 1} de ${totalEtapas}</span>
                                <h2>${etapaActiva.titulo}</h2>
                                <p>${etapaActiva.descripcion}</p>
                            </div>
                            ${estaCompleta
                                ? `<span class="stage-status-badge done">Completada</span>`
                                : `<span class="stage-status-badge">En progreso</span>`}
                        </div>

                        <div class="stage-guide">
                            <div class="stage-tip">
                                <span class="stage-tip-icon">${icon(ICONS.bell, 20)}</span>
                                <div class="stage-tip-body">
                                    <strong>¿Qué es esta etapa?</strong>
                                    <p>${etapaActiva.explicacion}</p>
                                </div>
                            </div>

                            <details class="stage-example">
                                <summary>Ver ejemplo</summary>
                                <div class="stage-example-body">${escapeHtml(etapaActiva.ejemplo)}</div>
                            </details>
                        </div>

                        <div class="stage-editor">
                            <div class="stage-editor-head">
                                <label for="stage-textarea">Tu contenido</label>
                                <span class="char-count" id="char-count">${etapaContenido.length} caracteres</span>
                            </div>
                            <textarea class="stage-textarea" id="stage-textarea"
                                      placeholder="${escapeHtml(etapaActiva.placeholder)}"
                                      oninput="actualizarContador(this)">${escapeHtml(etapaContenido)}</textarea>
                            <div class="stage-editor-foot">
                                <span class="autosave" id="autosave-indicator">
                                    ${icon(ICONS.check, 14)} Guardado automático
                                </span>
                                <div class="editor-actions">
                                    <button class="btn-secondary" onclick="guardarEtapa()">Guardar</button>
                                    ${estaCompleta
                                        ? `<button class="btn-secondary" onclick="toggleEtapaCompleta()">Marcar como pendiente</button>`
                                        : `<button class="btn-primary" onclick="toggleEtapaCompleta()">
                                              ${icon(ICONS.check, 16)} Marcar como completada
                                           </button>`}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section class="stage-files-panel">
                        <div class="stage-files-head">
                            <h3>Archivos adjuntos</h3>
                            <button class="btn-secondary" onclick="abrirModalSubirArchivo()">
                                ${icon(ICONS.plus, 16)} Subir archivo
                            </button>
                        </div>
                        ${archivos.length === 0
                            ? `<div class="files-empty">Todavía no subiste archivos a este proyecto.</div>`
                            : `<div class="files-list">
                                ${archivos.map(f => `
                                    <div class="file-row">
                                        <div class="file-icon">${icon(ICONS.file, 18)}</div>
                                        <div class="file-info">
                                            <strong>${escapeHtml(f.nombre)}</strong>
                                            <span>${f.tamaño} · Subido por ${escapeHtml(f.subidoPor)} · ${f.fecha}</span>
                                        </div>
                                        <div class="file-actions">
                                            <button class="file-btn" title="Descargar"
                                                    onclick="alert('Descarga simulada: ${escapeHtml(f.nombre)}')">
                                                ${icon('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>', 14)}
                                            </button>
                                            <button class="file-btn danger" title="Eliminar"
                                                    onclick="eliminarArchivo('${f.id}')">
                                                ${icon(ICONS.trash, 14)}
                                            </button>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>`}
                    </section>
                    ${renderComentariosProyecto(proy.id)}
                </main>
            </div>
        </div>
    `;
}

function seleccionarEtapa(key) {
    // Persistir el contenido actual antes de cambiar
    const textarea = document.getElementById('stage-textarea');
    if (textarea && proyectoActivoId) {
        if (!contenidoEtapasData[proyectoActivoId]) contenidoEtapasData[proyectoActivoId] = {};
        contenidoEtapasData[proyectoActivoId][etapaActivaKey] = textarea.value;
        persistirContenido();
    }
    etapaActivaKey = key;
    renderProyectoTrabajo(proyectoActivoId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function actualizarContador(textarea) {
    const el = document.getElementById('char-count');
    if (el) el.textContent = `${textarea.value.length} caracteres`;
}

function guardarEtapa() {
    const textarea = document.getElementById('stage-textarea');
    if (!textarea || !proyectoActivoId) return;
    if (!contenidoEtapasData[proyectoActivoId]) contenidoEtapasData[proyectoActivoId] = {};
    contenidoEtapasData[proyectoActivoId][etapaActivaKey] = textarea.value;
    persistirContenido();

    const ind = document.getElementById('autosave-indicator');
    if (ind) {
        const original = ind.innerHTML;
        ind.innerHTML = `${icon(ICONS.check, 14)} Guardado ✓`;
        setTimeout(() => { ind.innerHTML = original; }, 1500);
    }
}

function toggleEtapaCompleta() {
    const textarea = document.getElementById('stage-textarea');
    if (!textarea || !proyectoActivoId) return;

    if (!contenidoEtapasData[proyectoActivoId]) contenidoEtapasData[proyectoActivoId] = {};
    contenidoEtapasData[proyectoActivoId][etapaActivaKey] = textarea.value;

    if (!estadoEtapasData[proyectoActivoId]) estadoEtapasData[proyectoActivoId] = {};
    const estaCompleta = etapaEstaCompleta(proyectoActivoId, etapaActivaKey);

    if (!estaCompleta) {
        if (textarea.value.trim().length < 30) {
            alert('Escribí al menos un párrafo antes de marcar la etapa como completada.');
            return;
        }
        estadoEtapasData[proyectoActivoId][etapaActivaKey] = true;
        persistirContenido();
        persistirEstado();

        // Avanzar automáticamente a la siguiente etapa
        const idx = ETAPAS_PROYECTO.findIndex(e => e.key === etapaActivaKey);
        const next = ETAPAS_PROYECTO[idx + 1];
        if (next) etapaActivaKey = next.key;
    } else {
        estadoEtapasData[proyectoActivoId][etapaActivaKey] = false;
        persistirEstado();
    }
    renderProyectoTrabajo(proyectoActivoId);
}

function eliminarArchivo(id) {
    if (!proyectoActivoId) return;
    if (!confirm('¿Eliminar este archivo?')) return;
    if (!archivosProyectoData[proyectoActivoId]) return;
    archivosProyectoData[proyectoActivoId] = archivosProyectoData[proyectoActivoId].filter(f => f.id !== id);
    renderProyectoTrabajo(proyectoActivoId);
}

// Exports para eventos inline del HTML
window.seleccionarEtapa = seleccionarEtapa;
window.actualizarContador = actualizarContador;
window.guardarEtapa = guardarEtapa;
window.toggleEtapaCompleta = toggleEtapaCompleta;
window.eliminarArchivo = eliminarArchivo;

// ========================================
// RENDER: URGENTES
// ========================================
function renderUrgentes() {
    const container = document.getElementById('urgent-list');
    if (!container) return;
    container.innerHTML = urgentesData.map(u => `
        <div class="urgent-item" onclick="cambiarVista('proyecto-trabajo', '${u.titulo}')">
            <div class="urgent-icon">${icon(ICONS[u.iconKey] || ICONS.file)}</div>
            <div class="urgent-info">
                <strong>${u.titulo}</strong>
                <span>Entrega: ${u.entrega}</span>
            </div>
            <div class="urgent-status">
                <span class="tag ${u.tipo}">${u.estado}</span>
                <small>${u.dias}</small>
            </div>
        </div>
    `).join('');
}

// ========================================
// RENDER: NOTIFICACIONES (dashboard)
// ========================================
function renderNotificaciones(containerId, limit = 4) {
    const container = document.getElementById(containerId);
    if (!container) return;
    ensureNotifEstado();
    const items = notificacionesData
        .filter(n => !n.eliminada && !n.archivada)
        .slice(0, limit);
    container.innerHTML = items.map(n => {
        const esSolicitud = n.tipo === 'solicitud-contacto';
        return `
            <div class="notification ${esSolicitud ? 'notif-es-solicitud' : ''}">
                <div class="notif-icon">${icon(ICONS[n.iconKey] || ICONS.bell, 18)}</div>
                <div class="notif-body">
                    <strong>${n.titulo}</strong>
                    <span>${n.desc}</span>
                </div>
                <div class="notif-time">${n.tiempo}</div>
            </div>
        `;
    }).join('');
}

// ========================================
// RENDER: CALENDARIO CON BOTÓN NUEVO EVENTO
// ========================================
let selectedDay = 19;

function eventoCubreDia(ev, dia) {
    return dia >= ev.diaInicio && dia <= ev.diaFin;
}

function renderCalendarioCompleto() {
    const container = document.getElementById('calendario-content');
    if (!container) return;

    const diasPrevios = [28, 29, 30];
    const diasMes = Array.from({ length: 31 }, (_, i) => i + 1);
    const diasSigRecortados = [1];
    const hoy = 19;

    const eventosDelDia = selectedDay !== null
        ? eventosData.filter(e => eventoCubreDia(e, selectedDay))
        : [];

    container.innerHTML = `
        <div class="calendar-layout">
            <div class="calendar-grid-full">
                <div class="calendar-month-head">
                    <h2>Mayo 2025</h2>
                    <div class="calendar-nav">
                        <button aria-label="Mes anterior">${icon('<polyline points="15 18 9 12 15 6"/>', 14)}</button>
                        <button aria-label="Mes siguiente">${icon('<polyline points="9 18 15 12 9 6"/>', 14)}</button>
                    </div>
                </div>
                <div class="calendar-weekdays">
                    <span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span><span>Sáb</span><span>Dom</span>
                </div>
                <div class="calendar-days">
                    ${diasPrevios.map(d => `
                        <div class="calendar-day muted"><span class="calendar-day-num">${d}</span></div>
                    `).join('')}
                    ${diasMes.map(d => {
                        const eventos = eventosData
                            .filter(e => eventoCubreDia(e, d))
                            .sort((a, b) => a.diaInicio - b.diaInicio);
                        const esHoy = d === hoy;
                        const esSelected = d === selectedDay;

                        return `
                            <div class="calendar-day ${esHoy ? 'today' : ''} ${esSelected ? 'selected' : ''}"
                                 onclick="handleDayClick(${d})">
                                <span class="calendar-day-num">${d}</span>
                                <div class="calendar-day-events">
                                    ${eventos.slice(0, 3).map(e => {
                                        const empieza = e.diaInicio === d;
                                        const termina = e.diaFin === d;
                                        const pos = empieza && termina ? 'single' : empieza ? 'start' : termina ? 'end' : 'mid';
                                        const label = empieza ? e.titulo : '&nbsp;';
                                        return `
                                            <div class="calendar-event ${e.color} ${pos}"
                                                 onclick="event.stopPropagation(); abrirEventoDetalle('${e.id}')"
                                                 title="${e.titulo}">
                                                ${label}
                                            </div>
                                        `;
                                    }).join('')}
                                    ${eventos.length > 3 ? `<div class="calendar-event more">+${eventos.length - 3} más</div>` : ''}
                                </div>
                            </div>
                        `;
                    }).join('')}
                    ${diasSigRecortados.map(d => `
                        <div class="calendar-day muted"><span class="calendar-day-num">${d}</span></div>
                    `).join('')}
                </div>
            </div>

            <aside class="calendar-side">
                <div class="calendar-side-card">
                    <h3>Próximas entregas</h3>
                    ${entregasProximas.map(e => `
                        <div class="upcoming-item">
                            <div class="upcoming-date">
                                <strong>${e.dia}</strong>
                                <span>${e.mes}</span>
                            </div>
                            <div class="upcoming-body">
                                <strong>${e.titulo}</strong>
                                <span>${e.clase}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>

                ${selectedDay !== null && eventosDelDia.length > 0 ? `
                    <div class="calendar-side-card">
                        <h3>${selectedDay} de Mayo</h3>
                        ${eventosDelDia.map(e => {
                            const rangoFecha = e.diaInicio === e.diaFin
                                ? `${e.diaInicio} de Mayo`
                                : `${e.diaInicio} – ${e.diaFin} de Mayo`;
                            const rangoHora = e.todoElDia
                                ? 'Todo el día'
                                : `${e.horaInicio} – ${e.horaFin}`;
                            const repeticionLabel = {
                                'nunca': null,
                                'diaria': 'Se repite todos los días',
                                'semanal': 'Se repite cada semana',
                                'mensual': 'Se repite cada mes',
                                'anual': 'Se repite cada año'
                            }[e.repeticion];
                            return `
                                <details class="day-preview-item">
                                    <summary class="day-preview-head">
                                        <span class="calendar-event-dot ${e.color}"></span>
                                        <strong>${e.titulo}</strong>
                                        <span class="day-preview-chevron">${icon('<polyline points="6 9 12 15 18 9"/>', 12)}</span>
                                    </summary>
                                    <div class="day-preview-body">
                                        <p>${e.descripcion || 'Sin descripción'}</p>
                                        <p class="day-preview-meta">${rangoFecha} · ${rangoHora}${repeticionLabel ? ' · ' + repeticionLabel : ''}${e.recordatorio ? ' · Recordatorio' : ''}</p>
                                        ${e.notas ? `<p class="day-preview-notes">📝 ${e.notas}</p>` : ''}
                                    </div>
                                </details>
                            `;
                        }).join('')}
                    </div>
                ` : ''}
            </aside>
        </div>
    `;
}

function handleDayClick(dia) {
    const eventos = eventosData.filter(e => eventoCubreDia(e, dia));
    if (eventos.length === 0) {
        abrirModalCrearEvento(dia);
    } else {
        selectedDay = dia;
        renderCalendarioCompleto();
    }
}

// ========================================
// RENDER: MENSAJES
// ========================================
let threadActivoId = null;
let mensajesFiltro = 'todos';
const chatsSeleccionados = new Set();
let modoSeleccionChats = false;

function getChatsPorFiltro(filtro) {
    return mensajesData.filter(m => {
        if (filtro === 'todos')      return !m.archivado && !m.eliminado;
        if (filtro === 'no-leidos')  return !m.archivado && !m.eliminado && m.unread;
        if (filtro === 'archivados') return m.archivado && !m.eliminado;
        return true;
    });
}

function cambiarFiltroMensajes(filtro) {
    mensajesFiltro = filtro;
    chatsSeleccionados.clear();
    modoSeleccionChats = false;
    renderMensajes();
}

function activarModoSeleccionChats() {
    modoSeleccionChats = true;
    chatsSeleccionados.clear();
    cerrarMenuChats();
    renderMensajes();
}

function desactivarModoSeleccionChats() {
    modoSeleccionChats = false;
    chatsSeleccionados.clear();
    cerrarMenuChats();
    renderMensajes();
}

function renderMensajes() {
    const container = document.getElementById('mensajes-content');
    if (!container) return;

    const chats = getChatsPorFiltro(mensajesFiltro);
    const threadActivo = (!modoSeleccionChats && threadActivoId)
        ? mensajesData.find(m => m.id === threadActivoId)
        : null;

    container.innerHTML = `
        <div class="messages-layout">
            <div class="messages-list">
                ${modoSeleccionChats ? renderSelectionHeader() : renderNormalHeader()}
                <div class="messages-threads">
                    ${chats.length === 0 ? renderMsgListaVacia() : chats.map(m => renderThread(m, threadActivo)).join('')}
                </div>
            </div>
            <div class="messages-panel">
                ${threadActivo ? renderConversacion(threadActivo) : renderMsgEmptyState()}
            </div>
        </div>
    `;

    if (threadActivo) requestAnimationFrame(scrollChatToBottom);
}

function renderNormalHeader() {
    return `
        <div class="messages-filters">
            <button class="msg-filter ${mensajesFiltro === 'todos' ? 'active' : ''}" onclick="cambiarFiltroMensajes('todos')">Todos</button>
            <button class="msg-filter ${mensajesFiltro === 'no-leidos' ? 'active' : ''}" onclick="cambiarFiltroMensajes('no-leidos')">No leídos</button>
            <button class="msg-filter ${mensajesFiltro === 'archivados' ? 'active' : ''}" onclick="cambiarFiltroMensajes('archivados')">Archivados</button>
            <div class="msg-filters-more-wrap">
                <button class="msg-filters-more" onclick="event.stopPropagation(); toggleMenuChats(this)" aria-label="Más opciones">
                    <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>
                </button>
            </div>
        </div>

        <div class="msg-search-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" placeholder="Buscar conversación..." />
        </div>
    `;
}

function renderSelectionHeader() {
    const count = chatsSeleccionados.size;
    return `
        <div class="msg-selection-header">
            <button class="msg-selection-close" onclick="desactivarModoSeleccionChats()" aria-label="Cancelar selección">
                ${icon('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>', 18)}
            </button>
            <span class="msg-selection-count">${count > 0 ? `${count} seleccionado${count === 1 ? '' : 's'}` : 'Seleccioná conversaciones'}</span>
            <div class="msg-selection-more-wrap">
                <button class="msg-selection-more" onclick="event.stopPropagation(); toggleMenuAccionesChats(this)" ${count === 0 ? 'disabled' : ''} aria-label="Acciones">
                    <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>
                </button>
            </div>
        </div>
    `;
}

function renderThread(m, threadActivo) {
    const activo = !modoSeleccionChats && threadActivo && m.id === threadActivo.id;
    const seleccionado = chatsSeleccionados.has(m.id);
    return `
        <div class="thread ${m.unread ? 'unread' : ''} ${activo ? 'active' : ''} ${seleccionado ? 'selected' : ''}"
             onclick="onThreadClick('${m.id}')">
            ${modoSeleccionChats ? `
                <label class="msg-check" onclick="event.stopPropagation();">
                    <input type="checkbox" ${seleccionado ? 'checked' : ''} onchange="toggleSeleccionChat('${m.id}', this.checked)" />
                    <span class="msg-check-mark"></span>
                </label>
            ` : ''}
            <div class="thread-avatar">${m.iniciales}</div>
            <div class="thread-body">
                <div class="thread-head">
                    <span class="thread-name">
                        ${m.silenciado ? `<span class="thread-muted" title="Silenciado">${icon('<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/><line x1="2" y1="2" x2="22" y2="22"/>', 11)}</span>` : ''}
                        ${m.nombre}
                    </span>
                    <span class="thread-time">${m.tiempo}</span>
                </div>
                <div class="thread-preview">${m.preview}</div>
            </div>
        </div>
    `;
}

function renderMsgListaVacia() {
    return `<div class="msg-list-empty">No hay conversaciones en este filtro</div>`;
}

function onThreadClick(id) {
    if (modoSeleccionChats) {
        const checked = !chatsSeleccionados.has(id);
        toggleSeleccionChat(id, checked);
    } else {
        seleccionarThread(id);
    }
}

function renderConversacion(thread) {
    const mensajes = conversacionesData[thread.id] || [];
    const estado = thread.esGrupo
        ? { texto: 'Chat grupal', clase: '' }
        : estadoTextoChat(thread.status);
    const esGrupo = !!thread.esGrupo;

    return `
        <div class="chat-panel">
            <div class="chat-header">
                <div class="chat-header-avatar">${thread.iniciales}</div>
                <div class="chat-header-body">
                    <div class="chat-header-name">${escapeHtml(thread.nombre)}</div>
                    <div class="chat-header-status ${estado.clase}">${estado.texto}</div>
                </div>
            </div>
            <div class="chat-messages">
                ${mensajes.length === 0
                    ? `<div class="msg-list-empty" style="margin:auto;">Empezá la conversación</div>`
                    : mensajes.map((m, i) => renderBubbleChat(m, thread, i, mensajes)).join('')}
            </div>
            <div class="chat-input">
                <div class="chat-attach-wrap">
                    <button class="chat-attach-btn" type="button" onclick="toggleAttachMenu(this)" aria-label="Adjuntar archivo">
                        ${icon('<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>', 18)}
                    </button>
                    <div class="chat-attach-menu" id="chat-attach-menu">
                        <button type="button" onclick="adjuntarSimulado('imagen')">${icon('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>', 16)} Imagen</button>
                        <button type="button" onclick="adjuntarSimulado('video')">${icon('<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>', 16)} Video</button>
                        <button type="button" onclick="adjuntarSimulado('archivo')">${icon(ICONS.file, 16)} Archivo</button>
                        <button type="button" onclick="adjuntarSimulado('audio')">${icon('<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/>', 16)} Audio</button>
                    </div>
                </div>
                <input type="text" placeholder="Escribí un mensaje..."
                       onkeydown="if(event.key==='Enter'){event.preventDefault();enviarMensaje(this);}" />
                <button class="chat-input-send" onclick="enviarMensaje(this.previousElementSibling)" aria-label="Enviar mensaje">
                    ${icon(ICONS.send, 18)}
                </button>
            </div>
        </div>
    `;
}

function renderBubbleChat(m, thread, idx, allMensajes) {
    const esMio = m.autor === 'yo';
    const claseBubble = esMio ? 'chat-bubble-yo' : 'chat-bubble-otro';
    const mostrarNombre = thread.esGrupo && !esMio
        && (!allMensajes[idx - 1] || allMensajes[idx - 1].autor !== m.autor)
        && m.nombre;
    const adjuntosHTML = (m.adjuntos || []).map(adj => renderAdjunto(adj)).join('');
    const textoHTML = m.texto ? `<div class="chat-bubble-text">${escapeHtml(m.texto)}</div>` : '';
    const tilde = esMio && m.estado ? tildeEstado(m.estado) : '';

    return `
        <div class="chat-bubble ${claseBubble}" ${mostrarNombre ? 'style="margin-top:var(--space-3);"' : ''}>
            ${mostrarNombre ? `<div style="font-size:11px;font-weight:600;color:var(--primary-400);margin-bottom:4px;">${escapeHtml(m.nombre)}</div>` : ''}
            ${adjuntosHTML}
            ${textoHTML}
            <span class="chat-bubble-meta">
                <span class="chat-bubble-time">${m.hora || ''}</span>
                ${tilde}
            </span>
        </div>
    `;
}

function renderAdjunto(adj) {
    if (adj.tipo === 'imagen') {
        return `
            <div class="chat-attach-item chat-attach-imagen">
                <div class="chat-attach-preview">${icon('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>', 32)}</div>
                <div class="chat-attach-meta"><strong>${escapeHtml(adj.nombre)}</strong><span>${adj.tamaño}</span></div>
            </div>
        `;
    }
    if (adj.tipo === 'video') {
        return `
            <div class="chat-attach-item chat-attach-video">
                <div class="chat-attach-preview">${icon('<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>', 32)}</div>
                <div class="chat-attach-meta"><strong>${escapeHtml(adj.nombre)}</strong><span>${adj.tamaño}</span></div>
            </div>
        `;
    }
    if (adj.tipo === 'audio') {
        return `
            <div class="chat-attach-audio">
                <button class="chat-audio-play" type="button" aria-label="Reproducir audio">
                    <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20"/></svg>
                </button>
                <div class="chat-audio-wave">${'<span></span>'.repeat(18)}</div>
                <span class="chat-audio-time">${adj.tamaño}</span>
            </div>
        `;
    }
    return `
        <div class="chat-attach-file">
            <div class="chat-attach-icon">${icon(ICONS.file, 18)}</div>
            <div class="chat-attach-meta"><strong>${escapeHtml(adj.nombre)}</strong><span>${adj.tamaño}</span></div>
        </div>
    `;
}


function renderMsgEmptyState() {
    return `
        <div class="msg-empty-state">
            <div class="msg-empty-icon">${icon(ICONS.message, 32)}</div>
            <h3>Tus mensajes</h3>
            <p>Elegí una conversación de la izquierda o empezá una nueva.</p>
            <div class="msg-empty-actions">
                <button class="btn-secondary" onclick="cambiarVista('contactos')">
                    ${icon(ICONS.users, 16)} Ver contactos
                </button>
                <button class="btn-primary" onclick="abrirModalAgregarContacto()">
                    ${icon(ICONS.plus, 16)} Nuevo mensaje
                </button>
            </div>
        </div>
    `;
}

function seleccionarThread(id) {
    threadActivoId = id;
    const t = mensajesData.find(m => m.id === id);
    if (t) t.unread = false;
    chatsSeleccionados.clear();
    renderMensajes();
}

function scrollChatToBottom() {
    const c = document.querySelector('.chat-messages');
    if (c) c.scrollTop = c.scrollHeight;
}

function enviarMensaje(input) {
    const texto = input.value.trim();
    if (!texto || !threadActivoId) return;
    const ahora = new Date();
    const hora = `${String(ahora.getHours()).padStart(2,'0')}:${String(ahora.getMinutes()).padStart(2,'0')}`;
    if (!conversacionesData[threadActivoId]) conversacionesData[threadActivoId] = [];

    const nuevo = { autor: 'yo', texto, hora, estado: 'enviando' };
    conversacionesData[threadActivoId].push(nuevo);

    const chat = mensajesData.find(m => m.id === threadActivoId);
    if (chat) { chat.preview = texto; chat.tiempo = hora; }
    input.value = '';
    renderMensajes();

    const chatId = threadActivoId;
    setTimeout(() => {
        if (nuevo.estado === 'enviando') {
            nuevo.estado = 'enviado';
            if (threadActivoId === chatId) renderMensajes();
        }
    }, 900);
    setTimeout(() => {
        if (nuevo.estado === 'enviado') {
            nuevo.estado = 'leido';
            if (threadActivoId === chatId) renderMensajes();
        }
    }, 2200);
}

// ========================================
// SELECCIÓN MÚLTIPLE
// ========================================
function toggleSeleccionChat(id, checked) {
    if (checked) chatsSeleccionados.add(id);
    else chatsSeleccionados.delete(id);
    renderMensajes();
}

function limpiarSeleccionChats() {
    chatsSeleccionados.clear();
    renderMensajes();
}

function ejecutarAccionChats(action) {
    if (chatsSeleccionados.size === 0) return;
    const ids = Array.from(chatsSeleccionados);
    ids.forEach(id => {
        const m = mensajesData.find(x => x.id === id);
        if (!m) return;
        switch (action) {
            case 'leido':       m.unread = false; break;
            case 'no-leido':    m.unread = true;  break;
            case 'archivar':    m.archivado = true; break;
            case 'desarchivar': m.archivado = false; break;
            case 'silenciar':   m.silenciado = !m.silenciado; break;
        }
    });
    cerrarMenuAccionesChats();

    // Si NO silenciamos, salimos del modo selección.
    // Si silenciamos, seguimos en modo selección (para que se vea el iconito).
    if (action !== 'silenciar') {
        chatsSeleccionados.clear();
        modoSeleccionChats = false;
    }

    if (threadActivoId && mensajesData.find(m => m.id === threadActivoId && m.archivado) && mensajesFiltro !== 'archivados') {
        threadActivoId = null;
    }
    renderMensajes();
}

// ========================================
// ELIMINAR CHATS
// ========================================
function eliminarChatsSeleccionados() {
    const count = chatsSeleccionados.size;
    if (count === 0) return;
    abrirModal('Eliminar conversaciones', `
        <div class="confirm-box">
            <h4>¿Eliminar ${count} conversación${count === 1 ? '' : 'es'}?</h4>
            <p>Esta acción no se puede deshacer. Los mensajes se eliminarán permanentemente.</p>
            <div style="display:flex; gap:var(--space-3); justify-content:center;">
                <button class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="cerrarModal()">Cancelar</button>
                <button class="btn-danger" onclick="confirmarEliminarChats()">
                    ${icon(ICONS.trash, 16)} Sí, eliminar
                </button>
            </div>
        </div>
    `);
}

function confirmarEliminarChats() {
    chatsSeleccionados.forEach(id => {
        const idx = mensajesData.findIndex(m => m.id === id);
        if (idx !== -1) mensajesData.splice(idx, 1);
        delete conversacionesData[id];
    });
    chatsSeleccionados.clear();
    modoSeleccionChats = false;
    if (threadActivoId && !mensajesData.find(m => m.id === threadActivoId)) {
        threadActivoId = null;
    }
    cerrarModal();
    renderMensajes();
}

// ========================================
// MENÚ 3 PUNTOS (filtros)
// ========================================
function toggleMenuChats(btn) {
    cerrarMenuChats();
    const menu = document.createElement('div');
    menu.className = 'notif-menu-global';
    menu.id = 'msg-filters-menu-global';
    menu.innerHTML = `
        <button class="notif-menu-item" onclick="event.stopPropagation(); cerrarMenuChats(); activarModoSeleccionChats()">
            ${icon(ICONS.check, 14)} Seleccionar conversaciones
        </button>
    `;
    document.body.appendChild(menu);

    const rect = btn.getBoundingClientRect();
    const menuW = 240;
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - menuW - 8));
    menu.style.top = (rect.bottom + 6) + 'px';
    menu.style.left = left + 'px';
}

function cerrarMenuChats() {
    const menu = document.getElementById('msg-filters-menu-global');
    if (menu) menu.remove();
}

document.addEventListener('click', function(e) {
    if (!e.target.closest('.msg-filters-more-wrap') && !e.target.closest('#msg-filters-menu-global')) {
        cerrarMenuChats();
    }
});

// ========================================
// ADJUNTOS (popover + mock)
// ========================================
function toggleAttachMenu(btn) {
    const menu = document.getElementById('chat-attach-menu');
    if (!menu) return;
    menu.classList.toggle('open');
}

document.addEventListener('click', function(e) {
    if (!e.target.closest('.chat-attach-wrap')) {
        const menu = document.getElementById('chat-attach-menu');
        if (menu) menu.classList.remove('open');
    }
});

function adjuntarSimulado(tipo) {
    const menu = document.getElementById('chat-attach-menu');
    if (menu) menu.classList.remove('open');
    if (!threadActivoId) return;

    const nombres = { imagen: 'foto.jpg', video: 'clip.mp4', archivo: 'documento.pdf', audio: 'nota-voz.mp4' };
    const tamaños = { imagen: '240 KB', video: '3.2 MB', archivo: '180 KB', audio: '0:15' };
    const ahora = new Date();
    const hora = `${String(ahora.getHours()).padStart(2,'0')}:${String(ahora.getMinutes()).padStart(2,'0')}`;

    if (!conversacionesData[threadActivoId]) conversacionesData[threadActivoId] = [];
    conversacionesData[threadActivoId].push({
        autor: 'yo',
        texto: '',
        hora,
        estado: 'enviando',
        adjuntos: [{ tipo, nombre: nombres[tipo], tamaño: tamaños[tipo] }]
    });

    const chat = mensajesData.find(m => m.id === threadActivoId);
    if (chat) { chat.preview = '📎 ' + nombres[tipo]; chat.tiempo = hora; }

    renderMensajes();
}

// ========================================
// SELECCIÓN DE CHATS
// ========================================
function toggleMenuAccionesChats(btn) {
    cerrarMenuAccionesChats();
    if (chatsSeleccionados.size === 0) return;

    const seleccionados = Array.from(chatsSeleccionados)
        .map(id => mensajesData.find(m => m.id === id))
        .filter(Boolean);
    if (seleccionados.length === 0) return;

    const todasLeidas = seleccionados.every(m => !m.unread);
    const todasSilenciadas = seleccionados.every(m => m.silenciado);
    const esArchivados = mensajesFiltro === 'archivados';

    const labelLeer = todasLeidas ? 'Marcar como no leído' : 'Marcar como leído';
    const actionLeer = todasLeidas ? 'no-leido' : 'leido';
    const iconLeer = todasLeidas
        ? '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>'
        : ICONS.check;

    const labelArchivar = esArchivados ? 'Desarchivar' : 'Archivar';
    const actionArchivar = esArchivados ? 'desarchivar' : 'archivar';
    const labelSilenciar = todasSilenciadas ? 'Desilenciar' : 'Silenciar';

    const menu = document.createElement('div');
    menu.className = 'notif-menu-global';
    menu.id = 'msg-selection-menu-global';
    menu.innerHTML = `
        <button class="notif-menu-item" onclick="event.stopPropagation(); ejecutarAccionChats('${actionLeer}')">
            ${icon(iconLeer, 14)} ${labelLeer}
        </button>
        <button class="notif-menu-item" onclick="event.stopPropagation(); ejecutarAccionChats('${actionArchivar}')">
            ${icon('<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>', 14)} ${labelArchivar}
        </button>
        <button class="notif-menu-item" onclick="event.stopPropagation(); ejecutarAccionChats('silenciar')">
            ${icon('<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/><line x1="2" y1="2" x2="22" y2="22"/>', 14)} ${labelSilenciar}
        </button>
        <button class="notif-menu-item danger" onclick="event.stopPropagation(); eliminarChatsSeleccionados()">
            ${icon(ICONS.trash, 14)} Eliminar chats seleccionados
        </button>
    `;
    document.body.appendChild(menu);

    const rect = btn.getBoundingClientRect();
    const menuW = 260;
    const left = Math.max(8, Math.min(rect.right - menuW, window.innerWidth - menuW - 8));
    menu.style.top = (rect.bottom + 6) + 'px';
    menu.style.left = left + 'px';
}

function cerrarMenuAccionesChats() {
    const menu = document.getElementById('msg-selection-menu-global');
    if (menu) menu.remove();
}

document.addEventListener('click', function(e) {
    if (!e.target.closest('.msg-selection-more-wrap') && !e.target.closest('#msg-selection-menu-global')) {
        cerrarMenuAccionesChats();
    }
});

function vaciarChatsFiltro() {
    const chats = getChatsPorFiltro(mensajesFiltro);
    if (chats.length === 0) return;
    cerrarMenuAccionesChats();

    const labels = {
        'todos': 'todas las conversaciones',
        'no-leidos': 'las conversaciones no leídas',
        'archivados': 'las conversaciones archivadas'
    };
    const label = labels[mensajesFiltro] || 'las conversaciones';

    abrirModal('Vaciar chats', `
        <div class="confirm-box">
            <h4>¿Vaciar ${label}?</h4>
            <p>Se eliminarán <strong>${chats.length}</strong> conversación${chats.length === 1 ? '' : 'es'} permanentemente. Esta acción no se puede deshacer.</p>
            <div style="display:flex; gap:var(--space-3); justify-content:center;">
                <button class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="cerrarModal()">Cancelar</button>
                <button class="btn-danger" onclick="confirmarVaciarChatsFiltro()">
                    ${icon(ICONS.trash, 16)} Sí, vaciar
                </button>
            </div>
        </div>
    `);
}

function confirmarVaciarChatsFiltro() {
    const chats = getChatsPorFiltro(mensajesFiltro);
    chats.forEach(c => {
        const idx = mensajesData.findIndex(m => m.id === c.id);
        if (idx !== -1) mensajesData.splice(idx, 1);
        delete conversacionesData[c.id];
    });
    if (threadActivoId && !mensajesData.find(m => m.id === threadActivoId)) {
        threadActivoId = null;
    }
    chatsSeleccionados.clear();
    modoSeleccionChats = false;
    cerrarModal();
    renderMensajes();
}

// ========================================
// ADJUNTOS (popover + mock)
// ========================================
document.addEventListener('click', function(e) {
    if (!e.target.closest('.chat-attach-wrap')) {
        const menu = document.getElementById('chat-attach-menu');
        if (menu) menu.classList.remove('open');
    }
});


// ========================================
// ESTADO DE NOTIFICACIONES
// ========================================
function ensureNotifEstado() {
    notificacionesData.forEach(n => {
        if (n.leida === undefined) n.leida = false;
        if (n.archivada === undefined) n.archivada = false;
        if (n.eliminada === undefined) n.eliminada = false;
        if (n.fechaEliminacion === undefined) n.fechaEliminacion = null;
    });
}

// ========================================
// RENDER: NOTIFICACIONES PÁGINA (con tabs)
// ========================================
let notifTabActiva = 'todas';

function getNotifsPorTab(tab) {
    switch (tab) {
        case 'todas':      return notificacionesData.filter(n => !n.eliminada && !n.archivada);
        case 'no-leidas':  return notificacionesData.filter(n => !n.eliminada && !n.archivada && !n.leida);
        case 'archivadas': return notificacionesData.filter(n => !n.eliminada && n.archivada);
        case 'papelera':   return notificacionesData.filter(n => n.eliminada);
        default:           return [];
    }
}

function cambiarTabNotif(tab) {
    notifTabActiva = tab;
    renderNotificacionesPagina();
}

function renderNotificacionesPagina() {
    const container = document.getElementById('notificaciones-lista');
    if (!container) return;

    ensureNotifEstado();

    document.querySelectorAll('.notif-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.tab === notifTabActiva);
    });

    actualizarContadoresTabs();
    renderToolbarNotifs();

    const items = getNotifsPorTab(notifTabActiva);

    if (items.length === 0) {
        const emptyMessages = {
            'todas': { title: 'No tenés notificaciones', text: 'Cuando haya novedades, vas a verlas acá.' },
            'no-leidas': { title: '¡Estás al día!', text: 'No tenés notificaciones sin leer.' },
            'archivadas': { title: 'No archivaste ninguna', text: 'Las notificaciones que archives van a aparecer acá.' },
            'papelera': { title: 'La papelera está vacía', text: 'Las notificaciones eliminadas se guardan 30 días.' }
        };
        const msg = emptyMessages[notifTabActiva];
        container.innerHTML = emptyStateHTML({
            icon: ICONS.bell,
            title: msg.title,
            text: msg.text
        });
        return;
    }

    const agruparPorFecha = notifTabActiva === 'todas' || notifTabActiva === 'no-leidas';

    if (agruparPorFecha) {
        const grupos = {};
        items.forEach(n => {
            if (!grupos[n.fecha]) grupos[n.fecha] = [];
            grupos[n.fecha].push(n);
        });
        container.innerHTML = `
            <div class="notif-list-page">
                ${Object.entries(grupos).map(([fecha, notifs]) => `
                    <div class="notif-group-label">${fecha}</div>
                    ${notifs.map(n => renderNotifRow(n)).join('')}
                `).join('')}
            </div>
        `;
    } else {
        container.innerHTML = `<div class="notif-list-page">${items.map(n => renderNotifRow(n)).join('')}</div>`;
    }

    sincronizarCheckAll();
}

function renderToolbarNotifs() {
    const toolbar = document.getElementById('notif-toolbar');
    if (!toolbar) return;

    const count = notifSeleccionadas.size;
    const items = getNotifsPorTab(notifTabActiva);

    if (count === 0) {
        toolbar.innerHTML = `<span class="notif-toolbar-hint">Seleccioná notificaciones para acciones rápidas</span>`;
        toolbar.classList.remove('active');
        return;
    }

    toolbar.classList.add('active');
    const esPapelera = notifTabActiva === 'papelera';
    const seleccionadas = items.filter(n => notifSeleccionadas.has(n.id));
    const todasLeidas = seleccionadas.length > 0 && seleccionadas.every(n => n.leida);
    const todasArchivadas = seleccionadas.length > 0 && seleccionadas.every(n => n.archivada);

    const labelLeida = todasLeidas ? 'No leída' : 'Leída';
    const actionLeida = todasLeidas ? 'no-leida' : 'leida';
    const iconLeida = todasLeidas
        ? '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>'
        : ICONS.check;

    const labelArchivar = todasArchivadas ? 'Desarchivar' : 'Archivar';
    const actionArchivar = todasArchivadas ? 'desarchivar' : 'archivar';
    const iconArchivar = '<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>';

    const botones = esPapelera ? `
        <button class="notif-toolbar-btn" onclick="ejecutarAccionMultiple('restaurar')">
            ${icon('<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>', 14)} Restaurar
        </button>
        <button class="notif-toolbar-btn danger" onclick="ejecutarAccionMultiple('borrar')">
            ${icon(ICONS.trash, 14)} Eliminar
        </button>
    ` : `
        <button class="notif-toolbar-btn" onclick="ejecutarAccionMultiple('${actionLeida}')">
            ${icon(iconLeida, 14)} ${labelLeida}
        </button>
        <button class="notif-toolbar-btn" onclick="ejecutarAccionMultiple('${actionArchivar}')">
            ${icon(iconArchivar, 14)} ${labelArchivar}
        </button>
        <button class="notif-toolbar-btn danger" onclick="ejecutarAccionMultiple('papelera')">
            ${icon(ICONS.trash, 14)} Papelera
        </button>
    `;

    toolbar.innerHTML = `
        <span class="notif-toolbar-count">${count} seleccionada${count === 1 ? '' : 's'}</span>
        <div class="notif-toolbar-actions">${botones}</div>
        <button class="notif-toolbar-clear" onclick="limpiarSeleccionNotifs()" title="Cancelar selección">
            ${icon('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>', 14)}
        </button>
    `;
}

// ========================================
// SELECCIÓN MÚLTIPLE
// ========================================
let notifSeleccionadas = new Set();

function toggleSeleccionNotif(id, checked) {
    if (checked) notifSeleccionadas.add(id);
    else notifSeleccionadas.delete(id);

    // Actualizar solo el row afectado, sin re-renderizar todo
    const row = document.querySelector(`.notif-row[data-notif-id="${id}"]`);
    if (row) row.classList.toggle('selected', checked);

    renderToolbarNotifs();
    sincronizarCheckAll();
}

function seleccionarTodasNotifs(checked) {
    const items = getNotifsPorTab(notifTabActiva);
    if (checked) {
        items.forEach(n => notifSeleccionadas.add(n.id));
    } else {
        notifSeleccionadas.clear();
    }
    renderNotificacionesPagina();
}

function sincronizarCheckAll() {
    const input = document.getElementById('notif-check-all-input');
    if (!input) return;
    const items = getNotifsPorTab(notifTabActiva);
    const seleccionadasEnTab = items.filter(n => notifSeleccionadas.has(n.id)).length;
    input.checked = items.length > 0 && seleccionadasEnTab === items.length;
    input.indeterminate = seleccionadasEnTab > 0 && seleccionadasEnTab < items.length;
}

function limpiarSeleccionNotifs() {
    notifSeleccionadas.clear();
    renderNotificacionesPagina();
}

function ejecutarAccionMultiple(action) {
    if (notifSeleccionadas.size === 0) return;

    const ids = Array.from(notifSeleccionadas);
    const hoy = Date.now();

    ids.forEach(id => {
        const n = notificacionesData.find(x => x.id === id);
        if (!n) return;
        switch (action) {
            case 'leida':
                n.leida = true;
                break;
            case 'no-leida':
                n.leida = false;
                break;
            case 'archivar':
                n.archivada = true;
                n.leida = true;
                break;
            case 'desarchivar':
                n.archivada = false;
                break;
            case 'papelera':
                n.eliminada = true;
                n.fechaEliminacion = hoy;
                break;
            case 'restaurar':
                n.eliminada = false;
                n.fechaEliminacion = null;
                break;
            case 'borrar':
                const idx = notificacionesData.findIndex(x => x.id === id);
                if (idx !== -1) notificacionesData.splice(idx, 1);
                break;
        }
    });

    notifSeleccionadas.clear();

    // Si borramos en papelera, no hay que confirmar (ya estamos en papelera)
    renderNotificacionesPagina();
    renderNotificacionesDrawer();
    actualizarContadoresNotif();
}

function actualizarContadoresTabs() {
    const counts = {
        'todas':     notificacionesData.filter(n => !n.eliminada && !n.archivada).length,
        'no-leidas': notificacionesData.filter(n => !n.eliminada && !n.archivada && !n.leida).length,
        'archivadas': notificacionesData.filter(n => !n.eliminada && n.archivada).length,
        'papelera':  notificacionesData.filter(n => n.eliminada).length
    };
    Object.entries(counts).forEach(([key, count]) => {
        const el = document.getElementById('count-' + key);
        if (el) el.textContent = count > 0 ? count : '';
    });
}

function diasRestantesPapelera(n) {
    if (!n.fechaEliminacion) return 30;
    const dias = Math.ceil((n.fechaEliminacion + 30*24*60*60*1000 - Date.now()) / (24*60*60*1000));
    return Math.max(0, dias);
}

function renderNotifRow(n) {
    const esSolicitud = n.tipo === 'solicitud-contacto';
    const estadoSolicitud = window.solicitudesContactoEstado?.[n.id];
    const enPapelera = n.eliminada;
    const archivada = n.archivada;
    const seleccionada = notifSeleccionadas.has(n.id);

    // --- Solicitud de contacto ---
    if (esSolicitud) {
        if (estadoSolicitud === 'aceptada' || estadoSolicitud === 'rechazada') {
            return `
                <div class="notif-row notif-solicitud ${n.leida ? '' : 'unread'} ${seleccionada ? 'selected' : ''}">
                    <label class="notif-check" onclick="event.stopPropagation();">
                        <input type="checkbox" ${seleccionada ? 'checked' : ''} onchange="toggleSeleccionNotif('${n.id}', this.checked)" />
                        <span class="notif-check-mark"></span>
                    </label>
                    <div class="notif-row-icon">${icon(ICONS.users, 20)}</div>
                    <div class="notif-row-body" onclick="irANotificacion('${n.id}')" style="cursor:pointer;">
                        <div class="notif-row-title">${n.titulo}</div>
                        <div class="notif-row-desc">${n.desc}</div>
                    </div>
                    <span class="notif-solicitud-resuelta ${estadoSolicitud}">
                        ${estadoSolicitud === 'aceptada' ? 'Aceptada' : 'Rechazada'}
                    </span>
                    ${renderNotif3Dots(n)}
                </div>
            `;
        }
        return `
            <div class="notif-row notif-solicitud ${n.leida ? '' : 'unread'} ${seleccionada ? 'selected' : ''}">
                <label class="notif-check" onclick="event.stopPropagation();">
                    <input type="checkbox" ${seleccionada ? 'checked' : ''} onchange="toggleSeleccionNotif('${n.id}', this.checked)" />
                    <span class="notif-check-mark"></span>
                </label>
                <div class="notif-row-icon">${icon(ICONS.users, 20)}</div>
                <div class="notif-row-body" onclick="irANotificacion('${n.id}')" style="cursor:pointer;">
                    <div class="notif-row-title">${n.titulo}</div>
                    <div class="notif-row-desc">${n.desc}</div>
                </div>
                <div class="notif-solicitud-actions">
                    <button class="notif-action reject" onclick="event.stopPropagation(); rechazarSolicitud('${n.id}')" aria-label="Rechazar">
                        ${icon('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>', 14)}
                    </button>
                    <button class="notif-action accept" onclick="event.stopPropagation(); aceptarSolicitud('${n.id}')" aria-label="Aceptar">
                        ${icon(ICONS.check, 14)}
                    </button>
                </div>
            </div>
        `;
    }

    // --- Notificación normal ---
    return `
        <div class="notif-row ${n.leida ? '' : 'unread'} ${archivada ? 'archived' : ''} ${seleccionada ? 'selected' : ''}">
            <label class="notif-check" onclick="event.stopPropagation();">
                <input type="checkbox" ${seleccionada ? 'checked' : ''} onchange="toggleSeleccionNotif('${n.id}', this.checked)" />
                <span class="notif-check-mark"></span>
            </label>
            <div class="notif-row-icon">${icon(ICONS[n.iconKey] || ICONS.bell, 20)}</div>
            <div class="notif-row-body" onclick="irANotificacion('${n.id}')">
                <div class="notif-row-title">${n.titulo}</div>
                <div class="notif-row-desc">${n.desc}</div>
                ${enPapelera ? `<div class="notif-papelera-hint">${icon(ICONS.clock, 12)} Se eliminará en ${diasRestantesPapelera(n)} días</div>` : ''}
            </div>
            <div class="notif-row-time">${n.tiempo}</div>
            ${renderNotif3Dots(n)}
        </div>
    `;
}

function renderNotif3Dots(n) {
    const esSolicitud = n.tipo === 'solicitud-contacto';
    const estadoSolicitud = window.solicitudesContactoEstado?.[n.id];
    // Solicitudes pendientes: sin 3-puntos (las acciones son X y ✓)
    if (esSolicitud && !estadoSolicitud) return '';

    return `
        <div class="notif-3dots-wrap">
            <button class="notif-3dots" onclick="event.stopPropagation(); abrirMenuNotif('${n.id}', this)" aria-label="Más opciones">
                <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>
            </button>
        </div>
    `;
}

// ========================================
// ACCIONES DE NOTIFICACIONES
// ========================================
function abrirMenuNotif(id, btn) {
    cerrarTodosMenusNotif();
    const n = notificacionesData.find(x => x.id === id);
    if (!n) return;

    const esSolicitud = n.tipo === 'solicitud-contacto';
    const estadoSolicitud = window.solicitudesContactoEstado?.[n.id];
    if (esSolicitud && !estadoSolicitud) return;

    const enPapelera = n.eliminada;
    const opciones = [];
    if (enPapelera) {
        opciones.push({ action: 'restaurar', label: 'Restaurar', icon: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>' });
        opciones.push({ action: 'borrar', label: 'Eliminar definitivamente', icon: ICONS.trash, danger: true });
    } else {
        opciones.push({
            action: 'toggle-leida',
            label: n.leida ? 'Marcar como no leída' : 'Marcar como leída',
            icon: n.leida ? '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>' : ICONS.check
        });
        opciones.push({
            action: 'toggle-archivada',
            label: n.archivada ? 'Desarchivar' : 'Archivar',
            icon: '<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>'
        });
        opciones.push({ action: 'papelera', label: 'Mover a papelera', icon: ICONS.trash, danger: true });
    }

    // Menú global en <body> — ningún overflow/opacity lo puede recortar
    const menu = document.createElement('div');
    menu.className = 'notif-menu-global';
    menu.id = 'notif-menu-global';
    menu.innerHTML = opciones.map(o => `
        <button class="notif-menu-item ${o.danger ? 'danger' : ''}" onclick="event.stopPropagation(); ejecutarAccionNotif('${id}', '${o.action}')">
            ${icon(o.icon, 14)} ${o.label}
        </button>
    `).join('');
    document.body.appendChild(menu);

    // Posición
    const rect = btn.getBoundingClientRect();
    const menuW = 240;
    const left = Math.min(rect.left, window.innerWidth - menuW - 8);
    menu.style.top = (rect.bottom + 6) + 'px';
    menu.style.left = left + 'px';
}

function cerrarTodosMenusNotif() {
    const menu = document.getElementById('notif-menu-global');
    if (menu) menu.remove();
}

document.addEventListener('click', function(e) {
    if (!e.target.closest('.notif-3dots-wrap')) {
        cerrarTodosMenusNotif();
    }
});

document.addEventListener('scroll', function() {
    cerrarTodosMenusNotif();
}, true);

function ejecutarAccionNotif(id, action) {
    cerrarTodosMenusNotif();
    const n = notificacionesData.find(x => x.id === id);
    if (!n) return;

    switch (action) {
        case 'toggle-leida':
            n.leida = !n.leida;
            break;
        case 'toggle-archivada':
            n.archivada = !n.archivada;
            if (n.archivada) n.leida = true;
            break;
        case 'papelera':
            n.eliminada = true;
            n.fechaEliminacion = Date.now();
            break;
        case 'restaurar':
            n.eliminada = false;
            n.fechaEliminacion = null;
            break;
        case 'borrar':
            confirmarBorrarDefinitivo(id);
            return;
    }

    renderNotificacionesPagina();
    renderNotificacionesDrawer();
    actualizarContadoresNotif();
}

function confirmarBorrarDefinitivo(id) {
    abrirModal('Eliminar definitivamente', `
        <div class="confirm-box">
            <h4>¿Eliminar esta notificación?</h4>
            <p>Esta acción no se puede deshacer.</p>
            <div style="display:flex; gap:var(--space-3); justify-content:center;">
                <button class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="cerrarModal()">Cancelar</button>
                <button class="btn-danger" onclick="borrarDefinitivoNotif('${id}')">
                    ${icon(ICONS.trash, 16)} Sí, eliminar
                </button>
            </div>
        </div>
    `);
}

function borrarDefinitivoNotif(id) {
    const idx = notificacionesData.findIndex(x => x.id === id);
    if (idx !== -1) notificacionesData.splice(idx, 1);
    cerrarModal();
    renderNotificacionesPagina();
    renderNotificacionesDrawer();
    actualizarContadoresNotif();
}

function marcarTodasLeidas() {
    notificacionesData.forEach(n => {
        if (!n.eliminada && !n.archivada) n.leida = true;
    });
    renderNotificacionesPagina();
    renderNotificacionesDrawer();
    actualizarContadoresNotif();
}

// ============ Fin notificaciones ============

// ========================================
// HELPERS
// ========================================
function emptyStateHTML({ icon: iconPath, title, text, actionLabel = null, actionFn = null }) {
    return `
        <div class="empty-state">
            <div class="empty-state-icon">${icon(iconPath, 28)}</div>
            <h3>${title}</h3>
            <p>${text}</p>
            ${actionLabel && actionFn ? `<button class="btn-primary" onclick="${actionFn}">${actionLabel}</button>` : ''}
        </div>
    `;
}

// Copiar código (nuevo chip compacto)
function copiarCodigoChip(codigo, btn) {
    navigator.clipboard.writeText(codigo).then(() => {
        const chip = btn.closest('.class-code-chip');
        chip.classList.add('copied');
        setTimeout(() => chip.classList.remove('copied'), 1800);
    }).catch(() => {
        alert('No se pudo copiar. Código: ' + codigo);
    });
}

// Mantengo la vieja por si algo la llama
function copiarCodigo(codigo, btn) {
    copiarCodigoChip(codigo, btn);
}

function cambiarTabClase(tab) {
    document.querySelectorAll('[data-clase-tab]').forEach(b => {
        b.classList.toggle('active', b.dataset.claseTab === tab);
    });
    const claseId = window.__claseActivaId;
    if (!claseId) return;
    const clase = clasesData.find(c => c.id === claseId);
    const miembros = miembrosPorClase[claseId] || [];
    const proyectos = proyectosData.filter(p => p.claseId === claseId);
    renderTabClase(tab, claseId, proyectos, miembros);
}

// ========================================
// RENDER: CONTACTOS
// ========================================
let contactosFiltro = 'todos';

function renderContactos(filtro = contactosFiltro) {
    contactosFiltro = filtro;
    const container = document.getElementById('contactos-lista');
    if (!container) return;

    document.querySelectorAll('.filter-tab[data-filter]').forEach(t => {
        t.classList.toggle('active', t.dataset.filter === filtro);
    });

    const filtrados = contactosData.filter(c => {
        if (filtro === 'todos')  return true;
        if (filtro === 'clases') return c.desdeClase === true;
        if (filtro === 'manual') return c.desdeClase === false;
        if (filtro === 'online') return c.estado === 'online';
        return true;
    });

    if (filtrados.length === 0) {
        container.innerHTML = emptyStateHTML({
            icon: ICONS.users,
            title: 'No hay contactos en este filtro',
            text: 'Probá con otro filtro o agregá un contacto nuevo.'
        });
        return;
    }

    container.innerHTML = filtrados.map(c => `
        <div class="contacto-card">
            <div class="contacto-avatar">
                <span>${c.iniciales}</span>
                <span class="contacto-estado-dot ${c.estado}"></span>
            </div>
            <div class="contacto-body">
                <div class="contacto-nombre">${c.nombre}</div>
                <div class="contacto-username">@${c.username}</div>
                <div class="contacto-contexto">
                    ${icon(ICONS.book, 12)}
                    <span>${c.contexto}</span>
                </div>
            </div>
            <span class="contacto-badge ${c.desdeClase ? '' : 'manual'}">
                ${c.desdeClase ? 'Clase' : 'Manual'}
            </span>
        </div>
    `).join('');
}



function irANotificacion(id) {
    const n = notificacionesData.find(x => x.id === id);
    if (!n) return;
    if (!n.leida) {
        n.leida = true;
        if (typeof renderNotificacionesPagina === 'function') renderNotificacionesPagina();
        if (typeof renderNotificacionesDrawer === 'function') renderNotificacionesDrawer();
        if (typeof actualizarContadoresNotif === 'function') actualizarContadoresNotif();
    }
    if (n.destino) cambiarVista(n.destino.view, n.destino.param);
}

// Alias de compatibilidad (por si algo lo llama)
function marcarLeidaPagina(id) {
    const n = notificacionesData.find(x => x.id === id);
    if (n) n.leida = true;
    renderNotificacionesPagina();
    if (typeof renderNotificacionesDrawer === 'function') renderNotificacionesDrawer();
    if (typeof actualizarContadoresNotif === 'function') actualizarContadoresNotif();
}

function aceptarSolicitud(id) {
    const n = notificacionesData.find(x => x.id === id);
    if (n) n.leida = true;
    window.solicitudesContactoEstado[id] = 'aceptada';
    renderNotificacionesPagina();
    if (typeof renderNotificacionesDrawer === 'function') renderNotificacionesDrawer();
    if (typeof actualizarContadoresNotif === 'function') actualizarContadoresNotif();
    if (typeof mostrarToastSolicitud === 'function') {
        mostrarToastSolicitud({
            variante: 'success',
            titulo: 'Contacto agregado',
            texto: 'Pedro Antúnez ahora está en tus contactos.'
        });
    }
}

function rechazarSolicitud(id) {
    const n = notificacionesData.find(x => x.id === id);
    if (n) n.leida = true;
    window.solicitudesContactoEstado[id] = 'rechazada';
    renderNotificacionesPagina();
    if (typeof renderNotificacionesDrawer === 'function') renderNotificacionesDrawer();
    if (typeof actualizarContadoresNotif === 'function') actualizarContadoresNotif();
}

// ========================================
// RENDER: PERFIL DE CONTACTO
// ========================================
function renderPerfilContacto(usuarioId) {
    const container = document.getElementById('perfil-contacto-content');
    if (!container) return;

    const c = contactosData.find(x => x.id === usuarioId)
           || { id: usuarioId, nombre: 'Usuario desconocido', username: 'desconocido', iniciales: '??', estado: 'offline', contexto: '', desdeClase: false };

    const estadoLabel = {
        'online':    { txt: 'En línea',                 clase: 'online' },
        'last-seen': { txt: 'Última vez hace poco',     clase: 'last-seen' },
        'offline':   { txt: 'Desconectado',             clase: 'offline' }
    }[c.estado] || { txt: 'Desconocido', clase: 'offline' };

    const esContacto = window.solicitudesContactoEstado?.['n-solicitud-1'] === 'aceptada' && c.id === 'u-20';

    container.innerHTML = `
        <div class="page-head">
            <div class="page-head-text">
                <h1>Perfil</h1>
                <p>Información pública de este usuario</p>
            </div>
            <div class="page-head-actions">
                <button class="btn-secondary" onclick="cambiarVista('notificaciones')">
                    ${icon(ICONS.arrowLeft, 16)} Volver a notificaciones
                </button>
            </div>
        </div>

        <div class="perfil-contacto-card">
            <div class="perfil-contacto-hero">
                <div class="perfil-contacto-avatar">
                    <span>${c.iniciales}</span>
                    <span class="contacto-estado-dot ${c.estado}"></span>
                </div>
                <div class="perfil-contacto-info">
                    <h2>${c.nombre}</h2>
                    <div class="perfil-contacto-user">@${c.username}</div>
                    <div class="perfil-contacto-estado ${estadoLabel.clase}">
                        <span class="dot-status"></span>
                        ${estadoLabel.txt}
                    </div>
                </div>
                <div class="perfil-contacto-acciones">
                    ${esContacto ? `
                        <button class="btn-primary" onclick="cambiarVista('mensajes')">
                            ${icon(ICONS.send, 16)} Enviar mensaje
                        </button>
                        <button class="btn-secondary" onclick="alert('Eliminar contacto (simulación)')">
                            ${icon(ICONS.trash, 16)} Eliminar contacto
                        </button>
                    ` : `
                        <button class="btn-primary" onclick="aceptarSolicitud('n-solicitud-1')">
                            ${icon(ICONS.check, 16)} Aceptar solicitud
                        </button>
                        <button class="btn-secondary" onclick="rechazarSolicitud('n-solicitud-1')">
                            Rechazar
                        </button>
                    `}
                </div>
            </div>

            <div class="perfil-contacto-datos">
                <div class="perfil-contacto-dato">
                    <span class="perfil-contacto-dato-label">Contexto</span>
                    <span class="perfil-contacto-dato-valor">${c.contexto || 'Sin contexto'}</span>
                </div>
                <div class="perfil-contacto-dato">
                    <span class="perfil-contacto-dato-label">Origen</span>
                    <span class="perfil-contacto-dato-valor">${c.desdeClase ? 'Comparte una clase' : 'Agregado manualmente'}</span>
                </div>
                <div class="perfil-contacto-dato">
                    <span class="perfil-contacto-dato-label">Usuario desde</span>
                    <span class="perfil-contacto-dato-valor">Marzo 2025</span>
                </div>
            </div>
        </div>
    `;
}

// ============ TRACK A ============

// ========================================
// RENDER: INICIO (saludo + fact curioso)
// ========================================
function renderInicio() {
    const saludoEl = document.getElementById('inicio-saludo');
    const subEl    = document.getElementById('inicio-subtitulo');
    const factEl   = document.getElementById('inicio-fact');
    if (!saludoEl) return;

    // Saludo dinámico
    saludoEl.textContent = obtenerSaludo('Abril');

    // Subtítulo: contar entregas próximas (≤ 7 días)
    const proximas = urgentesData.filter(u => {
        const d = calcularDiasRestantes(u.entrega);
        return d !== null && d >= 0 && d <= 7;
    }).length;

    if (subEl) {
        subEl.textContent = proximas > 0
            ? `Tenés ${proximas} entrega${proximas === 1 ? '' : 's'} próxima${proximas === 1 ? '' : 's'} esta semana`
            : 'No tenés entregas próximas esta semana';
    }

    // Fact curioso
    if (factEl) {
        const f = obtenerFactCurioso();
        if (f) {
            factEl.innerHTML = `
                <span class="fact-icon">${icon(ICONS.bulb, 14)}</span>
                <span class="fact-text"><strong>¿Sabías que...?</strong> ${f.fact}</span>
                <span class="fact-tag">${f.clase}</span>
            `;
            factEl.style.display = 'flex';
        } else {
            factEl.style.display = 'none';
        }
    }
}


// ========================================
// RENDER: COMUNICADOS (tab de clase)
// ========================================
function renderComunicados(claseId) {
    const clase = clasesData.find(c => c.id === claseId);
    if (!clase) return '';
    const comunicados = publicacionesClase[claseId] || [];

    return `
        <div class="comunicado-actions">
            <button class="btn-primary" onclick="abrirModalNuevoComunicado('${claseId}')">
                ${icon(ICONS.plus, 16)} Nuevo comunicado
            </button>
        </div>

        <div class="comunicados-list">
            ${comunicados.length === 0
                ? emptyStateHTML({
                    icon: ICONS.message,
                    title: 'No hay comunicados todavía',
                    text: 'Escribí el primero para consultarle algo al profe o compartir con la clase.'
                })
                : comunicados.map(pub => renderComunicado(pub)).join('')}
        </div>
    `;
}

function renderComunicado(pub) {
    const numResp = (pub.respuestas || []).length;
    const labelResp = numResp > 0
        ? `Ver ${numResp} respuesta${numResp === 1 ? '' : 's'}`
        : 'Escribir una respuesta';

    return `
        <article class="comunicado-card">
            <header class="comunicado-head">
                <div class="comunicado-avatar">${pub.iniciales}</div>
                <div class="comunicado-meta">
                    <div class="comunicado-author">
                        <strong>${pub.autor}</strong>
                        ${pub.esCreador ? `<span class="comunicado-badge">Profe</span>` : ''}
                    </div>
                    <div class="comunicado-time">${pub.fecha} · ${pub.hora}</div>
                </div>
            </header>
            ${pub.titulo ? `<h3 class="comunicado-title">${pub.titulo}</h3>` : ''}
            <div class="comunicado-body">${pub.contenido}</div>
            ${pub.adjuntos && pub.adjuntos.length ? `
                <div class="comunicado-attachments">
                    ${pub.adjuntos.map(a => `
                        <div class="comunicado-attach">
                            ${icon(ICONS.file, 16)}
                            <span>${a.nombre}</span>
                            <small>${a.tamaño}</small>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <details class="comunicado-thread">
                <summary class="comunicado-thread-summary">
                    ${icon(ICONS.message, 14)}
                    <span>${labelResp}</span>
                    <span class="comunicado-thread-chevron">${icon('<polyline points="6 9 12 15 18 9"/>', 12)}</span>
                </summary>

                <div class="comunicado-thread-body">
                    ${numResp > 0 ? `
                        <div class="comunicado-replies">
                            ${pub.respuestas.map(r => renderRespuestaComunicado(r)).join('')}
                        </div>
                    ` : ''}
                    <div class="comunicado-reply-form">
                        <div class="comunicado-reply-avatar">AG</div>
                        <input type="text" placeholder="Escribí una respuesta pública..."
                               onkeydown="if(event.key==='Enter') responderComunicado('${pub.id}', this)" />
                        <button class="comunicado-reply-send" onclick="responderComunicado('${pub.id}', this.previousElementSibling)" aria-label="Enviar">
                            ${icon(ICONS.send, 16)}
                        </button>
                    </div>
                </div>
            </details>
        </article>
    `;
}

function renderRespuestaComunicado(r) {
    return `
        <div class="comunicado-reply">
            <div class="comunicado-reply-avatar">${r.iniciales}</div>
            <div class="comunicado-reply-body">
                <div class="comunicado-reply-head">
                    <strong>${r.autor}</strong>
                    <span>${r.fecha} · ${r.hora}</span>
                </div>
                <div class="comunicado-reply-text">${r.contenido}</div>
            </div>
        </div>
    `;
}

function responderComunicado(comunicadoId, input) {
    const texto = input.value.trim();
    if (!texto) return;
    const claseId = window.__claseActivaId;
    const comunicados = publicacionesClase[claseId];
    if (!comunicados) return;
    const com = comunicados.find(p => p.id === comunicadoId);
    if (!com) return;

    const ahora = new Date();
    const hora = `${String(ahora.getHours()).padStart(2,'0')}:${String(ahora.getMinutes()).padStart(2,'0')}`;
    if (!com.respuestas) com.respuestas = [];
    com.respuestas.push({
        id: 'res-' + Date.now(),
        autorId: 'u-1',
        autor: 'Abril González',
        iniciales: 'AG',
        contenido: texto,
        fecha: 'Hoy',
        hora
    });
    input.value = '';
    renderClaseDetalle(claseId);
    // Re-abrir la tab de comunicados
    setTimeout(() => cambiarTabClase('comunicados'), 10);
}

// ========================================
// COMENTARIOS PÚBLICOS EN PROYECTOS
// ========================================
function renderComentariosProyecto(proyectoId) {
    const comentarios = comentariosProyecto[proyectoId] || [];
    return `
        <section class="proyecto-comentarios-panel">
            <div class="section-head">
                <h2>Comentarios públicos</h2>
                <small class="muted">Todos los participantes pueden ver y responder</small>
            </div>
            <div class="comentarios-list">
                ${comentarios.length === 0
                    ? `<div class="files-empty">Todavía no hay comentarios. ¡Sé el primero!</div>`
                    : comentarios.map(c => `
                        <div class="comentario-item">
                            <div class="comentario-avatar">${c.iniciales}</div>
                            <div class="comentario-body">
                                <div class="comentario-head">
                                    <strong>${c.autor}</strong>
                                    ${c.esCreador ? `<span class="comunicado-badge">Profe</span>` : ''}
                                    <span class="comentario-time">${c.fecha} · ${c.hora}</span>
                                </div>
                                <div class="comentario-text">${c.contenido}</div>
                            </div>
                        </div>
                    `).join('')}
            </div>
            <div class="comentario-form">
                <input type="text" placeholder="Escribí un comentario público..." onkeydown="if(event.key==='Enter') comentarProyecto('${proyectoId}', this)" />
                <button class="btn-primary" onclick="comentarProyecto('${proyectoId}', this.previousElementSibling)">
                    ${icon(ICONS.send, 16)} Comentar
                </button>
            </div>
        </section>
    `;
}

function comentarProyecto(proyectoId, input) {
    const texto = input.value.trim();
    if (!texto) return;
    if (!comentariosProyecto[proyectoId]) comentariosProyecto[proyectoId] = [];
    const ahora = new Date();
    const hora = `${String(ahora.getHours()).padStart(2,'0')}:${String(ahora.getMinutes()).padStart(2,'0')}`;
    comentariosProyecto[proyectoId].push({
        id: 'cp-' + Date.now(),
        autorId: 'u-1',
        autor: 'Abril González',
        iniciales: 'AG',
        contenido: texto,
        fecha: 'Hoy',
        hora
    });
    input.value = '';
    renderProyectoTrabajo(proyectoId);
}

// ========================================
// CONSULTAR AL PROFE (chat privado)
// ========================================
function consultarAlProfe(proyectoId) {
    const proy = proyectosData.find(p => p.id === proyectoId);
    if (!proy) return;
    const clase = clasesData.find(c => c.id === proy.claseId);
    if (!clase) return;
    const profe = contactosData.find(c => c.nombre === clase.creador);
    if (!profe) {
        alert('No se encontró al profesor en tus contactos.');
        return;
    }
    const chatId = 'chat-profe-' + clase.id;
    let chat = mensajesData.find(m => m.id === chatId);
    if (!chat) {
        chat = {
            id: chatId,
            nombre: clase.creador,
            iniciales: profe.iniciales,
            preview: 'Consulta sobre ' + proy.nombre,
            tiempo: 'Ahora',
            unread: false,
            status: 'online',
            archivado: false,
            eliminado: false
        };
        mensajesData.unshift(chat);
        conversacionesData[chatId] = [];
    }
    cambiarVista('mensajes', chatId);
}

// ========================================
// VISTA DEL PROFESOR
// ========================================
// Deshabilitado para la demo: no leemos ni escribimos en localStorage.
// Así el proyecto p-5 de Base de Datos arranca siempre limpio (Equipo 1
// entregado sin nota, Equipo 2 en progreso), sin importar cuánto se
// califique o reabra durante la sesión.
function cargarCalificacionesPersistidas() {}
function persistirEntregasAlumnos() {}
function cargarEntregasAlumnosPersistidas() {}
function persistirCalificaciones() {}

function renderProyectoTrabajoProfe(proy) {
    const container = document.getElementById('proyecto-trabajo-content');
    if (!container) return;

    proyectoActivoId = proy.id;
    const clase = clasesData.find(c => c.id === proy.claseId);
    const entregas = entregasProyectoData[proy.id] || [];
    const totalGrupos = proy.grupos ? proy.grupos.length : entregas.length;
    const entregadas = entregas.filter(e => e.estado === 'entregado' || e.estado === 'calificado').length;
    const enProgreso = entregas.filter(e => e.estado === 'en_progreso').length;
    const sinEntregar = Math.max(0, totalGrupos - entregadas - enProgreso);
    const calificadas = entregas.filter(e => e.calificacion).length;
    const horaEntrega = proy.horaEntrega || '23:59';

    const filtradas = entregas.filter(e => {
        if (_profeFiltroEntrega === 'todas') return true;
        if (_profeFiltroEntrega === 'entregadas') return e.estado === 'entregado' || e.estado === 'calificado' || e.estado === 'reabierto';
        if (_profeFiltroEntrega === 'en_progreso') return e.estado === 'en_progreso';
        if (_profeFiltroEntrega === 'sin_entregar') return e.estado === 'sin_entregar';
        if (_profeFiltroEntrega === 'calificadas') return !!e.calificacion;
        return true;
    });

    container.innerHTML = `
        <div class="proyecto-workspace">
            <header class="proyecto-header attention">
                <div class="proyecto-header-main">
                    <button class="btn-back-icon" onclick="cambiarVista('clase-detalle', '${clase.id}')" aria-label="Volver">
                        ${icon(ICONS.arrowLeft, 18)}
                    </button>
                    <div class="proyecto-header-info">
                        <span class="proyecto-clase-badge">${clase.nombre}</span>
                        <h1>${escapeHtml(proy.nombre)}</h1>
                        <div class="proyecto-meta">
                            <span>Entrega: ${proy.entrega} · ${horaEntrega} hs</span>
                            <span class="dot-sep"></span>
                            <span>${totalGrupos} grupo${totalGrupos === 1 ? '' : 's'}</span>
                            <span class="dot-sep"></span>
                            <span class="profe-mode-badge">Modo profesor</span>
                        </div>
                    </div>
                </div>
                <div class="proyecto-header-actions">
                    <button class="btn-secondary" onclick="abrirModalRecordatorio('${clase.id}')">
                        ${icon(ICONS.bell, 16)} Recordatorio
                    </button>
                    <button class="btn-secondary" onclick="abrirModalEditarProyecto('${proy.id}')">
                        ${icon(ICONS.edit, 16)} Editar proyecto
                    </button>
                </div>
            </header>

            ${proy.consigna ? `
                <div class="profe-consigna">
                    <strong>Consigna:</strong> ${escapeHtml(proy.consigna)}
                </div>
            ` : ''}

            <div class="profe-stats">
                <div class="profe-stat teal">
                    <strong>${entregadas}</strong>
                    <span>Entregadas</span>
                </div>
                <div class="profe-stat amber">
                    <strong>${enProgreso}</strong>
                    <span>En progreso</span>
                </div>
                <div class="profe-stat rose">
                    <strong>${sinEntregar}</strong>
                    <span>Sin entregar</span>
                </div>
                <div class="profe-stat primary">
                    <strong>${calificadas}/${entregadas}</strong>
                    <span>Calificadas</span>
                </div>
            </div>

            <div class="entregas-list">
                <div class="entregas-list-head">
                    <h2 class="entregas-title">Entregas por grupo</h2>
                </div>
                <div class="profe-filtros-bar">
                    <button class="profe-filter-tab ${_profeFiltroEntrega === 'todas' ? 'active' : ''}" data-filtro="todas" onclick="filtrarEntregasProfe('todas')">Todas</button>
                    <button class="profe-filter-tab ${_profeFiltroEntrega === 'entregadas' ? 'active' : ''}" data-filtro="entregadas" onclick="filtrarEntregasProfe('entregadas')">Entregadas</button>
                    <button class="profe-filter-tab ${_profeFiltroEntrega === 'en_progreso' ? 'active' : ''}" data-filtro="en_progreso" onclick="filtrarEntregasProfe('en_progreso')">En progreso</button>
                    <button class="profe-filter-tab ${_profeFiltroEntrega === 'sin_entregar' ? 'active' : ''}" data-filtro="sin_entregar" onclick="filtrarEntregasProfe('sin_entregar')">Sin entregar</button>
                    <button class="profe-filter-tab ${_profeFiltroEntrega === 'calificadas' ? 'active' : ''}" data-filtro="calificadas" onclick="filtrarEntregasProfe('calificadas')">Calificadas</button>
                </div>
                <div id="entregas-list-body">
                    ${entregas.length === 0
                        ? `<div class="files-empty">Este proyecto no tiene entregas registradas todavía.</div>`
                        : filtradas.length === 0
                            ? `<div class="files-empty">No hay entregas en este filtro.</div>`
                            : filtradas.map(ent => renderEntregaRow(ent, proy)).join('')}
                </div>
            </div>
        </div>
    `;
}

function renderEntregaRow(ent, proy) {
    const totalEtapas = ETAPAS_PROYECTO.length;
    const etapasConContenido = ETAPAS_PROYECTO.filter(e => {
        const txt = (ent.contenido && ent.contenido[e.key]) ? ent.contenido[e.key].trim() : '';
        return txt.length > 0;
    }).length;
    const pct = Math.round((etapasConContenido / totalEtapas) * 100);

    const estadoLabel = {
        'entregado': 'Entregado',
        'calificado': 'Calificado',
        'en_progreso': 'En progreso',
        'sin_entregar': 'Sin entregar',
        'reabierto': 'Reabierto'
    }[ent.estado] || ent.estado;
    const estadoClass = ent.estado === 'entregado' ? 'amber'
        : ent.estado === 'calificado' ? 'green'
        : ent.estado === 'reabierto' ? 'red'
        : ent.estado === 'en_progreso' ? 'amber'
        : '';

    const miembrosNombres = (ent.miembros || []).map(id => {
        const u = contactosData.find(c => c.id === id);
        return u ? u.nombre.split(' ')[0] : id;
    }).join(', ');

    const numArchivos = (ent.archivos || []).length;

    return `
        <div class="entrega-row ${ent.estado}">
            <div class="entrega-row-head">
                <div class="entrega-row-info">
                    <strong>${ent.nombreGrupo || ent.nombreAlumno || 'Sin nombre'}</strong>
                    <span>${miembrosNombres || 'Sin miembros'}</span>
                </div>
                ${numArchivos > 0 ? `<span class="entrega-files-badge" title="${numArchivos} archivo${numArchivos === 1 ? '' : 's'}">${icon(ICONS.file, 12)} ${numArchivos}</span>` : ''}
                <span class="tag ${estadoClass}">${estadoLabel.toUpperCase()}</span>
                ${ent.calificacion ? `
                    <span class="entrega-nota-badge">${ent.calificacion.nota.toFixed(1)}</span>
                ` : ''}
            </div>
            <div class="entrega-row-body">
                <div class="entrega-row-progress">
                    <div class="project-row-progress"><div style="width:${pct}%"></div></div>
                    <span class="entrega-row-pct">${etapasConContenido}/${totalEtapas} etapas</span>
                </div>
                ${ent.fechaEntrega ? `<span class="entrega-row-date">${ent.fechaEntrega}</span>` : ''}
            </div>
            <div class="entrega-row-actions">
                <button class="btn-secondary" onclick="abrirModalVerEntrega('${ent.id}')">
                    ${icon(ICONS.file, 14)} Ver entrega
                </button>
                ${(ent.estado === 'entregado' || ent.estado === 'calificado' || ent.estado === 'reabierto')
                    ? `<button class="btn-primary" onclick="abrirModalCalificar('${ent.id}')">
                          ${icon(ICONS.check, 14)} ${ent.calificacion ? 'Editar nota' : 'Calificar'}
                       </button>`
                    : ''}
                ${ent.estado === 'calificado'
                    ? `<button class="btn-secondary" onclick="abrirModalReabrir('${ent.id}')">
                          ${icon('<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>', 14)} Reabrir
                       </button>`
                    : ''}
            </div>
        </div>
    `;
}

function filtrarEntregasProfe(filtro) {
    _profeFiltroEntrega = filtro;
    const container = document.getElementById('entregas-list-body');
    if (!container) return;

    const proy = proyectosData.find(p => p.id === proyectoActivoId);
    const entregas = entregasProyectoData[proyectoActivoId] || [];
    const filtradas = entregas.filter(e => {
        if (filtro === 'todas') return true;
        if (filtro === 'entregadas') return e.estado === 'entregado' || e.estado === 'calificado' || e.estado === 'reabierto';
        if (filtro === 'en_progreso') return e.estado === 'en_progreso';
        if (filtro === 'sin_entregar') return e.estado === 'sin_entregar';
        if (filtro === 'calificadas') return !!e.calificacion;
        return true;
    });

    document.querySelectorAll('.profe-filter-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.filtro === filtro);
    });

    container.innerHTML = filtradas.length === 0
        ? `<div class="files-empty">No hay entregas en este filtro.</div>`
        : filtradas.map(ent => renderEntregaRow(ent, proy)).join('');
}

function renderTabEntregasClase(claseId) {
    const proyectos = proyectosData.filter(p => p.claseId === claseId);
    if (proyectos.length === 0) {
        return emptyStateHTML({
            icon: ICONS.folder,
            title: 'No hay proyectos en esta clase',
            text: 'Creá el primero desde la pestaña Proyectos para empezar a recibir entregas.'
        });
    }

    let totalCalificadas = 0;
    let totalEntregadas = 0;
    let sumaNotas = 0;

    const filas = proyectos.map(p => {
        const entregas = entregasProyectoData[p.id] || [];
        const entregadas = entregas.filter(e => e.estado === 'entregado' || e.estado === 'calificado').length;
        const calificadas = entregas.filter(e => e.calificacion).length;
        const notas = entregas.filter(e => e.calificacion).map(e => e.calificacion.nota);
        const promedio = notas.length > 0 ? (notas.reduce((a, b) => a + b, 0) / notas.length) : null;

        totalCalificadas += calificadas;
        totalEntregadas += entregadas;
        if (promedio !== null) sumaNotas += promedio;

        return `
            <div class="profe-proyecto-row">
                <div class="profe-proyecto-info">
                    <strong>${p.nombre}</strong>
                    <span>Entrega: ${p.entrega}</span>
                </div>
                <div class="profe-proyecto-stats">
                    <span class="profe-mini-stat"><strong>${entregadas}</strong> entregadas</span>
                    <span class="profe-mini-stat"><strong>${calificadas}</strong> calificadas</span>
                    ${promedio !== null ? `<span class="profe-mini-stat nota"><strong>${promedio.toFixed(1)}</strong> prom.</span>` : ''}
                </div>
                <button class="btn-secondary" onclick="cambiarVista('proyecto-trabajo', '${p.id}')">
                    ${icon(ICONS.arrowLeft, 14)} Ver proyecto
                </button>
            </div>
        `;
    }).join('');

    const promGeneral = proyectos.filter((_, i) => i >= 0).length > 0 && totalCalificadas > 0
        ? (sumaNotas / proyectos.filter(p => {
            const ents = entregasProyectoData[p.id] || [];
            return ents.some(e => e.calificacion);
          }).length).toFixed(1)
        : '—';

    return `
        <div class="profe-resumen-bar">
            <div class="profe-resumen-stat">
                <strong>${totalEntregadas}</strong>
                <span>Entregas totales</span>
            </div>
            <div class="profe-resumen-stat">
                <strong>${totalCalificadas}</strong>
                <span>Calificadas</span>
            </div>
            <div class="profe-resumen-stat">
                <strong>${promGeneral}</strong>
                <span>Promedio general</span>
            </div>
        </div>
        <div class="profe-proyectos-list">
            ${filas}
        </div>
    `;
}


// ========================================
// LIMPIEZA DE PERSISTENCIA PARA LA DEMO
// (así arranca siempre desde los datos mock originales)
// ========================================
(function limpiarPersistenciasDemo() {
    try {
        localStorage.removeItem('um-entregas-califs');
        localStorage.removeItem('um-entregas-alumnos');
    } catch (e) {}
})();

// Exports
// abrirModalNuevoComunicado se exporta desde modals.js, que la define.
window.responderComunicado = responderComunicado;
window.comentarProyecto = comentarProyecto;
window.consultarAlProfe = consultarAlProfe;
window.renderInicio = renderInicio;
window.aceptarSolicitud = aceptarSolicitud;
window.rechazarSolicitud = rechazarSolicitud;
window.renderPerfilContacto = renderPerfilContacto;
window.renderContactos = renderContactos;
window.cambiarTabNotif = cambiarTabNotif;
window.abrirMenuNotif = abrirMenuNotif;
window.ejecutarAccionNotif = ejecutarAccionNotif;
window.borrarDefinitivoNotif = borrarDefinitivoNotif;
window.confirmarBorrarDefinitivo = confirmarBorrarDefinitivo;
window.marcarTodasLeidas = marcarTodasLeidas;
window.toggleSeleccionNotif = toggleSeleccionNotif;
window.seleccionarTodasNotifs = seleccionarTodasNotifs;
window.limpiarSeleccionNotifs = limpiarSeleccionNotifs;
window.ejecutarAccionMultiple = ejecutarAccionMultiple;
window.renderProyectoTrabajoProfe = renderProyectoTrabajoProfe;
window.renderTabEntregasClase = renderTabEntregasClase;
window.abrirModalVerEntrega = abrirModalVerEntrega;
window.abrirModalCalificar = abrirModalCalificar;
window.abrirModalReabrir = abrirModalReabrir;
window.confirmarReabrir = confirmarReabrir;
window.guardarCalificacion = guardarCalificacion;

// Exports mensajes
window.cambiarFiltroMensajes = cambiarFiltroMensajes;
window.activarModoSeleccionChats = activarModoSeleccionChats;
window.desactivarModoSeleccionChats = desactivarModoSeleccionChats;
window.toggleSeleccionChat = toggleSeleccionChat;
window.limpiarSeleccionChats = limpiarSeleccionChats;
window.ejecutarAccionChats = ejecutarAccionChats;
window.eliminarChatsSeleccionados = eliminarChatsSeleccionados;
window.confirmarEliminarChats = confirmarEliminarChats;
window.toggleMenuChats = toggleMenuChats;
window.onThreadClick = onThreadClick;
window.toggleAttachMenu = toggleAttachMenu;
window.adjuntarSimulado = adjuntarSimulado;
window.toggleMenuAccionesChats = toggleMenuAccionesChats;
window.cerrarMenuAccionesChats = cerrarMenuAccionesChats;
window.vaciarChatsFiltro = vaciarChatsFiltro;
window.confirmarVaciarChatsFiltro = confirmarVaciarChatsFiltro;
window.filtrarEntregasProfe = filtrarEntregasProfe;

window.enviarMensaje = enviarMensaje;
window.renderConversacion = renderConversacion;