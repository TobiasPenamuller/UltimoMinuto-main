window.VIEWS.recompensas = `
    <div class="view" data-view="recompensas">
        <div class="page-head">
            <div class="page-head-actions">
                <div class="recompensas-tabs" role="tablist">
                    <button class="recompensas-tab active" data-recompensas-tab="logros"
                            role="tab" onclick="cambiarTabRecompensas('logros')">
                        Logros
                    </button>
                    <button class="recompensas-tab" data-recompensas-tab="ranking"
                            role="tab" onclick="cambiarTabRecompensas('ranking')">
                        Ranking
                    </button>
                </div>
            </div>
        </div>
        <div id="recompensas-content"></div>
    </div>
`;