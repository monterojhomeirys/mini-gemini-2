// CONFIGURACIÓN
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "AIzaSyAorFwvinFICM3d5PoU3l6f3_w2DvZ-yRk";
const MODEL = "gemini-1.5-flash";

const chatContainer = document.getElementById('chat-container');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// Función para mostrar mensajes
function appendMessage(role, text) {
    const msgDiv = document.createElement('div');
    msgDiv.style.margin = "10px";
    msgDiv.style.padding = "10px";
    msgDiv.style.borderRadius = "8px";
    msgDiv.style.color = "white";
    
    if (role === 'user') {
        msgDiv.style.background = "#0044ff";
        msgDiv.style.textAlign = "right";
    } else {
        msgDiv.style.background = "#333";
        msgDiv.style.border = "1px solid #00f2ff";
    }
    
    msgDiv.innerText = text;
    chatContainer.appendChild(msgDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Función que habla con Google
async function askGemini(prompt) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;
    
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
        })
    });

    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    return data.candidates[0].content.parts[0].text;
}

// FUNCIÓN DEL BOTÓN ENVIAR
async function handleSend() {
    const text = userInput.value.trim();
    if (!text) return;

    appendMessage('user', text);
    userInput.value = "";

    try {
        const response = await askGemini(text);
        appendMessage('ai', response);
    } catch (error) {
        console.error(error);
        appendMessage('ai', "ERROR: " + error.message);
    }
}

// ASIGNAR EL EVENTO AL BOTÓN
sendBtn.addEventListener('click', () => {
    console.log("Botón presionado"); // Esto saldrá en la consola F12
    handleSend();
});

// Enviar con Enter
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
});

console.log("Sistema de Jhomeirys cargado");