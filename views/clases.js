window.VIEWS.clases = `
    <div class="view" data-view="clases">
        <div class="page-head">
            <div class="page-head-actions">
                <button class="btn-secondary" onclick="abrirModalUnirClase()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
                    Unirme con código
                </button>
                <button class="btn-primary" onclick="abrirModalCrearClase()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    Crear clase
                </button>
            </div>
        </div>
        <div class="classes-grid-lg" id="clases-lista"></div>
    </div>
`;