/* =========================================================
   ASISTENTE IA · Frontend
   La clave de Gemini nunca se envía ni se guarda en el navegador.
   ========================================================= */
(function () {
    'use strict';

    if (document.getElementById('um-ai-widget')) return;

    const config = window.UM_AI_CONFIG || {};
    const endpoint = typeof config.endpoint === 'string' ? config.endpoint.trim() : '';
    const isConfigured = endpoint.startsWith('https://') &&
        !endpoint.includes('TU-SERVICIO') && endpoint.endsWith('/api/chat');

    const icons = {
        spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1.1 2.1L22 17l-1.9.9L19 20l-1.1-2.1L16 17l1.9-.9L19 14Z"/></svg>',
        close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m18 6-12 12M6 6l12 12"/></svg>',
        send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>'
    };

    const wrapper = document.createElement('div');
    wrapper.id = 'um-ai-widget';
    wrapper.innerHTML = `
        <button class="um-ai-launcher" id="um-ai-launcher" type="button" aria-label="Abrir asistente de inteligencia artificial" aria-expanded="false" aria-controls="um-ai-panel">
            ${icons.spark}<span class="um-ai-launcher-label">Asistente IA</span><span class="um-ai-launcher-dot" aria-hidden="true"></span>
        </button>
        <section class="um-ai-panel" id="um-ai-panel" role="dialog" aria-label="Asistente de Último Minuto" aria-modal="false" aria-hidden="true">
            <header class="um-ai-header">
                <div class="um-ai-avatar">${icons.spark}</div>
                <div class="um-ai-heading">
                    <p class="um-ai-title">Asistente de Último Minuto</p>
                    <div class="um-ai-subtitle"><span class="um-ai-status-dot"></span><span id="um-ai-status">${isConfigured ? 'Asistente disponible' : 'Pendiente de conexión'}</span></div>
                </div>
                <button class="um-ai-close" id="um-ai-close" type="button" aria-label="Cerrar asistente">${icons.close}</button>
            </header>
            <div class="um-ai-notice">No compartas contraseñas, datos personales ni información privada de otros estudiantes.</div>
            <div class="um-ai-messages" id="um-ai-messages" role="log" aria-live="polite" aria-relevant="additions text">
                <div class="um-ai-message-row is-assistant">
                    <div class="um-ai-message-icon">${icons.spark}</div>
                    <div class="um-ai-bubble">¡Hola! Soy el asistente de Último Minuto. Puedo explicarte cómo usar la plataforma, ayudarte a organizar un proyecto escolar y orientarte con sus cinco etapas. ¿Qué necesitás?</div>
                </div>
                <div class="um-ai-suggestions" id="um-ai-suggestions">
                    <button class="um-ai-suggestion" type="button">¿Cuáles son las cinco etapas?</button>
                    <button class="um-ai-suggestion" type="button">¿Cómo empiezo un proyecto?</button>
                    <button class="um-ai-suggestion" type="button">¿Cómo me uno a una clase?</button>
                </div>
            </div>
            <div class="um-ai-composer-wrap">
                <form class="um-ai-composer" id="um-ai-form">
                    <textarea class="um-ai-input" id="um-ai-input" rows="1" maxlength="2000" placeholder="Escribí tu consulta..." aria-label="Escribí tu consulta"></textarea>
                    <button class="um-ai-send" id="um-ai-send" type="submit" aria-label="Enviar mensaje">${icons.send}</button>
                </form>
                <p class="um-ai-footnote">Las respuestas pueden contener errores. Verificá la información importante.</p>
            </div>
        </section>`;
    document.body.appendChild(wrapper);

    const launcher = wrapper.querySelector('#um-ai-launcher');
    const panel = wrapper.querySelector('#um-ai-panel');
    const closeButton = wrapper.querySelector('#um-ai-close');
    const messagesBox = wrapper.querySelector('#um-ai-messages');
    const form = wrapper.querySelector('#um-ai-form');
    const input = wrapper.querySelector('#um-ai-input');
    const sendButton = wrapper.querySelector('#um-ai-send');
    const status = wrapper.querySelector('#um-ai-status');
    const suggestions = wrapper.querySelector('#um-ai-suggestions');

    let history = [];
    let isSending = false;

    function openPanel() {
        panel.classList.add('is-open');
        panel.setAttribute('aria-hidden', 'false');
        launcher.setAttribute('aria-expanded', 'true');
        window.setTimeout(() => input.focus(), 100);
    }

    function closePanel() {
        panel.classList.remove('is-open');
        panel.setAttribute('aria-hidden', 'true');
        launcher.setAttribute('aria-expanded', 'false');
        launcher.focus();
    }

    function addMessage(role, text, extraClass) {
        const row = document.createElement('div');
        row.className = `um-ai-message-row ${role === 'user' ? 'is-user' : 'is-assistant'}`;
        if (role !== 'user') {
            const icon = document.createElement('div');
            icon.className = 'um-ai-message-icon';
            icon.innerHTML = icons.spark;
            row.appendChild(icon);
        }
        const bubble = document.createElement('div');
        bubble.className = 'um-ai-bubble' + (extraClass ? ' ' + extraClass : '');
        bubble.textContent = text;
        row.appendChild(bubble);
        messagesBox.appendChild(row);
        messagesBox.scrollTop = messagesBox.scrollHeight;
        return row;
    }

    function showTyping() {
        const row = document.createElement('div');
        row.className = 'um-ai-message-row is-assistant';
        row.id = 'um-ai-typing';
        const icon = document.createElement('div');
        icon.className = 'um-ai-message-icon';
        icon.innerHTML = icons.spark;
        const bubble = document.createElement('div');
        bubble.className = 'um-ai-bubble um-ai-typing';
        bubble.innerHTML = '<span></span><span></span><span></span>';
        row.append(icon, bubble);
        messagesBox.appendChild(row);
        messagesBox.scrollTop = messagesBox.scrollHeight;
    }

    function removeTyping() {
        const typing = wrapper.querySelector('#um-ai-typing');
        if (typing) typing.remove();
    }

    function setBusy(busy) {
        isSending = busy;
        sendButton.disabled = busy;
        input.disabled = busy;
        status.textContent = busy ? 'Preparando respuesta…' : (isConfigured ? 'Asistente disponible' : 'Pendiente de conexión');
    }

    async function sendMessage(rawText) {
        const message = String(rawText || '').trim();
        if (!message || isSending) return;
        if (message.length > 2000) {
            addMessage('assistant', 'Tu consulta es demasiado larga. Resumila en menos de 2.000 caracteres.');
            return;
        }

        if (suggestions) suggestions.remove();
        addMessage('user', message);
        input.value = '';
        input.style.height = '37px';

        if (!isConfigured) {
            addMessage('assistant', 'El chat ya está agregado a la página, pero todavía falta conectarlo al servidor de inteligencia artificial. Para activarlo hay que publicar el backend y configurar su URL en assets/js/ai-config.js. La clave de Gemini debe quedar únicamente en el servidor, nunca en GitHub Pages.');
            return;
        }

        history.push({ role: 'user', content: message });
        // Conserva pares completos user/assistant y evita iniciar el historial
        // con un mensaje del modelo al superar el máximo de ocho mensajes.
        if (history.length > 8) history.splice(0, 2);
        setBusy(true);
        showTyping();

        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 45000);

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: history }),
                signal: controller.signal
            });
            const data = await response.json().catch(() => ({}));
            removeTyping();

            if (!response.ok) {
                const errorMessage = data && data.error ? data.error : 'No se pudo obtener una respuesta.';
                throw new Error(errorMessage);
            }
            if (!data.reply || typeof data.reply !== 'string') {
                throw new Error('El servidor respondió, pero no envió un mensaje válido.');
            }

            history.push({ role: 'assistant', content: data.reply });
            history = history.slice(-8);
            addMessage('assistant', data.reply);
        } catch (error) {
            // No dejamos consultas sin respuesta dentro del historial enviado a Gemini.
            if (history.length && history[history.length - 1].role === 'user') history.pop();
            removeTyping();
            let messageText = 'No pude conectarme con el asistente. Revisá tu conexión e intentá nuevamente.';
            if (error && error.name === 'AbortError') messageText = 'La respuesta tardó demasiado. Volvé a intentarlo.';
            else if (error && error.message) messageText = error.message;
            addMessage('assistant', messageText, 'um-ai-error');
        } finally {
            window.clearTimeout(timeoutId);
            setBusy(false);
            input.disabled = false;
            input.focus();
        }
    }

    launcher.addEventListener('click', () => {
        if (panel.classList.contains('is-open')) closePanel();
        else openPanel();
    });
    closeButton.addEventListener('click', closePanel);
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        sendMessage(input.value);
    });
    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            form.requestSubmit();
        }
    });
    input.addEventListener('input', () => {
        input.style.height = '37px';
        input.style.height = Math.min(input.scrollHeight, 100) + 'px';
    });
    suggestions.addEventListener('click', (event) => {
        const button = event.target.closest('button.um-ai-suggestion');
        if (button) sendMessage(button.textContent);
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && panel.classList.contains('is-open')) closePanel();
    });
})();
