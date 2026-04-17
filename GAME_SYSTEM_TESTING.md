# Sistema de Puntuación Independiente por Juego - Verificación

## Cambios Realizados

### 1. **Sistema de Almacenamiento (GameStorage)**
- Clase nueva que gestiona localStorage por juego
- Métodos:
  - `getGameData(gameId)` - Recupera score, maxScore, level y lastPlayed
  - `setGameScore(gameId, score)` - Guarda el score actual
  - `setGameMaxScore(gameId, maxScore)` - Guarda el máximo histórico
  - `setGameLevel(gameId, level)` - Guarda el nivel
  - `setLastPlayed(gameId)` - Registra última vez jugado
  - `resetGameData(gameId)` - Limpia datos de un juego específico
  - `clearAllGames()` - Limpia todos los juegos

### 2. **Estructura de Claves en localStorage**
Cada juego ahora tiene claves independientes:
```
game_memory_score = X
game_memory_maxScore = Y
game_memory_level = Z
game_memory_lastPlayed = timestamp

game_logic_score = X
game_logic_maxScore = Y
... y así para cada juego
```

### 3. **BaseGame Modificada**
```javascript
constructor(gameId) {
    this.gameId = gameId;  // ID único: memory, logic, attention, reflexes, quiz
    const savedData = GameStorage.getGameData(gameId);
    this.score = 0;  // Score actual de la sesión
    this.sessionMaxScore = savedData.maxScore;  // Mejor puntaje histórico
    // ...
}
```

### 4. **Flujo de Guardado**
1. Al iniciar un juego: carga su maxScore histórico del localStorage
2. Durante el juego: score se acumula en memoria (this.score)
3. Al terminar: `gameOver()` guarda el score final a localStorage

### 5. **Cada Juego Tiene:**
- **memory**: Identificador "memory"
- **logic**: Identificador "logic"
- **attention**: Identificador "attention"
- **reflexes**: Identificador "reflexes"
- **quiz**: Identificador "quiz"

## Ventajas del Nuevo Sistema

✅ **Independencia Total**: Cada juego mantiene sus datos separados
✅ **Persistencia**: Los datos se conservan al recargar la página
✅ **Sin Contaminación de Datos**: Los scores de un juego no afectan a otros
✅ **Recuperación Inmediata**: Al abrir un juego, conoce su histórico
✅ **Reset Individual**: Cada juego puede reiniciarse sin afectar a otros
✅ **Rastreo de Tiempo**: Registra cuándo fue el último juego

## Pruebas a Realizar

### Prueba 1: Independencia de Scores
1. Abre Juego de Memoria y juega (llega a score 50)
2. Cierra el juego
3. Abre Juego de Lógica y juega (llega a score 100)
4. Verifica en DevTools → Application → LocalStorage:
   - game_memory_score debería tener un valor
   - game_logic_score debería tener un valor diferente

### Prueba 2: Persistencia
1. Juega un juego hasta obtener score 75
2. Recarga la página (F5)
3. Abre el mismo juego nuevamente
4. Verifica que el sessionMaxScore cargado sea 75

### Prueba 3: Reset Individual
Llamar desde consola:
```javascript
GameStorage.resetGameData('memory');
// Solo reinicia Memory, otros juegos siguen igual
```

### Prueba 4: Vista de Datos en Console
Ejecutar en consola:
```javascript
// Ver todos los datos de un juego
GameStorage.getGameData('memory');

// Limpiar todo
GameStorage.clearAllGames();
```

## Ejemplo de Ejecución

```
// Sesión 1:
- Juega Memory (score 50) → localStorage[game_memory_maxScore] = 50
- Juega Logic (score 100) → localStorage[game_logic_maxScore] = 100

// Recarga página

// Sesión 2:
- Abre Memory → carga maxScore = 50 del histórico
- Si llega a score 80 → guarda localStorage[game_memory_maxScore] = 80
- Abre Logic → carga maxScore = 100 del histórico
```

## Notas Técnicas

- El `score` (this.score) es de sesión actual
- El `sessionMaxScore` (this.sessionMaxScore) es histórico del juego
- Cada juego es una nueva instancia con su estado independiente
- El sistema está desacoplado: cambios en un juego no afectan a otros
