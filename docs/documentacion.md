# Último Minuto

**Sistema web de gestión de proyectos escolares** — Documentación del proyecto
**Materia:** Proyecto de implementación de sitios web dinámicos
**Fecha:** 2026
**Estado:** En desarrollo (fase 2.3)

---

## Índice

1. [Introducción](#1-introducción)
2. [Objetivos del sistema](#2-objetivos-del-sistema)
3. [Tecnologías utilizadas](#3-tecnologías-utilizadas)
4. [Estructura de archivos](#4-estructura-de-archivos)
5. [Descripción de cada archivo](#5-descripción-de-cada-archivo)
6. [Funcionalidades](#6-funcionalidades)
7. [Flujo de uso](#7-flujo-de-uso)
8. [Diseño visual](#8-diseño-visual)
9. [Validaciones y controles](#9-validaciones-y-controles)
10. [Interacción entre vistas](#10-interacción-entre-vistas)
11. [Modelo de datos (borrador)](#11-modelo-de-datos-borrador)
12. [Fases del proyecto](#12-fases-del-proyecto)
13. [Posibles mejoras futuras](#13-posibles-mejoras-futuras)
14. [Changelog](#14-changelog)
15. [Convenciones de trabajo](#15-convenciones-de-trabajo)
16. [Conclusión](#16-conclusión)

---

## 1. Introducción

**Último Minuto** es una herramienta web pensada para acompañar a estudiantes durante todo el proceso de creación de un proyecto escolar. Guía el trabajo en **5 etapas fijas** (Idea, Objetivo, Marco teórico, Desarrollo, Conclusión), ofrece planificación automática, trabajo en grupo con historial de aportes, autoevaluación antes de entregar y comunicación directa con el docente.

El nombre nace de una realidad: muchos alumnos saben qué tema investigar, pero no saben por dónde empezar, cómo organizarse ni si lo que hicieron está bien. Suelen terminar todo a último momento. Este sistema busca que hacer un proyecto sea menos frustrante y más claro, tanto para alumnos como para docentes.

**Modelo de usuarios**: Classroom-style. No hay roles globales. Cualquiera puede crear una clase. El creador actúa como profesor de esa clase; el resto se une con un código de invitación. Así se evita mantener dos interfaces separadas (alumno / profesor).

---

## 2. Objetivos del sistema

### Objetivos generales
- Ofrecer un entorno web que acompañe el proceso completo de un proyecto escolar, no solo el resultado final.
- Centralizar la organización, la escritura, la revisión y la entrega en un único lugar.
- Brindar al docente visibilidad del avance de cada alumno, no solo de la entrega final.

### Objetivos específicos
- Guiar al alumno por 5 etapas fijas con explicación, ejemplo y editor de contenido.
- Generar un plan de trabajo automático a partir de la fecha de entrega.
- Permitir el trabajo en grupo con trazabilidad de aportes.
- Ofrecer una autoevaluación antes de entregar el proyecto.
- Facilitar la comunicación docente-alumno dentro del mismo sistema (mensajes, notificaciones).
- Mantener una identidad visual consistente y accesible, con modo claro y oscuro.

---

## 3. Tecnologías utilizadas

|        Tecnología        |                                    Uso                                    |
|--------------------------|---------------------------------------------------------------------------|
| **HTML5**                | Estructura de las páginas y de las vistas SPA                             |
| **CSS3**                 | Sistema de diseño basado en variables (tokens), temas claro/oscuro        |
| **JavaScript (ES6+)**    | Navegación SPA, renderizado dinámico, interacciones, validaciones         |
| **SVG inline**           | Toda la iconografía de la interfaz (nunca emojis)                         |
| **Google Fonts**         | Plus Jakarta Sans (display) + Inter (body)                                |
| **localStorage**         | Persistencia del tema elegido y datos temporales                          |
| **Git / GitHub**         | Control de versiones y trabajo colaborativo                               |
| **VS Code**              | Editor de código                                                          |

**Sin dependencias externas**: cero build, cero npm, cero frameworks. Funciona abriendo `index.html` directamente en el navegador (con limitaciones de `navigator.clipboard` por el protocolo `file://`).

---

## 4. Estructura de archivos

ultimo-minuto/
├── index.html → redirige a login
├── login.html
├── register.html
├── dashboard.html → shell (sidebar + topbar + modal + drawer + view-container)
├── views/ → vistas como strings registrados en window.VIEWS
│ ├── registry.js → inicializa window.VIEWS y VIEW_ORDER
│ ├── dashboard.js
│ ├── clases.js
│ ├── calendario.js
│ ├── proyectos.js
│ ├── mensajes.js
│ ├── notificaciones.js
│ ├── perfil.js
│ ├── recompensas.js
│ ├── configuracion.js
│ ├── clase-detalle.js ← ⚠️ acceso con corchetes: window.VIEWS['clase-detalle']
│ └── proyecto-trabajo.js ← ⚠️ idem
├── assets/
│ ├── css/
│ │ ├── tokens.css → variables del sistema de diseño
│ │ ├── base.css → reset, tipografía global, scrollbar
│ │ ├── auth.css → login y registro
│ │ ├── dashboard.css → shell: sidebar, topbar, drawer, modal, botones
│ │ └── views.css → estilos de vistas internas (clases, proyectos, chat, etc.)
│ └── js/
│ ├── data.js → datos de ejemplo (mock)
│ ├── views.js → renders de todas las vistas
│ ├── modals.js → sistema de modales y sus contenidos
│ └── app.js → navegación SPA, tema, fecha, perfil, exports globales
└── docs/
  └── documentacion.md → este archivo



**Reglas estructurales**:
- Los archivos con guión en el nombre (`clase-detalle.js`) deben registrarse con corchetes: `window.VIEWS['clase-detalle'] = ...`.
- Cada archivo de `/views` **solo declara su HTML** como string. La lógica vive en `views.js` (render) y `app.js` (navegación).
- Los estilos de cada vista van a `views.css`. Los estilos del shell van a `dashboard.css`.

---

## 5. Descripción de cada archivo

### `dashboard.html`
Shell principal de la aplicación autenticada. Contiene:
- **Sidebar** con logo, menú categorizado (Clases, Comunicación, Mi Perfil) y tarjeta de usuario con XP.
- **Topbar** con fecha dinámica, toggle de tema, botón de notificaciones y avatar.
- **Modal genérico** reutilizable (`#modal-overlay`) que cada vista abre con su propio contenido.
- **Drawer de notificaciones** (`#notif-drawer`) que se desliza desde la derecha.
- **Contenedor vacío** (`#view-container`) donde `app.js` inyecta todas las vistas registradas al cargar.

### `views/registry.js`
Inicializa `window.VIEWS = {}` y declara `window.VIEW_ORDER`, el array que define el orden en que las vistas se inyectan en el DOM. Si una vista no está en `VIEW_ORDER`, no se renderiza aunque esté definida.

### `views/*.js`
Un archivo por cada vista de la aplicación. Cada uno expone `window.VIEWS.<nombre>` con el HTML completo de esa pantalla. Ejemplos:
- `views/dashboard.js` → layout del inicio con stats, próximas entregas y progreso.
- `views/clases.js` → botones "Crear clase" / "Unirme con código" + contenedor vacío que llena `renderClases()`.
- `views/calendario.js` → contenedor vacío que llena `renderCalendarioCompleto()`.
- `views/clase-detalle.js` y `views/proyecto-trabajo.js` → acceso con corchetes por el guión en el nombre.

### `assets/js/data.js`
Datos de ejemplo (mock) usados durante el desarrollo. Contiene:
- `currentUser` — usuario logueado de prueba.
- `clasesData` — clases con código, creador y rol del usuario actual.
- `miembrosPorClase` — listado de miembros por clase (para la pestaña Miembros).
- `proyectosData` — proyectos con clase, fecha de entrega, estado y progreso.
- `eventosData` — eventos del calendario con tipo, hora, recordatorio.
- `notificacionesData` — notificaciones con destino de navegación.
- `mensajesData` y `conversacionesData` — hilos y mensajes con estado (enviando / enviado / entregado / leído).

### `assets/js/views.js`
Corazón del renderizado. Contiene:
- **`ICONS`** — diccionario de iconos SVG inline.
- **`icon(path, size)`** — helper para generar un SVG.
- **`tildeEstado(estado)`** — devuelve el SVG del tilde según estado del mensaje.
- **`estadoTextoChat(status)`** — devuelve el texto y clase del estado del chat (en línea, escribiendo, última vez, etc.).
- **`renderClasesResumen()`** / **`renderClases()`** — versión compacta para el dashboard y versión completa para la vista de clases.
- **`renderClaseDetalle()`** y **`renderTabClase()`** — detalle de clase con pestañas Proyectos / Miembros.
- **`renderProyectos()`** — lista filtrable de proyectos.
- **`renderUrgentes()`** — próximas entregas del dashboard.
- **`renderNotificaciones()`** / **`renderNotificacionesPagina()`** — vista compacta y vista completa.
- **`renderCalendarioCompleto()`** y **`handleDayClick()`** — calendario mensual con preview de eventos por día.
- **`renderMensajes()`**, **`renderConversacion()`**, **`seleccionarThread()`**, **`enviarMensaje()`** — chat completo.
- **`marcarLeidaPagina()`** e **`irANotificacion()`** — gestión de notificaciones.
- **Helpers**: `emptyStateHTML()`, `copiarCodigoChip()`, `cambiarTabClase()`.

### `assets/js/modals.js`
Sistema de modales genérico (`abrirModal`, `cerrarModal`) y los modales específicos del sistema:
- `abrirModalCrearClase()` — formulario para crear clase.
- `abrirModalUnirClase()` — formulario para unirse con código.
- `abrirModalCrearProyecto()` — formulario de proyecto (solo visible para creadores).
- `abrirModalCrearEvento(dia)` — formulario de evento con día preseleccionado.
- `abrirEventoDetalle()` — detalle de evento con acciones Editar y Eliminar.
- `abrirEditarEvento()` — formulario de edición.
- `confirmarEliminarEvento()` — confirmación antes de borrar.
- `eliminarEvento()` — borra el evento y refresca el calendario.

### `assets/js/app.js`
Orquestador principal. Contiene:
- **`cambiarVista(viewId, params)`** — navegación SPA entre vistas. Oculta todas, muestra la pedida, actualiza el menú activo y llama al render correspondiente.
- **`toggleDrawer()`** — abre/cierra el cajón de notificaciones.
- **`marcarLeida(id)`** — marca una notificación como leída.
- **`actualizarContadoresNotif()`** — actualiza los badges del menú y topbar.
- **`toggleTheme()`** — cambia entre modo claro y oscuro, persiste en `localStorage`.
- **`updateDate()`** — muestra la fecha actual en el topbar.
- **`renderPerfil()`**, **`guardarPerfil()`**, **`cambiarFotoPerfil()`** — gestión de perfil.
- **`verTodasRecompensas()`**, **`renderRecompensas()`**, **`renderConfiguracion()`**.
- **`renderProyectoTrabajo()`** — placeholder hasta Fase 2.3.
- **`cerrarSesion()`** — cierra la sesión y redirige al login.
- Al cargar, **inyecta todas las vistas** desde `window.VIEWS` en el `#view-container` siguiendo `VIEW_ORDER`.

### `assets/css/tokens.css`
Fuente única de verdad del sistema de diseño. Define:
- Escala tipográfica (`--text-xs` … `--text-5xl`).
- Paleta primaria (índigo), acentos semánticos (teal, amber, rose, sky).
- Superficies en orden de elevación (`--bg-950` … `--bg-500`).
- Bordes, texto, sombras, radios, espaciado y transiciones.
- **Tema claro** bajo `[data-theme="light"]` (solo reescribe colores).
- **Aliases legacy** mantenidos por compatibilidad.
- **Regla `theme-switching`** para que el cambio de tema sea instantáneo y uniforme.

### `assets/css/base.css`
Reset universal, tipografía global, scrollbar personalizada, foco accesible y reglas de reducción de motion (`prefers-reduced-motion`).

### `assets/css/auth.css`
Estilos exclusivos del login y registro: fondo ambiental con glows, card con glassmorphism, botón de Google, divider, campos de formulario, checkbox custom, botón primario con estado de carga.

### `assets/css/dashboard.css`
Estilos del shell: sidebar, topbar, drawer, modal, botones, paneles, y todos los componentes compartidos (`.tag`, `.panel`, `.btn-primary`, `.full-btn`, etc.).

### `assets/css/views.css`
Estilos de las vistas internas: grid de clases, lista de proyectos, calendario, chat, notificaciones, clase-detalle, evento, dashboard nuevo (quick-stats, progress-horizontal, classes-strip, reward-chips).

---

## 6. Funcionalidades

### Autenticación
- ✓ Login con email y contraseña.
- ✓ Registro de nuevos usuarios.
- ✓ Botón "Continuar con Google" (mockup).
- ✓ Validación de formato de email y campos obligatorios.
- ✓ Toggle de tema desde login/registro.
- ✓ Estado de carga en el botón de submit.

### Dashboard
- ✓ Saludo personalizado con próxima entrega.
- ✓ Tarjetas rápidas: entregados, en progreso, pendientes, esta semana.
- ✓ Lista de próximas entregas.
- ✓ Progreso general con anillo horizontal.
- ✓ Franja de clases (máx. 3) con próxima entrega.
- ✓ Recompensas recientes como chips.

### Clases
- ✓ Crear clase con nombre, año y descripción.
- ✓ Unirse con código de invitación.
- ✓ Ver clase en formato tarjeta con creador, alumnos y proyectos.
- ✓ Detalle de clase con chip de código copiable.
- ✓ Pestañas: Proyectos y Miembros.
- ✓ Crear proyecto dentro de una clase (solo creadores).

### Calendario
- ✓ Vista mensual con eventos por día.
- ✓ Click en día con eventos → preview colapsable en panel lateral.
- ✓ Click en día vacío → modal de crear evento con día preseleccionado.
- ✓ Detalle de evento con Editar y Eliminar.
- ✓ Confirmación antes de eliminar.
- ✓ Recordatorio por evento (3h, 6h, 1d, 3d antes).

### Proyectos
- ✓ Lista con filtros: Todos, En progreso, Entregados.
- ✓ Barra de progreso con porcentaje alineado.
- ✓ Badge de estado (Entregado, En progreso, Pendiente, Urgente).
- ✓ Borde izquierdo con color según urgencia.

### Mensajes
- ✓ Chat de dos columnas (lista de hilos + conversación).
- ✓ Búsqueda de conversaciones (mockup).
- ✓ Tildes estilo WhatsApp: enviando (reloj), enviado (✓), entregado (✓✓), leído (✓✓ azul).
- ✓ Estado del contacto: en línea, escribiendo, última vez.
- ✓ Auto-scroll al último mensaje al abrir un hilo.
- ✓ Envío simulado de mensajes con Enter.

### Notificaciones
- ✓ Drawer lateral accesible desde el topbar.
- ✓ Listado completo agrupado por fecha.
- ✓ Marcar como leída sin navegar (botón ✓).
- ✓ Click en notificación → navega al destino y marca como leída automáticamente.
- ✓ Contador dinámico en topbar y menú.

### Perfil
- ✓ Editar nombre y foto de perfil.
- ✓ Vista de datos de cuenta.

### Recompensas
- ✓ Listado de logros en tarjetas con tipo (gold, silver, bronze).

### Configuración
- ✓ Tarjetas por categoría: Apariencia, Notificaciones, Privacidad, Cuenta.
- ✓ Toggle de tema.

---

## 7. Flujo de uso

### Flujo principal del alumno

index.html → login.html
│
└─► dashboard.html (Inicio)
│
├─ Mis Clases ──► Detalle de clase
│ │
│ └─► Proyecto (Fase 2.3)
│
├─ Calendario ──► Click día ──► Crear evento / Preview
│
├─ Proyectos ──► Lista filtrable ──► Proyecto (Fase 2.3)
│
├─ Mensajes ──► Seleccionar hilo ──► Chatear
│
├─ Notificaciones ──► Click ──► Ir al destino
│
└─ Mi Perfil / Recompensas / Configuración


### Flujo del docente (Fase 3)

Detalle de clase (si es creador)
├─ Nuevo proyecto ──► Asignar a la clase
├─ Ver entregas ──► Corrección con comentarios
└─ Estadísticas del grupo

---

## 8. Diseño visual

### Paleta

|           Rol           |           Color            |
|-------------------------|----------------------------|
| Fondo de página         | `#080B14` (`--bg-950`)     |
| Fondo base              | `#0B0F1A` (`--bg-900`)     |
| Sidebar / paneles       | `#0F1626` (`--bg-850`)     |
| Acento principal        | `#6366F1` (`--primary-500`)|
| Éxito / a tiempo        | `#14B8A6` (`--teal-500`)   |
| Atención                | `#F59E0B` (`--amber-500`)  |
| Urgente / error         | `#F43F5E` (`--rose-500`)   |
| Info                    | `#0EA5E9` (`--sky-500`)    |

### Tipografías
- **Títulos**: *Plus Jakarta Sans* — moderna, con carácter, sans-serif geométrica.
- **Texto general**: *Inter* — máxima legibilidad en pantalla, estándar de facto.
- **Números y códigos**: *JetBrains Mono* — monoespaciada, alineación perfecta.

### Componentes clave
- **Botones primarios**: fondo índigo con sombra suave, hover eleva 1px.
- **Tags de estado**: cápsulas pequeñas con fondo semitransparente del color semántico.
- **Paneles**: fondo `--bg-850` con borde sutil, sin sombra dura.
- **Modales**: fondo glassmorphism, animación de entrada desde abajo.
- **Drawer**: entra desde la derecha con `transform: translateX`.
- **Scrollbar**: personalizada, delgada, color de fondo del panel.

### Modo claro
Se redefine bajo `[data-theme="light"]` en `tokens.css`. Solo cambian colores; la estructura se mantiene idéntica. Ajustes de contraste adicionales para tags y eventos en `dashboard.css` y `views.css`.

---

## 9. Validaciones y controles

### Formularios (login, registro)
- **Email**: debe contener `@`. Si no, se marca el campo en rojo con mensaje debajo.
- **Contraseña**: obligatoria (login); mínimo 8 caracteres (registro).
- **Nombre completo**: obligatorio en registro.
- **Términos y condiciones**: obligatorio aceptar en registro.
- **Botón de submit**: muestra spinner mientras se procesa. Se desactiva durante el envío.

### Modales
- **Crear evento**: título obligatorio. El día viene preseleccionado por el clic previo.
- **Crear proyecto**: nombre y fecha obligatorios. Solo visible si el usuario es creador de al menos una clase.
- **Crear clase**: nombre y año obligatorios.
- **Unirse con código**: código obligatorio, máximo 10 caracteres, se convierte a mayúsculas automáticamente.

### Confirmaciones
- Cerrar sesión: confirmación previa.
- Eliminar evento: confirmación con aviso "Esta acción no se puede deshacer".
- Eliminar cuenta: confirmación previa.

---

## 10. Interacción entre vistas

|        Vista         |                                                         Relación                                                        |
|----------------------|-------------------------------------------------------------------------------------------------------------------------|
| **Dashboard**        | Punto de entrada. Enlaza a todas las vistas principales.                                                                |
| **Clases**           | Al hacer click en una clase → **clase-detalle** con `params = claseId`.                                                 |
| **Clase-detalle**    | Al hacer click en un proyecto → **proyecto-trabajo** con `params = proyectoId`.                                         |
| **Calendario**       | Al hacer click en un evento → modal de detalle. Al hacer click en un día → modal de crear o preview.                    |
| **Notificaciones**   | Cada notificación tiene un campo `destino` con `{ view, param }`. Al hacer click navega a esa vista y marca como leída. |
| **Mensajes**         | Al seleccionar un hilo, se marca como leído y se muestra la conversación.                                               |
| **Recompensas**      | Al hacer click en una recompensa → modal con listado completo.                                                          |

Toda la navegación se hace con `cambiarVista(viewId, params)`. Si la vista necesita un parámetro (ej: `claseId`), lo recibe como segundo argumento.

---

## 11. Modelo de datos (borrador)

> El modelo real se implementará en la Fase 4 (backend). Por ahora son datos mock en `data.js`.

- `usuarios(id, nombre, email, hash_password, avatar_url, xp, nivel, created_at)`
- `clases(id, nombre, año, descripcion, codigo, creador_id, created_at)`
- `inscripciones(id, usuario_id, clase_id, rol_en_clase, created_at)` — `rol_en_clase`: `creador` | `miembro`
- `proyectos(id, titulo, descripcion, clase_id, creador_id, estado, fecha_entrega, modalidad, created_at)`
- `miembros_proyecto(id, proyecto_id, usuario_id, created_at)` — solo si es grupal
- `etapas_proyecto(id, proyecto_id, tipo, contenido, updated_at)` — 5 etapas fijas
- `historial_ediciones(id, etapa_id, usuario_id, delta_texto, created_at)`
- `archivos(id, proyecto_id, etapa_id, url, nombre, subido_por, created_at)`
- `entregas(id, proyecto_id, usuario_id, snapshot_contenido, created_at)`
- `calificaciones(id, entrega_id, profesor_id, nota, comentario, created_at)`
- `notificaciones(id, usuario_id, titulo, descripcion, tipo, leida, destino_vista, destino_param, created_at)`
- `mensajes(id, emisor_id, receptor_id, contenido, estado, leido, created_at)`
- `recompensas(id, usuario_id, tipo, descripcion, otorgada_at)`
- `eventos_calendario(id, usuario_id, clase_id, titulo, descripcion, fecha, hora, tipo, recordatorio, created_at)`

**Reglas**: nombres en plural, snake_case, `id` + `created_at` en todas, FKs reales, constraints `CHECK` para estados, `TIMESTAMPTZ` para fechas.

---

## 12. Fases del proyecto

| Fase | Estado |                                  Contenido                                   |
|------|--------|------------------------------------------------------------------------------|
| F1   |   ✓   | Design System + Login/Registro                                               |
| F2.1 |   ✓   | Shell + Dashboard base                                                       |
| F2.2 |   ✓   | Vistas de lista + Clases + Calendario + Mensajes + Notificaciones            |
| F2.3 |   ⚠   | Espacio de trabajo del proyecto (5 etapas, editor, archivos, autoevaluación) |
| F3   |   ⧖   | Vista del profesor (aprovechando Modelo B)                                   |
| F4   |   ⧖   | Backend / DB / servicios                                                     |
| F5   |   ⧖   | Pulido final: skeletons, empty states ilustrados, microinteracciones, deploy |

---

## 13. Posibles mejoras futuras

- ▢ **Conexión a base de datos real** (Supabase, PostgreSQL o SQLite) para persistir todo.
- ▢ **Autenticación real** con OAuth (Google) y hash de contraseñas (bcrypt/argon2).
- ▢ **Editor de texto enriquecido** en el espacio de trabajo (negrita, listas, links).
- ▢ **Subida de archivos** con arrastrar y soltar.
- ▢ **Historial de cambios** en el proyecto con diff por etapa.
- ▢ **Planificador automático** con generación de tareas diarias.
- ▢ **Notificaciones en tiempo real** (WebSockets) cuando hay nuevos mensajes o comentarios.
- ▢ **Recordatorios por email** con cron jobs.
- ▢ **Exportación** del proyecto a PDF.
- ▢ **Gráficos** de evolución por alumno y por clase.
- ▢ **Roles diferenciados** con permisos granulares (admin, docente, alumno).
- ▢ **Modo presentación** para exponer el proyecto.
- ▢ **PWA** para instalarlo como app y funcionar offline.

---

## 14. Changelog

### 2025-05 · Sprint 1-2 (Fundacional)
- Creación del sistema de diseño (`tokens.css`).
- Login y registro con glassmorphism, toggle de tema, validación inline.
- Shell del dashboard: sidebar, topbar, drawer de notificaciones, modal genérico.

### 2025-05 · Sprint 3 (Vistas principales)
- Vistas de Clases, Calendario, Proyectos, Mensajes, Notificaciones como SPA.
- Cambio a Modelo B (Classroom-style).
- Código de invitación en clases + pestañas Proyectos / Miembros.
- Chat con tildes estilo WhatsApp (enviando / enviado / entregado / leído).
- Calendario: click en día con eventos muestra preview colapsable; click en día vacío abre crear.
- Modal de crear evento sin campo día (se toma del clic).
- Separación en `/views/*.js` para trabajar cada vista en su archivo.

### 2025-05 · Sprint 4 (Ajustes)
- Rediseño del dashboard: stats rápidos, progreso horizontal, clases mini, recompensas en chips.
- Eliminado panel de notificaciones del dashboard (ya está en el drawer).
- Barra de progreso de proyectos: porcentaje ahora pegado a la barra, no a la etiqueta.
- Fix de acceso con corchetes para ids con guión en `window.VIEWS`.

---

## 15. Convenciones de trabajo

- **Tokens siempre**: nunca escribir colores ni tamaños a mano. Siempre usar variables de `tokens.css`.
- **Iconos SVG inline**: nunca emojis en la interfaz. Todos los iconos vienen del diccionario `ICONS`.
- **Acceso con corchetes**: los archivos con guión en el nombre (`clase-detalle.js`) acceden a `window.VIEWS` con corchetes.
- **Vistas = HTML**: cada archivo de `/views` solo declara su HTML como string. La lógica vive en `views.js` y `app.js`.
- **Antes de agregar algo**: revisar si ya existe un componente, helper o token que lo resuelva.
- **Documentar en este archivo**: cada sprint grande va a la sección Changelog.

---

## 16. Conclusión

Último Minuto busca resolver un problema concreto: que los estudiantes no sepan cómo arrancar un proyecto, cómo organizarse ni cómo saber si lo que hicieron está bien. El sistema ataca eso con tres ideas centrales: **acompañar el proceso** (no solo el resultado), **evitar la frustración** y **dar visibilidad al docente**.

El desarrollo hasta ahora cubre la fase de diseño y las vistas principales (autenticación, dashboard, clases, calendario, proyectos, mensajes, notificaciones). El sistema tiene una identidad visual coherente, un sistema de diseño centralizado y una arquitectura modular que permite trabajar cada vista por separado.

La estructura actual —HTML/CSS/JS plano, sin dependencias externas, con vistas separadas y tokens compartidos— facilita la transición hacia un backend real y hacia las fases pendientes: el espacio de trabajo del proyecto y la vista del profesor.

---

**Fin del documento.**