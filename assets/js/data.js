// ========================================
// HELPERS DE FECHA (mock dinámico)
// ========================================
const _hoy = new Date();

function fechaRelativa(dias) {
    const d = new Date(_hoy);
    d.setDate(d.getDate() + dias);
    return `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`;
}

function isoRelativa(dias) {
    const d = new Date(_hoy);
    d.setDate(d.getDate() + dias);
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

// ========================================
// USUARIO ACTUAL
// ========================================
const currentUser = {
    id: 'u-1',
    nombre: 'Abril González',
    username: 'abril.g',
    iniciales: 'AG',
    email: 'abril@email.com',
    avatar: null,
    bio: 'Estudiante de 4to A. Me gusta programar y dibujar.',
    xp: 850,
    xpMax: 1200,
    nivel: 7
};

// ========================================
// CLASES
// ========================================
const clasesData = [
    { id: 'c-1', nombre: 'Programación', año: '4to Año A', descripcion: 'Introducción a la programación con Python y estructuras básicas.', codigo: 'PRG4A-2X9', creador: 'María López', creadorIniciales: 'ML', esCreador: false, alumnos: 28, proyectos: 3, iconKey: 'code', color: 'purple' },
    { id: 'c-2', nombre: 'Diseño Web', año: '4to Año A', descripcion: 'HTML, CSS y fundamentos de diseño responsive.', codigo: 'DSW4A-7K2', creador: 'Juan Pérez', creadorIniciales: 'JP', esCreador: false, alumnos: 24, proyectos: 2, iconKey: 'layout', color: 'teal' },
    { id: 'c-3', nombre: 'Base de Datos', año: '5to Año B', descripcion: 'Modelado relacional, SQL y normalización.', codigo: 'BDA5B-4M8', creador: 'Abril González', creadorIniciales: 'AG', esCreador: true, alumnos: 22, proyectos: 2, iconKey: 'database', color: 'amber' },
    { id: 'c-4', nombre: 'Algoritmos', año: '5to Año B', descripcion: 'Estructuras de datos y complejidad algorítmica.', codigo: 'ALG5B-9P1', creador: 'Carlos Ruiz', creadorIniciales: 'CR', esCreador: false, alumnos: 26, proyectos: 1, iconKey: 'cpu', color: 'blue' }
];

const miembrosPorClase = {
    'c-1': [
        { id: 'u-2', nombre: 'María López',     username: 'maria.l', iniciales: 'ML', rol: 'creador' },
        { id: 'u-1', nombre: 'Abril González',  username: 'abril.g', iniciales: 'AG', rol: 'miembro' },
        { id: 'u-3', nombre: 'Tomás Fernández', username: 'tomi.f',  iniciales: 'TF', rol: 'miembro' },
        { id: 'u-4', nombre: 'Lucía Ramírez',   username: 'lu.ram',  iniciales: 'LR', rol: 'miembro' },
        { id: 'u-5', nombre: 'Mateo Silva',     username: 'mateo.s', iniciales: 'MS', rol: 'miembro' }
    ],
    'c-2': [
        { id: 'u-6', nombre: 'Juan Pérez',      username: 'juan.p',  iniciales: 'JP', rol: 'creador' },
        { id: 'u-1', nombre: 'Abril González',  username: 'abril.g', iniciales: 'AG', rol: 'miembro' },
        { id: 'u-7', nombre: 'Sofía Castro',    username: 'sofi.c',  iniciales: 'SC', rol: 'miembro' },
        { id: 'u-8', nombre: 'Bruno Díaz',      username: 'bruno.d', iniciales: 'BD', rol: 'miembro' }
    ],
    'c-3': [
        { id: 'u-1',  nombre: 'Abril González',  username: 'abril.g', iniciales: 'AG', rol: 'creador' },
        { id: 'u-3',  nombre: 'Tomás Fernández', username: 'tomi.f',  iniciales: 'TF', rol: 'miembro' },
        { id: 'u-10', nombre: 'Camila Ríos',     username: 'cami.r',  iniciales: 'CR', rol: 'miembro' },
        { id: 'u-12', nombre: 'Iván Peralta',    username: 'ivan.p',  iniciales: 'IP', rol: 'miembro' },
        { id: 'u-9',  nombre: 'Ana Gómez',       username: 'ana.g',   iniciales: 'AG', rol: 'miembro' }
    ],
    'c-4': [
        { id: 'u-11', nombre: 'Carlos Ruiz',     username: 'carlos.r', iniciales: 'CR', rol: 'creador' },
        { id: 'u-1',  nombre: 'Abril González',  username: 'abril.g',  iniciales: 'AG', rol: 'miembro' },
        { id: 'u-12', nombre: 'Iván Peralta',    username: 'ivan.p',   iniciales: 'IP', rol: 'miembro' }
    ]
};

// ========================================
// CONTACTOS
// ========================================
const contactosData = [
    { id: 'u-2',  nombre: 'María López',      username: 'maria.l',  iniciales: 'ML', estado: 'online',    contexto: 'Programación',                    desdeClase: true },
    { id: 'u-3',  nombre: 'Tomás Fernández',  username: 'tomi.f',   iniciales: 'TF', estado: 'offline',   contexto: 'Programación · Base de Datos',    desdeClase: true },
    { id: 'u-4',  nombre: 'Lucía Ramírez',    username: 'lu.ram',   iniciales: 'LR', estado: 'online',    contexto: 'Programación',                    desdeClase: true },
    { id: 'u-6',  nombre: 'Juan Pérez',       username: 'juan.p',   iniciales: 'JP', estado: 'last-seen', contexto: 'Diseño Web',                      desdeClase: true },
    { id: 'u-7',  nombre: 'Sofía Castro',     username: 'sofi.c',   iniciales: 'SC', estado: 'online',    contexto: 'Diseño Web',                      desdeClase: true },
    { id: 'u-9',  nombre: 'Ana Gómez',        username: 'ana.g',    iniciales: 'AG', estado: 'online',    contexto: 'Base de Datos',                   desdeClase: true },
    { id: 'u-11', nombre: 'Carlos Ruiz',      username: 'carlos.r', iniciales: 'CR', estado: 'offline',   contexto: 'Algoritmos',                      desdeClase: true },
    { id: 'u-20', nombre: 'Pedro Antúnez',    username: 'pedro.a',  iniciales: 'PA', estado: 'offline',   contexto: 'Agregado manualmente',            desdeClase: false },
    { id: 'u-21', nombre: 'Valentina Ruiz',   username: 'vale.r',   iniciales: 'VR', estado: 'online',    contexto: 'Agregado manualmente',            desdeClase: false },
    { id: 'u-22', nombre: 'Martín Sosa',      username: 'martin.s', iniciales: 'MS', estado: 'last-seen', contexto: 'Agregado manualmente',            desdeClase: false }
];

// ========================================
// PROYECTOS
// ========================================
const proyectosData = [
    {
        id: 'p-1',
        nombre: 'Proyecto Final Programación',
        claseId: 'c-1',
        clase: 'Programación',
        entrega: fechaRelativa(12),
        estado: 'En progreso',
        progreso: 60,
        urgencia: 'attention',
        esGrupal: true,
        miembros: [
            { id: 'u-1', nombre: 'Abril González',  iniciales: 'AG', rol: 'coordinadora', contribucion: 45 },
            { id: 'u-3', nombre: 'Tomás Fernández', iniciales: 'TF', rol: 'miembro',      contribucion: 30 },
            { id: 'u-4', nombre: 'Lucía Ramírez',   iniciales: 'LR', rol: 'miembro',      contribucion: 25 }
        ],
        contexto: {
            modo: 'mixto',
            diasDeClase: [1, 3, 5],
            horasPorClase: 2,
            patron: 'tarde',
            nota: 'Trabajás mejor martes y jueves a la tarde'
        },
        historialActividad: [
            { id: 'a-1', usuarioId: 'u-1', usuario: 'Abril González',  accion: 'completó',  objetivo: 'Etapa: Marco teórico', fecha: 'Hoy',         hora: '10:32' },
            { id: 'a-2', usuarioId: 'u-3', usuario: 'Tomás Fernández', accion: 'editó',     objetivo: 'Marco teórico',        fecha: 'Hoy',         hora: '09:15' },
            { id: 'a-3', usuarioId: 'u-4', usuario: 'Lucía Ramírez',   accion: 'subió',     objetivo: 'encuesta-estudiantes.xlsx', fecha: 'Ayer',   hora: '19:47' },
            { id: 'a-4', usuarioId: 'u-1', usuario: 'Abril González',  accion: 'completó',  objetivo: 'Etapa: Objetivo',       fecha: 'Ayer',        hora: '17:20' },
            { id: 'a-5', usuarioId: 'u-3', usuario: 'Tomás Fernández', accion: 'creó',      objetivo: 'Documento de marco teórico', fecha: 'Hace 2 días', hora: '11:00' }
        ],
        hiloChatId: 'm-proyecto-1'
    },
    { id: 'p-2', nombre: 'TP N°2 Base de Datos',    claseId: 'c-3', clase: 'Base de Datos', entrega: fechaRelativa(-10), estado: 'Entregado',   progreso: 100, urgencia: 'done',      esGrupal: false },
    { id: 'p-3', nombre: 'Landing Page Diseño Web', claseId: 'c-2', clase: 'Diseño Web',    entrega: fechaRelativa(5),   estado: 'Pendiente',   progreso: 15,  urgencia: 'attention', esGrupal: false,
        contexto: { modo: 'casa', patron: 'noche', nota: 'Poco tiempo: priorizá lo esencial' } },
    { id: 'p-4', nombre: 'Parcial 1 Algoritmos',    claseId: 'c-4', clase: 'Algoritmos',    entrega: fechaRelativa(2),   estado: 'Urgente',     progreso: 30,  urgencia: 'urgent',    esGrupal: false,
        contexto: { modo: 'clase', diasDeClase: [2], nota: 'Sólo quedan 1 clase antes de la entrega' } }
        ,
    {
        id: 'p-5',
        nombre: 'TP N°3 Normalización',
        claseId: 'c-3',
        clase: 'Base de Datos',
        entrega: fechaRelativa(8),
        horaEntrega: '23:59',
        estado: 'En progreso',
        progreso: 0,
        urgencia: 'attention',
        esGrupal: true,
        creadorProyectoId: 'u-1',
        consigna: 'Realizar el análisis de normalización de la base de datos de la biblioteca escolar. Entregar el documento con todas las tablas en 3FN y la justificación del proceso.',
        grupos: [
            { id: 'g-1', nombre: 'Equipo 1', miembros: ['u-3', 'u-10', 'u-12'] },
            { id: 'g-2', nombre: 'Equipo 2', miembros: ['u-9'] }
        ]
    }
];

// ========================================
// EVENTOS DEL CALENDARIO
// ========================================
const eventosData = [
    { id: 'ev-1', diaInicio: 1, diaFin: 1, todoElDia: true, horaInicio: null, horaFin: null, titulo: 'Feriado', color: 'slate', descripcion: 'Día del Trabajador', notas: '', clase: null, recordatorio: null, repeticion: 'anual' },
    { id: 'ev-2a', diaInicio: 5, diaFin: 5, todoElDia: false, horaInicio: '09:00', horaFin: '10:30', titulo: 'Reunión equipo', color: 'blue', descripcion: 'Reunión de coordinación', notas: 'Llevar apuntes del TP anterior', clase: null, recordatorio: null, repeticion: 'semanal' },
    { id: 'ev-2b', diaInicio: 5, diaFin: 5, todoElDia: false, horaInicio: '14:00', horaFin: '16:00', titulo: 'Clase práctica', color: 'emerald', descripcion: 'Práctica de laboratorio', notas: '', clase: 'Programación', recordatorio: null, repeticion: 'semanal' },
    { id: 'ev-2c', diaInicio: 5, diaFin: 5, todoElDia: false, horaInicio: '23:00', horaFin: '23:59', titulo: 'Entrega TP N°2', color: 'teal', descripcion: 'Entrega final del TP N°2', notas: 'Citar todas las fuentes', clase: 'Base de Datos', recordatorio: '1d', repeticion: 'nunca' },
    { id: 'ev-3', diaInicio: 8, diaFin: 8, todoElDia: false, horaInicio: '18:00', horaFin: '19:30', titulo: 'Clase de consulta', color: 'amber', descripcion: 'Consulta antes del parcial', notas: '', clase: 'Programación', recordatorio: null, repeticion: 'semanal' },
    { id: 'ev-4', diaInicio: 12, diaFin: 14, todoElDia: true, horaInicio: null, horaFin: null, titulo: 'Congreso de diseño', color: 'purple', descripcion: 'Congreso anual de diseño', notas: 'Ver charla de las 15hs', clase: null, recordatorio: '3d', repeticion: 'nunca' },
    { id: 'ev-5a', diaInicio: 15, diaFin: 15, todoElDia: false, horaInicio: '10:00', horaFin: '11:30', titulo: 'Parcialito', color: 'emerald', descripcion: 'Parcial corto de la unidad 3', notas: '', clase: 'Programación', recordatorio: null, repeticion: 'nunca' },
    { id: 'ev-5b', diaInicio: 15, diaFin: 15, todoElDia: false, horaInicio: '14:00', horaFin: '16:00', titulo: 'Consulta con profe', color: 'amber', descripcion: 'Consulta individual', notas: 'Preparar dudas del marco teórico', clase: 'Programación', recordatorio: null, repeticion: 'semanal' },
    { id: 'ev-5c', diaInicio: 15, diaFin: 15, todoElDia: false, horaInicio: '18:00', horaFin: '19:00', titulo: 'Gimnasio', color: 'rose', descripcion: 'Entrenamiento', notas: '', clase: null, recordatorio: null, repeticion: 'diaria' },
    { id: 'ev-6', diaInicio: 19, diaFin: 20, todoElDia: false, horaInicio: '14:30', horaFin: '12:00', titulo: 'Hackathon', color: 'blue', descripcion: 'Hackathon de 24hs', notas: 'Llevar notebook y cargador', clase: 'Algoritmos', recordatorio: '1d', repeticion: 'nunca' },
    { id: 'ev-7', diaInicio: 23, diaFin: 23, todoElDia: false, horaInicio: '23:00', horaFin: '23:59', titulo: 'TP Bases de Datos', color: 'blue', descripcion: 'Entrega del trabajo práctico', notas: '', clase: 'Base de Datos', recordatorio: '1d', repeticion: 'nunca' },
    { id: 'ev-8', diaInicio: 24, diaFin: 28, todoElDia: true, horaInicio: null, horaFin: null, titulo: 'Viaje de estudios', color: 'pink', descripcion: 'Viaje a Bariloche', notas: 'Llevar ropa de abrigo', clase: null, recordatorio: '1d', repeticion: 'nunca' },
    { id: 'ev-9', diaInicio: 26, diaFin: 26, todoElDia: false, horaInicio: '23:00', horaFin: '23:59', titulo: 'Programación - Final', color: 'teal', descripcion: 'Entrega del proyecto final', notas: '', clase: 'Programación', recordatorio: '1d', repeticion: 'nunca' },
    { id: 'ev-10', diaInicio: 29, diaFin: 31, todoElDia: true, horaInicio: null, horaFin: null, titulo: 'Cierre de mes', color: 'purple', descripcion: 'Cierre del período mensual', notas: '', clase: null, recordatorio: null, repeticion: 'mensual' }
];

const entregasProximas = [
    { dia: String(new Date(_hoy.getTime() + 5*864e5).getDate()), mes: 'MAY', titulo: 'Landing Page',      clase: 'Diseño Web' },
    { dia: String(new Date(_hoy.getTime() + 2*864e5).getDate()), mes: 'MAY', titulo: 'Parcial 1',         clase: 'Algoritmos' },
    { dia: String(new Date(_hoy.getTime() +12*864e5).getDate()), mes: 'MAY', titulo: 'Proyecto Final',    clase: 'Programación' }
];

const urgentesData = [
    { titulo: 'Algoritmos - Parcial 1',     entrega: fechaRelativa(2),  estado: 'URGENTE',  dias: '2 días restantes',  iconKey: 'cpu',     tipo: 'red',   proyectoId: 'p-4' },
    { titulo: 'Diseño Web - Landing Page',  entrega: fechaRelativa(5),  estado: 'ATENCIÓN', dias: '5 días restantes',  iconKey: 'layout',  tipo: 'amber', proyectoId: 'p-3' },
    { titulo: 'Proyecto Final Programación',entrega: fechaRelativa(12), estado: 'EN TIEMPO',dias: '12 días restantes', iconKey: 'code',    tipo: 'green', proyectoId: 'p-1' }
];

const notificacionesData = [
    {
        id: 'n-solicitud-1',
        tipo: 'solicitud-contacto',
        iconKey: 'users',
        titulo: 'Nueva solicitud de contacto',
        desc: 'Pedro Antúnez (@pedro.a) quiere agregarte como contacto',
        tiempo: 'Ahora',
        fecha: 'Hoy',
        solicitanteId: 'u-20',
        destino: { view: 'perfil-contacto', param: 'u-20' }
    },
    { id: 'n-1', iconKey: 'file',    titulo: 'Nuevo proyecto asignado en Programación', desc: 'Proyecto Final - Entrega: ' + fechaRelativa(12), tiempo: 'Hace 1 hora',  fecha: 'Hoy',  destino: { view: 'proyecto-trabajo', param: 'p-1' } },
    { id: 'n-2', iconKey: 'check',   titulo: 'Tu entrega de TP N°2 fue calificada',     desc: 'Programación - Calificación: 8/10',              tiempo: 'Hace 3 horas', fecha: 'Hoy',  destino: { view: 'proyecto-trabajo', param: 'p-2' } },
    { id: 'n-3', iconKey: 'message', titulo: 'Nueva corrección en Diseño Web',          desc: 'Juan Pérez hizo comentarios sobre tu entrega',   tiempo: 'Hace 5 horas', fecha: 'Hoy',  destino: { view: 'mensajes', param: 'm-3' } },
    { id: 'n-4', iconKey: 'bell',    titulo: 'Recordatorio: Diseño Web',                desc: 'La entrega vence en 5 días',                     tiempo: 'Hace 1 día',   fecha: 'Ayer', destino: { view: 'proyecto-trabajo', param: 'p-3' } },
    { id: 'n-5', iconKey: 'bell',    titulo: 'Nueva clase disponible',                  desc: 'Te uniste a Base de Datos - 5to Año B',          tiempo: 'Hace 2 días',  fecha: 'Ayer', destino: { view: 'clase-detalle', param: 'c-3' } }
];

// ========================================
// MENSAJES: hilos
// ========================================
const mensajesData = [
    { id: 'm-1', nombre: 'María López',     iniciales: 'ML', preview: 'Buen trabajo con el avance del proyecto',       tiempo: '10:42', unread: true,  status: 'online',       archivado: false, eliminado: false },
    { id: 'm-2', nombre: 'Equipo Proyecto', iniciales: 'EP', preview: 'Nos juntamos mañana para terminar el marco teórico', tiempo: 'Ayer', unread: true, status: 'writing',    archivado: false, eliminado: false },
    { id: 'm-3', nombre: 'Juan Pérez',      iniciales: 'JP', preview: 'Revisé tu Landing Page, te dejé comentarios',   tiempo: 'Lun',   unread: false, status: 'last-seen-2h', archivado: false, eliminado: false },
    { id: 'm-proyecto-1', nombre: 'Proyecto Final · Equipo', iniciales: 'PF', preview: 'Tomás: subí el borrador del marco teórico', tiempo: 'Hoy', unread: true, status: 'group', esGrupo: true, proyectoId: 'p-1', archivado: false, eliminado: false },
    { id: 'm-4', nombre: 'Ana Gómez',       iniciales: 'AG', preview: 'Te mandé el archivo de normalización',          tiempo: 'Vie',   unread: false, status: 'offline',      archivado: true, eliminado: false  }
];

const conversacionesData = {
    'm-1': [
        { autor: 'otro', texto: 'Hola Abril, ¿cómo va el proyecto final?', hora: '10:30' },
        { autor: 'yo',   texto: '¡Hola profe! Ya terminé el marco teórico, ahora estoy con el desarrollo.', hora: '10:35', estado: 'leido' },
        { autor: 'otro', texto: 'Buenísimo. Acordate de citar las fuentes que mencionaste en la propuesta.', hora: '10:38' },
        { autor: 'yo',   texto: 'Sí, las tengo todas anotadas. Te paso una captura del borrador.', hora: '10:40', estado: 'leido',
          adjuntos: [{ tipo: 'imagen', nombre: 'borrador-marco.png', tamaño: '184 KB' }] },
        { autor: 'otro', texto: 'Buen trabajo con el avance del proyecto', hora: '10:42' },
        { autor: 'yo',   texto: '¡Gracias! Te lo mando mañana temprano.', hora: '10:43', estado: 'enviado' }
    ],
    'm-2': [
        { autor: 'otro', texto: 'Chicos, ¿cómo organizamos el marco teórico?', hora: 'Ayer 18:20' },
        { autor: 'yo',   texto: 'Yo puedo encargarme de la introducción y las definiciones principales.', hora: 'Ayer 18:25', estado: 'leido' },
        { autor: 'otro', texto: 'Perfecto. Yo hago la parte de antecedentes y estado del arte.', hora: 'Ayer 18:30' },
        { autor: 'otro', texto: 'Les dejo un audio con la idea.', hora: 'Ayer 18:31',
          adjuntos: [{ tipo: 'audio', nombre: 'nota-voz.mp4', tamaño: '0:42' }] },
        { autor: 'otro', texto: 'Nos juntamos mañana para terminar el marco teórico', hora: 'Ayer 20:15' }
    ],
    'm-3': [
        { autor: 'otro', texto: 'Abril, revisé tu Landing Page.', hora: 'Lun 15:10' },
        { autor: 'yo',   texto: '¿Qué te pareció, profe?', hora: 'Lun 15:12', estado: 'leido' },
        { autor: 'otro', texto: 'Muy buena estructura. Te dejé comentarios en el HTML por si querés ajustar el responsive.', hora: 'Lun 15:15',
          adjuntos: [{ tipo: 'archivo', nombre: 'comentarios-landing.pdf', tamaño: '312 KB' }] },
        { autor: 'yo',   texto: 'Gracias, los reviso esta noche.', hora: 'Lun 15:18', estado: 'leido' }
    ],
    'm-proyecto-1': [
        { autor: 'u-4', nombre: 'Lucía Ramírez',   texto: 'Che, arranqué con las encuestas. Tengo 12 respuestas ya.', hora: 'Ayer 19:40' },
        { autor: 'yo',  nombre: 'Abril González', texto: 'Genial Lu. Yo estoy con el marco teórico, ya tengo casi todo.', hora: 'Ayer 19:45' },
        { autor: 'u-3', nombre: 'Tomás Fernández', texto: 'Subí el borrador del marco teórico al proyecto. Échenle un ojo.', hora: 'Hoy 09:15' },
        { autor: 'yo',  nombre: 'Abril González', texto: 'Perfecto Tomi, lo reviso a la tarde.', hora: 'Hoy 10:30' }
    ],
    'm-4': [
        { autor: 'otro', texto: 'Abril, te paso el PDF con los ejercicios de normalización.', hora: 'Vie 11:00',
          adjuntos: [{ tipo: 'archivo', nombre: 'ejercicios-normalizacion.pdf', tamaño: '420 KB' }] },
        { autor: 'yo',   texto: '¡Genial, mil gracias!', hora: 'Vie 11:15', estado: 'leido' }
    ]
};

// ========================================
// PUBLICACIONES DE CLASE
// ========================================
const publicacionesClase = {
    'c-1': [
        {
            id: 'pub-1',
            autorId: 'u-2', autor: 'María López', iniciales: 'ML', esCreador: true,
            titulo: 'Recordatorio: entrega del Proyecto Final',
            contenido: 'Chicos, les recuerdo que la entrega del Proyecto Final es el ' + fechaRelativa(12) + '. Vayan avanzando el marco teórico esta semana así no se atrasan.',
            fecha: 'Hoy', hora: '09:15',
            adjuntos: [],
            respuestas: [
                { id: 'r-1', autorId: 'u-1', autor: 'Abril González', iniciales: 'AG', contenido: 'Profe, ¿el marco teórico puede ser más corto si el proyecto es muy práctico?', fecha: 'Hoy', hora: '10:20' },
                { id: 'r-2', autorId: 'u-2', autor: 'María López', iniciales: 'ML', contenido: 'Sí, siempre y cuando cubra los conceptos principales. Mínimo 3 fuentes confiables.', fecha: 'Hoy', hora: '10:32' }
            ]
        },
        {
            id: 'pub-2',
            autorId: 'u-3', autor: 'Tomás Fernández', iniciales: 'TF', esCreador: false,
            titulo: '',
            contenido: '¿Alguien tiene el PDF de la clase del martes? Falté y no lo encuentro.',
            fecha: 'Ayer', hora: '18:05',
            adjuntos: [],
            respuestas: [
                { id: 'r-3', autorId: 'u-1', autor: 'Abril González', iniciales: 'AG', contenido: 'Te lo paso por mensaje privado.', fecha: 'Ayer', hora: '18:30' }
            ]
        }
    ],
    'c-3': [
        {
            id: 'pub-3',
            autorId: 'u-9', autor: 'Ana Gómez', iniciales: 'AG', esCreador: true,
            titulo: 'Material complementario',
            contenido: 'Les dejé un PDF con ejercicios de normalización por si quieren practicar antes del TP.',
            fecha: 'Hace 2 días', hora: '14:00',
            adjuntos: [{ nombre: 'ejercicios-normalizacion.pdf', tamaño: '420 KB' }],
            respuestas: []
        }
    ]
};

// ========================================
// ETAPAS FIJAS
// ========================================
const ETAPAS_PROYECTO = [
    { key: 'idea',       titulo: 'Idea',         subtitulo: '¿Qué vas a investigar?',     descripcion: 'Definí el tema y la problemática que vas a abordar.',               explicacion: 'En esta primera etapa elegí un tema que te interese y presentalo brevemente. No tiene que ser perfecto: solo tiene que dejarte claro de qué va a tratar tu proyecto.', ejemplo: '"El impacto de la inteligencia artificial en el aprendizaje de la programación en secundaria."', placeholder: 'Contá brevemente qué vas a investigar y por qué te interesa...', icono: 'sun' },
    { key: 'objetivo',   titulo: 'Objetivo',     subtitulo: '¿Qué querés lograr?',        descripcion: 'Formulá el objetivo general y los objetivos específicos.',            explicacion: 'El objetivo general es qué querés lograr con tu proyecto. Los objetivos específicos son los pasos concretos que te van a acercar a ese objetivo.',       ejemplo: 'Objetivo general: analizar cómo la IA impacta en el aprendizaje de programación.\n\nEspecíficos:\n1) Relevar herramientas de IA usadas en el aula.\n2) Medir su impacto en el rendimiento.', placeholder: 'Escribí tu objetivo general y al menos 2 objetivos específicos...', icono: 'compass' },
    { key: 'marco',      titulo: 'Marco teórico', subtitulo: '¿Qué se sabe del tema?',    descripcion: 'Investigá y citá las fuentes que dan sustento a tu proyecto.',         explicacion: 'El marco teórico es el conjunto de conceptos, investigaciones y autores que respaldan tu trabajo.',                                                    ejemplo: 'Según García (2023), "la IA permite personalizar el aprendizaje adaptándose al ritmo de cada estudiante" (p. 45).', placeholder: 'Escribí los conceptos y fuentes que vas a usar como base...', icono: 'book' },
    { key: 'desarrollo', titulo: 'Desarrollo',   subtitulo: 'El corazón del proyecto',    descripcion: 'Desarrollá el contenido principal de tu proyecto.',                   explicacion: 'Acá va el trabajo pesado: la investigación, el análisis, la experimentación, el producto final.',                                                       ejemplo: 'Análisis de encuestas a 40 estudiantes, resultados de experimentos, prototipo del producto final, etc.', placeholder: 'Desarrollá todo el contenido principal de tu proyecto...', icono: 'cpu' },
    { key: 'conclusion', titulo: 'Conclusión',   subtitulo: '¿Qué aprendiste?',           descripcion: 'Cerrá el proyecto sintetizando los hallazgos y aprendizajes.',        explicacion: 'La conclusión retoma el objetivo que formulaste y responde: ¿lo lograste? ¿Qué descubriste? ¿Qué te llevás como aprendizaje?',                              ejemplo: 'A partir del análisis se concluye que la IA mejora el aprendizaje autónomo, pero requiere acompañamiento docente...', placeholder: 'Escribí tus conclusiones finales...', icono: 'check' }
];

const contenidoEtapasData = {
    'p-1': {
        idea:        'Queremos investigar el uso de asistentes de IA (tipo ChatGPT) como herramienta de aprendizaje en el aula, y cómo afecta la comprensión de conceptos de programación en estudiantes de 4to año.',
        objetivo:    'Objetivo general:\nAnalizar el impacto del uso de IA generativa en el aprendizaje de programación en 4to año.\n\nObjetivos específicos:\n1) Identificar los usos más comunes que hacen los estudiantes.\n2) Evaluar la mejora en la comprensión de conceptos básicos.\n3) Proponer pautas para integrar la IA de forma responsable.',
        marco:       'Según García (2023), la IA puede personalizar el aprendizaje adaptándose al ritmo de cada estudiante (p. 45).\n\nUNESCO (2024) señala que la IA en educación debe integrarse con criterios éticos claros.\n\nPor otra parte, Pérez y Ríos (2022) destacan que el acompañamiento docente sigue siendo clave.',
        desarrollo:  '',
        conclusion:  ''
    }
};

const autoriaEtapasData = {
    'p-1': {
        idea:     { autorId: 'u-1', autor: 'Abril González',  iniciales: 'AG' },
        objetivo: { autorId: 'u-1', autor: 'Abril González',  iniciales: 'AG' },
        marco:    { autorId: 'u-3', autor: 'Tomás Fernández', iniciales: 'TF' }
    }
};

const estadoEtapasData = {
    'p-1': { idea: true, objetivo: true, marco: true }
};

const archivosProyectoData = {
    'p-1': [
        { id: 'f-1', nombre: 'borrador-marco.pdf',        tamaño: '240 KB', subidoPor: 'Tomás Fernández', iniciales: 'TF', fecha: 'Hoy 09:15' },
        { id: 'f-2', nombre: 'encuesta-estudiantes.xlsx', tamaño: '88 KB',  subidoPor: 'Lucía Ramírez',   iniciales: 'LR', fecha: 'Ayer 19:47' }
    ]
};

// ========================================
// PLAN INTELIGENTE
// ========================================
const planSugeridoData = {
    'p-1': {
        diasRestantes: 12,
        clasesRestantes: 3,
        esfuerzoEstimado: '6 h',
        patron: 'tarde',
        nota: 'Trabajás mejor martes y jueves a la tarde',
        hitos: [
            { dia: 'Hoy',         titulo: 'Terminar Marco teórico',      modo: 'casa',   hecho: true  },
            { dia: 'Próxim. clase', titulo: 'Revisar Marco + arrancar Desarrollo', modo: 'clase', hecho: false },
            { dia: 'Fin de semana', titulo: 'Avanzar Desarrollo (2 h)',   modo: 'casa',   hecho: false },
            { dia: 'Próxim. clase', titulo: 'Pulir Desarrollo',           modo: 'clase',  hecho: false },
            { dia: 'Últimos 3 días', titulo: 'Conclusión + revisión final', modo: 'casa', hecho: false }
        ]
    },
    'p-3': {
        diasRestantes: 5,
        clasesRestantes: 0,
        esfuerzoEstimado: '3 h',
        patron: 'noche',
        nota: 'Poco tiempo: priorizá lo esencial',
        hitos: [
            { dia: 'Hoy',   titulo: 'Definir estructura de la landing', modo: 'casa', hecho: false },
            { dia: 'Mañana',titulo: 'HTML + estilos base',              modo: 'casa', hecho: false },
            { dia: 'En 2 d',titulo: 'Responsive + pulido',              modo: 'casa', hecho: false },
            { dia: 'En 4 d',titulo: 'Revisión final + entrega',         modo: 'casa', hecho: false }
        ]
    },
    'p-4': {
        diasRestantes: 2,
        clasesRestantes: 1,
        esfuerzoEstimado: '2 h',
        patron: 'tarde',
        nota: 'Sólo queda 1 clase antes de la entrega',
        hitos: [
            { dia: 'Próxim. clase', titulo: 'Resolver dudas con el profe', modo: 'clase', hecho: false },
            { dia: 'Esta noche',    titulo: 'Repasar temas 1-3',           modo: 'casa',  hecho: false },
            { dia: 'Mañana',        titulo: 'Repaso final',                modo: 'casa',  hecho: false }
        ]
    }
};

// ========================================
// INICIO: saludos y facts curiosos
// ========================================
const factsCuriosos = {
    'c-1': [
        'Python se llama así por Monty Python, no por la serpiente.',
        'La primera programadora de la historia fue Ada Lovelace, en 1843.',
        'El primer bug informático fue una polilla real, encontrada en 1947 dentro de una computadora.'
    ],
    'c-2': [
        'El primer sitio web de la historia sigue online desde 1991. Se puede visitar en info.cern.ch.',
        'HTML fue creado por Tim Berners-Lee en 1989, mientras trabajaba en un laboratorio en Suiza.',
        'La primera imagen subida a la web fue una foto de un grupo de pop francés de los años 60.'
    ],
    'c-3': [
        'SQL fue creado en IBM en los años 70. Antes se llamaba SEQUEL.',
        'El término "base de datos" apareció por primera vez en 1962, en un simposio en California.'
    ],
    'c-4': [
        'El primer algoritmo documentado de la historia es el de Euclides, del año 300 a.C.',
        'El algoritmo de ordenamiento quicksort fue creado por Tony Hoare en 1959 mientras estudiaba en Moscú.'
    ]
};

function obtenerSaludo(nombre) {
    const h = new Date().getHours();
    let base;
    if (h >= 5 && h < 12)      base = 'Buen día';
    else if (h >= 12 && h < 19) base = 'Buenas tardes';
    else                        base = 'Buenas noches';
    return `${base}, ${nombre}`;
}

function obtenerFactCurioso() {
    if (!clasesData || clasesData.length === 0) return null;
    const claseRandom = clasesData[Math.floor(Math.random() * clasesData.length)];
    const facts = factsCuriosos[claseRandom.id] || [];
    if (facts.length === 0) return null;
    const fact = facts[Math.floor(Math.random() * facts.length)];
    return { fact, clase: claseRandom.nombre };
}

// ========================================
// COMENTARIOS DE PROYECTO
// ========================================
const comentariosProyecto = {
    'p-1': [
        { id: 'cp-1', autorId: 'u-3', autor: 'Tomás Fernández', iniciales: 'TF', contenido: 'Profe, ¿el marco teórico tiene que tener un mínimo de páginas?', fecha: 'Hoy', hora: '11:00' },
        { id: 'cp-2', autorId: 'u-2', autor: 'María López', iniciales: 'ML', esCreador: true, contenido: 'Con 2 o 3 páginas está bien si está bien fundamentado.', fecha: 'Hoy', hora: '11:30' }
    ]
};

// ========================================
// ENTREGAS DE PROYECTOS (vista del profesor)
// ========================================
const entregasProyectoData = {
    'p-5': [
        {
            id: 'ent-p5-1',
            proyectoId: 'p-5',
            grupoId: 'g-1',
            nombreGrupo: 'Equipo 1',
            miembros: ['u-3', 'u-10', 'u-12'],
            estado: 'entregado',
            fechaEntrega: 'Hace 2 días · 22:14',
            contenido: {
                idea: 'Normalizar la base de datos de la biblioteca escolar aplicando las tres formas normales, para eliminar redundancias y evitar anomalías de actualización.',
                objetivo: 'Objetivo general:\nAplicar el proceso de normalización a la base de datos de la biblioteca.\n\nObjetivos específicos:\n1) Identificar todas las dependencias funcionales de la tabla original.\n2) Descomponer en 2FN.\n3) Descomponer en 3FN.',
                marco: 'Según Codd (1970), la normalización busca eliminar redundancias y anomalías en las bases de datos relacionales. Fagin (1977) amplió el modelo con la cuarta forma normal.\n\nSilberschatz (2020) plantea que la 3FN es el mínimo aceptable para sistemas transaccionales.',
                desarrollo: 'Analizamos la tabla original de la biblioteca con 8 atributos (id_libro, titulo, autor, nacionalidad_autor, editorial, anio, id_prestamo, fecha_prestamo).\n\nEncontramos 3 dependencias parciales y 1 transitiva. Realizamos la descomposición en tres tablas: Libro, Autor y Prestamo, cada una con su clave primaria propia.',
                conclusion: 'La normalización permitió eliminar redundancias en un 40% y evitar anomalías de actualización. El modelo final está en 3FN y es apto para producción.'
            },
            archivos: [
                { id: 'ef-1', nombre: 'analisis-tabla-original.pdf', tamaño: '245 KB', subidoPor: 'u-3', fecha: 'Hace 3 días' },
                { id: 'ef-2', nombre: 'modelo-3fn.docx', tamaño: '88 KB', subidoPor: 'u-12', fecha: 'Hace 2 días' },
                { id: 'ef-3', nombre: 'diagrama-relacional.png', tamaño: '1.2 MB', subidoPor: 'u-10', fecha: 'Hace 2 días' }
            ],
            autoriaPorEtapa: {
                idea: 'u-3', objetivo: 'u-10', marco: 'u-3', desarrollo: 'u-12', conclusion: 'u-10'
            },
            calificacion: null
        },
        {
            id: 'ent-p5-2',
            proyectoId: 'p-5',
            grupoId: 'g-2',
            nombreGrupo: 'Equipo 2',
            miembros: ['u-9'],
            estado: 'en_progreso',
            fechaEntrega: null,
            contenido: {
                idea: 'Normalizar la base de datos de la biblioteca para hacerla más eficiente.',
                objetivo: 'Aplicar las tres formas normales a la base de datos.',
                marco: '',
                desarrollo: '',
                conclusion: ''
            },
            archivos: [],
            autoriaPorEtapa: { idea: 'u-9', objetivo: 'u-9' },
            calificacion: null
        }
    ]
};


// ============ TRACK B: LOGROS CON PISTAS ============

const LOGROS_CATEGORIAS = {
    productividad: { label: 'Productividad', iconKey: 'check',   color: 'gold'   },
    colaboracion:  { label: 'Colaboración',  iconKey: 'users',   color: 'silver' },
    constancia:    { label: 'Constancia',    iconKey: 'clock',   color: 'bronze' },
    exploracion:   { label: 'Exploración',   iconKey: 'compass', color: 'gold'   }
};

const LOGROS_DATA = [
    { id: 'log-cumplidor', nombre: 'Cumplidor', desc: '5 entregas a tiempo', categoria: 'productividad', tier: 'gold', unlocked: true, progreso: 5, meta: 5, iconKey: 'check', fechaDesbloqueo: 'hace 3 días', comoSeDesbloquea: 'Entregá 5 proyectos antes de la fecha límite.', pista: '¡Ya lo tenés! Seguí entregando a tiempo para mantenerlo.' },
    { id: 'log-autoevaluador', nombre: 'Autoevaluador', desc: '10 autoevaluaciones completadas', categoria: 'exploracion', tier: 'silver', unlocked: true, progreso: 10, meta: 10, iconKey: 'book', fechaDesbloqueo: 'hace 1 semana', comoSeDesbloquea: 'Completá 10 autoevaluaciones antes de entregar.', pista: '¡Ya lo tenés!' },
    { id: 'log-colaborador', nombre: 'Colaborador', desc: 'Ayudaste a 5 compañeros', categoria: 'colaboracion', tier: 'bronze', unlocked: true, progreso: 5, meta: 5, iconKey: 'users', fechaDesbloqueo: 'hace 2 semanas', comoSeDesbloquea: 'Respondé dudas o dejá comentarios útiles a 5 compañeros.', pista: '¡Ya lo tenés!' },
    { id: 'log-organizado', nombre: 'Organizado', desc: 'Usaste el planificador 10 veces', categoria: 'productividad', tier: 'gold', unlocked: false, progreso: 7, meta: 10, iconKey: 'calendar', comoSeDesbloquea: 'Usá el planificador de trabajo al menos 10 veces.', pista: 'Te faltan 3 usos del planificador' },
    { id: 'log-persistente', nombre: 'Persistente', desc: 'Completaste 3 proyectos seguidos', categoria: 'colaboracion', tier: 'silver', unlocked: false, progreso: 1, meta: 3, iconKey: 'cpu', comoSeDesbloquea: 'Terminá 3 proyectos seguidos sin abandonar ninguno.', pista: 'Te faltan 2 proyectos completos' },
    { id: 'log-madrugador', nombre: 'Madrugador', desc: 'Entregaste antes de las 8am 5 veces', categoria: 'constancia', tier: 'bronze', unlocked: false, progreso: 2, meta: 5, iconKey: 'sun', comoSeDesbloquea: 'Entregá un proyecto antes de las 8 de la mañana, 5 veces.', pista: 'Te faltan 3 entregas antes de las 8am' },
    { id: 'log-explorador', nombre: 'Explorador', desc: 'Te uniste a 3 clases', categoria: 'exploracion', tier: 'gold', unlocked: false, progreso: 1, meta: 3, iconKey: 'compass', comoSeDesbloquea: 'Unite a 3 clases con su código de invitación.', pista: 'Te faltan 2 clases por unirte' }
];

// ========================================
// RANKING · XP, nivel y logros de cada miembro
// (mock: en producción esto vendría del backend)
// ========================================
const rankingData = {
    'u-1':  { nivel: 7,  xp: 850,  xpMax: 1200, logros: 3  },
    'u-2':  { nivel: 9,  xp: 1450, xpMax: 1600, logros: 8  },
    'u-3':  { nivel: 6,  xp: 720,  xpMax: 950,  logros: 4  },
    'u-4':  { nivel: 8,  xp: 1080, xpMax: 1400, logros: 6  },
    'u-5':  { nivel: 5,  xp: 480,  xpMax: 700,  logros: 2  },
    'u-6':  { nivel: 10, xp: 1820, xpMax: 2000, logros: 10 },
    'u-7':  { nivel: 7,  xp: 890,  xpMax: 1200, logros: 5  },
    'u-8':  { nivel: 4,  xp: 320,  xpMax: 550,  logros: 1  },
    'u-9':  { nivel: 7,  xp: 850,  xpMax: 1200, logros: 5  },
    'u-10': { nivel: 6,  xp: 640,  xpMax: 950,  logros: 3  },
    'u-11': { nivel: 11, xp: 2100, xpMax: 2300, logros: 12 },
    'u-12': { nivel: 5,  xp: 410,  xpMax: 700,  logros: 2  }
};