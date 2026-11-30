window.VIEWS.notificaciones = `
    <div class="view" data-view="notificaciones">
        <div class="notif-header">
            <label class="notif-check-all" title="Seleccionar todas">
                <input type="checkbox" id="notif-check-all-input" onchange="seleccionarTodasNotifs(this.checked)" />
                <span class="notif-check-mark"></span>
            </label>
            <div class="notif-tabs">
                <button class="notif-tab active" data-tab="todas" onclick="cambiarTabNotif('todas')">
                    Todas <span class="notif-tab-count" id="count-todas"></span>
                </button>
                <button class="notif-tab" data-tab="no-leidas" onclick="cambiarTabNotif('no-leidas')">
                    No leídas <span class="notif-tab-count" id="count-no-leidas"></span>
                </button>
                <button class="notif-tab" data-tab="archivadas" onclick="cambiarTabNotif('archivadas')">
                    Archivadas <span class="notif-tab-count" id="count-archivadas"></span>
                </button>
                <button class="notif-tab" data-tab="papelera" onclick="cambiarTabNotif('papelera')">
                    Papelera <span class="notif-tab-count" id="count-papelera"></span>
                </button>
            </div>
        </div>

        <div class="notif-toolbar" id="notif-toolbar"></div>

        <div id="notificaciones-lista"></div>
    </div>
`;