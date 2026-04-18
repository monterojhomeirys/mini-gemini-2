// ================= CONFIGURACIÓN =================
const API_KEY = import.meta.env?.VITE_GEMINI_API_KEY || "AIzaSyAorFwvinFICM3d5PoU3l6f3_w2DvZ-yRk";
const MODEL = "gemini-1.5-flash-latest";

// ================= ELEMENTOS =================
const chatContainer = document.getElementById('chat-container');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// ================= UI MENSAJES =================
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
        msgDiv.style.background = "#222";
        msgDiv.style.border = "1px solid #00f2ff";
    }
    
    msgDiv.innerText = text;
    chatContainer.appendChild(msgDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// ================= API GEMINI (FIX GITHUB) =================
async function askGemini(prompt) {

    // Detecta si estás en GitHub Pages
    const isGitHub = location.hostname.includes("github.io");

    // Proxy solo para GitHub
    const proxy = isGitHub ? "https://corsproxy.io/?" : "";

    const urlReal = `https://generativelanguage.googleapis.com/v1/models/${MODEL}:generateContent?key=${API_KEY}`;
    const url = proxy + encodeURIComponent(urlReal);

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [{ text: prompt }]
                    }
                ]
            })
        });

        console.log("STATUS:", response.status);

        if (!response.ok) {
            const text = await response.text();
            throw new Error("HTTP " + response.status + " → " + text);
        }

        const data = await response.json();
        console.log("DATA:", data);

        return data?.candidates?.[0]?.content?.parts?.[0]?.text || "Sin respuesta";

    } catch (error) {
        console.error(error);
        return "ERROR: " + error.message;
    }
}

// ================= ENVÍO =================
async function handleSend() {
    const text = userInput.value.trim();
    if (!text) return;

    appendMessage('user', text);
    userInput.value = "";

    const response = await askGemini(text);
    appendMessage('ai', response);
}

// ================= EVENTOS =================
sendBtn.addEventListener('click', () => {
    console.log("Botón presionado");
    handleSend();
});

// ENTER también envía
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        handleSend();
    }
});

console.log("Sistema de Jhomeirys Montero cargado correctamente");