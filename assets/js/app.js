// ========================================
// VALORES PREDETERMINADOS DEL PERFIL
// Deben declararse al inicio porque aplicarPerfilGlobal() se ejecuta
// durante la carga del archivo, antes de los eventos DOMContentLoaded.
// ========================================
const PERFIL_DEFAULTS = Object.freeze({
    nombre: '',
    username: '',
    email: '',
    avatar: null,
    avatarDataUrl: null,
    bio: '',
    pronombre: 'prefiero-no',
    portfolio: '',
    escuela: '',
    añoEscolar: '',
    telefono: '',
    telefonoEmergencia: ''
});

// ========================================
// NAVEGACIÓN SPA
// ========================================
function cambiarVista(viewId, params = null) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const target = document.querySelector(`.view[data-view="${viewId}"]`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.menu-item').forEach(item => item.classList.remove('active'));
    const menuItem = document.querySelector(`.menu-item[data-view="${viewId}"]`);
    if (menuItem) menuItem.classList.add('active');

    if (viewId === 'clases') renderClases('clases-lista');
    if (viewId === 'proyectos') renderProyectos();
    if (viewId === 'notificaciones') { renderNotificaciones('notificaciones-lista', 10); renderNotificacionesPagina(); renderNotificacionesDrawer(); }
    if (viewId === 'calendario') renderCalendarioCompleto();
    if (viewId === 'mensajes') {
        if (params && typeof params === 'string' && mensajesData.find(m => m.id === params)) {
            threadActivoId = params;
        } else {
            threadActivoId = null;
        }
        modoSeleccionChats = false;
        chatsSeleccionados.clear();
        renderMensajes();
    }
    if (viewId === 'perfil') renderPerfil();
    if (viewId === 'perfil-contacto') renderPerfilContacto(params);
    if (viewId === 'configuracion') renderConfiguracion();
    if (viewId === 'contactos') renderContactos();
    if (viewId === 'recompensas') renderRecompensas();
    if (viewId === 'clase-detalle') renderClaseDetalle(params);
    if (viewId === 'proyecto-trabajo') renderProyectoTrabajo(params);
    if (viewId === 'dashboard') renderInicio();
}

// ========================================
// DRAWER NOTIFICACIONES
// ========================================
// Estado global (unificado — lo comparten drawer y página)
window.notificacionesLeidas = window.notificacionesLeidas || {};
window.solicitudesContactoEstado = window.solicitudesContactoEstado || {};

function toggleDrawer() {
    const drawer = document.getElementById('notif-drawer');
    if (drawer) {
        drawer.classList.toggle('open');
        renderNotificacionesDrawer();
    }
}

function marcarLeida(id) {
    const n = notificacionesData.find(x => x.id === id);
    if (n) n.leida = true;
    renderNotificacionesDrawer();
    if (typeof renderNotificacionesPagina === 'function') renderNotificacionesPagina();
    actualizarContadoresNotif();
}

function actualizarContadoresNotif() {
    const pendientes = notificacionesData.filter(n => !n.leida && !n.archivada && !n.eliminada).length;
    const text = pendientes > 0 ? String(pendientes) : '0';
    ['#topbar-notif-badge', '#menu-notif-badge'].forEach(sel => {
        const el = document.querySelector(sel);
        if (el) {
            el.textContent = text;
            el.style.display = pendientes > 0 ? 'inline-flex' : 'none';
        }
    });
}

function renderNotificacionesDrawer() {
    const container = document.getElementById('drawer-notif-list');
    if (!container) return;

    ensureNotifEstado();
    const activas = notificacionesData.filter(n => !n.archivada && !n.eliminada);

    if (activas.length === 0) {
        container.innerHTML = `
            <div class="drawer-empty">
                <div class="drawer-empty-icon">${icon(ICONS.bell, 24)}</div>
                <p>No tenés notificaciones activas</p>
            </div>
        `;
        return;
    }

    container.innerHTML = activas.map(n => {
        const leida = n.leida;
        const esSolicitud = n.tipo === 'solicitud-contacto';
        const estadoSolicitud = window.solicitudesContactoEstado?.[n.id];

        if (esSolicitud) {
            if (estadoSolicitud === 'aceptada' || estadoSolicitud === 'rechazada') {
                return `
                    <div class="notification notif-es-solicitud" style="opacity:0.7;">
                        <div class="notif-icon">${icon(ICONS.users, 18)}</div>
                        <div class="notif-body">
                            <strong>${n.titulo}</strong>
                            <span>${estadoSolicitud === 'aceptada' ? 'Aceptaste la solicitud' : 'Rechazaste la solicitud'}</span>
                        </div>
                        <div class="notif-time">${n.tiempo}</div>
                    </div>
                `;
            }
            return `
                <div class="notification notif-es-solicitud">
                    <div class="notif-icon">${icon(ICONS.users, 18)}</div>
                    <div class="notif-body" onclick="irANotificacion('${n.id}')" style="cursor:pointer;">
                        <strong>${n.titulo}</strong>
                        <span>${n.desc}</span>
                        <div class="notif-solicitud-actions" style="margin-top:var(--space-3);">
                            <button class="notif-action reject" onclick="event.stopPropagation(); rechazarSolicitud('${n.id}')" aria-label="Rechazar">
                                ${icon('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>', 14)}
                            </button>
                            <button class="notif-action accept" onclick="event.stopPropagation(); aceptarSolicitud('${n.id}')" aria-label="Aceptar">
                                ${icon(ICONS.check, 14)}
                            </button>
                        </div>
                    </div>
                    <div class="notif-time">${n.tiempo}</div>
                </div>
            `;
        }

        return `
            <div class="notification" style="${leida ? 'opacity:0.55;' : ''}">
                <div class="notif-icon">${icon(ICONS[n.iconKey] || ICONS.bell, 18)}</div>
                <div class="notif-body">
                    <strong>${n.titulo}</strong>
                    <span>${n.desc}</span>
                    ${!leida ? `<div class="notif-actions" style="margin-top:var(--space-2);">
                        <button onclick="marcarLeida('${n.id}')" style="font-size:var(--text-xs); color:var(--primary-400); background:none; border:none; cursor:pointer; font-weight:500;">Marcar como leída</button>
                    </div>` : ''}
                </div>
                <div class="notif-time">${n.tiempo}</div>
            </div>
        `;
    }).join('');
}

// ========================================
// TEMA
// ========================================
function toggleTheme() {
    const root = document.documentElement;
    const isLight = root.getAttribute('data-theme') === 'light';
    const next = isLight ? 'dark' : 'light';

    root.classList.add('theme-switching');
    if (next === 'light') root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
    localStorage.setItem('um-theme', next);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => root.classList.remove('theme-switching'));
    });

    const btn = document.querySelector('.icon-btn.theme-toggle');
    if (btn) {
        btn.innerHTML = next === 'light' ? `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="4"/>
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
            </svg>
        ` : `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
        `;
    }
}

// ========================================
// FECHA
// ========================================
function updateDate() {
    const now = new Date();
    const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    const dateStr = now.toLocaleDateString('es-ES', options);
    const formatted = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
    const el = document.getElementById('fecha-dinamica');
    if (el) el.textContent = formatted;
}

// ========================================
// PERFIL
// ========================================
let userData = {
    nombre: 'Abril González',
    email: 'abril@email.com',
    nivel: '7',
    xp: 850,
    xpMax: 1200
};

function renderPerfil() {
    if (!document.getElementById('perfil-content')) return;
    document.getElementById('perfil-content').innerHTML = renderPerfilPreview();
}

function guardarPerfil() {
    // La lógica real vive en guardarPerfilMain (bloque Track B al final).
    if (typeof guardarPerfilMain === 'function') guardarPerfilMain();
}

function cambiarFotoPerfil(input) {
    // La lógica real vive en aplicarAvatarPerfil (bloque Track B al final).
    if (typeof aplicarAvatarPerfil === 'function') aplicarAvatarPerfil(input);
}

// ========================================
// RECOMPENSAS
// ========================================
function verTodasRecompensas() {
    const rewards = [
        { nombre: 'Cumplidor', desc: '5 entregas a tiempo', clase: 'gold' },
        { nombre: 'Autoevaluador', desc: '10 autoevaluaciones', clase: 'silver' },
        { nombre: 'Colaborador', desc: 'Ayudaste a 5 compañeros', clase: 'bronze' },
        { nombre: 'Organizado', desc: 'Usaste el planificador 10 veces', clase: 'gold' },
        { nombre: 'Persistente', desc: 'Completaste 3 proyectos seguidos', clase: 'silver' }
    ];
    const html = `
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
            ${rewards.map(r => `
                <div class="reward-card ${r.clase}" style="cursor:default;">
                    <span class="reward-star">★</span>
                    <strong>${r.nombre}</strong>
                    <small>${r.desc}</small>
                </div>
            `).join('')}
        </div>
    `;
    abrirModal('Todas las recompensas', html);
}

window.recompensasTabActiva = window.recompensasTabActiva || 'logros';
window.claseRankingActiva = window.claseRankingActiva || null;

function cambiarTabRecompensas(tab) {
    window.recompensasTabActiva = tab;
    document.querySelectorAll('.recompensas-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.recompensasTab === tab);
    });
    renderRecompensas();
}

function renderRecompensas() {
    const container = document.getElementById('recompensas-content');
    if (!container) return;

    document.querySelectorAll('.recompensas-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.recompensasTab === window.recompensasTabActiva);
    });

    if (window.recompensasTabActiva === 'ranking') {
        container.innerHTML = renderRanking();
    } else {
        container.innerHTML = renderLogrosContent();
    }
}

function renderLogrosContent() {
    const rewards = [
        { nombre: 'Cumplidor',     desc: '5 entregas a tiempo',                  tier: 'gold',   unlocked: true,  progreso: 5, meta: 5,  iconKey: 'check' },
        { nombre: 'Autoevaluador', desc: '10 autoevaluaciones completadas',      tier: 'silver', unlocked: true,  progreso: 10, meta: 10, iconKey: 'book' },
        { nombre: 'Colaborador',   desc: 'Ayudaste a 5 compañeros',              tier: 'bronze', unlocked: true,  progreso: 5, meta: 5,  iconKey: 'users' },
        { nombre: 'Organizado',    desc: 'Usaste el planificador 10 veces',      tier: 'gold',   unlocked: false, progreso: 7, meta: 10, iconKey: 'calendar' },
        { nombre: 'Persistente',   desc: 'Completaste 3 proyectos seguidos',     tier: 'silver', unlocked: false, progreso: 1, meta: 3,  iconKey: 'cpu' },
        { nombre: 'Madrugador',    desc: 'Entregaste antes de las 8am 5 veces',  tier: 'bronze', unlocked: false, progreso: 2, meta: 5,  iconKey: 'sun' },
        { nombre: 'Explorador',    desc: 'Te uniste a 3 clases',                 tier: 'gold',   unlocked: false, progreso: 1, meta: 3,  iconKey: 'compass' }
    ];

    const desbloqueadas = rewards.filter(r => r.unlocked).length;
    const pctTotal = Math.round((desbloqueadas / rewards.length) * 100);

    const renderCard = (r) => {
        const pct = r.meta > 0 ? (r.progreso / r.meta) * 100 : 100;
        return `
            <div class="reward-item ${r.tier} ${r.unlocked ? 'unlocked' : 'locked'}">
                <div class="reward-item-icon ${r.tier}">
                    ${icon(ICONS[r.iconKey] || ICONS.trophy, 22)}
                </div>
                <div class="reward-item-info">
                    <strong>${r.nombre}</strong>
                    <small>${r.desc}</small>
                    ${!r.unlocked ? `
                        <div class="reward-item-progress">
                            <div class="reward-item-bar">
                                <div class="reward-item-fill ${r.tier}" style="width:${pct}%"></div>
                            </div>
                            <span class="reward-item-count">${r.progreso} / ${r.meta}</span>
                        </div>
                    ` : ''}
                </div>
                ${r.unlocked
                    ? `<div class="reward-item-check">${icon(ICONS.check, 16)}</div>`
                    : `<div class="reward-item-lock">${icon(ICONS.bell, 14)}</div>`}
            </div>
        `;
    };

    return `
        <div class="page-head" style="justify-content:flex-end;">
            <div class="rewards-summary">
                <div class="rewards-summary-count">
                    <strong>${desbloqueadas}</strong>
                    <span>de ${rewards.length}</span>
                </div>
                <div class="rewards-summary-bar">
                    <div class="rewards-summary-fill" style="width:${pctTotal}%"></div>
                </div>
                <span class="rewards-summary-pct">${pctTotal}%</span>
            </div>
        </div>

        <section class="rewards-section">
            <h3 class="rewards-section-title">
                Desbloqueadas
                <span class="rewards-section-count">${desbloqueadas}</span>
            </h3>
            <div class="rewards-list">
                ${rewards.filter(r => r.unlocked).map(renderCard).join('')}
            </div>
        </section>

        <section class="rewards-section">
            <h3 class="rewards-section-title">
                En progreso
                <span class="rewards-section-count">${rewards.length - desbloqueadas}</span>
            </h3>
            <div class="rewards-list">
                ${rewards.filter(r => !r.unlocked).map(renderCard).join('')}
            </div>
        </section>
    `;
}

function renderRanking() {
    // Clases donde participa el usuario actual
    const misClases = clasesData.filter(c =>
        (miembrosPorClase[c.id] || []).some(m => m.id === 'u-1')
    );

    if (misClases.length === 0) {
        return emptyStateHTML({
            icon: ICONS.users,
            title: 'No estás en ninguna clase todavía',
            text: 'Unite a una clase con su código de invitación para ver el ranking.'
        });
    }

    const claseId = window.claseRankingActiva && misClases.find(c => c.id === window.claseRankingActiva)
        ? window.claseRankingActiva
        : misClases[0].id;
    window.claseRankingActiva = claseId;

    const clase = clasesData.find(c => c.id === claseId);
    const miembros = miembrosPorClase[claseId] || [];

    // Construir la lista con XP
    const ranking = miembros.map(m => {
        const datos = rankingData[m.id] || { nivel: 1, xp: 0, xpMax: 100, logros: 0 };
        return {
            id: m.id,
            nombre: m.nombre,
            iniciales: m.iniciales,
            username: m.username,
            nivel: datos.nivel,
            xp: datos.xp,
            logros: datos.logros,
            esYo: m.id === 'u-1'
        };
    }).sort((a, b) => b.xp - a.xp);

    // Asignar posiciones
    ranking.forEach((r, i) => r.posicion = i + 1);

    const miPosicion = ranking.find(r => r.esYo);

    // Selector de clase
    const selectorHTML = misClases.length > 1 ? `
        <div class="ranking-toolbar">
            <label for="ranking-clase-select" class="ranking-toolbar-label">Clase</label>
            <select id="ranking-clase-select" class="ranking-clase-select"
                    onchange="cambiarClaseRanking(this.value)">
                ${misClases.map(c => `
                    <option value="${c.id}" ${c.id === claseId ? 'selected' : ''}>
                        ${c.nombre} · ${c.año}
                    </option>
                `).join('')}
            </select>
        </div>
    ` : `
        <div class="ranking-toolbar">
            <span class="ranking-toolbar-label">Clase</span>
            <span class="ranking-toolbar-static">${clase.nombre} · ${clase.año}</span>
        </div>
    `;

    const top3 = ranking.slice(0, 3);
    const resto = ranking.slice(3, 10);
    const fueraDelTop = miPosicion && miPosicion.posicion > 10;

    // Podio (2° | 1° | 3°)
    const podioHTML = `
        <div class="ranking-podium">
            ${[top3[1], top3[0], top3[2]].filter(Boolean).map((r, idx) => {
                const medalla = r.posicion === 1 ? 'gold' : r.posicion === 2 ? 'silver' : 'bronze';
                const corona = r.posicion === 1 ? '★' : r.posicion === 2 ? '2' : '3';
                return `
                    <div class="podium-item podium-${medalla} ${r.esYo ? 'is-you' : ''}">
                        <div class="podium-crown">${r.posicion === 1 ? '★' : r.posicion}</div>
                        <div class="podium-avatar">${r.iniciales}</div>
                        <div class="podium-name">${escapeHtml(r.nombre.split(' ')[0])}</div>
                        <div class="podium-xp">${r.xp} XP</div>
                        <div class="podium-base">
                            <span class="podium-pos">${r.posicion}°</span>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;

    // Lista 4° a 10°
    const listaHTML = resto.length > 0 ? `
        <div class="ranking-list">
            ${resto.map(r => `
                <div class="ranking-row ${r.esYo ? 'is-you' : ''}">
                    <span class="ranking-pos">${r.posicion}°</span>
                    <div class="ranking-avatar">${r.iniciales}</div>
                    <div class="ranking-info">
                        <strong>${escapeHtml(r.nombre)}${r.esYo ? ' <span class="ranking-you-tag">vos</span>' : ''}</strong>
                        <span>@${escapeHtml(r.username)} · Nivel ${r.nivel}</span>
                    </div>
                    <div class="ranking-stats">
                        <strong>${r.xp}</strong>
                        <span>XP</span>
                    </div>
                </div>
            `).join('')}
        </div>
    ` : '';

    // Bloque "tu posición" si estás fuera del top 10
    const miBloqueHTML = fueraDelTop ? `
        <div class="ranking-yours">
            <span class="ranking-yours-label">Tu posición</span>
            <div class="ranking-row is-you">
                <span class="ranking-pos">${miPosicion.posicion}°</span>
                <div class="ranking-avatar">${miPosicion.iniciales}</div>
                <div class="ranking-info">
                    <strong>${escapeHtml(miPosicion.nombre)} <span class="ranking-you-tag">vos</span></strong>
                    <span>@${escapeHtml(miPosicion.username)} · Nivel ${miPosicion.nivel}</span>
                </div>
                <div class="ranking-stats">
                    <strong>${miPosicion.xp}</strong>
                    <span>XP</span>
                </div>
            </div>
        </div>
    ` : '';

    return `
        ${selectorHTML}

        ${podioHTML}

        ${listaHTML}

        ${miBloqueHTML}

        <p class="ranking-disclaimer">
            El ranking premia la constancia, no la velocidad. Entregar a tiempo, ayudar a compañeros y completar autoevaluaciones suma XP.
        </p>
    `;
}

function cambiarClaseRanking(claseId) {
    window.claseRankingActiva = claseId;
    renderRecompensas();
}

// ========================================
// CONFIGURACIÓN
// ========================================
function renderConfiguracion() {
    if (!document.getElementById('config-content')) return;
    renderConfigTab(window.configTabActiva || 'perfil');
}

function irAConfigTab(tab) {
    cambiarVista('configuracion');
    setTimeout(() => cambiarTabConfig(tab), 10);
}
window.irAConfigTab = irAConfigTab;

// ========================================
// LOGOUT
// ========================================
async function cerrarSesion() {
    if (confirm('¿Seguro que quieres cerrar sesión?')) {
        try {
            if (window.auth) {
                await window.auth.signOut();
            }

            window.location.href = 'login.html';

        } catch (error) {
            console.error('Error al cerrar sesión:', error);
            alert('No se pudo cerrar la sesión. Intentá nuevamente.');
        }
    }
}


// ========================================
// INICIO
// ========================================
document.addEventListener('DOMContentLoaded', async function() {

    // Esperar a que Firebase verifique la sesión y cargue el perfil.
    const sesion = await window.dashboardReady;

    if (!sesion) return;

    // Obtener los datos reales de Firestore.
    const perfil = sesion.profile;
    const user = sesion.user;

    // Actualizar el usuario utilizado por la aplicación.
    currentUser.id = user.uid;
    currentUser.nombre = perfil.fullname || user.displayName || user.email;
    currentUser.username = perfil.username || '';
    currentUser.iniciales = currentUser.nombre
        .trim()
        .split(/\s+/)
        .map(palabra => palabra[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();
    currentUser.email = user.email || '';
    currentUser.bio = perfil.bio || '';
    currentUser.avatar = perfil.avatar || null;

    // Guardar los datos del perfil en el navegador.
    setPerfil({
        nombre: currentUser.nombre,
        username: currentUser.username,
        email: currentUser.email,
        bio: currentUser.bio
    });

    aplicarPerfilGlobal();

    // Inicializar notificaciones.
    ensureNotifEstado();

    // Cargar todas las vistas registradas.
    const container = document.getElementById('view-container');

    if (container && window.VIEWS && window.VIEW_ORDER) {
        container.innerHTML = window.VIEW_ORDER
            .map(id => window.VIEWS[id])
            .filter(Boolean)
            .join('');
    }

    // Cargar información inicial.
    updateDate();
    renderInicio();
    renderClasesResumen('clases-resumen');
    renderUrgentes();
    renderNotificaciones('notificaciones-recientes', 4);
    actualizarContadoresNotif();

    // Notificación de demostración.
    const TOAST_COOLDOWN_MS = 20000;
    const ultimaVez = parseInt(
        localStorage.getItem('um-toast-solicitud-last') || '0',
        10
    );

    if (Date.now() - ultimaVez > TOAST_COOLDOWN_MS) {
        setTimeout(() => {
            mostrarToastSolicitud({
                variante: 'contacto',
                iniciales: 'PA',
                titulo: 'Nueva solicitud de contacto',
                texto: 'Pedro Antúnez (@pedro.a) quiere agregarte como contacto',
                onAceptar: () => aceptarSolicitud('n-solicitud-1'),
                onRechazar: () => rechazarSolicitud('n-solicitud-1')
            });

            localStorage.setItem(
                'um-toast-solicitud-last',
                String(Date.now())
            );
        }, 1500);
    }

    // ACTIVAR LOS BOTONES DEL MENÚ LATERAL.
    document.querySelectorAll('.menu-item[data-view]').forEach(item => {
        item.addEventListener('click', function() {
            const view = this.dataset.view;

            if (view) cambiarVista(view);
        });
    });

    // Acceso al perfil desde el avatar.
    document.querySelector('.avatar-lg')?.addEventListener('click', function() {
        cambiarVista('perfil');
    });

    document.querySelector('.user-card')?.addEventListener('click', function() {
        cambiarVista('perfil');
    });

    // Cerrar drawer al hacer clic fuera.
    document.addEventListener('click', function(e) {
        const drawer = document.getElementById('notif-drawer');
        const btn = document.querySelector('.icon-btn[onclick*="toggleDrawer"]');

        if (drawer && drawer.classList.contains('open')) {
            if (!drawer.contains(e.target) && !btn?.contains(e.target)) {
                drawer.classList.remove('open');
            }
        }
    });

    // Icono del tema claro.
    if (document.documentElement.getAttribute('data-theme') === 'light') {
        const btn = document.querySelector('.icon-btn.theme-toggle');

        if (btn) {
            btn.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="4"/>
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
                </svg>
            `;
        }
    }

});


    // Actualizar los datos visibles del usuario.
    aplicarPerfilGlobal();

    // Continuar con la inicialización normal.
    ensureNotifEstado();

    document.querySelector('.avatar-lg')?.addEventListener('click', function() {
        cambiarVista('perfil');
    });

    document.querySelector('.user-card')?.addEventListener('click', function() {
        cambiarVista('perfil');
    });

    document.addEventListener('click', function(e) {
        const drawer = document.getElementById('notif-drawer');
        const btn = document.querySelector('.icon-btn[onclick*="toggleDrawer"]');
        if (drawer && drawer.classList.contains('open')) {
            if (!drawer.contains(e.target) && !btn?.contains(e.target)) {
                drawer.classList.remove('open');
            }
        }
    });

    if (document.documentElement.getAttribute('data-theme') === 'light') {
        const btn = document.querySelector('.icon-btn.theme-toggle');
        if (btn) {
            btn.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="4"/>
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
                </svg>
            `;
        }
    }


// ========================================
// FUNCIONES GLOBALES
// ========================================
window.cambiarVista = cambiarVista;
window.toggleDrawer = toggleDrawer;
window.toggleTheme = toggleTheme;
window.cerrarSesion = cerrarSesion;
window.marcarLeida = marcarLeida;
window.guardarPerfil = guardarPerfil;
window.cambiarFotoPerfil = cambiarFotoPerfil;
window.verTodasRecompensas = verTodasRecompensas;
window.renderProyectos = renderProyectos;
window.irANotificacion = irANotificacion;
window.marcarLeidaPagina = marcarLeidaPagina;
window.handleDayClick = handleDayClick;
window.renderClasesResumen = renderClasesResumen;
window.renderContactos = renderContactos;
window.renderPerfilContacto = renderPerfilContacto;
window.aceptarSolicitud = aceptarSolicitud;
window.rechazarSolicitud = rechazarSolicitud;
window.mostrarToastSolicitud = mostrarToastSolicitud;
window.cerrarToast = cerrarToast;

window.cambiarFiltroMensajes = cambiarFiltroMensajes;
window.toggleSeleccionChat = toggleSeleccionChat;
window.limpiarSeleccionChats = limpiarSeleccionChats;
window.ejecutarAccionChats = ejecutarAccionChats;
window.toggleAttachMenu = toggleAttachMenu;
window.adjuntarSimulado = adjuntarSimulado;

// Helper para forzar la solicitud desde consola durante la demo
window.demoSolicitud = function() {
    mostrarToastSolicitud({
        variante: 'contacto',
        iniciales: 'PA',
        titulo: 'Nueva solicitud de contacto',
        texto: 'Pedro Antúnez (@pedro.a) quiere agregarte como contacto',
        onAceptar: () => aceptarSolicitud('n-solicitud-1'),
        onRechazar: () => rechazarSolicitud('n-solicitud-1')
    });
};

// ============ TRACK B: CONFIGURACIÓN CON PESTAÑAS ============

window.configTabActiva = window.configTabActiva || 'perfil';

// ---------- Estado persistido de la config ----------
const CONFIG_DEFAULTS = {
    modoCompacto:        false,
    reducirAnimaciones:  false,
    notifEmail:          true,
    notifRecordatorios:  false,
    notifSitio:          true,
    notifPush:           false,
    perfilPublico:       false,
    mostrarProgreso:     true,
    permitirSolicitudes: true,
    mostrarEstado:       true
};

function getConfig() {
    try {
        const raw = localStorage.getItem('um-config');
        return Object.assign({}, CONFIG_DEFAULTS, raw ? JSON.parse(raw) : {});
    } catch (e) {
        return { ...CONFIG_DEFAULTS };
    }
}

function setConfig(key, value) {
    const c = getConfig();
    c[key] = value;
    try { localStorage.setItem('um-config', JSON.stringify(c)); } catch (e) {}
}

// ---------- Navegación de pestañas ----------
function cambiarTabConfig(tab) {
    window.configTabActiva = tab;
    document.querySelectorAll('.config-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.configTab === tab);
    });
    renderConfigTab(tab);
}

function renderConfigTab(tab) {
    const container = document.getElementById('config-content');
    if (!container) return;
    const renderers = {
        perfil:         renderConfigPerfil,
        cuenta:         renderConfigCuenta,
        apariencia:     renderConfigApariencia,
        notificaciones: renderConfigNotificaciones,
        privacidad:     renderConfigPrivacidad
    };
    const fn = renderers[tab] || renderers.perfil;
    container.innerHTML = fn();
}

// ---------- Helpers ----------
function toastConfig(titulo, texto) {
    if (typeof mostrarToastSolicitud === 'function') {
        mostrarToastSolicitud({ variante: 'success', titulo, texto });
    }
}

function toggleConfigRow(key, input) {
    const valor = !!input.checked;
    setConfig(key, valor);
    toastConfig('Guardado', 'Preferencia actualizada.');
}

// ---------- Pestaña: Apariencia ----------
function renderConfigApariencia() {
    const modo = localStorage.getItem('um-theme') || 'dark';
    const cfg  = getConfig();
    return `
        <div class="config-panel">
            <section class="config-group">
                <h3 class="config-group-title">Tema</h3>
                <div class="config-row config-row-stack">
                    <div class="config-row-label">
                        <strong>Apariencia de la interfaz</strong>
                        <small>Elegí cómo querés ver Último Minuto. "Sistema" sigue la preferencia del dispositivo.</small>
                    </div>
                    <div class="segmented" role="radiogroup" aria-label="Tema de la interfaz">
                        <button class="segmented-btn ${modo === 'auto'  ? 'active' : ''}"
                                onclick="aplicarTemaConfig('auto')">Sistema</button>
                        <button class="segmented-btn ${modo === 'dark'  ? 'active' : ''}"
                                onclick="aplicarTemaConfig('dark')">Oscuro</button>
                        <button class="segmented-btn ${modo === 'light' ? 'active' : ''}"
                                onclick="aplicarTemaConfig('light')">Claro</button>
                    </div>
                </div>
            </section>

            <section class="config-group">
                <h3 class="config-group-title">Accesibilidad visual</h3>
                <label class="config-row">
                    <div class="config-row-label">
                        <strong>Modo compacto</strong>
                        <small>Reduce el espaciado en listas y menús.</small>
                    </div>
                    <span class="switch">
                        <input type="checkbox" ${cfg.modoCompacto ? 'checked' : ''}
                               onchange="toggleConfigRow('modoCompacto', this)" />
                        <span class="switch-track"></span>
                    </span>
                </label>
                <label class="config-row">
                    <div class="config-row-label">
                        <strong>Reducir animaciones</strong>
                        <small>Menos transiciones y movimiento en la UI.</small>
                    </div>
                    <span class="switch">
                        <input type="checkbox" ${cfg.reducirAnimaciones ? 'checked' : ''}
                               onchange="toggleConfigRow('reducirAnimaciones', this)" />
                        <span class="switch-track"></span>
                    </span>
                </label>
            </section>
        </div>
    `;
}

// ---------- Pestaña: Notificaciones ----------
function renderConfigNotificaciones() {
    const cfg = getConfig();
    return `
        <div class="config-panel">
            <section class="config-group">
                <h3 class="config-group-title">Canales</h3>
                <label class="config-row">
                    <div class="config-row-label">
                        <strong>Notificaciones en el sitio</strong>
                        <small>Avisos dentro de la app mientras la tenés abierta.</small>
                    </div>
                    <span class="switch">
                        <input type="checkbox" ${cfg.notifSitio ? 'checked' : ''}
                               onchange="toggleConfigRow('notifSitio', this)" />
                        <span class="switch-track"></span>
                    </span>
                </label>
                <label class="config-row">
                    <div class="config-row-label">
                        <strong>Por correo electrónico</strong>
                        <small>Resumen de novedades y entregas importantes.</small>
                    </div>
                    <span class="switch">
                        <input type="checkbox" ${cfg.notifEmail ? 'checked' : ''}
                               onchange="toggleConfigRow('notifEmail', this)" />
                        <span class="switch-track"></span>
                    </span>
                </label>
                <label class="config-row">
                    <div class="config-row-label">
                        <strong>Push del navegador</strong>
                        <small>Notificaciones push incluso con la pestaña cerrada.</small>
                    </div>
                    <span class="switch">
                        <input type="checkbox" ${cfg.notifPush ? 'checked' : ''}
                               onchange="toggleConfigRow('notifPush', this)" />
                        <span class="switch-track"></span>
                    </span>
                </label>
            </section>

            <section class="config-group">
                <h3 class="config-group-title">Recordatorios</h3>
                <label class="config-row">
                    <div class="config-row-label">
                        <strong>Recordatorios automáticos</strong>
                        <small>Avisos previos a la fecha de entrega de cada proyecto.</small>
                    </div>
                    <span class="switch">
                        <input type="checkbox" ${cfg.notifRecordatorios ? 'checked' : ''}
                               onchange="toggleConfigRow('notifRecordatorios', this)" />
                        <span class="switch-track"></span>
                    </span>
                </label>
            </section>
        </div>
    `;
}

// ---------- Pestaña: Privacidad ----------
function renderConfigPrivacidad() {
    const cfg = getConfig();
    return `
        <div class="config-panel">
            <section class="config-group">
                <h3 class="config-group-title">Visibilidad</h3>
                <label class="config-row">
                    <div class="config-row-label">
                        <strong>Perfil público</strong>
                        <small>Cualquier persona con tu @usuario puede ver tu perfil.</small>
                    </div>
                    <span class="switch">
                        <input type="checkbox" ${cfg.perfilPublico ? 'checked' : ''}
                               onchange="toggleConfigRow('perfilPublico', this)" />
                        <span class="switch-track"></span>
                    </span>
                </label>
                <label class="config-row">
                    <div class="config-row-label">
                        <strong>Mostrar progreso a compañeros</strong>
                        <small>Ver tu avance en proyectos compartidos.</small>
                    </div>
                    <span class="switch">
                        <input type="checkbox" ${cfg.mostrarProgreso ? 'checked' : ''}
                               onchange="toggleConfigRow('mostrarProgreso', this)" />
                        <span class="switch-track"></span>
                    </span>
                </label>
                <label class="config-row">
                    <div class="config-row-label">
                        <strong>Mostrar estado en línea</strong>
                        <small>Otros usuarios pueden ver cuándo estás conectada.</small>
                    </div>
                    <span class="switch">
                        <input type="checkbox" ${cfg.mostrarEstado ? 'checked' : ''}
                               onchange="toggleConfigRow('mostrarEstado', this)" />
                        <span class="switch-track"></span>
                    </span>
                </label>
            </section>

            <section class="config-group">
                <h3 class="config-group-title">Contactos</h3>
                <label class="config-row">
                    <div class="config-row-label">
                        <strong>Permitir solicitudes de contacto</strong>
                        <small>Cualquier usuario puede enviarte una solicitud.</small>
                    </div>
                    <span class="switch">
                        <input type="checkbox" ${cfg.permitirSolicitudes ? 'checked' : ''}
                               onchange="toggleConfigRow('permitirSolicitudes', this)" />
                        <span class="switch-track"></span>
                    </span>
                </label>
            </section>
        </div>
    `;
}

// ---------- Pestaña: Cuenta ----------
function renderConfigCuenta() {
    return `
        <div class="config-panel">
            <section class="config-group">
                <h3 class="config-group-title">Seguridad</h3>
                <div class="config-row">
                    <div class="config-row-label">
                        <strong>Contraseña</strong>
                        <small>Cambiala periódicamente para mantener tu cuenta segura.</small>
                    </div>
                    <button class="config-btn" onclick="abrirModalCambiarPassword()">
                        Cambiar contraseña
                    </button>
                </div>
                <div class="config-row">
                    <div class="config-row-label">
                        <strong>Correo electrónico</strong>
                        <small>${escapeHtml(getPerfil().email || 'Sin correo')}</small>
                    </div>
                    <button class="config-btn" onclick="toastConfig('Próximamente', 'Cambio de correo estará disponible cuando haya backend.')">
                        Cambiar correo
                    </button>
                </div>
            </section>

            <section class="config-group">
                <h3 class="config-group-title">Sesión</h3>
                <div class="config-row">
                    <div class="config-row-label">
                        <strong>Cerrar sesión</strong>
                        <small>Se cerrará tu sesión en este dispositivo.</small>
                    </div>
                    <button class="config-btn" onclick="cerrarSesion()">
                        Cerrar sesión
                    </button>
                </div>
            </section>

            <section class="config-group">
                <h3 class="config-group-title">Zona de peligro</h3>
                <div class="config-row danger">
                    <div class="config-row-label">
                        <strong>Eliminar mi cuenta</strong>
                        <small>Esta acción es permanente y no se puede deshacer.</small>
                    </div>
                    <button class="config-btn danger"
                            onclick="if(confirm('¿Seguro que querés eliminar tu cuenta? Esta acción no se puede deshacer.')) toastConfig('Cuenta eliminada', 'Simulación. En producción, se borraría tu cuenta.')">
                        Eliminar cuenta
                    </button>
                </div>
            </section>
        </div>
    `;
}


// ---------- Aplicar tema (Sistema / Oscuro / Claro) ----------
function aplicarTemaVisual(modo) {
    const root = document.documentElement;
    root.classList.add('theme-switching');

    if (modo === 'light') {
        root.setAttribute('data-theme', 'light');
    } else if (modo === 'dark') {
        root.removeAttribute('data-theme');
    } else {
        // 'auto' → seguir sistema
        const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
        if (prefersLight) root.setAttribute('data-theme', 'light');
        else root.removeAttribute('data-theme');
    }

    requestAnimationFrame(() => {
        requestAnimationFrame(() => root.classList.remove('theme-switching'));
    });
}

function aplicarTemaConfig(modo) {
    localStorage.setItem('um-theme', modo);
    aplicarTemaVisual(modo);

    if (typeof renderConfigTab === 'function') {
        renderConfigTab('apariencia');
    }
}

// ---------- Listener del sistema (para modo "auto") ----------
(function initTemaSistema() {
    const mq = window.matchMedia('(prefers-color-scheme: light)');

    const handler = () => {
        if ((localStorage.getItem('um-theme') || 'dark') === 'auto') {
            aplicarTemaVisual('auto');
        }
    };

    if (mq.addEventListener) mq.addEventListener('change', handler);
    else if (mq.addListener) mq.addListener(handler);
})();

// Exports
window.cambiarTabConfig = cambiarTabConfig;
window.renderConfigTab = renderConfigTab;
window.aplicarTemaConfig = aplicarTemaConfig;
window.toggleConfigRow = toggleConfigRow;

// ============ TRACK B: PERFIL EXTENDIDO ============

window.perfilTabActiva = window.perfilTabActiva || 'perfil';



const TAKEN_USERNAMES_PERFIL = new Set([
    'maria.l', 'tomi.f', 'lu.ram', 'mateo.s',
    'juan.p', 'sofi.c', 'bruno.d', 'ana.g', 'cami.r',
    'carlos.r', 'ivan.p', 'pedro.a', 'vale.r', 'martin.s',
    'admin', 'root', 'test', 'user'
]);

// ---------- Obtener perfil ----------
function getPerfil() {
    let perfil;

    try {
        const raw = localStorage.getItem('um-perfil');

        perfil = Object.assign(
            {},
            PERFIL_DEFAULTS,
            raw ? JSON.parse(raw) : {}
        );

        // Eliminar únicamente el usuario de demostración
        if (perfil.username === 'abril.g') {
            perfil.username = '';

            const datosGuardados = JSON.parse(
                localStorage.getItem('um-perfil') || '{}'
            );

            datosGuardados.username = '';

            localStorage.setItem(
                'um-perfil',
                JSON.stringify(datosGuardados)
            );
        }
    } catch (error) {
        console.error('Error al cargar el perfil:', error);
        perfil = { ...PERFIL_DEFAULTS };
    }

    // Obtener los datos reales de Firebase Authentication
    const user = window.auth?.currentUser || window.usuarioActual;

    if (user) {
        perfil.nombre = user.displayName || perfil.nombre;
        perfil.email = user.email || perfil.email;
    }

    return perfil;
}

// ---------- Guardar datos del perfil ----------
function setPerfil(patch) {
    const merged = Object.assign({}, getPerfil(), patch);

    try {
        localStorage.setItem('um-perfil', JSON.stringify(merged));
    } catch (error) {
        console.error('Error al guardar el perfil:', error);
    }

    return merged;
}

// ---------- Pestaña: Mi perfil ----------
function renderConfigPerfil() {
    const p = getPerfil();
    const iniciales = inicialesDe(p.nombre);

    return `
        <div class="config-panel">
            <header class="perfil-hero">
                <div class="perfil-hero-avatar">
                    ${p.avatarDataUrl
                        ? `<img src="${p.avatarDataUrl}" alt="${escapeHtml(p.nombre)}" />`
                        : `<span>${iniciales}</span>`}

                    <button class="perfil-hero-avatar-btn" type="button"
                            onclick="document.getElementById('perfil-foto-input').click()"
                            aria-label="Cambiar foto">
                        ${icon(ICONS.edit, 14)}
                    </button>

                    <input type="file" id="perfil-foto-input" accept="image/*"
                           style="display:none;" onchange="aplicarAvatarPerfil(this)" />
                </div>

                <div class="perfil-hero-info">
                    <h2>${escapeHtml(p.nombre || 'Tu nombre')}</h2>
                    <div class="perfil-hero-user">@${escapeHtml(p.username || 'usuario')}</div>

                    <div class="perfil-hero-meta">
                        <span>${escapeHtml(p.escuela || 'Sin escuela')}</span>
                        <span class="dot-sep"></span>
                        <span>${escapeHtml(p.añoEscolar || 'Sin año')}</span>
                    </div>
                </div>
            </header>

            <section class="perfil-section">
                <h3 class="perfil-section-title">Información personal</h3>

                <div class="perfil-form-grid">
                    <div class="perfil-field full">
                        <label for="perfil-nombre">Nombre completo</label>
                        <input type="text" id="perfil-nombre" maxlength="60"
                               value="${escapeHtml(p.nombre)}" />
                    </div>

                    <div class="perfil-field full">
                        <label for="perfil-username">Nombre de usuario</label>

                        <div class="perfil-username-row">
                            <input type="text" id="perfil-username" maxlength="20"
                                   value="${escapeHtml(p.username)}"
                                   oninput="verificarUsernamePerfil(this)" />

                            <button type="button" class="config-btn"
                                    onclick="sugerirUsernamePerfil()">
                                Sugerir
                            </button>
                        </div>

                        <span class="perfil-username-status hint" id="perfil-username-status">
                            Así te van a encontrar otros usuarios. Mínimo 3 caracteres.
                        </span>
                    </div>

                    <div class="perfil-field full">
                        <label for="perfil-bio">Bio</label>

                        <textarea id="perfil-bio" maxlength="160"
                                  oninput="actualizarContadorBio(this)"
                                  placeholder="Contá algo sobre vos...">${escapeHtml(p.bio)}</textarea>

                        <span class="perfil-char-count" id="perfil-bio-count">
                            ${p.bio.length} / 160
                        </span>
                    </div>

                    <div class="perfil-field">
                        <label for="perfil-pronombre">Pronombre</label>

                        <select id="perfil-pronombre">
                            <option value="ella" ${p.pronombre === 'ella' ? 'selected' : ''}>Ella</option>
                            <option value="él" ${p.pronombre === 'él' ? 'selected' : ''}>Él</option>
                            <option value="elle" ${p.pronombre === 'elle' ? 'selected' : ''}>Elle</option>
                            <option value="prefiero-no" ${p.pronombre === 'prefiero-no' ? 'selected' : ''}>Prefiero no decirlo</option>
                        </select>
                    </div>

                    <div class="perfil-field">
                        <label for="perfil-portfolio">Link de portfolio (opcional)</label>
                        <input type="url" id="perfil-portfolio"
                               value="${escapeHtml(p.portfolio)}"
                               placeholder="https://..." />
                    </div>

                    <div class="perfil-field">
                        <label for="perfil-escuela">Escuela</label>
                        <input type="text" id="perfil-escuela" maxlength="60"
                               value="${escapeHtml(p.escuela)}" />
                    </div>

                    <div class="perfil-field">
                        <label for="perfil-año">Año escolar</label>
                        <input type="text" id="perfil-año" maxlength="30"
                               value="${escapeHtml(p.añoEscolar)}" />
                    </div>
                </div>

                <div class="perfil-actions">
                    <button class="btn-primary" onclick="guardarPerfilMain()">
                        ${icon(ICONS.check, 16)} Guardar cambios
                    </button>
                </div>
            </section>
        </div>
    `;
}

// ---------- Pestaña: Cuenta ----------
function renderConfigCuenta() {
    const p = getPerfil();

    return `
        <div class="config-panel">
            <section class="config-group">
                <h3 class="config-group-title">Seguridad</h3>

                <div class="config-row">
                    <div class="config-row-label">
                        <strong>Correo electrónico</strong>
                        <small>${escapeHtml(p.email)}</small>
                    </div>

                    <button class="config-btn"
                            onclick="toastConfig('Próximamente', 'El cambio de correo necesita backend real.')">
                        Cambiar
                    </button>
                </div>

                <div class="config-row">
                    <div class="config-row-label">
                        <strong>Contraseña</strong>
                        <small>Cambiala periódicamente para mantener tu cuenta segura.</small>
                    </div>

                    <button class="config-btn" onclick="abrirModalCambiarPassword()">
                        Cambiar contraseña
                    </button>
                </div>
            </section>

            <section class="config-group">
                <h3 class="config-group-title">Teléfonos</h3>

                <div class="config-row config-row-stack">
                    <div class="config-row-label">
                        <strong>Números de contacto</strong>
                        <small>Opcional. Sirve para recuperación de cuenta y emergencias.</small>
                    </div>

                    <div class="perfil-form-grid" style="margin-top:var(--space-3);">
                        <div class="perfil-field">
                            <label for="perfil-telefono">Teléfono personal</label>
                            <input type="tel" id="perfil-telefono" maxlength="20"
                                   value="${escapeHtml(p.telefono)}"
                                   placeholder="+54 9 11 1234-5678"
                                   oninput="formatearTelefonoPerfil(this)" />
                        </div>

                        <div class="perfil-field">
                            <label for="perfil-telefono-emergencia">Teléfono de emergencia</label>
                            <input type="tel" id="perfil-telefono-emergencia" maxlength="20"
                                   value="${escapeHtml(p.telefonoEmergencia)}"
                                   placeholder="+54 9 11 1234-5678"
                                   oninput="formatearTelefonoPerfil(this)" />
                        </div>
                    </div>

                    <div class="perfil-actions">
                        <button class="btn-secondary" onclick="guardarTelefonosPerfil()">
                            Guardar teléfonos
                        </button>
                    </div>
                </div>
            </section>

            <section class="config-group">
                <h3 class="config-group-title">Sesión</h3>

                <div class="config-row">
                    <div class="config-row-label">
                        <strong>Cerrar sesión</strong>
                        <small>Se cerrará tu sesión en este dispositivo.</small>
                    </div>

                    <button class="config-btn" onclick="cerrarSesion()">
                        Cerrar sesión
                    </button>
                </div>
            </section>

            <section class="config-group">
                <h3 class="config-group-title">Zona de peligro</h3>

                <div class="config-row danger">
                    <div class="config-row-label">
                        <strong>Eliminar mi cuenta</strong>
                        <small>Esta acción es permanente y no se puede deshacer.</small>
                    </div>

                    <button class="config-btn danger"
                            onclick="if(confirm('¿Seguro que querés eliminar tu cuenta? Esta acción no se puede deshacer.')) toastConfig('Cuenta eliminada', 'Simulación. En producción, se borraría tu cuenta.')">
                        Eliminar cuenta
                    </button>
                </div>
            </section>
        </div>
    `;
}

// ---------- Pestaña: Vista previa ----------
function renderPerfilPreview() {
    const p = getPerfil();
    const esPublico = !!getConfig().perfilPublico;
    const iniciales = inicialesDe(p.nombre);

    if (!esPublico) {
        return `
            <div class="perfil-panel">
                <div class="perfil-preview-privado">
                    <div class="perfil-preview-privado-icon">
                        ${icon('<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', 26)}
                    </div>

                    <h3>Este perfil es privado</h3>
                    <p>Otros usuarios solo verán tu nombre y foto. Podés activar el perfil público en Configuración → Privacidad.</p>

                    <button class="btn-secondary" onclick="irAConfigTab('cuenta')">
                        Ir a Cuenta
                    </button>
                </div>
            </div>
        `;
    }

    return `
        <div class="perfil-panel">
            <div class="perfil-preview-note">
                ${icon(ICONS.bell, 14)}
                <span>Así te ven otros usuarios cuando visitan tu perfil público.</span>
            </div>

            <div class="perfil-contacto-card">
                <div class="perfil-contacto-hero">
                    <div class="perfil-contacto-avatar">
                        ${p.avatarDataUrl
                            ? `<span><img src="${p.avatarDataUrl}" alt="${escapeHtml(p.nombre)}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" /></span>`
                            : `<span>${iniciales}</span>`}

                        <span class="contacto-estado-dot online"></span>
                    </div>

                    <div class="perfil-contacto-info">
                        <h2>${escapeHtml(p.nombre)}</h2>
                        <div class="perfil-contacto-user">@${escapeHtml(p.username || 'usuario')}</div>

                        <div class="perfil-contacto-estado online">
                            <span class="dot-status"></span>
                            En línea
                        </div>
                    </div>

                    <div class="perfil-contacto-acciones">
                        <button class="btn-primary" onclick="toastConfig('Simulación', 'Esta es tu vista previa.')">
                            ${icon(ICONS.send, 16)} Enviar mensaje
                        </button>
                    </div>
                </div>

                <div class="perfil-contacto-datos">
                    <div class="perfil-contacto-dato">
                        <span class="perfil-contacto-dato-label">Usuario</span>
                        <span class="perfil-contacto-dato-valor">@${escapeHtml(p.username || 'usuario')}</span>
                    </div>

                    <div class="perfil-contacto-dato">
                        <span class="perfil-contacto-dato-label">Escuela</span>
                        <span class="perfil-contacto-dato-valor">${escapeHtml(p.escuela || 'Sin escuela')}</span>
                    </div>

                    <div class="perfil-contacto-dato">
                        <span class="perfil-contacto-dato-label">Año</span>
                        <span class="perfil-contacto-dato-valor">${escapeHtml(p.añoEscolar || 'Sin año')}</span>
                    </div>
                </div>
            </div>

            ${p.bio ? `
                <section class="perfil-section">
                    <h3 class="perfil-section-title">Sobre mí</h3>
                    <p style="font-size:var(--text-sm);color:var(--text-300);line-height:var(--leading-relaxed);margin:0;">
                        ${escapeHtml(p.bio)}
                    </p>
                </section>
            ` : ''}

            ${p.portfolio ? `
                <section class="perfil-section">
                    <h3 class="perfil-section-title">Portfolio</h3>
                    <a href="${escapeHtml(p.portfolio)}" target="_blank" rel="noopener noreferrer"
                       style="font-size:var(--text-sm);color:var(--primary-400);word-break:break-all;">
                        ${escapeHtml(p.portfolio)}
                    </a>
                </section>
            ` : ''}
        </div>
    `;
}

// ---------- Guardar perfil (pestaña Mi perfil) ----------
async function guardarPerfilMain() {
    const user = window.auth?.currentUser || window.usuarioActual;

    if (!user) {
        alert('No se encontró una sesión activa. Iniciá sesión nuevamente.');
        return;
    }

    const nombre = document.getElementById('perfil-nombre')?.value.trim() || '';
    const username = (document.getElementById('perfil-username')?.value || '').trim().toLowerCase();
    const bio = document.getElementById('perfil-bio')?.value || '';
    const pronombre = document.getElementById('perfil-pronombre')?.value || 'prefiero-no';
    const portfolio = document.getElementById('perfil-portfolio')?.value.trim() || '';
    const escuela = document.getElementById('perfil-escuela')?.value.trim() || '';
    const añoEscolar = document.getElementById('perfil-año')?.value.trim() || '';

    const p = getPerfil();
    const errores = [];

    if (!nombre) errores.push('El nombre completo no puede estar vacío.');
    if (bio.length > 160) errores.push('La bio no puede superar los 160 caracteres.');

    if (!/^[a-z0-9._-]{3,20}$/.test(username)) {
        errores.push('El @usuario debe tener entre 3 y 20 caracteres (letras, números, punto, guión y guión bajo).');
    } else if (username !== p.username && TAKEN_USERNAMES_PERFIL.has(username)) {
        errores.push('Ese @usuario ya está en uso.');
    }

    if (portfolio && !/^https?:\/\/.+/.test(portfolio)) {
        errores.push('El portfolio debe empezar con http:// o https://');
    }

    if (errores.length) {
        alert(errores.join('\n'));
        return;
    }

    try {
    await user.updateProfile({
        displayName: nombre
    });

    await window.db.collection('users').doc(user.uid).update({
        fullname: nombre,
        bio: bio,
        pronombre: pronombre,
        portfolio: portfolio,
        escuela: escuela,
        'añoEscolar': añoEscolar
    });

    setPerfil({
        nombre,
        email: user.email || p.email,
        username: p.username,
        bio,
        pronombre,
        portfolio,
        escuela,
        añoEscolar
    });

    aplicarPerfilGlobal();

    toastConfig(
        'Perfil actualizado',
        'Tus cambios se guardaron correctamente.'
    );

    renderConfigTab('perfil');
    } catch (error) {
        console.error('Error al actualizar perfil:', error);
        alert('No se pudo actualizar el perfil. Intentá nuevamente.');
    }
}

// ---------- Guardar teléfonos (pestaña Cuenta) ----------
function guardarTelefonosPerfil() {
    const tel = document.getElementById('perfil-telefono')?.value.trim() || '';
    const telE = document.getElementById('perfil-telefono-emergencia')?.value.trim() || '';

    setPerfil({
        telefono: tel,
        telefonoEmergencia: telE
    });

    toastConfig(
        'Teléfonos guardados',
        'Actualizamos tus datos de contacto.'
    );
}

// ---------- Formatear teléfono ----------
function formatearTelefonoPerfil(input) {
    let v = input.value.replace(/[^\d+]/g, '');

    if (v.startsWith('+')) {
        v = '+' + v.slice(1).replace(/\+/g, '');
    } else {
        v = v.replace(/\+/g, '');
    }

    input.value = v;
}

// ---------- Verificación de username ----------
let perfilUsernameTimer = null;

function verificarUsernamePerfil(input) {
    const status = document.getElementById('perfil-username-status');
    if (!status) return;

    input.value = input.value.toLowerCase().replace(/[^a-z0-9._-]/g, '');

    const val = input.value.trim();
    const actual = getPerfil().username;

    clearTimeout(perfilUsernameTimer);

    if (val.length === 0) {
        status.textContent = 'Mínimo 3 caracteres. Solo letras, números, punto, guión y guión bajo.';
        status.className = 'perfil-username-status hint';
        return;
    }

    if (val.length < 3) {
        status.textContent = 'Mínimo 3 caracteres.';
        status.className = 'perfil-username-status hint';
        return;
    }

    if (val === actual) {
        status.textContent = '✓ Es tu usuario actual';
        status.className = 'perfil-username-status available';
        return;
    }

    if (TAKEN_USERNAMES_PERFIL.has(val)) {
        status.textContent = '✗ Ese usuario ya está en uso';
        status.className = 'perfil-username-status taken';
        return;
    }

    status.textContent = 'Verificando disponibilidad…';
    status.className = 'perfil-username-status checking';

    perfilUsernameTimer = setTimeout(() => {
        if (input.value.trim() !== val) return;

        if (TAKEN_USERNAMES_PERFIL.has(val)) {
            status.textContent = '✗ Ese usuario ya está en uso';
            status.className = 'perfil-username-status taken';
        } else {
            status.textContent = '✓ Disponible';
            status.className = 'perfil-username-status available';
        }
    }, 550);
}

// ---------- Sugerir username ----------
function sugerirUsernamePerfil() {
    const input = document.getElementById('perfil-username');
    if (!input) return;

    const p = getPerfil();

    const base = (p.nombre || 'usuario')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]/g, '.')
        .replace(/\.+/g, '.')
        .replace(/^\.|\.$/g, '') || 'usuario';

    const candidatos = [
        base,
        `${base}${Math.floor(Math.random() * 90 + 10)}`,
        `${base.split('.')[0]}.${base.split('.').slice(-1)[0] || 'x'}`,
        `soy.${base}`,
        `${base}.dev`
    ];

    const sugerido = candidatos.find(c =>
        c !== p.username &&
        c.length >= 3 &&
        c.length <= 20 &&
        !TAKEN_USERNAMES_PERFIL.has(c)
    ) || base;

    input.value = sugerido;
    verificarUsernamePerfil(input);
    input.focus();
    input.select();
}

// ---------- Bio con contador ----------
function actualizarContadorBio(textarea) {
    const counter = document.getElementById('perfil-bio-count');
    if (!counter) return;

    const len = textarea.value.length;

    counter.textContent = `${len} / 160`;
    counter.classList.toggle('over', len > 160);
}

// ---------- Avatar ----------
function aplicarAvatarPerfil(input) {
    if (!input.files || !input.files[0]) return;

    const file = input.files[0];

    if (!file.type.startsWith('image/')) {
        alert('Elegí un archivo de imagen (JPG, PNG, WEBP).');
        return;
    }

    if (file.size > 1024 * 1024) {
        alert('La imagen no puede superar 1 MB.');
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e) {
        setPerfil({
            avatarDataUrl: e.target.result
        });

        aplicarPerfilGlobal();

        toastConfig(
            'Foto actualizada',
            'Tu nueva foto de perfil se guardó.'
        );

        renderPerfilTab('perfil');
    };

    reader.readAsDataURL(file);
}

// ---------- Obtener iniciales del nombre ----------
function inicialesDe(nombre) {
    if (!nombre || typeof nombre !== 'string') {
        return '?';
    }

    const palabras = nombre.trim().split(/\s+/);

    if (palabras.length === 1) {
        return palabras[0].substring(0, 2).toUpperCase();
    }

    return (
        palabras[0][0] + palabras[palabras.length - 1][0]
    ).toUpperCase();
}

// ---------- Sincronización global ----------
function aplicarPerfilGlobal() {
    const p = getPerfil();
    const iniciales = inicialesDe(p.nombre);

    const userAvatar = document.querySelector('.user-avatar');
    const userName = document.querySelector('.user-name');
    const userRole = document.querySelector('.user-role');

    if (userAvatar) {
        if (p.avatarDataUrl) {
            userAvatar.innerHTML = `<img src="${p.avatarDataUrl}" alt="${escapeHtml(p.nombre)}" />`;
        } else {
            userAvatar.innerHTML = `<span class="initials">${iniciales}</span>`;
        }
    }

    if (userName) {
        userName.textContent = p.nombre || 'Usuario';
    }

    if (userRole) {
        userRole.textContent = '@' + (p.username || 'usuario');
    }

    const avatarLg = document.querySelector('.avatar-lg');

    if (avatarLg) {
        if (p.avatarDataUrl) {
            avatarLg.innerHTML = `<img src="${p.avatarDataUrl}" alt="${escapeHtml(p.nombre)}" />`;
        } else {
            avatarLg.innerHTML = `<span class="initials">${iniciales}</span>`;
        }
    }
}

// ---------- Aplicar al cargar el documento ----------
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(aplicarPerfilGlobal, 0);
});

// ---------- Exports ----------
window.guardarPerfilMain = guardarPerfilMain;
window.guardarTelefonosPerfil = guardarTelefonosPerfil;
window.formatearTelefonoPerfil = formatearTelefonoPerfil;
window.verificarUsernamePerfil = verificarUsernamePerfil;
window.sugerirUsernamePerfil = sugerirUsernamePerfil;
window.actualizarContadorBio = actualizarContadorBio;
window.aplicarAvatarPerfil = aplicarAvatarPerfil;
window.aplicarPerfilGlobal = aplicarPerfilGlobal;

window.cambiarTabRecompensas = cambiarTabRecompensas;
window.cambiarClaseRanking = cambiarClaseRanking;
window.renderRanking = renderRanking;

// ============ FIN TRACK B: PERFIL EXTENDIDO ============
