window.VIEWS.configuracion = `
    <div class="view" data-view="configuracion">
        <div class="page-head">
            <div class="page-head-text">
                <h1>Configuración</h1>
            </div>
        </div>

        <div class="config-tabs" role="tablist">
            <button class="config-tab active" data-config-tab="perfil" role="tab"
                    onclick="cambiarTabConfig('perfil')">
                Perfil
            </button>
            <button class="config-tab" data-config-tab="cuenta" role="tab"
                    onclick="cambiarTabConfig('cuenta')">
                Cuenta
            </button>
            <button class="config-tab" data-config-tab="apariencia" role="tab"
                    onclick="cambiarTabConfig('apariencia')">
                Apariencia
            </button>
            <button class="config-tab" data-config-tab="notificaciones" role="tab"
                    onclick="cambiarTabConfig('notificaciones')">
                Notificaciones
            </button>
            <button class="config-tab" data-config-tab="privacidad" role="tab"
                    onclick="cambiarTabConfig('privacidad')">
                Privacidad
            </button>
        </div>

        <div id="config-content"></div>
    </div>
`;