/* =====================================================
   EJEMPLOS PRÁCTICOS - Chatbot Inteligente de SIGNA
   ===================================================== */

/* 
   Este archivo contiene ejemplos prácticos de cómo usar
   el nuevo chatbot inteligente y sus módulos
*/

// ================== EJEMPLO 1 ==================
// Análisis básico de texto

console.log('=== EJEMPLO 1: Normalización de Texto ===');

const textos = [
  'Hola ¿Qué Es SIGNA?',
  'QUIERO JUGAR A LOS JUEGOS!!!',
  '¿Cómo se usa la accesibilidad?',
  'GRACIAS por TODO'
];

textos.forEach(texto => {
  console.log(`Original: "${texto}"`);
  console.log(`Normalizado: "${TextNormalizer.normalize(texto)}"`);
  console.log(`Tokens: [${TextNormalizer.tokenize(texto).join(', ')}]`);
  console.log('---');
});


// ================== EJEMPLO 2 ==================
// Análisis de intención

console.log('\n=== EJEMPLO 2: Análisis de Intención ===');

const preguntas = [
  'Hola, ¿cómo estás?',
  '¿Qué es SIGNA exactamente?',
  'Quiero jugar a los juegos',
  'Cómo cambio el tamaño del texto',
  'Adiós, me tengo que ir',
  '¿Cuál es la capital de Francia?'
];

preguntas.forEach(pregunta => {
  const analysis = IntentionAnalyzer.analyzeIntent(pregunta);
  console.log(`Pregunta: "${pregunta}"`);
  console.log(`Intención: ${analysis.intent || 'DESCONOCIDA'}`);
  console.log(`Confianza: ${(analysis.confidence * 100).toFixed(1)}%`);
  console.log('---');
});


// ================== EJEMPLO 3 ==================
// Similitud entre textos

console.log('\n=== EJEMPLO 3: Similitud entre Textos ===');

const pares = [
  ['jugar juegos', 'quiero jugar'],
  ['accesibilidad visual', 'lector de pantalla'],
  ['¿Qué es SIGNA?', 'información sobre SIGNA'],
  ['hola', 'adiós'],
  ['navegación', 'cómo navegar']
];

pares.forEach(([texto1, texto2]) => {
  const similitud = TextNormalizer.similarity(texto1, texto2);
  console.log(`"${texto1}" vs "${texto2}"`);
  console.log(`Similitud: ${(similitud * 100).toFixed(1)}%`);
  console.log('---');
});


// ================== EJEMPLO 4 ==================
// Búsqueda fuzzy matching

console.log('\n=== EJEMPLO 4: Búsqueda Fuzzy Matching ===');

const opciones = ['about', 'games', 'help', 'accessibility', 'contact'];
const queryExamples = [
  'cuales son los juegos',
  'dame informacion',
  'necesito help',
  'como accedo',
  'contactame'
];

queryExamples.forEach(query => {
  const bestMatch = TextNormalizer.findBestMatch(query, opciones, 0.2);
  console.log(`Query: "${query}"`);
  console.log(`Mejor coincidencia: "${bestMatch}"`);
  console.log('---');
});


// ================== EJEMPLO 5 ==================
// Obtener respuestas de la base de conocimientos

console.log('\n=== EJEMPLO 5: Base de Conocimientos ===');

const intenciones = [
  'GREETING',
  'ABOUT_SIGNA',
  'SIGNA_PURPOSE',
  'GAMES',
  'ACCESSIBILITY',
  'TECHNOLOGIES'
];

intenciones.forEach(intent => {
  console.log(`Intención: ${intent}`);
  console.log(KnowledgeBase.getResponse(intent));
  console.log('\n---\n');
});


// ================== EJEMPLO 6 ==================
// Gestionar contexto de conversación

console.log('\n=== EJEMPLO 6: Contexto de Conversación ===');

const context = new ConversationContext(10);

// Agregar mensajes
context.addMessage('¿Qué es SIGNA?', 'user', 'ABOUT_SIGNA');
context.addMessage('SIGNA es un Sistema Integral...', 'bot', 'ABOUT_SIGNA');
context.addMessage('¿Qué juegos tiene?', 'user', 'GAMES');
context.addMessage('Tenemos 5 juegos educativos...', 'bot', 'GAMES');

// Obtener información del contexto
console.log('Estadísticas:');
console.log(context.getStats());

console.log('\nÚltimo mensaje de usuario:');
console.log(context.getLastUserMessage());

console.log('\nÚltimos 2 mensajes:');
console.log(context.getRecentContext(2));


// ================== EJEMPLO 7 ==================
// Simulación de conversación completa

console.log('\n=== EJEMPLO 7: Simulación de Conversación ===');

async function simulateConversation() {
  const manager = new AdvancedChatbotManager();
  
  const userQueries = [
    '¿Qué es SIGNA?',
    '¿Qué juegos hay?',
    '¿Cómo cambio el contraste?',
    '¿Cuál es el número de contacto?'
  ];
  
  console.log('Iniciando simulación de conversación...\n');
  
  for (const query of userQueries) {
    console.log(`👤 Usuario: "${query}"`);
    
    const analysis = IntentionAnalyzer.analyzeIntent(query);
    const response = KnowledgeBase.getResponse(analysis.intent);
    
    console.log(`🤖 Bot: "${response}"`);
    console.log(`📊 Confianza: ${(analysis.confidence * 100).toFixed(1)}%`);
    console.log('---\n');
  }
}

// Descomenta para ejecutar
// simulateConversation();


// ================== EJEMPLO 8 ==================
// Procesar input con manejo de errores

console.log('\n=== EJEMPLO 8: Procesamiento Robusto ===');

function processUserInput(input) {
  try {
    // Validar input
    if (!input || typeof input !== 'string') {
      return 'Por favor, proporciona una pregunta válida.';
    }
    
    // Normalizar
    const normalized = TextNormalizer.normalize(input);
    if (normalized.length < 2) {
      return 'La pregunta es demasiado corta. Por favor, sé más específico.';
    }
    
    // Analizar intención
    const analysis = IntentionAnalyzer.analyzeIntent(input);
    
    // Obtener respuesta
    if (analysis.confidence > 0.3 && analysis.intent) {
      return KnowledgeBase.getResponse(analysis.intent);
    }
    
    // No hay coincidencia
    return '🤔 No estoy seguro. ¿Podrías reformular tu pregunta?';
    
  } catch (error) {
    console.error('Error procesando entrada:', error);
    return 'Disculpa, hubo un error. Intenta de nuevo.';
  }
}

// Probar
console.log(processUserInput('¿Qué es SIGNA?'));
console.log(processUserInput('Hola'));
console.log(processUserInput(''));
console.log(processUserInput('x'));


// ================== EJEMPLO 9 ==================
// Debugging avanzado

console.log('\n=== EJEMPLO 9: Debugging Avanzado ===');

function debugQuestion(question) {
  console.group(`🔍 Debug: "${question}"`);
  
  // Paso 1: Normalización
  const normalized = TextNormalizer.normalize(question);
  console.log('1️⃣ Normalizado:', normalized);
  
  // Paso 2: Tokenización
  const tokens = TextNormalizer.tokenize(question);
  console.log('2️⃣ Tokens:', tokens);
  
  // Paso 3: Análisis de intención
  const analysis = IntentionAnalyzer.analyzeIntent(question);
  console.log('3️⃣ Intención:', analysis.intent);
  console.log('   Confianza:', (analysis.confidence * 100).toFixed(1) + '%');
  
  // Paso 4: Obtener respuesta
  const response = KnowledgeBase.getResponse(analysis.intent);
  console.log('4️⃣ Respuesta:', response?.substring(0, 100) + '...');
  
  console.groupEnd();
}

debugQuestion('¿Cómo puedo jugar?');
debugQuestion('Dame la información de contacto');


// ================== EJEMPLO 10 ==================
// Exportar datos de sesión

console.log('\n=== EJEMPLO 10: Exportar Datos de Sesión ===');

function exportSessionData() {
  if (!window.chatbotManager) {
    console.log('Chatbot no inicializado');
    return;
  }
  
  const stats = window.chatbotManager.getSessionStats();
  
  const data = {
    timestamp: new Date().toISOString(),
    sessionDuration: stats.duration,
    totalMessages: stats.totalMessages,
    userMessages: stats.userMessages,
    botMessages: stats.botMessages,
    conversationHistory: window.chatbotManager.context.messages
  };
  
  console.log('Datos de sesión:', data);
  
  // Convertir a JSON
  const json = JSON.stringify(data, null, 2);
  console.log('JSON:', json);
  
  // Opción: Descargar como archivo
  // downloadJSON(json, 'chatbot-session.json');
}

// Descomenta para ejecutar
// exportSessionData();


// ================== EJEMPLO 11 ==================
// Casos de uso especiales

console.log('\n=== EJEMPLO 11: Casos Especiales ===');

const specialCases = [
  // Tildes
  { q: '¿Qué es SIGNA?', desc: 'Con tildes' },
  
  // Mayúsculas extremas
  { q: 'QUIERO JUGAR A LOS JUEGOS!!!', desc: 'Mayúsculas extremas' },
  
  // Espacios extra
  { q: 'hola    mundo', desc: 'Espacios múltiples' },
  
  // Signos puntuación
  { q: '¿¿¿Cómo funciona???', desc: 'Signos múltiples' },
  
  // Variaciones
  { q: 'dame info de juegos', desc: 'Variación de palabra' },
  
  // Abreviaciones
  { q: 'q es signa', desc: 'Abreviado' }
];

specialCases.forEach(({ q, desc }) => {
  const analysis = IntentionAnalyzer.analyzeIntent(q);
  console.log(`${desc}: "${q}"`);
  console.log(`→ Detectado como: ${analysis.intent}`);
  console.log(`→ Confianza: ${(analysis.confidence * 100).toFixed(1)}%\n`);
});


// ================== NOTAS IMPORTANTES ==================
/*

1. MEMORIA Y CONTEXTO:
   - El contexto se borra al recargar la página (por diseño)
   - No usa localStorage para privacidad
   - Máximo 20 mensajes en memoria

2. RENDIMIENTO:
   - Todas las operaciones son sincrónicas excepto búsqueda
   - Tiempo de respuesta < 50ms (sin incluir búsqueda)
   - Optimizado para dispositivos móviles

3. ACCESIBILIDAD:
   - Compatible con lectores de pantalla
   - Navegación completa por teclado
   - Roles ARIA correctos

4. EXTENSIBILIDAD:
   - Base de conocimientos fácil de ampliar
   - Nuevas intenciones se agregan fácilmente
   - Modular y desacoplado

5. PRODUCCIÓN:
   - Listo para usar directamente
   - Sin dependencias externas
   - Código comentado y documentado

*/

console.log('✅ Todas los ejemplos cargados correctamente');
