// ================= CONFIG =================
const API_KEY = "AIzaSyAorFwvinFICM3d5PoU3l6f3_w2DvZ-yRk";
const MODEL = "gemini-1.5-flash";

// ================= ELEMENTOS =================
const chatContainer = document.getElementById('chat-container');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// ================= UI =================
function appendMessage(role, text) {
    const msg = document.createElement('div');
    msg.style.margin = "10px";
    msg.style.padding = "10px";
    msg.style.borderRadius = "8px";
    msg.style.color = "white";

    if (role === 'user') {
        msg.style.background = "#0044ff";
        msg.style.textAlign = "right";
    } else {
        msg.style.background = "#222";
        msg.style.border = "1px solid #00f2ff";
    }

    msg.innerText = text;
    chatContainer.appendChild(msg);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// ================= API GEMINI =================
async function askGemini(prompt) {

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

    try {
        const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        console.log("STATUS:", res.status);

        if (!res.ok) {
            const txt = await res.text();
            throw new Error("HTTP " + res.status + " → " + txt);
        }

        const data = await res.json();
        console.log("DATA:", data);

        return data?.candidates?.[0]?.content?.parts?.[0]?.text || "Sin respuesta";

    } catch (err) {
        console.error(err);
        return "ERROR: " + err.message;
    }
}

// ================= ENVIAR =================
async function handleSend() {
    const text = userInput.value.trim();
    if (!text) return;

    appendMessage("user", text);
    userInput.value = "";

    const reply = await askGemini(text);
    appendMessage("ai", reply);
}

// ================= EVENTOS =================
sendBtn.addEventListener("click", handleSend);

userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        handleSend();
    }
});