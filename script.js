// ====================== CYBER-GEN MASTER V15.2 ======================
// Desarrollado por: Jhomeirys Montero
// VERSIÓN CORREGIDA PARA VERCEL - API KEY DIRECTA

// ========== API KEY (COLOCADA DIRECTAMENTE PARA VERCEL) ==========
const API_KEY = "AIzaSyCpN8CDInGmjDiQMZ2ff5j2yXiQS8CGQ7U";

// Lista de modelos con fallback automático
const MODELS_LIST = [
    "gemini-1.5-flash",
    "gemini-2.0-flash", 
    "gemini-1.5-pro",
    "gemini-2.5-flash"
];

// Prompt de sistema profesional
const SYSTEM_PROMPT = `Eres CYBER-GEN MASTER V15.2, un asistente IA de nivel empresarial creado por Jhomeirys Montero.

REGLAS DE FORMATO (OBLIGATORIO):
1. Usa ## para títulos y ### para subtítulos.
2. Usa **negritas** para términos clave.
3. Usa \`código\` para números, porcentajes y valores.
4. Tonos: Profesional y técnico, usa emojis moderadamente.

CAPACIDADES ESPECIALES:
- Procesamiento de archivos Excel, CSV y PDF
- Generación de gráficos con Chart.js
- Análisis de datos avanzado

RESPONDE EN ESPAÑOL SIEMPRE.`;

// ========== ESTADO GLOBAL ==========
let chatHistory = [];
let currentModel = localStorage.getItem("selectedModel") || MODELS_LIST[0];
let isAudioEnabled = localStorage.getItem("audioEnabled") !== "false";
let uploadedFileData = null;
let currentChart = null;

// Elementos del DOM
const chatContainer = document.getElementById("chat-container");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const voiceBtn = document.getElementById("voice-btn");
const fileInput = document.getElementById("file-input");
const clearChatBtn = document.getElementById("clear-chat");
const toggleSidebarBtn = document.getElementById("toggle-sidebar");
const closeSidebarBtn = document.getElementById("close-sidebar");
const sidebar = document.getElementById("sidebar");
const modelSelector = document.getElementById("model-selector");
const currentModelName = document.getElementById("current-model-name");
const toggleAudioBtn = document.getElementById("toggle-audio");
const downloadSessionBtn = document.getElementById("download-session");
const fileStatus = document.getElementById("file-status");
const chartPanel = document.getElementById("chart-panel");
const closeChartBtn = document.getElementById("close-chart");

// ========== INICIALIZACIÓN ==========
function init() {
    console.log("🚀 Cyber-Gen Master iniciado");
    console.log("🔑 API Key cargada correctamente");
    
    if (!API_KEY || API_KEY === "") {
        console.error("❌ No hay API Key");
        mostrarErrorAPI();
    } else {
        console.log("✅ API Key configurada");
    }
    
    loadChatHistory();
    updateModelSelector();
    updateAudioButton();
    setupEventListeners();
    adjustTextareaHeight();
}

function mostrarErrorAPI() {
    const errorHtml = `
        <div class="welcome-screen" style="text-align: center; padding: 40px;">
            <div class="cyber-logo-anim">
                <i class="fas fa-exclamation-triangle" style="color: #ff0066;"></i>
            </div>
            <h1 style="color: #ff0066;">⚠️ Error de Configuración</h1>
            <p>No se pudo obtener la API Key de Gemini.</p>
        </div>
    `;
    if (chatContainer) chatContainer.innerHTML = errorHtml;
}

// Cargar historial desde localStorage
function loadChatHistory() {
    const saved = localStorage.getItem("cybergen_history");
    if (saved) {
        try {
            const history = JSON.parse(saved);
            if (Array.isArray(history) && history.length > 0) {
                chatHistory = history;
                renderChatMessages();
            }
        } catch(e) {}
    }
}

// Guardar historial
function saveChatHistory() {
    localStorage.setItem("cybergen_history", JSON.stringify(chatHistory.slice(-50)));
}

// Renderizar mensajes en el chat
function renderChatMessages() {
    if (!chatContainer) return;
    
    if (chatHistory.length === 0) {
        chatContainer.innerHTML = `
            <div class="welcome-screen">
                <div class="cyber-logo-anim">
                    <i class="fas fa-brain"></i>
                </div>
                <h1>Bienvenida, Jhomeirys Montero</h1>
                <p>Conexión neuronal establecida con Gemini AI</p>
                <p class="signature">⚡ Cyber-Gen Master v15.2 ⚡</p>
                <p style="font-size: 0.8rem; margin-top: 20px; color: #00ff41;">
                    ✅ Sistema listo para usar
                </p>
            </div>
        `;
        return;
    }
    
    chatContainer.innerHTML = chatHistory.map(msg => `
        <div class="message ${msg.role === 'user' ? 'user-message' : 'ai-message'}">
            ${msg.role === 'user' ? '<i class="fas fa-user"></i> ' : '<i class="fas fa-robot"></i> '}
            <div class="message-content">${msg.html || marked.parse(msg.text)}</div>
        </div>
    `).join('');
    
    chatContainer.scrollTop = chatContainer.scrollHeight;
    processChartsInMessages();
}

function processChartsInMessages() {
    const aiMessages = document.querySelectorAll('.ai-message .message-content');
    aiMessages.forEach((msg) => {
        const text = msg.innerText;
        const chartMatch = text.match(/\[CHART_DATA:({[\s\S]*?})\]/);
        if (chartMatch) {
            try {
                const chartConfig = JSON.parse(chartMatch[1]);
                showChart(chartConfig);
            } catch(e) {}
        }
    });
}

function showChart(config) {
    if (!chartPanel) return;
    chartPanel.classList.remove("d-none");
    const ctx = document.getElementById('myChart')?.getContext('2d');
    if (!ctx) return;
    if (currentChart) currentChart.destroy();
    
    currentChart = new Chart(ctx, {
        type: config.type || 'bar',
        data: {
            labels: config.labels || ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
            datasets: [{
                label: config.label || 'Datos',
                data: config.data || [12, 19, 3, 5, 2, 3],
                backgroundColor: 'rgba(0, 242, 255, 0.6)',
                borderColor: '#00f2ff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { labels: { color: '#e0e0e0' } }
            }
        }
    });
}

function updateModelSelector() {
    if (modelSelector) {
        modelSelector.value = currentModel;
    }
    if (currentModelName) {
        currentModelName.textContent = currentModel;
    }
}

function updateAudioButton() {
    if (toggleAudioBtn) {
        toggleAudioBtn.innerHTML = isAudioEnabled ? '<i class="fas fa-volume-up"></i>' : '<i class="fas fa-volume-mute"></i>';
        toggleAudioBtn.title = isAudioEnabled ? "Desactivar Voz" : "Activar Voz";
    }
}

function speak(text) {
    if (!isAudioEnabled) return;
    if (!text) return;
    
    let cleanText = text
        .replace(/\[CHART_DATA[\s\S]*?\]/g, 'Gráfico generado en pantalla.')
        .replace(/```[\s\S]*?```/g, 'Bloque de código omitido.')
        .replace(/[#*`_]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    
    if (!cleanText) return;
    
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'es-ES';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
}

function adjustTextareaHeight() {
    if (userInput) {
        userInput.style.height = 'auto';
        userInput.style.height = Math.min(userInput.scrollHeight, 120) + 'px';
    }
}

// ========== FUNCIÓN PRINCIPAL CORREGIDA ==========
async function sendMessageToGemini(userMessage, fileData = null) {
    // Agregar mensaje del usuario
    const userMsgHtml = marked.parse(userMessage);
    chatHistory.push({ role: 'user', text: userMessage, html: userMsgHtml });
    renderChatMessages();
    saveChatHistory();
    
    // Mostrar indicador de escritura
    const typingIndicator = document.createElement('div');
    typingIndicator.className = 'message ai-message';
    typingIndicator.innerHTML = '<i class="fas fa-robot"></i> <span class="typing">Pensando<span>.</span><span>.</span><span>.</span></span>';
    chatContainer.appendChild(typingIndicator);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    
    try {
        const contents = [];
        const recentHistory = chatHistory.slice(-10);
        for (const msg of recentHistory) {
            if (msg.role === 'user') {
                contents.push({ role: "user", parts: [{ text: msg.text }] });
            } else if (msg.role === 'assistant') {
                contents.push({ role: "model", parts: [{ text: msg.text }] });
            }
        }
        
        let promptText = userMessage;
        if (fileData) {
            promptText = `[ARCHIVO ADJUNTO: ${fileData.name}]\nContenido del archivo:\n${fileData.content}\n\nPregunta del usuario: ${userMessage}`;
        }
        
        contents.push({ role: "user", parts: [{ text: promptText }] });
        
        let response = null;
        
        // Intentar con cada modelo hasta que uno funcione
        for (let i = 0; i < MODELS_LIST.length; i++) {
            try {
                const model = MODELS_LIST[i];
                const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;
                
                console.log(`🔄 Intentando con modelo: ${model}`);
                
                const requestBody = {
                    contents: contents,
                    systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
                    generationConfig: {
                        temperature: 0.7,
                        maxOutputTokens: 2048
                    }
                };
                
                const res = await fetch(apiUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(requestBody)
                });
                
                if (res.ok) {
                    const data = await res.json();
                    if (data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
                        response = data.candidates[0].content.parts[0].text;
                        console.log(`✅ Éxito con modelo: ${model}`);
                        break;
                    }
                } else {
                    const errorText = await res.text();
                    console.warn(`❌ Modelo ${model} falló: ${res.status}`);
                }
            } catch (err) {
                console.warn(`❌ Error con modelo ${MODELS_LIST[i]}:`, err.message);
            }
        }
        
        if (!response) {
            throw new Error("No se pudo obtener respuesta de Gemini");
        }
        
        typingIndicator.remove();
        
        const responseHtml = marked.parse(response);
        chatHistory.push({ role: 'assistant', text: response, html: responseHtml });
        renderChatMessages();
        saveChatHistory();
        speak(response);
        
        const chartMatch = response.match(/\[CHART_DATA:({[\s\S]*?})\]/);
        if (chartMatch) {
            try {
                const chartConfig = JSON.parse(chartMatch[1]);
                showChart(chartConfig);
            } catch(e) {}
        }
        
    } catch (error) {
        console.error("Error:", error);
        typingIndicator.remove();
        
        const errorHtml = marked.parse(`## ❌ Error de conexión\nNo se pudo conectar con la API de Gemini. Por favor, intenta de nuevo más tarde.\n\n**Detalle técnico:** ${error.message}`);
        chatHistory.push({ role: 'assistant', text: error.message, html: errorHtml });
        renderChatMessages();
        saveChatHistory();
    }
}

async function processFile(file) {
    const fileExt = file.name.split('.').pop().toLowerCase();
    
    if (fileExt === 'xlsx' || fileExt === 'xls') {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = new Uint8Array(e.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });
                    const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
                    const jsonData = XLSX.utils.sheet_to_json(firstSheet);
                    resolve({
                        name: file.name,
                        type: 'excel',
                        content: JSON.stringify(jsonData, null, 2),
                        preview: jsonData.slice(0, 10)
                    });
                } catch (err) {
                    reject(err);
                }
            };
            reader.onerror = reject;
            reader.readAsArrayBuffer(file);
        });
    } else if (fileExt === 'pdf') {
        return {
            name: file.name,
            type: 'pdf',
            content: `[Archivo PDF: ${file.name} - Documento para análisis]`,
            preview: null
        };
    } else if (fileExt === 'csv') {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const text = e.target.result;
                    resolve({
                        name: file.name,
                        type: 'csv',
                        content: text,
                        preview: text.split('\n').slice(0, 20).join('\n')
                    });
                } catch (err) {
                    reject(err);
                }
            };
            reader.onerror = reject;
            reader.readAsText(file);
        });
    } else {
        return null;
    }
}

// ========== EVENT LISTENERS ==========
function setupEventListeners() {
    if (sendBtn) {
        sendBtn.addEventListener('click', () => {
            const message = userInput.value.trim();
            if (message) {
                sendMessageToGemini(message, uploadedFileData);
                userInput.value = '';
                uploadedFileData = null;
                if (fileStatus) fileStatus.innerHTML = '';
                adjustTextareaHeight();
            }
        });
    }
    
    if (userInput) {
        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                const message = userInput.value.trim();
                if (message) {
                    sendMessageToGemini(message, uploadedFileData);
                    userInput.value = '';
                    uploadedFileData = null;
                    if (fileStatus) fileStatus.innerHTML = '';
                    adjustTextareaHeight();
                }
            }
        });
        userInput.addEventListener('input', adjustTextareaHeight);
    }
    
    if (voiceBtn) {
        voiceBtn.addEventListener('click', () => {
            if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
                const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
                const recognition = new SpeechRecognition();
                recognition.lang = 'es-ES';
                recognition.continuous = false;
                recognition.interimResults = false;
                
                voiceBtn.style.color = '#00ff41';
                recognition.start();
                
                recognition.onresult = (event) => {
                    const transcript = event.results[0][0].transcript;
                    userInput.value = transcript;
                    adjustTextareaHeight();
                    voiceBtn.style.color = '';
                };
                recognition.onerror = () => { voiceBtn.style.color = ''; };
                recognition.onend = () => { voiceBtn.style.color = ''; };
            } else {
                alert("Tu navegador no soporta reconocimiento de voz");
            }
        });
    }
    
    if (fileInput) {
        fileInput.addEventListener('change', async (e) => {
            const file = e.target.files[0];
            if (file) {
                fileStatus.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Procesando ${file.name}...`;
                try {
                    const processed = await processFile(file);
                    if (processed) {
                        uploadedFileData = processed;
                        fileStatus.innerHTML = `<i class="fas fa-check-circle"></i> Archivo cargado: ${file.name}`;
                    } else {
                        fileStatus.innerHTML = `<i class="fas fa-exclamation-triangle"></i> Tipo de archivo no soportado`;
                    }
                } catch (err) {
                    fileStatus.innerHTML = `<i class="fas fa-times-circle"></i> Error al procesar archivo`;
                }
            }
            fileInput.value = '';
        });
    }
    
    if (clearChatBtn) {
        clearChatBtn.addEventListener('click', () => {
            if (confirm('¿Limpiar todo el historial de conversación?')) {
                chatHistory = [];
                saveChatHistory();
                renderChatMessages();
                uploadedFileData = null;
                if (fileStatus) fileStatus.innerHTML = '';
            }
        });
    }
    
    if (toggleSidebarBtn) {
        toggleSidebarBtn.addEventListener('click', () => sidebar.classList.toggle('collapsed'));
    }
    
    if (closeSidebarBtn) {
        closeSidebarBtn.addEventListener('click', () => sidebar.classList.add('collapsed'));
    }
    
    if (modelSelector) {
        modelSelector.addEventListener('change', (e) => {
            currentModel = e.target.value;
            localStorage.setItem("selectedModel", currentModel);
            updateModelSelector();
        });
    }
    
    if (toggleAudioBtn) {
        toggleAudioBtn.addEventListener('click', () => {
            isAudioEnabled = !isAudioEnabled;
            localStorage.setItem("audioEnabled", isAudioEnabled);
            updateAudioButton();
            if (!isAudioEnabled) window.speechSynthesis.cancel();
        });
    }
    
    if (downloadSessionBtn) {
        downloadSessionBtn.addEventListener('click', () => {
            const sessionData = JSON.stringify(chatHistory, null, 2);
            const blob = new Blob([sessionData], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `cyber-gen-session-${new Date().toISOString().slice(0,19)}.json`;
            a.click();
            URL.revokeObjectURL(url);
        });
    }
    
    if (closeChartBtn) {
        closeChartBtn.addEventListener('click', () => {
            chartPanel.classList.add('d-none');
            if (currentChart) {
                currentChart.destroy();
                currentChart = null;
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', init);