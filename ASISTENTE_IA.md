# Asistente IA de Último Minuto

Se agregó un chat flotante para la web, con un backend independiente que conecta con Gemini. La página continúa publicada en GitHub Pages; el backend se publica por separado en Render.

## Qué se agregó

- Widget de chat en `landing.html`, `login.html`, `register.html` y `dashboard.html`.
- Diseño adaptado a los colores oscuros y claros del proyecto, también para celulares.
- Asistente orientado a explicar la plataforma y ayudar a organizar proyectos escolares.
- Backend Node.js en `ai-backend/` que protege la API key, valida mensajes, limita consultas y solo acepta el origen de GitHub Pages.
- Historial de conversación temporal en memoria del navegador; no se guarda en una base de datos.

## Paso 1 — Crear una clave de Gemini

1. Entrá a <https://aistudio.google.com/apikey> con una cuenta de Google.
2. Creá una API key para Gemini.
3. Copiala y guardala en privado. No la pegues en HTML, JavaScript, GitHub ni mensajes públicos.

El modelo configurado es `gemini-3.5-flash-lite`. Según la tabla de precios consultada para noviembre de 2026, tiene un nivel gratuito con límites; Google indica que el contenido enviado por el nivel gratuito puede utilizarse para mejorar sus productos. No envíes datos personales ni información sensible de alumnos. Revisá los límites y términos actuales antes de usarlo con toda la escuela.

## Paso 2 — Publicar el backend en Render

1. Subí estos cambios al mismo repositorio de GitHub.
2. Entrá a <https://dashboard.render.com/> y conectá tu cuenta de GitHub.
3. Elegí **New + → Blueprint** y seleccioná el repositorio `UltimoMinuto` para que Render lea `render.yaml`.
4. En la configuración del servicio, cargá `GEMINI_API_KEY` con la clave generada en Google AI Studio. Es un valor secreto: se configura en Render, no en el código.
5. Confirmá la creación del servicio gratuito y esperá a que el despliegue termine.
6. Render asignará una dirección parecida a `https://ultimo-minuto-asistente.onrender.com`.
7. Comprobá que `https://TU-SERVICIO.onrender.com/health` devuelva JSON con `ok: true` y `configured: true`.

También se puede crear el servicio manualmente como **Web Service**. En ese caso, indicá la carpeta raíz `ai-backend`, comando de instalación `npm install`, comando de inicio `npm start` y las mismas variables de entorno que aparecen en `render.yaml`.

## Paso 3 — Conectar GitHub Pages con el backend

Abrí `assets/js/ai-config.js` y reemplazá:

```js
endpoint: 'https://TU-SERVICIO.onrender.com/api/chat'
```

por la URL real del servicio, por ejemplo:

```js
endpoint: 'https://ultimo-minuto-asistente.onrender.com/api/chat'
```

Guardá, subí el cambio a GitHub y esperá a que GitHub Pages publique la actualización. No pegues la API key en ese archivo.

## Paso 4 — Prueba

1. Abrí <https://priscila-shift.github.io/UltimoMinuto/landing.html>.
2. Tocá el botón **Asistente IA** de la esquina inferior derecha.
3. Probá preguntas como “¿Cuáles son las cinco etapas de un proyecto?” o “¿Cómo me uno a una clase?”.
4. Si no responde, revisá `/health`, los registros de Render y que `ALLOWED_ORIGINS` contenga `https://priscila-shift.github.io`.

## Probar el backend localmente (opcional)

En una terminal, dentro de `ai-backend`:

```bash
npm install
```

Copiá `.env.example` a `.env` y agregá tu clave real. Luego ejecutá:

```bash
npm start
```

El servidor queda en `http://localhost:3000`. Para probar desde una copia local de la página, agregá el origen que uses a `ALLOWED_ORIGINS` y cambiá temporalmente el endpoint en `assets/js/ai-config.js` a `http://localhost:3000/api/chat`. No publiques esa URL de desarrollo.

## Límites y privacidad

- GitHub Pages solo aloja la interfaz estática. Render ejecuta el backend y guarda la API key como variable secreta.
- El prototipo actual contiene datos de ejemplo y persistencia local en el navegador. Este asistente no puede consultar perfiles reales, notas, proyectos, mensajes privados, clases ni entregas.
- Las conversaciones no se guardan en una base de datos ni se escriben en los logs del backend; el historial se mantiene temporalmente en la pestaña mientras se usa el chat.
- El backend limita cada IP a 20 consultas en 10 minutos. Este límite es básico y no reemplaza un sistema completo de autenticación o control de consumo.
- El plan gratuito de Render puede suspender el servicio tras un período sin actividad; la primera consulta posterior puede tardar en iniciar el servidor. No se recomienda usar planes gratuitos para un servicio escolar crítico.
- El nivel gratuito de Gemini tiene límites de cuota y condiciones de privacidad propios del proveedor. Revisalos antes de publicar el asistente para uso generalizado.
