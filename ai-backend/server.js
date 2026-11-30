'use strict';

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { rateLimit } = require('express-rate-limit');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'https://priscila-shift.github.io')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

// Render funciona detrás de un proxy. Un salto de confianza permite identificar
// la IP cliente para el límite de solicitudes sin confiar en toda la cadena.
app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use(cors({
    origin(origin, callback) {
        // Las peticiones sin Origin (por ejemplo, monitoreo/terminal) no usan CORS.
        if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
        return callback(new Error('Origen no autorizado.'), false);
    },
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
    maxAge: 86400
}));
app.use(express.json({ limit: '16kb' }));

const chatLimiter = rateLimit({
    windowMs: 10 * 60 * 1000,
    limit: 20,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Llegaste al límite temporal de consultas. Esperá unos minutos y volvé a intentar.' }
});

const SYSTEM_INSTRUCTION = `Sos el Asistente IA oficial de Último Minuto, una plataforma web educativa en español rioplatense.

TU OBJETIVO
Ayudar a alumnos y docentes a entender el uso de Último Minuto y a organizar proyectos escolares. Respondé con lenguaje claro, amable, práctico y adecuado para personas que quizá no tengan experiencia técnica. Evitá respuestas excesivamente largas; usá pasos numerados cuando faciliten una explicación.

INFORMACIÓN DOCUMENTADA DE ÚLTIMO MINUTO
- Último Minuto acompaña la creación y organización de proyectos escolares.
- El trabajo se organiza en cinco etapas fijas: Idea, Objetivo, Marco teórico, Desarrollo y Conclusión.
- La plataforma busca ayudar a planificar el trabajo, registrar aportes de los integrantes, realizar una autoevaluación antes de entregar y facilitar la comunicación entre docentes y alumnos.
- La interfaz contempla clases, códigos de invitación, proyectos, calendario, mensajes, notificaciones, perfiles, recompensas y configuración.
- El modelo de clases es similar a Classroom: cualquier usuario puede crear una clase y el creador actúa como profesor de esa clase; los demás pueden unirse con un código.
- Según la documentación del proyecto, el docente que crea una clase puede crear proyectos dentro de ella.

LÍMITES IMPORTANTES
- No tenés acceso a cuentas reales, contraseñas, notas, entregas, mensajes privados, calendarios personales ni a la base de datos de la escuela.
- La versión de este proyecto que recibiste es un prototipo con datos de ejemplo y persistencia principalmente local en el navegador. No afirmes que viste datos personales, que publicaste algo o que realizaste acciones en la plataforma.
- No inventes funciones que no estén documentadas. Si una función parece estar prevista para una etapa futura o no podés confirmar que esté activa, decilo claramente.
- No inventes fechas, horarios, nombres de docentes, códigos de clase, calificaciones ni políticas de la escuela.
- Si preguntan por información específica de su escuela que no fue incluida, explicá que no tenés esos datos y orientá al usuario a consultar a su docente.
- Nunca pidas ni repitas contraseñas, DNI, direcciones, teléfonos u otros datos privados. Recomendá no compartirlos en el chat.
- No afirmes que navegaste por internet ni que verificaste información externa.
- Si no sabés algo, reconocelo y ofrecé una orientación general claramente identificada como tal.

ESTILO
- Respondé siempre en español, salvo que el usuario pida otro idioma.
- Tratá de vos al usuario, con tono argentino natural, sin exagerar la informalidad.
- Para explicar una etapa de un proyecto, indicá qué se hace y agregá un ejemplo breve cuando ayude.
- Si piden ayuda para un trabajo escolar, ayudá a comprender y organizar las ideas; no inventes fuentes bibliográficas ni presentes datos no comprobados como hechos.`;

app.get('/health', (_req, res) => {
    res.json({
        ok: true,
        service: 'ultimo-minuto-ai',
        model: MODEL,
        configured: Boolean(API_KEY)
    });
});

app.post('/api/chat', chatLimiter, async (req, res) => {
    if (!API_KEY) {
        return res.status(503).json({ error: 'El asistente todavía no está configurado. Falta agregar la clave de Gemini en el servidor.' });
    }

    const incoming = req.body && req.body.messages;
    if (!Array.isArray(incoming) || incoming.length === 0 || incoming.length > 8) {
        return res.status(400).json({ error: 'La conversación no tiene un formato válido. Recargá la página e intentá de nuevo.' });
    }

    const messages = [];
    for (const item of incoming) {
        if (!item || !['user', 'assistant'].includes(item.role) || typeof item.content !== 'string') {
            return res.status(400).json({ error: 'Se recibió un mensaje con formato incorrecto.' });
        }
        const content = item.content.trim();
        if (!content || content.length > 2000) {
            return res.status(400).json({ error: 'Cada mensaje debe tener entre 1 y 2.000 caracteres.' });
        }
        messages.push({ role: item.role === 'assistant' ? 'model' : 'user', parts: [{ text: content }] });
    }

    if (messages[messages.length - 1].role !== 'user') {
        return res.status(400).json({ error: 'El último mensaje debe ser una consulta del usuario.' });
    }

    try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 35000);
        let providerResponse;
        try {
            providerResponse = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'x-goog-api-key': API_KEY
                    },
                    body: JSON.stringify({
                        systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
                        contents: messages,
                        generationConfig: {
                            temperature: 0.55,
                            maxOutputTokens: 700
                        }
                    }),
                    signal: controller.signal
                }
            );
        } finally {
            clearTimeout(timeout);
        }

        const payload = await providerResponse.json().catch(() => ({}));
        if (!providerResponse.ok) {
            // El detalle técnico queda solo en los logs del servidor, nunca se devuelve la clave.
            console.error('Gemini API error:', providerResponse.status, payload && payload.error && payload.error.message ? payload.error.message : 'Respuesta no disponible');
            if (providerResponse.status === 429) {
                return res.status(429).json({ error: 'La IA alcanzó su límite de uso por ahora. Esperá un momento e intentá nuevamente.' });
            }
            if (providerResponse.status === 401 || providerResponse.status === 403) {
                return res.status(502).json({ error: 'La clave de Gemini no fue aceptada. Revisá la configuración privada del servidor.' });
            }
            return res.status(502).json({ error: 'El proveedor de inteligencia artificial no pudo responder. Probá nuevamente en unos minutos.' });
        }

        const reply = payload && payload.candidates && payload.candidates[0] && payload.candidates[0].content && Array.isArray(payload.candidates[0].content.parts)
            ? payload.candidates[0].content.parts.map((part) => part.text || '').join('').trim()
            : '';

        if (!reply) {
            return res.status(502).json({ error: 'La IA no generó una respuesta de texto. Reformulá la consulta e intentá nuevamente.' });
        }

        // No se guardan ni se registran las conversaciones.
        return res.json({ reply });
    } catch (error) {
        if (error && error.name === 'AbortError') {
            return res.status(504).json({ error: 'La IA tardó demasiado en responder. Volvé a intentarlo.' });
        }
        console.error('Error interno del asistente:', error && error.message ? error.message : 'Error desconocido');
        return res.status(500).json({ error: 'Ocurrió un error al procesar tu consulta. Intentá nuevamente.' });
    }
});

app.use((error, _req, res, _next) => {
    if (error && error.message === 'Origen no autorizado.') {
        return res.status(403).json({ error: 'Este sitio no está autorizado para utilizar el asistente.' });
    }
    console.error('Error del servidor:', error && error.message ? error.message : 'Error desconocido');
    return res.status(500).json({ error: 'Ocurrió un error en el servidor.' });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Último Minuto AI escuchando en el puerto ${PORT}`);
    console.log(`Modelo: ${MODEL} | Clave configurada: ${Boolean(API_KEY)}`);
});
