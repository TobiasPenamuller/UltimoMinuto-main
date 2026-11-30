// ========================================
// SISTEMA DE MODALES
// ========================================
function abrirModal(titulo, contenidoHTML) {
    const overlay = document.getElementById('modal-overlay');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');
    if (!overlay) return;
    title.textContent = titulo;
    body.innerHTML = contenidoHTML;
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
}

function cerrarModal() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay) {
        overlay.hidden = true;
        document.body.style.overflow = 'auto';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay) {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) cerrarModal();
        });
    }
});

// ========================================
// MODAL: CREAR CLASE
// ========================================
function abrirModalCrearClase() {
    const contenido = `
        <form onsubmit="event.preventDefault(); alert('Clase creada (simulación)'); cerrarModal();">
            <div class="form-group">
                <label for="clase-nombre">Nombre de la clase</label>
                <input type="text" id="clase-nombre" placeholder="Ej: Programación" required />
            </div>
            <div class="form-group">
                <label for="clase-ano">Año / División</label>
                <input type="text" id="clase-ano" placeholder="Ej: 4to Año A" required />
            </div>
            <div class="form-group">
                <label for="clase-desc">Descripción breve (opcional)</label>
                <textarea id="clase-desc" rows="3" placeholder="¿De qué trata esta clase?"></textarea>
            </div>
            <div style="display:flex; gap:var(--space-3); justify-content:flex-end; margin-top:var(--space-5);">
                <button type="button" class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-primary">Crear clase</button>
            </div>
        </form>
    `;
    abrirModal('Crear clase', contenido);
}

// ========================================
// MODAL: UNIRSE A CLASE
// ========================================
function abrirModalUnirClase() {
    const contenido = `
        <form onsubmit="event.preventDefault(); alert('Te uniste a la clase (simulación)'); cerrarModal();">
            <div class="form-group">
                <label for="clase-codigo">Código de clase</label>
                <input type="text" id="clase-codigo" placeholder="Ej: ABC123" maxlength="10" required
                       style="text-transform:uppercase; letter-spacing:0.1em; font-family:var(--font-mono); text-align:center; font-size:var(--text-lg);" />
                <p class="form-hint">Pedile el código al creador de la clase.</p>
            </div>
            <div style="display:flex; gap:var(--space-3); justify-content:flex-end; margin-top:var(--space-5);">
                <button type="button" class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-primary">Unirme</button>
            </div>
        </form>
    `;
    abrirModal('Unirme a una clase', contenido);
}

// ========================================
// MODAL: CREAR/EDITAR PROYECTO
// ========================================
let _proyModal = { modalidad: 'individual', grupos: [], editando: null };

function abrirModalCrearProyecto(claseIdPreseleccionada = null) {
    const claseId = claseIdPreseleccionada || window.__claseActivaId;
    const clase = clasesData.find(c => c.id === claseId);
    if (!clase) return;
    if (!clase.esCreador) {
        abrirModal('Crear proyecto', `
            <div class="empty-state" style="border:none; padding:var(--space-8);">
                <div class="empty-state-icon">${icon(ICONS.folder, 28)}</div>
                <h3>Solo el creador de la clase puede crear proyectos</h3>
                <p>Pedile a quien administra la clase que cree el proyecto.</p>
            </div>
        `);
        return;
    }
    _proyModal = { modalidad: 'individual', grupos: [], editando: null };
    _renderModalProyecto(clase, null);
}

function abrirModalEditarProyecto(proyectoId) {
    const proy = proyectosData.find(p => p.id === proyectoId);
    if (!proy) return;
    const clase = clasesData.find(c => c.id === proy.claseId);
    if (!clase || !clase.esCreador) return;
    _proyModal = {
        modalidad: proy.esGrupal ? 'grupal' : 'individual',
        grupos: proy.grupos ? proy.grupos.map(g => ({ ...g, miembros: [...(g.miembros || [])] })) : [],
        editando: proyectoId
    };
    _renderModalProyecto(clase, proy);
}

function _renderModalProyecto(clase, proyEdit) {
    const esEditar = !!proyEdit;
    const miembros = (miembrosPorClase[clase.id] || []).filter(m => m.rol !== 'creador');
    const hoy = new Date();
    const fechaDefault = esEditar
        ? _isoDesdeDDMMYYYY(proyEdit.entrega)
        : `${hoy.getFullYear()}-${String(hoy.getMonth()+1).padStart(2,'0')}-${String(hoy.getDate()).padStart(2,'0')}`;
    const horaDefault = esEditar ? (proyEdit.horaEntrega || '23:59') : '23:59';

    const contenido = `
        <form onsubmit="event.preventDefault(); confirmarProyecto(this, '${clase.id}');">
            <div class="form-group">
                <label for="proy-nombre">Nombre del proyecto</label>
                <input type="text" id="proy-nombre" value="${esEditar ? escapeHtml(proyEdit.nombre) : ''}"
                       placeholder="Ej: TP N°3 Normalización" required />
            </div>
            <div class="form-group">
                <label for="proy-consigna">Consigna</label>
                <textarea id="proy-consigna" rows="3" required
                          placeholder="¿Qué tienen que hacer los alumnos? Sé claro y específico.">${esEditar ? escapeHtml(proyEdit.consigna || '') : ''}</textarea>
                <p class="form-hint">Esto es lo que van a ver los alumnos al entrar al proyecto.</p>
            </div>
            <div class="form-row-2">
                <div class="form-group">
                    <label for="proy-fecha">Fecha de entrega</label>
                    <input type="date" id="proy-fecha" value="${fechaDefault}" required />
                </div>
                <div class="form-group">
                    <label for="proy-hora">Hora límite</label>
                    <input type="time" id="proy-hora" value="${horaDefault}" required />
                </div>
            </div>

            <div class="form-group">
                <label>Modalidad</label>
                <div class="radio-group">
                    <label class="radio-opt ${_proyModal.modalidad === 'individual' ? 'is-selected' : ''}">
                        <input type="radio" name="proy-modalidad" value="individual"
                               ${_proyModal.modalidad === 'individual' ? 'checked' : ''}
                               onchange="cambiarModalidadProyecto('individual')" />
                        <span>Individual</span>
                    </label>
                    <label class="radio-opt ${_proyModal.modalidad === 'grupal' ? 'is-selected' : ''}">
                        <input type="radio" name="proy-modalidad" value="grupal"
                               ${_proyModal.modalidad === 'grupal' ? 'checked' : ''}
                               onchange="cambiarModalidadProyecto('grupal')" />
                        <span>Grupal</span>
                    </label>
                </div>
            </div>

            <div id="proy-asignacion-individual" class="form-group" style="${_proyModal.modalidad === 'individual' ? '' : 'display:none;'}">
                <div class="asignacion-info">
                    ${icon(ICONS.users, 18)}
                    <span><strong>${miembros.length} alumnos</strong> recibirán su propia copia individual del proyecto.</span>
                </div>
                <div class="asignacion-list asignacion-list-readonly">
                    ${miembros.map(m => `
                        <div class="asignacion-item">
                            <span class="asignacion-avatar">${m.iniciales}</span>
                            <span>${m.nombre}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div id="proy-asignacion-grupal" class="form-group" style="${_proyModal.modalidad === 'grupal' ? '' : 'display:none;'}">
                <label>Grupos</label>
                <div id="proy-grupos-container"></div>
                <button type="button" class="btn-secondary" onclick="agregarGrupoProyecto()" style="margin-top:var(--space-2);">
                    ${icon(ICONS.plus, 14)} Agregar grupo
                </button>
            </div>

            <div style="display:flex; gap:var(--space-3); justify-content:flex-end; margin-top:var(--space-5);">
                <button type="button" class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-primary">
                    ${esEditar ? 'Guardar cambios' : 'Crear proyecto'}
                </button>
            </div>
        </form>
    `;
    abrirModal(esEditar ? 'Editar proyecto' : 'Nuevo proyecto', contenido);

    if (_proyModal.modalidad === 'grupal') {
        renderGruposProyecto(clase.id);
    }
}

function _isoDesdeDDMMYYYY(str) {
    if (!str) return '';
    const p = str.split('/');
    if (p.length !== 3) return '';
    return `${p[2]}-${p[1].padStart(2,'0')}-${p[0].padStart(2,'0')}`;
}

function _ddmmyyyyDesdeISO(iso) {
    if (!iso) return '';
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
}

function cambiarModalidadProyecto(m) {
    _proyModal.modalidad = m;
    const ind = document.getElementById('proy-asignacion-individual');
    const gru = document.getElementById('proy-asignacion-grupal');
    if (ind) ind.style.display = m === 'individual' ? '' : 'none';
    if (gru) gru.style.display = m === 'grupal' ? '' : 'none';
    document.querySelectorAll('.radio-opt').forEach(lbl => {
        const input = lbl.querySelector('input');
        lbl.classList.toggle('is-selected', input && input.value === m);
    });
    if (m === 'grupal') renderGruposProyecto(window.__claseActivaId);
}

function agregarGrupoProyecto() {
    _proyModal.grupos.push({
        id: 'tmp-g-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        nombre: 'Grupo ' + (_proyModal.grupos.length + 1),
        miembros: []
    });
    renderGruposProyecto();
}

function eliminarGrupoProyecto(idx) {
    _proyModal.grupos.splice(idx, 1);
    renderGruposProyecto();
}

function actualizarNombreGrupo(idx, value) {
    if (_proyModal.grupos[idx]) _proyModal.grupos[idx].nombre = value;
}

function toggleMiembroGrupoProyecto(idx, userId, checked) {
    const g = _proyModal.grupos[idx];
    if (!g) return;
    if (checked) {
        if (!g.miembros.includes(userId)) g.miembros.push(userId);
    } else {
        g.miembros = g.miembros.filter(id => id !== userId);
    }
}

function renderGruposProyecto(claseId) {
    const container = document.getElementById('proy-grupos-container');
    if (!container) return;
    const claseIdReal = claseId || window.__claseActivaId;
    const miembros = (miembrosPorClase[claseIdReal] || []).filter(m => m.rol !== 'creador');

    if (_proyModal.grupos.length === 0) {
        container.innerHTML = '<p class="form-hint">Agregá al menos un grupo para asignar los alumnos.</p>';
        return;
    }

    container.innerHTML = _proyModal.grupos.map((g, idx) => `
        <div class="grupo-edit-item">
            <div class="grupo-edit-header">
                <input type="text" value="${escapeHtml(g.nombre)}"
                       oninput="actualizarNombreGrupo(${idx}, this.value)"
                       placeholder="Nombre del grupo" class="grupo-edit-nombre" />
                <button type="button" class="file-btn danger" onclick="eliminarGrupoProyecto(${idx})" title="Eliminar grupo">
                    ${icon(ICONS.trash, 14)}
                </button>
            </div>
            <div class="grupo-edit-miembros">
                ${miembros.map(m => `
                    <label class="asignacion-item compact">
                        <input type="checkbox" ${g.miembros.includes(m.id) ? 'checked' : ''}
                               onchange="toggleMiembroGrupoProyecto(${idx}, '${m.id}', this.checked)" />
                        <span class="asignacion-avatar small">${m.iniciales}</span>
                        <span>${m.nombre}</span>
                    </label>
                `).join('')}
            </div>
        </div>
    `).join('');
}

function confirmarProyecto(form, claseId) {
    const nombre = form.querySelector('#proy-nombre').value.trim();
    const consigna = form.querySelector('#proy-consigna').value.trim();
    const fecha = form.querySelector('#proy-fecha').value;
    const hora = form.querySelector('#proy-hora').value;

    if (!nombre || !consigna || !fecha || !hora) return;

    const clase = clasesData.find(c => c.id === claseId);
    const miembros = (miembrosPorClase[claseId] || []).filter(m => m.rol !== 'creador');

    let grupos = [];
    if (_proyModal.modalidad === 'grupal') {
        if (_proyModal.grupos.length === 0) {
            alert('Agregá al menos un grupo.');
            return;
        }
        const gruposVacios = _proyModal.grupos.some(g => g.miembros.length === 0);
        if (gruposVacios) {
            alert('Todos los grupos deben tener al menos un alumno.');
            return;
        }
        grupos = _proyModal.grupos;
    } else {
        // ⭐ INDIVIDUAL: todos los alumnos reciben su propia copia
        grupos = miembros.map(m => ({
            id: 'g-ind-' + m.id,
            nombre: m.nombre,
            miembros: [m.id]
        }));
    }

    const fechaDDMM = _ddmmyyyyDesdeISO(fecha);

    if (_proyModal.editando) {
        const proy = proyectosData.find(p => p.id === _proyModal.editando);
        if (proy) {
            proy.nombre = nombre;
            proy.consigna = consigna;
            proy.entrega = fechaDDMM;
            proy.horaEntrega = hora;
            proy.esGrupal = _proyModal.modalidad === 'grupal';
            proy.grupos = grupos;
        }
        const id = _proyModal.editando;
        cerrarModal();
        renderProyectoTrabajo(id);
        setTimeout(() => {
            if (typeof mostrarToastSolicitud === 'function') {
                mostrarToastSolicitud({ variante: 'success', titulo: 'Proyecto actualizado', texto: nombre });
            }
        }, 100);
    } else {
        const nuevoId = 'p-' + Date.now();
        proyectosData.push({
            id: nuevoId,
            nombre,
            claseId,
            clase: clase ? clase.nombre : '',
            entrega: fechaDDMM,
            horaEntrega: hora,
            estado: 'En progreso',
            progreso: 0,
            urgencia: 'attention',
            esGrupal: _proyModal.modalidad === 'grupal',
            creadorProyectoId: 'u-1',
            consigna,
            grupos
        });
        cerrarModal();
        renderClaseDetalle(claseId);
        setTimeout(() => cambiarTabClase('proyectos'), 10);
        setTimeout(() => {
            if (typeof mostrarToastSolicitud === 'function') {
                mostrarToastSolicitud({ variante: 'success', titulo: 'Proyecto creado', texto: nombre });
            }
        }, 100);
    }
}

// Exports
window.abrirModalEditarProyecto = abrirModalEditarProyecto;
window.cambiarModalidadProyecto = cambiarModalidadProyecto;
window.agregarGrupoProyecto = agregarGrupoProyecto;
window.eliminarGrupoProyecto = eliminarGrupoProyecto;
window.actualizarNombreGrupo = actualizarNombreGrupo;
window.toggleMiembroGrupoProyecto = toggleMiembroGrupoProyecto;
window.renderGruposProyecto = renderGruposProyecto;
window.confirmarProyecto = confirmarProyecto;

// ========================================
// MODAL: CREAR EVENTO (calendario)
// ========================================
function abrirModalCrearEvento(diaPreseleccionado = 19) {
    const contenido = `
        <form onsubmit="event.preventDefault(); alert('Evento creado (simulación)'); cerrarModal();">
            <div class="form-group">
                <label for="new-ev-titulo">Título</label>
                <input type="text" id="new-ev-titulo" placeholder="Ej: Entrega TP" required />
            </div>
            <div class="form-group">
                <label for="new-ev-desc">Descripción (opcional)</label>
                <textarea id="new-ev-desc" rows="2" placeholder="Detalles del evento"></textarea>
            </div>
            <label class="toggle-row">
                <span>Todo el día</span>
                <input type="checkbox" id="new-ev-allday" onchange="toggleAllDay('new')" />
            </label>
            <div class="date-range" id="new-range">
                <div class="date-range-box">
                    <label class="date-range-label">Inicio</label>
                    <input type="date" id="new-ev-inicio" value="2025-05-${String(diaPreseleccionado).padStart(2,'0')}" required />
                    <div class="date-range-time-wrap">
                        <input type="time" id="new-ev-hora-inicio" value="09:00" />
                    </div>
                </div>
                <div class="date-range-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                    </svg>
                </div>
                <div class="date-range-box">
                    <label class="date-range-label">Fin</label>
                    <input type="date" id="new-ev-fin" value="2025-05-${String(diaPreseleccionado).padStart(2,'0')}" required />
                    <div class="date-range-time-wrap">
                        <input type="time" id="new-ev-hora-fin" value="10:00" />
                    </div>
                </div>
            </div>
            <div class="form-group">
                <label>Color</label>
                <div class="color-picker">
                    ${['rose','amber','emerald','teal','blue','purple','pink','slate'].map(c => `
                        <button type="button" class="color-dot ${c}" data-color="${c}" onclick="seleccionarColor(this)" aria-label="Color ${c}"></button>
                    `).join('')}
                </div>
            </div>
            <div class="form-group">
                <label for="new-ev-repeticion">Repetición</label>
                <select id="new-ev-repeticion">
                    <option value="nunca">No se repite</option>
                    <option value="diaria">Todos los días</option>
                    <option value="semanal">Cada semana</option>
                    <option value="mensual">Cada mes</option>
                    <option value="anual">Cada año</option>
                </select>
            </div>
            <div class="form-group">
                <label for="new-ev-recordatorio">Recordatorio</label>
                <select id="new-ev-recordatorio">
                    <option value="">Sin recordatorio</option>
                    <option value="3h">3 horas antes</option>
                    <option value="6h">6 horas antes</option>
                    <option value="1d">1 día antes</option>
                    <option value="3d">3 días antes</option>
                </select>
            </div>
            <div class="form-group">
                <label for="new-ev-notas">Notas</label>
                <textarea id="new-ev-notas" rows="2" placeholder="Notas personales para este evento"></textarea>
            </div>
            <div style="display:flex; gap:var(--space-3); justify-content:flex-end; margin-top:var(--space-5);">
                <button type="button" class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-primary">Crear evento</button>
            </div>
        </form>
    `;
    abrirModal('Nuevo evento', contenido);
    setTimeout(() => {
        const firstDot = document.querySelector('.color-dot');
        if (firstDot) firstDot.classList.add('selected');
    }, 0);
}

function abrirEditarEvento(eventoId) {
    const ev = eventosData.find(e => e.id === eventoId);
    if (!ev) return;

    const inicioStr = `2025-05-${String(ev.diaInicio).padStart(2,'0')}`;
    const finStr = `2025-05-${String(ev.diaFin).padStart(2,'0')}`;

    const opcionesRecordatorio = [
        { v: '',   l: 'Sin recordatorio' },
        { v: '3h', l: '3 horas antes' },
        { v: '6h', l: '6 horas antes' },
        { v: '1d', l: '1 día antes' },
        { v: '3d', l: '3 días antes' }
    ].map(o => `<option value="${o.v}" ${ev.recordatorio === o.v ? 'selected' : ''}>${o.l}</option>`).join('');

    const contenido = `
        <form onsubmit="event.preventDefault(); alert('Evento actualizado (simulación)'); cerrarModal();">
            <div class="form-group">
                <label for="edit-ev-titulo">Título</label>
                <input type="text" id="edit-ev-titulo" value="${ev.titulo}" required />
            </div>
            <div class="form-group">
                <label for="edit-ev-desc">Descripción</label>
                <textarea id="edit-ev-desc" rows="2">${ev.descripcion || ''}</textarea>
            </div>
            <label class="toggle-row">
                <span>Todo el día</span>
                <input type="checkbox" id="edit-ev-allday" ${ev.todoElDia ? 'checked' : ''} onchange="toggleAllDay('edit')" />
            </label>
            <div class="date-range ${ev.todoElDia ? 'all-day' : ''}" id="edit-range">
                <div class="date-range-box">
                    <label class="date-range-label">Inicio</label>
                    <input type="date" id="edit-ev-inicio" value="${inicioStr}" required />
                    <div class="date-range-time-wrap">
                        <input type="time" id="edit-ev-hora-inicio" value="${ev.horaInicio || '09:00'}" />
                    </div>
                </div>
                <div class="date-range-arrow">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                    </svg>
                </div>
                <div class="date-range-box">
                    <label class="date-range-label">Fin</label>
                    <input type="date" id="edit-ev-fin" value="${finStr}" required />
                    <div class="date-range-time-wrap">
                        <input type="time" id="edit-ev-hora-fin" value="${ev.horaFin || '10:00'}" />
                    </div>
                </div>
            </div>
            <div class="form-group">
                <label>Color</label>
                <div class="color-picker">
                    ${['rose','amber','emerald','teal','blue','purple','pink','slate'].map(c => `
                        <button type="button" class="color-dot ${c} ${ev.color === c ? 'selected' : ''}" data-color="${c}" onclick="seleccionarColor(this)" aria-label="Color ${c}"></button>
                    `).join('')}
                </div>
            </div>
            <div class="form-group">
                <label for="edit-ev-repeticion">Repetición</label>
                <select id="edit-ev-repeticion">
                    <option value="nunca"   ${ev.repeticion === 'nunca'   ? 'selected' : ''}>No se repite</option>
                    <option value="diaria"  ${ev.repeticion === 'diaria'  ? 'selected' : ''}>Todos los días</option>
                    <option value="semanal" ${ev.repeticion === 'semanal' ? 'selected' : ''}>Cada semana</option>
                    <option value="mensual" ${ev.repeticion === 'mensual' ? 'selected' : ''}>Cada mes</option>
                    <option value="anual"   ${ev.repeticion === 'anual'   ? 'selected' : ''}>Cada año</option>
                </select>
            </div>
            <div class="form-group">
                <label for="edit-ev-recordatorio">Recordatorio</label>
                <select id="edit-ev-recordatorio">${opcionesRecordatorio}</select>
            </div>
            <div class="form-group">
                <label for="edit-ev-notas">Notas</label>
                <textarea id="edit-ev-notas" rows="2" placeholder="Notas personales">${ev.notas || ''}</textarea>
            </div>
            <div style="display:flex; gap:var(--space-3); justify-content:flex-end; margin-top:var(--space-5);">
                <button type="button" class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="abrirEventoDetalle('${ev.id}')">Cancelar</button>
                <button type="submit" class="btn-primary">Guardar cambios</button>
            </div>
        </form>
    `;
    abrirModal('Editar evento', contenido);
}

function toggleAllDay(prefix) {
    const checkbox = document.getElementById(`${prefix}-ev-allday`);
    const range = document.getElementById(`${prefix}-range`);
    if (!checkbox || !range) return;
    range.classList.toggle('all-day', checkbox.checked);
}

function seleccionarColor(btn) {
    const picker = btn.closest('.color-picker');
    if (!picker) return;
    picker.querySelectorAll('.color-dot').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
}

// ========================================
// MODAL: DETALLE DE EVENTO
// ========================================
function abrirEventoDetalle(eventoId) {
    const ev = eventosData.find(e => e.id === eventoId);
    if (!ev) return;

    const contenido = `
        <div class="event-detail">
            <div class="event-detail-header">
                <div class="event-detail-icon ${ev.tipo}">${icon(ICONS.calendar, 24)}</div>
                <div class="event-detail-info">
                    <h3>${ev.titulo}</h3>
                    <p>${ev.descripcion || 'Sin descripción'}</p>
                </div>
            </div>
            <div class="event-detail-rows">
                <div class="event-detail-row">
                    ${icon(ICONS.calendar, 16)}
                    <span class="event-detail-row-label">Fecha</span>
                    <span class="event-detail-row-value">${ev.dia} de ${ev.mes} 2025</span>
                </div>
                <div class="event-detail-row">
                    ${icon(ICONS.clock, 16)}
                    <span class="event-detail-row-label">Hora</span>
                    <span class="event-detail-row-value">${ev.hora}</span>
                </div>
                ${ev.clase ? `
                <div class="event-detail-row">
                    ${icon(ICONS.book, 16)}
                    <span class="event-detail-row-label">Clase</span>
                    <span class="event-detail-row-value">${ev.clase}</span>
                </div>
                ` : ''}
                ${ev.recordatorio ? `
                <div class="event-detail-row">
                    ${icon(ICONS.bellSmall, 16)}
                    <span class="event-detail-row-label">Recordatorio</span>
                    <span class="event-detail-row-value">${ev.recordatorio}</span>
                </div>
                ` : ''}
            </div>
            <div class="event-detail-actions">
                <button class="btn-danger" onclick="confirmarEliminarEvento('${ev.id}')">
                    ${icon(ICONS.trash, 16)} Eliminar
                </button>
                <button class="btn-secondary" onclick="abrirEditarEvento('${ev.id}')">
                    ${icon(ICONS.edit, 16)} Editar
                </button>
                <button class="btn-primary" onclick="cerrarModal()">Cerrar</button>
            </div>
        </div>
    `;
    abrirModal('Detalle del evento', contenido);
}

function confirmarEliminarEvento(eventoId) {
    const ev = eventosData.find(e => e.id === eventoId);
    if (!ev) return;

    const contenido = `
        <div class="confirm-box">
            <h4>¿Eliminar "${ev.titulo}"?</h4>
            <p>Esta acción no se puede deshacer. El evento se eliminará del calendario.</p>
            <div style="display:flex; gap:var(--space-3); justify-content:center;">
                <button class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="abrirEventoDetalle('${ev.id}')">Cancelar</button>
                <button class="btn-danger" onclick="eliminarEvento('${ev.id}')">
                    ${icon(ICONS.trash, 16)} Sí, eliminar
                </button>
            </div>
        </div>
    `;
    abrirModal('Confirmar eliminación', contenido);
}

function eliminarEvento(eventoId) {
    const idx = eventosData.findIndex(e => e.id === eventoId);
    if (idx !== -1) eventosData.splice(idx, 1);
    cerrarModal();
    renderCalendarioCompleto();
}

// ========================================
// MODAL: CAMBIAR CONTRASEÑA
// ========================================
function abrirModalCambiarPassword() {
    const contenido = `
        <form onsubmit="event.preventDefault(); alert('Contraseña actualizada (simulación)'); cerrarModal();">
            <div class="form-group">
                <label for="cp-actual">Contraseña actual</label>
                <input type="password" id="cp-actual" placeholder="••••••••" required />
            </div>
            <div class="form-group">
                <label for="cp-nueva">Nueva contraseña</label>
                <input type="password" id="cp-nueva" placeholder="Mínimo 8 caracteres" required />
                <p class="form-hint">Mínimo 8 caracteres, con al menos una letra y un número.</p>
            </div>
            <div class="form-group">
                <label for="cp-confirmar">Confirmar nueva contraseña</label>
                <input type="password" id="cp-confirmar" placeholder="Repetí la contraseña" required />
            </div>
            <div style="display:flex; gap:var(--space-3); justify-content:flex-end; margin-top:var(--space-5);">
                <button type="button" class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-primary">Cambiar contraseña</button>
            </div>
        </form>
    `;
    abrirModal('Cambiar contraseña', contenido);
}

// ========================================
// MODAL: ENTREGAR PROYECTO (alumno, con preview de archivos)
// ========================================
function abrirModalEntregarProyecto() {
    if (!proyectoActivoId) return;
    const proy = proyectosData.find(p => p.id === proyectoActivoId);
    if (!proy) return;

    const faltantes = ETAPAS_PROYECTO.filter(e => !etapaEstaCompleta(proyectoActivoId, e.key));
    const puedeEntregar = faltantes.length === 0;
    const archivos = archivosProyectoData[proyectoActivoId] || [];

    const contenido = `
        <div>
            ${puedeEntregar ? `
                <p style="color: var(--text-400); margin-bottom: var(--space-4); font-size: var(--text-sm); line-height: 1.6;">
                    Completaste todas las etapas. Antes de entregar, revisá esta lista:
                </p>
                <div style="display:flex; flex-direction:column; gap: var(--space-2);">
                    <label class="toggle-row" style="cursor:pointer;">
                        <span>Revisé la ortografía y la redacción.</span>
                        <input type="checkbox" id="check-1" />
                    </label>
                    <label class="toggle-row" style="cursor:pointer;">
                        <span>Citié todas las fuentes que usé.</span>
                        <input type="checkbox" id="check-2" />
                    </label>
                    <label class="toggle-row" style="cursor:pointer;">
                        <span>Confirmé que todas las etapas están completas.</span>
                        <input type="checkbox" id="check-3" />
                    </label>
                </div>

                <div class="entrega-files-preview">
                    <h4>Archivos que se van a entregar</h4>
                    ${archivos.length === 0
                        ? `<p class="form-hint" style="margin:0;">No adjuntaste archivos. Podés subirlos antes de entregar desde la sección "Archivos adjuntos" del proyecto.</p>`
                        : `<div class="entrega-files-preview-list">
                            ${archivos.map(a => `
                                <div class="entrega-archivo-item compact">
                                    <div class="entrega-archivo-icon">${icon(ICONS.file, 14)}</div>
                                    <div class="entrega-archivo-info">
                                        <strong>${escapeHtml(a.nombre)}</strong>
                                        <span>${a.tamaño}</span>
                                    </div>
                                </div>
                            `).join('')}
                        </div>`}
                </div>
            ` : `
                <div class="confirm-box" style="background: rgba(245,158,11,0.06); border-color: rgba(245,158,11,0.2); text-align:left;">
                    <h4 style="color: var(--amber-400); margin-bottom: var(--space-2);">
                        Te faltan ${faltantes.length} etapa${faltantes.length === 1 ? '' : 's'}
                    </h4>
                    <p style="margin-bottom: var(--space-4);">
                        Completá todas las etapas antes de entregar el proyecto.
                    </p>
                    <div style="display:flex; flex-direction:column; gap: var(--space-2);">
                        ${ETAPAS_PROYECTO.map(e => {
                            const ok = etapaEstaCompleta(proyectoActivoId, e.key);
                            return `
                                <div style="display:flex; align-items:center; gap: var(--space-3);">
                                    <span style="width:20px;height:20px;border-radius:50%;
                                                 background:${ok ? 'var(--teal-500)' : 'var(--bg-700)'};
                                                 color:white; display:inline-flex; align-items:center;
                                                 justify-content:center; font-size:11px; font-weight:700;">
                                        ${ok ? '✓' : ''}
                                    </span>
                                    <span style="font-size: var(--text-sm);
                                                 color: ${ok ? 'var(--text-200)' : 'var(--text-500)'};">
                                        ${e.titulo}
                                    </span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `}
            <div style="display:flex; gap:var(--space-3); justify-content:flex-end; margin-top:var(--space-5);">
                <button type="button" class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="cerrarModal()">Cancelar</button>
                ${puedeEntregar ? `
                    <button type="button" class="btn-primary" onclick="confirmarEntrega()">
                        ${icon(ICONS.send, 16)} Entregar proyecto
                    </button>
                ` : ''}
            </div>
        </div>
    `;
    abrirModal('Entregar proyecto', contenido);
}

function confirmarEntrega() {
    const c1 = document.getElementById('check-1');
    const c2 = document.getElementById('check-2');
    const c3 = document.getElementById('check-3');
    if (!c1?.checked || !c2?.checked || !c3?.checked) {
        alert('Marcá todas las casillas antes de entregar.');
        return;
    }
    const proy = proyectosData.find(p => p.id === proyectoActivoId);
    if (proy) {
        proy.estado = 'Entregado';
        proy.progreso = 100;
        proy.urgencia = 'done';
    }

    registrarEntregaAlumno();

    cerrarModal();
    if (proyectoActivoId) renderProyectoTrabajo(proyectoActivoId);
    setTimeout(() => alert('¡Proyecto entregado! (simulación)'), 200);
}

function registrarEntregaAlumno() {
    if (!proyectoActivoId) return;
    if (!entregasProyectoData[proyectoActivoId]) entregasProyectoData[proyectoActivoId] = [];

    const yaEntregado = entregasProyectoData[proyectoActivoId].some(e =>
        e.miembros && e.miembros.includes('u-1')
    );
    if (yaEntregado) return;

    const contenido = { ...(contenidoEtapasData[proyectoActivoId] || {}) };
    const archivos = (archivosProyectoData[proyectoActivoId] || []).map(a => ({
        id: a.id,
        nombre: a.nombre,
        tamaño: a.tamaño,
        subidoPor: 'u-1',
        fecha: a.fecha
    }));

    const autoria = {};
    ETAPAS_PROYECTO.forEach(e => {
        if (contenido[e.key] && contenido[e.key].trim()) {
            autoria[e.key] = 'u-1';
        }
    });

    const nombreAlumno = (typeof getPerfil === 'function' ? getPerfil().nombre : 'Abril González') || 'Abril González';

    entregasProyectoData[proyectoActivoId].push({
        id: 'ent-' + Date.now(),
        proyectoId: proyectoActivoId,
        grupoId: 'g-ind-u-1',
        nombreGrupo: nombreAlumno,
        miembros: ['u-1'],
        estado: 'entregado',
        fechaEntrega: 'Hoy',
        contenido,
        archivos,
        autoriaPorEtapa: autoria,
        calificacion: null
    });

    persistirEntregasAlumnos();
    if (typeof persistirCalificaciones === 'function') persistirCalificaciones();
}

// ========================================
// MODAL: SUBIR ARCHIVO
// ========================================
function abrirModalSubirArchivo() {
    const contenido = `
        <form onsubmit="event.preventDefault(); subirArchivoSimulado();">
            <div class="form-group">
                <label for="upload-file">Archivo</label>
                <input type="file" id="upload-file" required />
                <p class="form-hint">Podés subir PDF, DOCX, imágenes o cualquier archivo que necesites.</p>
            </div>
            <div style="display:flex; gap:var(--space-3); justify-content:flex-end; margin-top:var(--space-5);">
                <button type="button" class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-primary">Subir archivo</button>
            </div>
        </form>
    `;
    abrirModal('Subir archivo', contenido);
}

function subirArchivoSimulado() {
    const input = document.getElementById('upload-file');
    if (!input || !input.files.length || !proyectoActivoId) return;
    const file = input.files[0];
    if (!archivosProyectoData[proyectoActivoId]) archivosProyectoData[proyectoActivoId] = [];
    archivosProyectoData[proyectoActivoId].push({
        id: 'f-' + Date.now(),
        nombre: file.name,
        tamaño: (file.size / 1024).toFixed(0) + ' KB',
        subidoPor: 'Abril González',
        fecha: new Date().toLocaleDateString('es-ES')
    });
    cerrarModal();
    renderProyectoTrabajo(proyectoActivoId);
}

// ========================================
// MODAL: AGREGAR CONTACTO
// ========================================
function abrirModalAgregarContacto() {
    const contenido = `
        <form onsubmit="event.preventDefault(); alert('Solicitud enviada (simulación)'); cerrarModal();">
            <div class="form-group">
                <label for="contacto-buscar">Buscar por nombre, email o @usuario</label>
                <input type="text" id="contacto-buscar" placeholder="Ej: maria@email.com o @maria.l" required />
                <p class="form-hint">Si la persona existe, le va a llegar una solicitud para aceptarte.</p>
            </div>
            <div style="display:flex; gap:var(--space-3); justify-content:flex-end; margin-top:var(--space-5);">
                <button type="button" class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-primary">Enviar solicitud</button>
            </div>
        </form>
    `;
    abrirModal('Agregar contacto', contenido);
}

// ========================================
// TOAST tipo Steam
// ========================================
function mostrarToastSolicitud({ variante = 'contacto', iniciales = '??', titulo, texto, onAceptar, onRechazar }) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const id = 'toast-' + Date.now();
    const accionesHTML = (onAceptar || onRechazar) ? `
        <div class="toast-actions">
            ${onRechazar ? `
                <button class="toast-btn reject" onclick="handleToastAction('${id}', 'reject')">
                    ${icon('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>', 12)} Rechazar
                </button>
            ` : ''}
            ${onAceptar ? `
                <button class="toast-btn accept" onclick="handleToastAction('${id}', 'accept')">
                    ${icon(ICONS.check, 12)} Aceptar
                </button>
            ` : ''}
        </div>
    ` : '';

    const html = `
        <div class="toast ${variante}" id="${id}">
            <div class="toast-avatar">${iniciales}</div>
            <div class="toast-body">
                <div class="toast-title">${titulo}</div>
                <div class="toast-text">${texto}</div>
                ${accionesHTML}
            </div>
        </div>
    `;
    container.insertAdjacentHTML('beforeend', html);

    const el = document.getElementById(id);
    if (!el) return;
    el._onAceptar = onAceptar;
    el._onRechazar = onRechazar;
    el._timeout = setTimeout(() => cerrarToast(id), 6000);
}

function handleToastAction(id, action) {
    const el = document.getElementById(id);
    if (!el) return;
    if (el._timeout) clearTimeout(el._timeout);
    const cb = action === 'accept' ? el._onAceptar : el._onRechazar;
    cerrarToast(id);
    if (typeof cb === 'function') setTimeout(cb, 300);
}

function cerrarToast(id) {
    const el = document.getElementById(id);
    if (!el) return;
    if (el._timeout) clearTimeout(el._timeout);
    el.classList.add('closing');
    setTimeout(() => el.remove(), 300);
}

// ========================================
// MODAL: NUEVO COMUNICADO
// ========================================
function abrirModalNuevoComunicado(claseId) {
    const contenido = `
        <form onsubmit="event.preventDefault(); publicarComunicado('${claseId}', this);">
            <div class="form-group">
                <label for="com-titulo">Título (opcional)</label>
                <input type="text" id="com-titulo" placeholder="Ej: Recordatorio importante" />
            </div>
            <div class="form-group">
                <label for="com-contenido">Contenido</label>
                <textarea id="com-contenido" rows="4" placeholder="Escribí el comunicado para la clase..." required></textarea>
            </div>
            <div style="display:flex; gap:var(--space-3); justify-content:flex-end; margin-top:var(--space-5);">
                <button type="button" class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-primary">Publicar</button>
            </div>
        </form>
    `;
    abrirModal('Nuevo comunicado', contenido);
}

function publicarComunicado(claseId, form) {
    const titulo = form.querySelector('#com-titulo').value.trim();
    const contenido = form.querySelector('#com-contenido').value.trim();
    if (!contenido) return;

    const clase = clasesData.find(c => c.id === claseId);
    if (!clase) return;

    if (!publicacionesClase[claseId]) publicacionesClase[claseId] = [];
    const ahora = new Date();
    const hora = `${String(ahora.getHours()).padStart(2,'0')}:${String(ahora.getMinutes()).padStart(2,'0')}`;

    publicacionesClase[claseId].unshift({
        id: 'com-' + Date.now(),
        autorId: 'u-1',
        autor: 'Abril González',
        iniciales: 'AG',
        esCreador: !!clase.esCreador,
        titulo,
        contenido,
        fecha: 'Hoy',
        hora,
        adjuntos: [],
        respuestas: []
    });

    cerrarModal();
    renderClaseDetalle(claseId);
    setTimeout(() => cambiarTabClase('comunicados'), 10);
}

// ========================================
// MODAL: VER ENTREGA (profesor) - SIN autoevaluación, CON archivos
// ========================================
function abrirModalVerEntrega(entregaId) {
    let entrega = null;
    let proyecto = null;
    Object.keys(entregasProyectoData).forEach(pid => {
        const ent = entregasProyectoData[pid].find(e => e.id === entregaId);
        if (ent) {
            entrega = ent;
            proyecto = proyectosData.find(p => p.id === pid);
        }
    });
    if (!entrega) return;

    const miembrosNombres = (entrega.miembros || []).map(id => {
        const u = contactosData.find(c => c.id === id);
        return u ? u.nombre : id;
    }).join(', ');

    const contenidoEtapas = ETAPAS_PROYECTO.map(etapa => {
        const texto = (entrega.contenido && entrega.contenido[etapa.key]) ? entrega.contenido[etapa.key] : '';
        const autorId = entrega.autoriaPorEtapa && entrega.autoriaPorEtapa[etapa.key];
        const autor = autorId ? contactosData.find(c => c.id === autorId) : null;

        return `
            <div class="entrega-etapa">
                <div class="entrega-etapa-head">
                    <strong>${etapa.titulo}</strong>
                    ${autor ? `<span class="entrega-etapa-autor">por ${autor.nombre.split(' ')[0]}</span>` : ''}
                </div>
                <div class="entrega-etapa-body ${texto.trim() ? '' : 'empty'}">
                    ${texto.trim() ? escapeHtml(texto) : '<em>Sin contenido</em>'}
                </div>
            </div>
        `;
    }).join('');

    const archivosHTML = (entrega.archivos && entrega.archivos.length) ? `
        <div class="entrega-archivos-section">
            <h4 class="entrega-archivos-title">Archivos adjuntos (${entrega.archivos.length})</h4>
            <div class="entrega-archivos-list">
                ${entrega.archivos.map(a => {
                    const user = contactosData.find(c => c.id === a.subidoPor);
                    return `
                        <div class="entrega-archivo-item">
                            <div class="entrega-archivo-icon">${icon(ICONS.file, 18)}</div>
                            <div class="entrega-archivo-info">
                                <strong>${escapeHtml(a.nombre)}</strong>
                                <span>${a.tamaño} · ${user ? user.nombre.split(' ')[0] : a.subidoPor} · ${a.fecha}</span>
                            </div>
                            <button class="file-btn" title="Descargar"
                                    onclick="alert('Descarga simulada: ${escapeHtml(a.nombre)}')">
                                ${icon('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>', 14)}
                            </button>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    ` : '';

    const califHTML = entrega.calificacion ? `
        <div class="entrega-calif-display">
            <div class="entrega-calif-nota">${entrega.calificacion.nota.toFixed(1)}</div>
            <div class="entrega-calif-info">
                <strong>Calificación</strong>
                <p>${escapeHtml(entrega.calificacion.comentario || 'Sin comentario')}</p>
                <span>${entrega.calificacion.fecha} · ${entrega.calificacion.profesor}</span>
            </div>
        </div>
    ` : '';

    const contenido = `
        <div class="entrega-detalle">
            <div class="entrega-detalle-head">
                <div class="entrega-detalle-avatar">${(entrega.nombreGrupo || '?').substring(0, 2).toUpperCase()}</div>
                <div class="entrega-detalle-info">
                    <strong>${entrega.nombreGrupo || 'Sin nombre'}</strong>
                    <span>${miembrosNombres}</span>
                </div>
                ${entrega.fechaEntrega ? `<span class="entrega-detalle-date">${entrega.fechaEntrega}</span>` : ''}
            </div>
            ${contenidoEtapas}
            ${archivosHTML}
            ${califHTML}
            <div class="entrega-detalle-actions">
                <button class="btn-secondary" onclick="cerrarModal()">Cerrar</button>
                ${(entrega.estado === 'entregado' || entrega.estado === 'calificado')
                    ? `<button class="btn-primary" onclick="abrirModalCalificar('${entrega.id}')">
                          ${icon(ICONS.check, 16)} ${entrega.calificacion ? 'Editar nota' : 'Calificar'}
                       </button>`
                    : ''}
            </div>
        </div>
    `;
    abrirModal('Entrega: ' + (proyecto ? proyecto.nombre : ''), contenido);
}

// ========================================
// MODAL: CALIFICAR ENTREGA
// ========================================
function abrirModalCalificar(entregaId) {
    let entrega = null;
    Object.keys(entregasProyectoData).forEach(pid => {
        const ent = entregasProyectoData[pid].find(e => e.id === entregaId);
        if (ent) entrega = ent;
    });
    if (!entrega) return;

    const notaActual = entrega.calificacion ? entrega.calificacion.nota : '';
    const comentarioActual = entrega.calificacion ? entrega.calificacion.comentario : '';

    const contenido = `
        <form onsubmit="event.preventDefault(); guardarCalificacion('${entregaId}', this);">
            <p style="margin-bottom:var(--space-4); color:var(--text-400); font-size:var(--text-sm); line-height:1.6;">
                Calificá la entrega de <strong>${entrega.nombreGrupo || 'este grupo'}</strong>.
            </p>
            <div class="form-group">
                <label for="cal-nota">Nota (0 a 10)</label>
                <input type="number" id="cal-nota" min="0" max="10" step="0.1"
                       value="${notaActual}" placeholder="Ej: 8.5" required
                       style="font-size:var(--text-2xl); font-weight:700; text-align:center; font-family:var(--font-display);" />
            </div>
            <div class="form-group">
                <label for="cal-comentario">Comentario para el alumno</label>
                <textarea id="cal-comentario" rows="4" placeholder="¿Qué estuvo bien? ¿Qué puede mejorar?">${escapeHtml(comentarioActual)}</textarea>
            </div>
            <div style="display:flex; gap:var(--space-3); justify-content:flex-end; margin-top:var(--space-5);">
                <button type="button" class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-primary">
                    ${icon(ICONS.check, 16)} Guardar calificación
                </button>
            </div>
        </form>
    `;
    abrirModal('Calificar entrega', contenido);
}

function guardarCalificacion(entregaId, form) {
    const nota = parseFloat(form.querySelector('#cal-nota').value);
    const comentario = form.querySelector('#cal-comentario').value.trim();
    if (isNaN(nota) || nota < 0 || nota > 10) {
        alert('La nota tiene que estar entre 0 y 10.');
        return;
    }

    let entrega = null;
    Object.keys(entregasProyectoData).forEach(pid => {
        const ent = entregasProyectoData[pid].find(e => e.id === entregaId);
        if (ent) entrega = ent;
    });
    if (!entrega) return;

    entrega.calificacion = {
        nota: nota,
        comentario: comentario,
        fecha: 'Hoy',
        profesor: currentUser.nombre
    };
    entrega.estado = 'calificado';
    persistirCalificaciones();

    cerrarModal();
    if (proyectoActivoId) renderProyectoTrabajo(proyectoActivoId);

    setTimeout(() => {
        if (typeof mostrarToastSolicitud === 'function') {
            mostrarToastSolicitud({
                variante: 'success',
                titulo: 'Calificación guardada',
                texto: `${entrega.nombreGrupo || 'Entrega'}: ${nota.toFixed(1)}/10`
            });
        }
    }, 100);
}

// ========================================
// MODAL: REABRIR ENTREGA
// ========================================
function abrirModalReabrir(entregaId) {
    let entrega = null;
    Object.keys(entregasProyectoData).forEach(pid => {
        const ent = entregasProyectoData[pid].find(e => e.id === entregaId);
        if (ent) entrega = ent;
    });
    if (!entrega) return;

    const contenido = `
        <div class="confirm-box" style="background: rgba(245,158,11,0.06); border-color: rgba(245,158,11,0.2);">
            <h4>¿Reabrir "${entrega.nombreGrupo || 'esta entrega'}"?</h4>
            <p>El alumno va a poder modificar el contenido y volver a entregar. La nota actual se mantiene como referencia hasta que se vuelva a calificar.</p>
            <div style="display:flex; gap:var(--space-3); justify-content:center;">
                <button class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="cerrarModal()">Cancelar</button>
                <button class="btn-primary" onclick="confirmarReabrir('${entregaId}')">
                    ${icon('<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>', 16)} Reabrir entrega
                </button>
            </div>
        </div>
    `;
    abrirModal('Reabrir entrega', contenido);
}

function confirmarReabrir(entregaId) {
    let entrega = null;
    Object.keys(entregasProyectoData).forEach(pid => {
        const ent = entregasProyectoData[pid].find(e => e.id === entregaId);
        if (ent) entrega = ent;
    });
    if (!entrega) return;

    entrega.estado = 'reabierto';
    persistirCalificaciones();

    cerrarModal();
    if (proyectoActivoId) renderProyectoTrabajo(proyectoActivoId);

    setTimeout(() => {
        if (typeof mostrarToastSolicitud === 'function') {
            mostrarToastSolicitud({
                variante: 'success',
                titulo: 'Entrega reabierta',
                texto: `${entrega.nombreGrupo || 'El grupo'} puede volver a entregar.`
            });
        }
    }, 100);
}

// ========================================
// MODAL: RECORDATORIO (profesor)
// ========================================
if (!window.recordatoriosProgramadosData) window.recordatoriosProgramadosData = [];

function abrirModalRecordatorio(claseId) {
    const clase = clasesData.find(c => c.id === claseId);
    if (!clase) return;
    const proyectos = proyectosData.filter(p => p.claseId === claseId);

    const contenido = `
        <form onsubmit="event.preventDefault(); enviarRecordatorio(this, '${claseId}');">
            <div class="form-group">
                <label for="rec-destinatarios">Destinatarios</label>
                <select id="rec-destinatarios">
                    <option value="todos">Toda la clase</option>
                    ${proyectos.map(p => `
                        <option value="proy-${p.id}">Alumnos de: ${escapeHtml(p.nombre)}</option>
                    `).join('')}
                </select>
            </div>
            <div class="form-group">
                <label for="rec-mensaje">Mensaje</label>
                <textarea id="rec-mensaje" rows="3" required
                          placeholder="Ej: Recuerden que la entrega del TP es mañana a las 23:59. ¡No lo dejen para último momento!"></textarea>
            </div>
            <div class="form-group">
                <label>Cuándo enviar</label>
                <div class="radio-group">
                    <label class="radio-opt">
                        <input type="radio" name="rec-cuando" value="ahora" checked
                               onchange="toggleRecProgramado(false)" />
                        <span>Enviar ahora</span>
                    </label>
                    <label class="radio-opt">
                        <input type="radio" name="rec-cuando" value="programar"
                               onchange="toggleRecProgramado(true)" />
                        <span>Programar</span>
                    </label>
                </div>
            </div>
            <div id="rec-programado" class="form-row-2" style="display:none;">
                <div class="form-group">
                    <label for="rec-fecha">Fecha</label>
                    <input type="date" id="rec-fecha" />
                </div>
                <div class="form-group">
                    <label for="rec-hora">Hora</label>
                    <input type="time" id="rec-hora" value="09:00" />
                </div>
            </div>
            <div style="display:flex; gap:var(--space-3); justify-content:flex-end; margin-top:var(--space-5);">
                <button type="button" class="full-btn" style="width:auto; padding:var(--space-3) var(--space-5);" onclick="cerrarModal()">Cancelar</button>
                <button type="submit" class="btn-primary">
                    ${icon(ICONS.send, 16)} Enviar
                </button>
            </div>
        </form>
    `;
    abrirModal('Enviar recordatorio', contenido);
}

function toggleRecProgramado(mostrar) {
    const el = document.getElementById('rec-programado');
    if (!el) return;
    el.style.display = mostrar ? '' : 'none';
}

function enviarRecordatorio(form, claseId) {
    const destinatarios = form.querySelector('#rec-destinatarios').value;
    const mensaje = form.querySelector('#rec-mensaje').value.trim();
    const cuando = form.querySelector('input[name="rec-cuando"]:checked').value;

    if (!mensaje) return;

    if (cuando === 'ahora') {
        cerrarModal();
        if (typeof mostrarToastSolicitud === 'function') {
            mostrarToastSolicitud({
                variante: 'success',
                titulo: 'Recordatorio enviado',
                texto: 'Los alumnos van a recibir el mensaje.'
            });
        }
    } else {
        const fecha = form.querySelector('#rec-fecha').value;
        const hora = form.querySelector('#rec-hora').value;
        if (!fecha || !hora) {
            alert('Elegí una fecha y hora para programar el recordatorio.');
            return;
        }
        window.recordatoriosProgramadosData.push({
            id: 'rec-' + Date.now(),
            claseId: claseId,
            mensaje: mensaje,
            fecha: fecha,
            hora: hora,
            destinatarios: destinatarios
        });
        cerrarModal();
        renderClaseDetalle(claseId);
        setTimeout(() => cambiarTabClase('comunicados'), 10);
        setTimeout(() => {
            if (typeof mostrarToastSolicitud === 'function') {
                mostrarToastSolicitud({
                    variante: 'success',
                    titulo: 'Recordatorio programado',
                    texto: `Se enviará el ${fecha} a las ${hora}.`
                });
            }
        }, 100);
    }
}



function seleccionarTodosAlumnos(selectAll) {
    const claseId = window.__claseActivaId;
    const miembros = (miembrosPorClase[claseId] || []).filter(m => m.rol !== 'creador');
    _proyModal.alumnosSeleccionados = selectAll ? miembros.map(m => m.id) : [];

    // Actualizar cada checkbox y su label sin re-renderizar todo
    document.querySelectorAll('#proy-asignacion-individual .asignacion-item').forEach(item => {
        const input = item.querySelector('input[type="checkbox"]');
        if (!input) return;
        input.checked = selectAll;
        item.classList.toggle('is-checked', selectAll);
    });
}

// ========================================
// EXPORTS
// ========================================
window.abrirModalNuevoComunicado = abrirModalNuevoComunicado;
window.publicarComunicado = publicarComunicado;
window.mostrarToastSolicitud = mostrarToastSolicitud;
window.handleToastAction = handleToastAction;
window.cerrarToast = cerrarToast;
window.abrirModalAgregarContacto = abrirModalAgregarContacto;
window.abrirModalEntregarProyecto = abrirModalEntregarProyecto;
window.confirmarEntrega = confirmarEntrega;
window.abrirModalSubirArchivo = abrirModalSubirArchivo;
window.subirArchivoSimulado = subirArchivoSimulado;
window.abrirModalCambiarPassword = abrirModalCambiarPassword;
window.abrirModalCrearClase = abrirModalCrearClase;
window.abrirModalUnirClase = abrirModalUnirClase;
window.abrirModalCrearProyecto = abrirModalCrearProyecto;
window.abrirModalEditarProyecto = abrirModalEditarProyecto;
window.abrirModalRecordatorio = abrirModalRecordatorio;
window.enviarRecordatorio = enviarRecordatorio;
window.toggleRecProgramado = toggleRecProgramado;
window.cambiarModalidadProyecto = cambiarModalidadProyecto;
window.toggleAlumnoIndividual = toggleAlumnoIndividual;
window.agregarGrupoProyecto = agregarGrupoProyecto;
window.eliminarGrupoProyecto = eliminarGrupoProyecto;
window.actualizarNombreGrupo = actualizarNombreGrupo;
window.toggleMiembroGrupoProyecto = toggleMiembroGrupoProyecto;
window.renderGruposProyecto = renderGruposProyecto;
window.confirmarProyecto = confirmarProyecto;
window.abrirModalCrearEvento = abrirModalCrearEvento;
window.abrirEventoDetalle = abrirEventoDetalle;
window.abrirEditarEvento = abrirEditarEvento;
window.confirmarEliminarEvento = confirmarEliminarEvento;
window.eliminarEvento = eliminarEvento;
window.toggleAllDay = toggleAllDay;
window.seleccionarColor = seleccionarColor;
window.abrirModalVerEntrega = abrirModalVerEntrega;
window.abrirModalCalificar = abrirModalCalificar;
window.guardarCalificacion = guardarCalificacion;
window.abrirModalReabrir = abrirModalReabrir;
window.confirmarReabrir = confirmarReabrir;
window.seleccionarTodosAlumnos = seleccionarTodosAlumnos;