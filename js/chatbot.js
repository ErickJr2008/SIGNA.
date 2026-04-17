/* ============================================================
   SIGNA - Advanced Chatbot Module
   Asistente inteligente con IA, búsqueda externa y contexto
   ============================================================ */

// ============================================================
// 1. UTILIDADES - Normalización y Procesamiento de Texto
// ============================================================
class TextNormalizer {
    /**
     * Normaliza texto eliminando tildes, mayúsculas y signos especiales
     */
    static normalize(text) {
        if (!text) return '';
        
        return text
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '') // Eliminar tildes
            .replace(/[^\w\s]/g, '') // Eliminar signos especiales
            .trim()
            .replace(/\s+/g, ' '); // Normalizar espacios
    }
    
    /**
     * Tokeniza el texto en palabras
     */
    static tokenize(text) {
        return this.normalize(text).split(/\s+/).filter(word => word.length > 0);
    }
    
    /**
     * Calcular similitud entre dos strings (índice de Jaccard)
     */
    static similarity(text1, text2) {
        const tokens1 = new Set(this.tokenize(text1));
        const tokens2 = new Set(this.tokenize(text2));
        
        const intersection = new Set([...tokens1].filter(x => tokens2.has(x)));
        const union = new Set([...tokens1, ...tokens2]);
        
        return intersection.size / union.size;
    }
    
    /**
     * Encuentra la mejor coincidencia en un array de opciones
     */
    static findBestMatch(input, options, threshold = 0.3) {
        let bestMatch = null;
        let bestScore = threshold;
        
        for (const option of options) {
            const score = this.similarity(input, option);
            if (score > bestScore) {
                bestScore = score;
                bestMatch = option;
            }
        }
        
        return bestMatch;
    }
}

// ============================================================
// 2. ANALIZADOR DE INTENCIÓN - Detección Semántica
// ============================================================
class IntentionAnalyzer {
    static INTENTS = {
        // Saludos
        GREETING: {
            keywords: ['hola', 'hi', 'hey', 'buenos dias', 'buenas tardes', 'buenas noches', 'que tal'],
            priority: 10
        },
        
        // Información sobre SIGNA
        ABOUT_SIGNA: {
            keywords: ['que es signa', 'cual es signa', 'informacion signa', 'signa es', 'signa significa', 'definicion signa'],
            priority: 9
        },
        
        // Objetivo y propósito de SIGNA
        SIGNA_PURPOSE: {
            keywords: ['para que signa', 'objetivo signa', 'proposito signa', 'que hace signa', 'que ofrece signa'],
            priority: 9
        },
        
        // Juegos
        GAMES: {
            keywords: ['juegos', 'jugar', 'quiero jugar', 'juego', 'cuales son los juegos', 'como se juega', 'juegos educativos'],
            priority: 8
        },
        
        // Accesibilidad
        ACCESSIBILITY: {
            keywords: ['accesibilidad', 'accesible', 'contraste', 'tamaño texto', 'modo oscuro', 'lector', 'discapacidad', 'acceso'],
            priority: 8
        },
        
        // Navegación
        NAVIGATION: {
            keywords: ['navegacion', 'navegar', 'donde', 'como llego', 'como acceder', 'encontrar', 'buscar', 'secciones'],
            priority: 7
        },
        
        // Contacto
        CONTACT: {
            keywords: ['contacto', 'contactar', 'empresa', 'equipo', 'correo', 'email', 'telefono', 'soporte'],
            priority: 7
        },
        
        // Ayuda general
        HELP: {
            keywords: ['ayuda', 'help', 'necesito ayuda', 'no entiendo', 'como', 'explica', 'como funciona'],
            priority: 6
        },
        
        // Despedida
        GOODBYE: {
            keywords: ['adios', 'bye', 'chao', 'hasta luego', 'nos vemos', 'hasta pronto', 'me voy'],
            priority: 9
        },
        
        // Agradecimiento
        THANKS: {
            keywords: ['gracias', 'thank you', 'thanks', 'muchas gracias', 'te amo', 'eres la mejor'],
            priority: 7
        },
        
        // Tecnologías
        TECHNOLOGIES: {
            keywords: ['tecnologia', 'tecnologias', 'que tecnologias', 'stack', 'herramientas', 'programado'],
            priority: 6
        }
    };
    
    /**
     * Analiza la intención del usuario
     */
    static analyzeIntent(userInput) {
        const normalized = TextNormalizer.normalize(userInput);
        const tokens = TextNormalizer.tokenize(userInput);
        
        let bestIntent = null;
        let bestScore = 0;
        
        for (const [intentName, intentData] of Object.entries(this.INTENTS)) {
            const keywordMatch = intentData.keywords.find(keyword => 
                normalized.includes(TextNormalizer.normalize(keyword))
            );
            
            if (keywordMatch) {
                const score = (keywordMatch.length / normalized.length) * intentData.priority;
                
                if (score > bestScore) {
                    bestScore = score;
                    bestIntent = intentName;
                }
            }
        }
        
        return {
            intent: bestIntent,
            confidence: bestScore,
            normalized: normalized,
            tokens: tokens
        };
    }
}

// ============================================================
// 3. BASE DE CONOCIMIENTOS - Knowledge Base
// ============================================================
class KnowledgeBase {
    static BASE = {
        // Información sobre SIGNA
        about: {
            primary: 'SIGNA es un Sistema Integral de Gestión, Navegación y Asistencia. Es una plataforma web educativa, inclusiva e interactiva diseñada para eliminar barreras digitales y facilitar el aprendizaje de todas las personas, incluyendo aquellas con discapacidades.',
            features: [
                '🎮 Juegos educativos interactivos',
                '💬 Chatbot inteligente disponible 24/7',
                '♿ Accesibilidad avanzada y herramientas de apoyo',
                '🧭 Navegación inclusiva y accesible',
                '✨ Interfaz moderna y responsive',
                '🌙 Modo oscuro y ajustes visuales',
                '⌨️ Navegación completa por teclado'
            ]
        },
        
        // Propósito de SIGNA
        purpose: {
            primary: 'SIGNA tiene como objetivo principal eliminar barreras digitales y facilitar el aprendizaje mediante una plataforma inclusiva que combine tecnología, educación y accesibilidad.',
            goals: [
                'Proporcionar acceso igualitario a herramientas educativas',
                'Eliminar obstáculos tecnológicos para personas con discapacidad',
                'Combinar entretenimiento con aprendizaje significativo',
                'Crear una comunidad digital inclusiva',
                'Promover la autonomía y empoderamiento digital'
            ]
        },
        
        // Juegos disponibles
        games: {
            primary: 'SIGNA ofrece 5 juegos educativos e interactivos diseñados para todos los niveles:',
            list: [
                '🧠 Memoria: Encuentra pares y desarrolla tu memoria visual',
                '🧩 Lógica: Resuelve secuencias y desafíos matemáticos',
                '👀 Atención Visual: Identifica diferencias en imágenes',
                '⚡ Reflejos: Mide tu velocidad de reacción',
                '📚 Quiz Educativo: Aprende mientras juegas'
            ],
            accessibility: 'Todos los juegos cuentan con opciones de accesibilidad'
        },
        
        // Accesibilidad
        accessibility: {
            primary: 'SIGNA incluye un panel flotante de accesibilidad con herramientas avanzadas:',
            features: [
                '🔤 Ajuste dinámico de tamaño de texto (80% - 200%)',
                '🌙 Modo oscuro para reducir fatiga visual',
                '🎨 Alto contraste para mejor legibilidad',
                '📖 Lector de texto integrado',
                '⌨️ Navegación completa por teclado sin mouse',
                '🎯 Amplificador de cursor',
                '🔊 Sonidos guía para usuarios con discapacidad visual'
            ],
            location: 'El panel de accesibilidad se encuentra en la esquina inferior izquierda'
        },
        
        // Navegación
        navigation: {
            primary: 'La plataforma está organizada en 6 secciones principales:',
            sections: [
                '🏠 Inicio: Landing principal con introducción',
                '❓ ¿Qué es?: Información detallada sobre SIGNA',
                '⚙️ Servicios: Características y funcionalidades',
                '🎮 Juegos: Acceso a todos los juegos interactivos',
                '♿ Accesibilidad: Panel de herramientas de acceso',
                '📞 Contacto: Formulario para comunicarte con el equipo'
            ],
            shortcuts: 'Puedes usar atajos de teclado: Alt + H (Inicio), Alt + J (Juegos), Alt + A (Accesibilidad)'
        },
        
        // Contacto
        contact: {
            primary: 'Hay varias formas de contactarnos:',
            methods: [
                '📧 Usar el formulario de contacto en la sección "Contacto"',
                '💬 Escribir en este chatbot para consultas inmediatas',
                '📱 El equipo responde consultas en máximo 24 horas',
                '🆘 Para emergencias, usa el formulario de contacto urgente'
            ]
        },
        
        // Tecnologías
        technologies: {
            primary: 'SIGNA está construida con tecnologías modernas y accesibles:',
            stack: [
                'HTML5: Estructura semántica y accesible',
                'CSS3: Diseño responsivo y animaciones',
                'JavaScript Vanilla: Sin dependencias externas',
                'Web APIs: LocalStorage, Fetch, SpeechSynthesis',
                'ARIA: Accesibilidad web completa',
                'Metadata: SEO optimizado'
            ],
            principios: '100% web estática, sin backend obligatorio, funciona directamente en el navegador'
        }
    };
    
    /**
     * Obtiene respuesta de la base de conocimientos
     */
    static getResponse(intent) {
        const responses = {
            GREETING: this.getGreeting(),
            ABOUT_SIGNA: this.getAboutSIGNA(),
            SIGNA_PURPOSE: this.getPurpose(),
            GAMES: this.getGames(),
            ACCESSIBILITY: this.getAccessibility(),
            NAVIGATION: this.getNavigation(),
            CONTACT: this.getContact(),
            HELP: this.getHelp(),
            TECHNOLOGIES: this.getTechnologies(),
            GOODBYE: this.getGoodbye(),
            THANKS: this.getThanks()
        };
        
        return responses[intent] || null;
    }
    
    static getGreeting() {
        const greetings = [
            '👋 ¡Hola! Soy el asistente inteligente de SIGNA. ¿Cómo puedo ayudarte en tu experiencia?',
            '¡Bienvenido! Estoy aquí para resolver tus dudas sobre SIGNA, juegos, accesibilidad y más.',
            '👋 ¡Hola! Encantado de verte. ¿Qué te interesa aprender sobre SIGNA?'
        ];
        return this.randomChoice(greetings);
    }
    
    static getAboutSIGNA() {
        return `${this.BASE.about.primary}\n\n📋 Entre nuestras características principales:\n${this.BASE.about.features.join('\n')}`;
    }
    
    static getPurpose() {
        return `${this.BASE.purpose.primary}\n\n🎯 Nuestros objetivos:\n${this.BASE.purpose.goals.map(g => `✓ ${g}`).join('\n')}`;
    }
    
    static getGames() {
        return `${this.BASE.games.primary}\n\n${this.BASE.games.list.join('\n')}\n\n🎮 ${this.BASE.games.accessibility}`;
    }
    
    static getAccessibility() {
        return `${this.BASE.accessibility.primary}\n\n${this.BASE.accessibility.features.join('\n')}\n\n📍 ${this.BASE.accessibility.location}`;
    }
    
    static getNavigation() {
        return `${this.BASE.navigation.primary}\n\n${this.BASE.navigation.sections.join('\n')}\n\n⌨️ ${this.BASE.navigation.shortcuts}`;
    }
    
    static getContact() {
        return `${this.BASE.contact.primary}\n\n${this.BASE.contact.methods.join('\n')}`;
    }
    
    static getHelp() {
        const help = [
            '🆘 Estoy aquí para ayudarte. Puedo responder preguntas sobre:\n• ¿Qué es SIGNA?\n• Objetivos y propósito\n• Cómo usar los juegos\n• Funciones de accesibilidad\n• Navegación de la plataforma\n• Contacto y soporte',
            '📚 ¿No encuentras lo que buscas? Puedo ayudarte con:\n• Información sobre SIGNA\n• Búsqueda en internet (para temas externos)\n• Guía de características\n• Soporte técnico'
        ];
        return this.randomChoice(help);
    }
    
    static getTechnologies() {
        return `${this.BASE.technologies.primary}\n\n${this.BASE.technologies.stack.join('\n')}\n\n💡 ${this.BASE.technologies.principios}`;
    }
    
    static getGoodbye() {
        const goodbyes = [
            '👋 ¡Hasta luego! Espero haber sido útil. Vuelve cuando me necesites. ¡Disfruta SIGNA!',
            '¡Gracias por visitarme! Que tengas una excelente experiencia en SIGNA. 😊',
            '¡Nos vemos! Que disfrutes explorando la plataforma. Cualquier duda, aquí estoy. 🚀'
        ];
        return this.randomChoice(goodbyes);
    }
    
    static getThanks() {
        const thanks = [
            '¡De nada! Es un placer ayudarte. ¿Hay algo más que desees saber?',
            '¡Para eso estoy! ¿Tienes otra pregunta o necesitas más información?',
            '¡Me encanta poder ayudarte! ¿Hay algo más en lo que pueda asistirte?'
        ];
        return this.randomChoice(thanks);
    }
    
    static randomChoice(array) {
        return array[Math.floor(Math.random() * array.length)];
    }
}

// ============================================================
// 4. GESTOR DE CONTEXTO - Conversation Context
// ============================================================
class ConversationContext {
    constructor(maxMessages = 20) {
        this.messages = [];
        this.maxMessages = maxMessages;
        this.createdAt = new Date();
    }
    
    /**
     * Añade un mensaje al contexto
     */
    addMessage(text, sender, intent = null) {
        const message = {
            text,
            sender,
            intent,
            timestamp: new Date(),
            normalized: TextNormalizer.normalize(text)
        };
        
        this.messages.push(message);
        
        // Mantener solo los últimos N mensajes
        if (this.messages.length > this.maxMessages) {
            this.messages = this.messages.slice(-this.maxMessages);
        }
        
        return message;
    }
    
    /**
     * Obtiene el contexto reciente (últimos mensajes)
     */
    getRecentContext(count = 5) {
        return this.messages.slice(-count);
    }
    
    /**
     * Obtiene el último mensaje del usuario
     */
    getLastUserMessage() {
        for (let i = this.messages.length - 1; i >= 0; i--) {
            if (this.messages[i].sender === 'user') {
                return this.messages[i];
            }
        }
        return null;
    }
    
    /**
     * Detecta si es una pregunta de seguimiento
     */
    isFollowUp(intent) {
        const lastUserMsg = this.getLastUserMessage();
        if (!lastUserMsg) return false;
        
        // Preguntas de seguimiento comunes
        const followUpPatterns = ['mas', 'mas informacion', 'puedes explicar', 'cual es', 'como funciona'];
        const normalized = TextNormalizer.normalize;
        
        return followUpPatterns.some(pattern => 
            normalized.includes(pattern)
        );
    }
    
    /**
     * Limpia el contexto (nueva sesión)
     */
    clear() {
        this.messages = [];
        this.createdAt = new Date();
    }
    
    /**
     * Obtiene estadísticas de la conversación
     */
    getStats() {
        return {
            totalMessages: this.messages.length,
            userMessages: this.messages.filter(m => m.sender === 'user').length,
            botMessages: this.messages.filter(m => m.sender === 'bot').length,
            duration: new Date() - this.createdAt
        };
    }
}

// ============================================================
// 5. BÚSQUEDA EN GOOGLE - Google Search Integration
// ============================================================
class GoogleSearchAdapter {
    /**
     * Realiza búsqueda usando proxies CORS públicos
     * NOTA: Esta es una solución alternativa. Para producción, usar Google Custom Search API
     */
    static async search(query) {
        try {
            // Opción 1: Usar jSearch proxy (alternativa de bajo costo)
            const searchUrl = `https://jina.ai/api/reader?url=https://www.google.com/search?q=${encodeURIComponent(query)}`;
            
            const response = await fetch(searchUrl, {
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (!response.ok) throw new Error('Búsqueda no disponible');
            
            const data = await response.json();
            return this.parseSearchResults(data.content || '');
            
        } catch (error) {
            console.warn('Google Search unavailable:', error);
            return this.getFallbackAnswer(query);
        }
    }
    
    /**
     * Parsea resultados de búsqueda
     */
    static parseSearchResults(content) {
        // Extraer información relevante
        const sentences = content.match(/[^.!?]+[.!?]+/g) || [];
        const relevant = sentences
            .slice(0, 3)
            .map(s => s.trim())
            .filter(s => s.length > 20)
            .join(' ');
        
        return relevant || 'No se encontraron resultados específicos.';
    }
    
    /**
     * Respuesta fallback cuando no hay acceso a Google
     */
    static getFallbackAnswer(query) {
        const fallbacks = {
            'ai': 'La Inteligencia Artificial (IA) es tecnología que permite a las máquinas aprender y realizar tareas que normalmente requieren inteligencia humana.',
            'javascript': 'JavaScript es un lenguaje de programación versátil que funciona en navegadores y servidores, permitiendo crear aplicaciones interactivas.',
            'accesibilidad web': 'La accesibilidad web asegura que las personas con discapacidad puedan usar y acceder a sitios web sin barreras.',
            'educacion': 'La educación es un proceso de enseñanza y aprendizaje que desarrolla conocimientos, habilidades y competencias en las personas.'
        };
        
        const key = Object.keys(fallbacks).find(k => query.toLowerCase().includes(k));
        return fallbacks[key] || 'Esa es una pregunta interesante. Considera explorar más sobre el tema en recursos especializados.';
    }
}

// ============================================================
// 6. GESTOR PRINCIPAL DEL CHATBOT - Chatbot Manager
// ============================================================
class AdvancedChatbotManager {
    constructor() {
        this.isOpen = false;
        this.context = new ConversationContext();
        this.isTyping = false;
        this.isDOMReady = false;
        
        this.init();
    }
    
    init() {
        // Esperar a que el DOM esté listo
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupUI());
        } else {
            this.setupUI();
        }
    }
    
    setupUI() {
        this.chatbotToggle = document.getElementById('chatbotToggle');
        this.chatbotWindow = document.getElementById('chatbotWindow');
        this.chatbotClose = document.getElementById('chatbotClose');
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.chatSend = document.getElementById('chatSend');
        
        // Validar que existan elementos
        if (!this.chatbotToggle || !this.chatMessages) {
            console.warn('Chatbot HTML elements not found');
            return;
        }
        
        // Limpiar completamente el chatbot al cargar la página
        this.resetChatbotCompletely();
        
        this.setupEventListeners();
        this.showWelcomeMessage();
        this.isDOMReady = true;
        
        if (typeof log !== 'undefined') {
            log.success('Advanced ChatbotManager initialized');
        }
    }
    
    setupEventListeners() {
        this.chatbotToggle.addEventListener('click', () => this.toggleChatbot());
        this.chatbotClose.addEventListener('click', () => this.toggleChatbot());
        this.chatSend.addEventListener('click', () => this.sendMessage());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    }
    
    toggleChatbot() {
        this.isOpen = !this.isOpen;
        
        if (!this.chatbotWindow) return;
        
        if (this.isOpen) {
            this.chatbotWindow.style.display = 'flex';
            this.chatbotToggle?.setAttribute('aria-expanded', 'true');
            this.chatInput?.focus();
            // Reiniciar conversación cada vez que se abre el chatbot
            this.resetChatbotCompletely();
            this.showWelcomeMessage();
        } else {
            this.chatbotWindow.style.display = 'none';
            this.chatbotToggle?.setAttribute('aria-expanded', 'false');
            // Limpiar el chat completamente cuando se cierra
            this.clearChatOnClose();
        }
    }
    
    /**
     * Limpia el chat completamente cuando se cierra el chatbot
     */
    clearChatOnClose() {
        this.context.clear();
        if (this.chatMessages) {
            this.chatMessages.innerHTML = '';
        }
        // Limpiar el input de texto
        if (this.chatInput) {
            this.chatInput.value = '';
        }
    }
    
    /**
     * Reinicia completamente el chatbot:
     * - Limpia contexto
     * - Limpia mensajes del DOM
     * - Limpia input
     * - Sin persistencia de datos
     */
    resetChatbotCompletely() {
        // Limpiar contexto de conversación
        this.context.clear();
        
        // Limpiar todos los mensajes del DOM
        if (this.chatMessages) {
            this.chatMessages.innerHTML = '';
        }
        
        // Limpiar input de texto
        if (this.chatInput) {
            this.chatInput.value = '';
        }
        
        // Limpiar indicador de escritura si existe
        const typing = document.getElementById('typing-indicator');
        if (typing) typing.remove();
        
        this.isTyping = false;
    }
    
    showWelcomeMessage() {
        const messages = [
            '👋 ¡Hola! Soy tu asistente inteligente de SIGNA.',
            'Puedo ayudarte con información sobre la plataforma, juegos, accesibilidad y más. ¿Qué necesitas saber?'
        ];
        
        messages.forEach((msg, i) => {
            setTimeout(() => this.addMessage(msg, 'bot'), i * 800);
        });
    }
    
    async sendMessage() {
        const text = this.chatInput?.value?.trim();
        
        if (!text) return;
        
        // Analizar intención
        const analysis = IntentionAnalyzer.analyzeIntent(text);
        
        // Agregar mensaje del usuario
        this.addMessage(text, 'user', analysis.intent);
        if (this.chatInput) this.chatInput.value = '';
        
        // Mostrar indicador de escritura
        this.showTypingIndicator();
        
        // Generar respuesta
        try {
            const response = await this.generateResponse(text, analysis);
            this.removeTypingIndicator();
            this.addMessage(response, 'bot', analysis.intent);
        } catch (error) {
            this.removeTypingIndicator();
            this.addMessage('Disculpa, hubo un error al procesar tu pregunta. Intenta de nuevo.', 'bot');
        }
    }
    
    async generateResponse(userInput, analysis) {
        const { intent, confidence, normalized } = analysis;
        
        // Si tenemos una intención con confianza alta, usar base de conocimientos
        if (intent && confidence > 0.3) {
            const baseResponse = KnowledgeBase.getResponse(intent);
            if (baseResponse) {
                this.context.addMessage(baseResponse, 'bot', intent);
                return baseResponse;
            }
        }
        
        // Si no hay coincidencia, esperar e intentar búsqueda
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // Intentar búsqueda en Google para temas externos
        if (normalized.length > 3) {
            try {
                const searchResult = await GoogleSearchAdapter.search(userInput);
                const response = `📡 Busqué información sobre eso:\n\n${searchResult}\n\n💡 Si tu pregunta es sobre SIGNA específicamente, puedo responder mejor sobre características, juegos o accesibilidad.`;
                this.context.addMessage(response, 'bot');
                return response;
            } catch (error) {
                console.warn('Search error:', error);
            }
        }
        
        // Respuesta por defecto
        const defaultResponses = [
            '🤔 Esa es una pregunta interesante. Aunque no tengo información específica sobre eso, puedo ayudarte con:\n• Información sobre SIGNA\n• Características y funcionalidad\n• Guía de accesibilidad\n• Juegos disponibles\n\n¿Hay algo de esto que te interese?',
            '💭 No estoy completamente seguro sobre eso. ¿Podrías reformular tu pregunta o preguntarme cuál es mi especialidad?',
            '📚 Esa pregunta está fuera de mi especialidad actual. Pero si tienes dudas sobre SIGNA, sus juegos, accesibilidad o navegación, ¡estoy aquí para ayudarte!'
        ];
        
        const response = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
        this.context.addMessage(response, 'bot');
        return response;
    }
    
    addMessage(text, sender, intent = null) {
        if (!this.chatMessages) return;
        
        this.context.addMessage(text, sender, intent);
        
        const messageElement = document.createElement('div');
        messageElement.className = `message ${sender}`;
        messageElement.setAttribute('role', 'article');
        messageElement.setAttribute('aria-label', `Mensaje de ${sender}`);
        
        messageElement.innerHTML = `
            <div style="word-wrap: break-word; white-space: pre-wrap; line-height: 1.5;">
                ${this.escapeHtml(text)}
            </div>
        `;
        
        this.chatMessages.appendChild(messageElement);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        
        // Anunciar para screen readers
        if (sender === 'bot' && typeof FocusManager !== 'undefined' && FocusManager.setAriaLive) {
            FocusManager.setAriaLive(this.chatMessages, text);
        }
    }
    
    showTypingIndicator() {
        if (!this.chatMessages) return;
        
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot';
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = `
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;
        
        this.chatMessages.appendChild(typingDiv);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        this.isTyping = true;
    }
    
    removeTypingIndicator() {
        const typing = document.getElementById('typing-indicator');
        if (typing) typing.remove();
        this.isTyping = false;
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    /**
     * Obtiene estadísticas de la sesión
     */
    getSessionStats() {
        return this.context.getStats();
    }
    
    /**
     * Reinicia la conversación completamente
     */
    resetConversation() {
        this.context.clear();
        if (this.chatMessages) {
            this.chatMessages.innerHTML = '';
        }
        this.showWelcomeMessage();
    }
}

// ============================================================
// 7. INICIALIZACIÓN GLOBAL
// ============================================================
let chatbotManager;

document.addEventListener('DOMContentLoaded', () => {
    chatbotManager = new AdvancedChatbotManager();
    
    // Exportar para acceso global
    window.chatbotManager = chatbotManager;
});

// Función global para abrir chat
window.openChat = function() {
    if (chatbotManager && !chatbotManager.isOpen) {
        chatbotManager.toggleChatbot();
    }
};

// Exportar clases para debugging
window.TextNormalizer = TextNormalizer;
window.IntentionAnalyzer = IntentionAnalyzer;
window.KnowledgeBase = KnowledgeBase;
window.ConversationContext = ConversationContext;
