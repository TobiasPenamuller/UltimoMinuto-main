window.VIEWS.contactos = `
    <div class="view" data-view="contactos">
        <div class="page-head">
            <div class="page-head-actions">
                <button class="btn-secondary" onclick="abrirModalAgregarContacto()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
                    Agregar contacto
                </button>
            </div>
        </div>

        <div class="contactos-toolbar">
            <div class="contactos-search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <input type="text" placeholder="Buscar por nombre o @usuario..." />
            </div>
            <div class="filters">
                <button class="filter-tab active" data-filter="todos" onclick="renderContactos('todos')">Todos</button>
                <button class="filter-tab" data-filter="clases" onclick="renderContactos('clases')">De clases</button>
                <button class="filter-tab" data-filter="manual" onclick="renderContactos('manual')">Agregados</button>
                <button class="filter-tab" data-filter="online" onclick="renderContactos('online')">En línea</button>
            </div>
        </div>

        <div class="contactos-grid" id="contactos-lista"></div>
    </div>
`;