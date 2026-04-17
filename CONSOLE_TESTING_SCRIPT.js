// ==================================================
// SCRIPT DE VALIDACIÓN DEL SISTEMA DE PUNTUACIÓN
// Ejecutar en la consola del navegador (F12)
// ==================================================

/**
 * Utilidades para probar el nuevo sistema de puntuación
 * Copia y pega estas funciones en la consola
 */

// 1. Ver datos de todos los juegos
function verTodosLosJuegos() {
    console.log("📊 DATOS DE TODOS LOS JUEGOS\n");
    const juegos = ['memory', 'logic', 'attention', 'reflexes', 'quiz'];
    juegos.forEach(juego => {
        const datos = GameStorage.getGameData(juego);
        console.log(`🎮 ${juego.toUpperCase()}`);
        console.log(`  - Score: ${datos.score}`);
        console.log(`  - Max Score: ${datos.maxScore}`);
        console.log(`  - Level: ${datos.level}`);
        console.log(`  - Last Played: ${datos.lastPlayed}\n`);
    });
}

// 2. Ver solo localStorage completo
function verStorage() {
    console.log("💾 CONTENIDO DE LOCALSTORAGE\n");
    const keys = Object.keys(localStorage);
    const gameKeys = keys.filter(k => k.startsWith('game_'));
    
    if (gameKeys.length === 0) {
        console.log("No hay datos de juegos guardados aún");
        return;
    }
    
    gameKeys.forEach(key => {
        console.log(`${key}: ${localStorage.getItem(key)}`);
    });
}

// 3. Simular una partida
function simularPartida(juego, puntaje) {
    console.log(`🎯 Simulando partida de ${juego} con score ${puntaje}...\n`);
    GameStorage.setGameMaxScore(juego, puntaje);
    console.log(`✅ Score guardado para ${juego}: ${puntaje}`);
    verTodosLosJuegos();
}

// 4. Resetear un juego específico
function resetearJuego(juego) {
    console.log(`🔄 Reiniciando ${juego}...`);
    GameStorage.resetGameData(juego);
    console.log(`✅ ${juego} reiniciado`);
    verTodosLosJuegos();
}

// 5. Limpiar todo
function limpiarTodo() {
    console.log("🗑️  Limpiando todos los juegos...");
    GameStorage.clearAllGames();
    console.log("✅ Todos los juegos han sido limpiados");
    console.log("Storage después de limpiar:");
    verStorage();
}

// 6. Test de independencia
function testIndependencia() {
    console.log("🧪 TEST DE INDEPENDENCIA\n");
    console.log("Paso 1: Limpiando todo...");
    GameStorage.clearAllGames();
    
    console.log("Paso 2: Simulando scores diferentes para cada juego...");
    GameStorage.setGameMaxScore('memory', 100);
    GameStorage.setGameMaxScore('logic', 200);
    GameStorage.setGameMaxScore('attention', 150);
    GameStorage.setGameMaxScore('reflexes', 75);
    GameStorage.setGameMaxScore('quiz', 250);
    
    console.log("Paso 3: Verificando que cada juego mantuvo su valor...");
    verTodosLosJuegos();
    
    console.log("Paso 4: Reseteando solo 'memory'...");
    GameStorage.resetGameData('memory');
    verTodosLosJuegos();
    
    console.log("✅ TEST COMPLETADO - Los juegos son independientes\n");
}

// 7. Instrucciones de uso
function ayuda() {
    console.log(`
    ┌─────────────────────────────────────────────────────┐
    │     COMANDOS DISPONIBLES PARA TESTING               │
    ├─────────────────────────────────────────────────────┤
    │                                                     │
    │  verTodosLosJuegos()   - Ver datos de todos juegos  │
    │  verStorage()          - Ver localStorage completo  │
    │  simularPartida(juego, pts) - Simular una partida   │
    │  resetearJuego(juego)  - Resetear un juego          │
    │  limpiarTodo()         - Limpiar todos los datos    │
    │  testIndependencia()   - Test automático            │
    │  ayuda()               - Ver esta ayuda             │
    │                                                     │
    │  Juegos disponibles: memory, logic, attention,      │
    │                      reflexes, quiz                 │
    │                                                     │
    └─────────────────────────────────────────────────────┘
    
    Ejemplos:
    
    // Ver estado actual
    verTodosLosJuegos();
    
    // Simular que jugamos Memory y ganamos 50 puntos
    simularPartida('memory', 50);
    
    // Resetear solo Logic
    resetearJuego('logic');
    
    // Ejecutar test automático
    testIndependencia();
    `);
}

// Mostrar ayuda automáticamente
console.log("%c✨ Sistema de puntuación por juego ACTIVADO ✨", "color: #667eea; font-size: 14px; font-weight: bold;");
console.log("Escribe 'ayuda()' para ver los comandos disponibles");
