
window.VIEWS.perfil = `
    <div class="view" data-view="perfil">
        <div class="page-head">
            <div class="page-head-text">
                <h1>Mi perfil</h1>
            </div>
        </div>

        <div id="perfil-content">
            <div class="profile-card">
                <div class="profile-avatar">
                    <span id="perfil-iniciales">?</span>
                </div>

                <div class="profile-info">
                    <h2 id="perfil-nombre">Cargando perfil...</h2>
                    <p id="perfil-correo">Obteniendo información...</p>
                </div>
            </div>
        </div>
    </div>
`;

window.renderPerfil = function () {
    const user = window.usuarioActual;

    if (!user) return;

    const nombre = user.displayName || 'Usuario';
    const correo = user.email || '';
    const iniciales = nombre
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(palabra => palabra.charAt(0).toUpperCase())
        .join('');

    const nombreElemento = document.getElementById('perfil-nombre');
    const correoElemento = document.getElementById('perfil-correo');
    const inicialesElemento = document.getElementById('perfil-iniciales');

    if (nombreElemento) nombreElemento.textContent = nombre;
    if (correoElemento) correoElemento.textContent = correo;
    if (inicialesElemento) inicialesElemento.textContent = iniciales || '?';
};
