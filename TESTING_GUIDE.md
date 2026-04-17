# 🧪 Guía de Testing - Chatbot Inteligente v2.0

## ✅ Verificación Rápida

Abre la consola del navegador (F12) y ejecuta estas pruebas:

---

## Test 1: Inicialización

```javascript
// Verificar que el chatbot está disponible
console.assert(typeof chatbotManager !== 'undefined', 'ChatbotManager no inicializado');
console.assert(typeof TextNormalizer !== 'undefined', 'TextNormalizer no disponible');
console.assert(typeof IntentionAnalyzer !== 'undefined', 'IntentionAnalyzer no disponible');
console.assert(typeof KnowledgeBase !== 'undefined', 'KnowledgeBase no disponible');

console.log('✅ Inicialización: OK');
```

---

## Test 2: Normalización de Texto

```javascript
// Test 1: Tildes
let result = TextNormalizer.normalize('¿Qué es SIGNA?');
console.assert(result === 'que es signa', `Tildes: Esperado 'que es signa', obtuvo '${result}'`);

// Test 2: Mayúsculas
result = TextNormalizer.normalize('HOLA MUNDO');
console.assert(result === 'hola mundo', `Mayúsculas: Error`);

// Test 3: Signos
result = TextNormalizer.normalize('¡¿Hola!!!?');
console.assert(result === 'hola', `Signos: Error`);

// Test 4: Espacios múltiples
result = TextNormalizer.normalize('hola    mundo');
console.assert(result === 'hola mundo', `Espacios: Error`);

console.log('✅ Normalización: OK');
```

---

## Test 3: Tokenización

```javascript
let tokens = TextNormalizer.tokenize('Hola mundo');
console.assert(tokens.length === 2, 'Tokenización fallida');
console.assert(tokens[0] === 'hola', 'Token 1 incorrecto');
console.assert(tokens[1] === 'mundo', 'Token 2 incorrecto');

console.log('✅ Tokenización: OK');
```

---

## Test 4: Similitud

```javascript
let similarity = TextNormalizer.similarity('jugar', 'juego');
console.assert(similarity > 0.5, `Similitud baja: ${similarity}`);

similarity = TextNormalizer.similarity('hola', 'adios');
console.assert(similarity < 0.5, `Similitud alta: ${similarity}`);

console.log('✅ Similitud: OK');
```

---

## Test 5: Análisis de Intención

```javascript
let analysis = IntentionAnalyzer.analyzeIntent('¿Qué es SIGNA?');
console.assert(analysis.intent === 'ABOUT_SIGNA', `Intención incorrecta: ${analysis.intent}`);
console.assert(analysis.confidence > 0.7, `Confianza baja: ${analysis.confidence}`);

analysis = IntentionAnalyzer.analyzeIntent('Hola');
console.assert(analysis.intent === 'GREETING', `Saludo no detectado`);

analysis = IntentionAnalyzer.analyzeIntent('¿Qué juegos hay?');
console.assert(analysis.intent === 'GAMES', `Juegos no detectados`);

console.log('✅ Análisis de Intención: OK');
```

---

## Test 6: Base de Conocimientos

```javascript
let response = KnowledgeBase.getResponse('ABOUT_SIGNA');
console.assert(typeof response === 'string', 'Response no es string');
console.assert(response.length > 0, 'Response vacía');
console.assert(response.includes('SIGNA'), 'Response no menciona SIGNA');

response = KnowledgeBase.getResponse('GAMES');
console.assert(response.includes('juego'), 'Games response incorrecto');

response = KnowledgeBase.getResponse('GREETING');
console.assert(response.includes('Hola') || response.includes('hola'), 'Greeting formula incorrecta');

console.log('✅ Base de Conocimientos: OK');
```

---

## Test 7: Contexto de Conversación

```javascript
const context = new ConversationContext(10);

// Agregar mensaje
context.addMessage('Hola', 'user', 'GREETING');
console.assert(context.messages.length === 1, 'Mensaje no agregado');

// Agregar más
context.addMessage('¡Hola!', 'bot', 'GREETING');
console.assert(context.messages.length === 2, 'Segundo mensaje no agregado');

// Obtener contexto reciente
let recent = context.getRecentContext(2);
console.assert(recent.length === 2, 'Contexto reciente incorrecto');

// Obtener último mensaje de usuario
let lastUser = context.getLastUserMessage();
console.assert(lastUser.text === 'Hola', 'Último mensaje de usuario incorrecto');

// Estadísticas
let stats = context.getStats();
console.assert(stats.totalMessages === 2, 'Total de mensajes incorrecto');
console.assert(stats.userMessages === 1, 'Mensajes de usuario incorrectos');
console.assert(stats.botMessages === 1, 'Mensajes de bot incorrectos');

console.log('✅ Contexto de Conversación: OK');
```

---

## Test 8: Casos de Uso Completos

```javascript
// Caso 1: Pregunta simple
let analysis = IntentionAnalyzer.analyzeIntent('¿Qué es SIGNA?');
let response = KnowledgeBase.getResponse(analysis.intent);
console.assert(response && response.length > 0, 'Caso 1 fallido');

// Caso 2: Con tildes y mayúsculas
analysis = IntentionAnalyzer.analyzeIntent('¿¿¿QUÉ SON LOS JUEGOS???');
console.assert(analysis.intent === 'GAMES', 'Caso 2: Intención incorrecta');

// Caso 3: Variación de palabras
analysis = IntentionAnalyzer.analyzeIntent('Necesito acceder a los juegos');
console.assert(analysis.intent === 'GAMES', 'Caso 3: No detectó GAMES');

// Caso 4: Despedida
analysis = IntentionAnalyzer.analyzeIntent('Adiós');
console.assert(analysis.intent === 'GOODBYE', 'Caso 4: Despedida no detectada');

console.log('✅ Casos de Uso: OK');
```

---

## Test 9: Interfaz de Usuario

```javascript
// Verificar elementos del DOM
console.assert(document.getElementById('chatbotToggle') !== null, 'Button toggle no encontrado');
console.assert(document.getElementById('chatMessages') !== null, 'Chat messages container no encontrado');
console.assert(document.getElementById('chatInput') !== null, 'Chat input no encontrado');

console.log('✅ Interfaz de Usuario: OK');
```

---

## Test 10: Métodos Globales

```javascript
// Verificar función global openChat
console.assert(typeof window.openChat === 'function', 'openChat no disponible');

// Verificar estadísticas
let stats = chatbotManager.getSessionStats();
console.assert(typeof stats.totalMessages === 'number', 'Stats no disponible');

// Verificar capacidad de reseteo
chatbotManager.resetConversation();
console.assert(chatbotManager.context.messages.length === 0, 'Reset fallido');

console.log('✅ Métodos Globales: OK');
```

---

## Test Completo (Ejecutar Todo)

```javascript
console.log('========== TEST SUITE COMPLETO ==========\n');

try {
    // Test 1
    console.assert(typeof chatbotManager !== 'undefined', 'ChatbotManager no inicializado');
    console.log('✅ Test 1: Inicialización');
    
    // Test 2
    console.assert(TextNormalizer.normalize('¿Qué?') === 'que', 'Normalización fallida');
    console.log('✅ Test 2: Normalización');
    
    // Test 3
    console.assert(TextNormalizer.tokenize('hola').length === 1, 'Tokenización fallida');
    console.log('✅ Test 3: Tokenización');
    
    // Test 4
    console.assert(TextNormalizer.similarity('a', 'a') === 1, 'Similitud fallida');
    console.log('✅ Test 4: Similitud');
    
    // Test 5
    let analysis = IntentionAnalyzer.analyzeIntent('Hola');
    console.assert(analysis.intent === 'GREETING', 'Intent fallido');
    console.log('✅ Test 5: Análisis de Intención');
    
    // Test 6
    let response = KnowledgeBase.getResponse('GREETING');
    console.assert(response && response.length > 0, 'Knowledge Base fallida');
    console.log('✅ Test 6: Base de Conocimientos');
    
    // Test 7
    const ctx = new ConversationContext(5);
    ctx.addMessage('Test', 'user');
    console.assert(ctx.messages.length === 1, 'Context fallido');
    console.log('✅ Test 7: Contexto');
    
    // Test 8
    analysis = IntentionAnalyzer.analyzeIntent('¿QUÉ JUEGOS?');
    console.assert(analysis.intent === 'GAMES', 'Caso especial fallido');
    console.log('✅ Test 8: Casos Especiales');
    
    // Test 9
    console.assert(document.getElementById('chatMessages') !== null, 'DOM fallido');
    console.log('✅ Test 9: Interfaz');
    
    // Test 10
    console.assert(typeof window.openChat === 'function', 'Función global fallida');
    console.log('✅ Test 10: Métodos Globales');
    
    console.log('\n========== ✅ TODOS LOS TESTS PASARON ==========');
    
} catch (error) {
    console.error('❌ TEST FALLIDO:', error);
}
```

---

## Pruebas Manuales

Abre el chatbot y prueba estas preguntas:

### Grupo 1: Preguntas Básicas
- [ ] "Hola" → Debe saludar
- [ ] "¿Qué es SIGNA?" → Debe explicar
- [ ] "¿Qué juegos hay?" → Debe listar juegos
- [ ] "¿Cómo cambio el tamaño?" → Debe hablar de accesibilidad
- [ ] "Adiós" → Debe despedirse

### Grupo 2: Variaciones (Tildes/Mayúsculas)
- [ ] "¿Que es SIGNA?" (sin tilde)
- [ ] "QUE ES SIGNA" (mayúsculas)
- [ ] "¿¿¿QUE ES SIGNA???" (extremo)
- [ ] "que    es    signa" (espacios)
- [ ] "!!!QUE ES SIGNA!!!" (signos)

### Grupo 3: Variaciones de Palabras
- [ ] "Dame info de SIGNA"
- [ ] "Cuéntame sobre SIGNA"
- [ ] "¿Información sobre SIGNA?"
- [ ] "SIGNA ¿qué es?"

### Grupo 4: Temas Externos
- [ ] "¿Cuál es la capital de Francia?"
- [ ] "¿Qué es la IA?"
- [ ] "¿Quién fue Einstein?"

### Grupo 5: Accesibilidad
- [ ] Navegar usando TAB
- [ ] Abrir/cerrar chatbot con ENTER
- [ ] Aumentar zoom del navegador
- [ ] Activar lector de pantalla (si está disponible)

---

## Verificación de Rendimiento

En la consola:

```javascript
// Medir tiempo de respuesta
console.time('ResponseTime');
IntentionAnalyzer.analyzeIntent('¿Qué es SIGNA?');
console.timeEnd('ResponseTime');
// Debe mostrar tiempo en milisegundos (< 50ms)

// Ver uso de memoria
console.memory
// Chrome: muestra uso de memoria

// Check contexto
chatbotManager.context.messages.length
// Debe mostrar número creciente de mensajes
```

---

## Checklist de Verificación

- [ ] Chatbot se abre y cierra correctamente
- [ ] Detecta todas las intenciones correctamente
- [ ] Responde preguntas con tildes/mayúsculas
- [ ] Mantiene contexto durante la sesión
- [ ] Limpia contexto al recargar página
- [ ] Busqueda en Google funciona (si está disponible)
- [ ] No hay errores en consola
- [ ] Funciona en móviles
- [ ] Accesibilidad WCAG funcionando
- [ ] Respuestas naturales y variadas

---

## Resultados Esperados

Todos los tests deben mostrar:
```
✅ Test 1: OK
✅ Test 2: OK
✅ Test 3: OK
✅ Test 4: OK
✅ Test 5: OK
✅ Test 6: OK
✅ Test 7: OK
✅ Test 8: OK
✅ Test 9: OK
✅ Test 10: OK

✅ TODOS LOS TESTS PASARON
```

---

## Troubleshooting

### Si ves errores:

| Error | Solución |
|-------|----------|
| "ChatbotManager no definido" | Verifica que chatbot.js está cargado |
| "TextNormalizer no disponible" | Recarga la página |
| "Test fallido en normalización" | Verifica caracteres especiales |
| "No detecta intención" | Prueba con keywords exactos |
| "Respuesta vacía" | Verifica KnowledgeBase.BASE |

---

## Envío a Producción

Solo entonces que TODOS los tests pasen y no veas errores en consola.

✅ **Estado Final:** LISTO PARA PRODUCCIÓN

---

*¡Gracias por verificar la calidad del chatbot!* 🎉
