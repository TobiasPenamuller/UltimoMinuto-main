window.VIEWS.proyectos = `
    <div class="view" data-view="proyectos">
        <div class="filters">
            <button class="filter-tab active" data-filter="todos" onclick="renderProyectos('todos')">Todos</button>
            <button class="filter-tab" data-filter="progreso" onclick="renderProyectos('progreso')">En progreso</button>
            <button class="filter-tab" data-filter="entregados" onclick="renderProyectos('entregados')">Entregados</button>
        </div>
        <div class="projects-list" id="proyectos-lista"></div>
    </div>
`;