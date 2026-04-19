// CONFIGURACIÓN DE SEGURIDAD - Jhomeirys Montero
// El código intentará leer la clave de Vercel/Vite, si no, usará la que pusimos
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "AIzaSyAorFwvinFICM3d5PoU3l6f3_w2DvZ-yRk";

// Usamos v1beta y el nombre del modelo estable para evitar el error 404
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

// Referencias a los elementos del HTML
const chatContainer = document.getElementById('chat-container');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

/**
 * Función para enviar mensajes al chat
 */
async function handleSend() {
    const text = userInput.value.trim();
    
    // Si el cuadro está vacío, no hace nada
    if (!text) return;

    // 1. Mostrar mensaje del usuario
    appendMessage('user', text);
    userInput.value = ''; // Limpiar el campo

    // 2. Mostrar un mensaje de "Pensando..."
    const loadingId = "loading-" + Date.now();
    appendMessage('ai', "Procesando información...", loadingId);

    try {
        // 3. Llamar a la API de Google Gemini
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: text }]
                }]
            })
        });

        const data = await response.json();

        // 4. Quitar el mensaje de carga y poner la respuesta real
        const loadingElement = document.getElementById(loadingId);
        if (loadingElement) loadingElement.remove();

        if (data.error) {
            appendMessage('ai', "ERROR DE API: " + data.error.message);
        } else if (data.candidates && data.candidates[0].content) {
            const aiText = data.candidates[0].content.parts[0].text;
            appendMessage('ai', aiText);
        } else {
            appendMessage('ai', "Lo siento, no pude procesar esa respuesta.");
        }

    } catch (error) {
        console.error("Error completo:", error);
        const loadingElement = document.getElementById(loadingId);
        if (loadingElement) loadingElement.remove();
        appendMessage('ai', "Error de conexión. Revisa tu consola (F12).");
    }
}

/**
 * Función para crear burbujas de chat en la pantalla
 */
function appendMessage(role, text, id = null) {
    const msgDiv = document.createElement('div');
    if (id) msgDiv.id = id;
    
    msgDiv.style.margin = "10px 0";
    msgDiv.style.padding = "15px";
    msgDiv.style.borderRadius = "12px";
    msgDiv.style.maxWidth = "85%";
    msgDiv.style.wordWrap = "break-word";
    msgDiv.style.fontFamily = "sans-serif";
    msgDiv.style.lineHeight = "1.5";

    if (role === 'user') {
        msgDiv.style.backgroundColor = "#0044ff";
        msgDiv.style.color = "white";
        msgDiv.style.alignSelf = "flex-end";
        msgDiv.style.marginLeft = "auto";
        msgDiv.innerHTML = `<strong>Tú:</strong><br>${text}`;
    } else {
        msgDiv.style.backgroundColor = "#1e1e1e";
        msgDiv.style.color = "#00f2ff";
        msgDiv.style.border = "1px solid #00f2ff";
        msgDiv.style.alignSelf = "flex-start";
        msgDiv.innerHTML = `<strong>Mini Gemini:</strong><br>${text}`;
    }

    chatContainer.appendChild(msgDiv);
    
    // Auto-scroll hacia abajo
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// ASIGNAR EVENTOS (Asegura que el botón responda)
if (sendBtn) {
    sendBtn.addEventListener('click', handleSend);
}

if (userInput) {
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    });
}

console.log("Sistema de Jhomeirys Montero listo y conectado.");