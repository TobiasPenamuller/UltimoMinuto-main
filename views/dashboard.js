window.VIEWS.dashboard = `
    <div class="view active" data-view="dashboard">
        <section class="section">
            <div class="page-head">
                <div class="page-head-text">
                    <h1 id="inicio-saludo">Hola, Abril</h1>
                    <p id="inicio-subtitulo">Tenés 3 entregas próximas esta semana</p>
                    <div class="inicio-fact" id="inicio-fact" style="display:none;"></div>
                </div>
                <div class="page-head-progress">
                    <div class="progress-info">
                        <span class="progress-label">Progreso general</span>
                        <span class="progress-sub">15 de 24 proyectos completados</span>
                    </div>
                    <div class="progress-ring-mini">
                        <svg viewBox="0 0 80 80">
                            <circle cx="40" cy="40" r="32" />
                            <circle cx="40" cy="40" r="32"
                                    stroke-dasharray="201.06" stroke-dashoffset="50.26" />
                        </svg>
                        <span class="progress-ring-mini-label">75%</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- Stats rápidos -->
        <div class="quick-stats">
            <div class="quick-stat">
                <span class="quick-stat-icon teal"></span>
                <div><strong>15</strong><span>Entregados</span></div>
            </div>
            <div class="quick-stat">
                <span class="quick-stat-icon primary"></span>
                <div><strong>5</strong><span>En progreso</span></div>
            </div>
            <div class="quick-stat">
                <span class="quick-stat-icon rose"></span>
                <div><strong>4</strong><span>Pendientes</span></div>
            </div>
            <div class="quick-stat">
                <span class="quick-stat-icon amber"></span>
                <div><strong>3</strong><span>Esta semana</span></div>
            </div>
        </div>

        <!-- Clases arriba -->
        <section class="section">
            <div class="section-head">
                <h2>Mis clases</h2>
                <button class="link-btn" onclick="cambiarVista('clases')">Ver todas →</button>
            </div>
            <div class="classes-strip" id="clases-resumen"></div>
        </section>

        <!-- Próximas entregas + Recompensas -->
        <div class="dashboard-grid">
            <section class="panel">
                <div class="section-head">
                    <h2>Próximas entregas</h2>
                    <button class="link-btn" onclick="cambiarVista('calendario')">Ver calendario →</button>
                </div>
                <div class="urgent-list" id="urgent-list"></div>
            </section>

            <section class="panel">
                <div class="section-head">
                    <h2>Recompensas recientes</h2>
                    <button class="link-btn" onclick="cambiarVista('recompensas')">Ver todas →</button>
                </div>
                <div class="reward-chips reward-chips-vertical">
                    <div class="reward-chip gold">
                        <span class="reward-chip-star">★</span>
                        <div><strong>Cumplidor</strong><small>5 entregas a tiempo</small></div>
                    </div>
                    <div class="reward-chip silver">
                        <span class="reward-chip-star">★</span>
                        <div><strong>Autoevaluador</strong><small>10 autoevaluaciones</small></div>
                    </div>
                    <div class="reward-chip bronze">
                        <span class="reward-chip-star">★</span>
                        <div><strong>Colaborador</strong><small>Ayudaste a 5 compañeros</small></div>
                    </div>
                </div>
            </section>
        </div>
    </div>
`;