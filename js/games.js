/* ==========================================
   SIGNA - Games Module
   Sistema completo de juegos interactivos
   ========================================== */

// ========================
// SISTEMA DE ALMACENAMIENTO POR JUEGO
// ========================
class GameStorage {
    static getKey(gameId, dataType) {
        return `game_${gameId}_${dataType}`;
    }
    
    static getGameData(gameId) {
        const score = localStorage.getItem(this.getKey(gameId, 'score')) || '0';
        const maxScore = localStorage.getItem(this.getKey(gameId, 'maxScore')) || '0';
        const level = localStorage.getItem(this.getKey(gameId, 'level')) || '1';
        const lastPlayed = localStorage.getItem(this.getKey(gameId, 'lastPlayed')) || null;
        
        return { score: parseInt(score), maxScore: parseInt(maxScore), level: parseInt(level), lastPlayed };
    }
    
    static setGameScore(gameId, score) {
        localStorage.setItem(this.getKey(gameId, 'score'), score.toString());
    }
    
    static setGameMaxScore(gameId, maxScore) {
        localStorage.setItem(this.getKey(gameId, 'maxScore'), maxScore.toString());
    }
    
    static setGameLevel(gameId, level) {
        localStorage.setItem(this.getKey(gameId, 'level'), level.toString());
    }
    
    static setLastPlayed(gameId) {
        localStorage.setItem(this.getKey(gameId, 'lastPlayed'), new Date().toISOString());
    }
    
    static setPrizeClaimed(gameId) {
        localStorage.setItem(this.getKey(gameId, 'prizeClaimed'), 'true');
    }
    
    static isPrizeClaimed(gameId) {
        return localStorage.getItem(this.getKey(gameId, 'prizeClaimed')) === 'true';
    }
    
    static resetPrizeClaimed(gameId) {
        localStorage.removeItem(this.getKey(gameId, 'prizeClaimed'));
    }
    
    static resetGameData(gameId) {
        localStorage.removeItem(this.getKey(gameId, 'score'));
        localStorage.removeItem(this.getKey(gameId, 'maxScore'));
        localStorage.removeItem(this.getKey(gameId, 'level'));
        localStorage.removeItem(this.getKey(gameId, 'lastPlayed'));
        localStorage.removeItem(this.getKey(gameId, 'prizeClaimed'));
    }
    
    static clearAllGames() {
        const games = ['memory', 'logic', 'attention', 'reflexes', 'quiz'];
        games.forEach(gameId => this.resetGameData(gameId));
    }
}

class GameManager {
    constructor() {
        this.currentGame = null;
        this.modal = document.getElementById('gameModal');
        this.container = document.getElementById('gameContainer');
        
        if (!this.modal || !this.container) {
            log.error('Elementos requeridos no encontrados: gameModal o gameContainer');
            return;
        }
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        log.success('GameManager initialized');
    }
    
    setupEventListeners() {
        // Close modal con ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.closeGame();
            }
        });
        
        // Close modal al hacer click fuera
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeGame();
            }
        });
    }
    
    // ========================
    // INICIAR JUEGO
    // ========================
    async startGame(gameName) {
        // Cerrar juego anterior si existe
        if (this.currentGame) {
            this.closeGame();
            await wait(100);
        }
        
        // Limpiar COMPLETAMENTE: remover todos los overlays del DOM
        const allOverlays = this.container.querySelectorAll('div[style*="z-index"]');
        allOverlays.forEach(overlay => overlay.remove());
        this.container.innerHTML = '';
        
        // Permitir reclamar nuevo premio para esta partida
        GameStorage.resetPrizeClaimed(gameName);
        
        this.container.innerHTML = '<div style="text-align: center; padding: 2rem;"><p>Cargando juego...</p></div>';
        this.modal.classList.add('active');
        
        await wait(200);
        
        switch(gameName) {
            case 'memory':
                this.currentGame = new MemoryGame();
                break;
            case 'logic':
                this.currentGame = new LogicGame();
                // Exponer referencia inmediatamente para callbacks seguros
                window.logicGame = this.currentGame;
                break;
            case 'attention':
                this.currentGame = new AttentionGame();
                break;
            case 'reflexes':
                this.currentGame = new ReflexGame();
                break;
            case 'quiz':
                this.currentGame = new QuizGame();
                // Exponer referencia inmediatamente para callbacks seguros
                window.quizGame = this.currentGame;
                break;
            default:
                log.error('Unknown game: ' + gameName);
                return;
        }
        
        this.currentGame.render(this.container);
        log.info('Game started: ' + gameName);
    }
    
    closeGame() {
        if (this.currentGame) {
            // Guardar score final automáticamente antes de cerrar
            if (this.currentGame.score > 0) {
                GameStorage.setGameScore(this.currentGame.gameId, this.currentGame.score);
                if (this.currentGame.score > this.currentGame.sessionMaxScore) {
                    GameStorage.setGameMaxScore(this.currentGame.gameId, this.currentGame.score);
                }
            }
            
            this.currentGame.cleanup();
            this.currentGame = null;
        }
        
        // Limpiar referencias globales para evitar callbacks a juegos cerrados
        window.logicGame = null;
        window.quizGame = null;
        
        // Limpiar COMPLETAMENTE el contenedor incluyendo overlays
        this.container.innerHTML = '';
        // Buscar y remover cualquier overlay de game over que haya quedado
        const oldScreens = document.querySelectorAll('[style*="z-index: 100"]');
        oldScreens.forEach(screen => {
            if (screen && screen.parentElement && screen.parentElement.contains(screen)) {
                screen.remove();
            }
        });
        
        this.modal.classList.remove('active');
    }
}

// ========================
// CLASE BASE PARA JUEGOS
// ========================
class BaseGame {
    constructor(gameId) {
        this.gameId = gameId;  // Identificador único por juego
        this.name = gameId;
        
        // Cargar datos almacenados del juego
        const savedData = GameStorage.getGameData(gameId);
        this.score = 0;  // Score actual de la sesión
        this.sessionMaxScore = savedData.maxScore;  // Mejor puntaje histórico
        this.level = savedData.level;
        this.lives = 3;
        this.timeLeft = 0;
        this.gameActive = true;
    }

    // Reglas de premios (umbral de puntuación)
    static prizeRules() {
        return [
            { min: 300, tier: 'oro', title: 'Gran Campeón', emoji: '🏆', reward: '50 monedas' },
            { min: 150, tier: 'plata', title: 'Buen Trabajo', emoji: '🥈', reward: '20 monedas' },
            { min: 50, tier: 'bronce', title: 'Participante', emoji: '🥉', reward: '5 monedas' }
        ];
    }

    static shuffleArray(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }
    
    render(container) {
        // Será implementado en subclases
    }
    
    cleanup() {
        this.gameActive = false;
        // Limpiar timers
        clearInterval(this.timer);
    }
    
    addScore(points) {
        this.score += points;
        
        // Si el score actual supera el máximo registrado, actualizar localStorage
        if (this.score > this.sessionMaxScore) {
            this.sessionMaxScore = this.score;
            GameStorage.setGameMaxScore(this.gameId, this.sessionMaxScore);
        }
        
        this.updateScore();
    }
    
    updateScore() {
        const scoreId = `${this.gameId}-score`;
        const scoreEl = document.getElementById(scoreId);
        if (scoreEl) {
            scoreEl.textContent = this.score;
        } else {
            log.warn(`Elemento #${scoreId} no encontrado para ${this.gameId}`);
        }
    }
    
    gameOver(won = false) {
        this.gameActive = false;
        // Guardar score final en localStorage
        GameStorage.setGameScore(this.gameId, this.score);
        // Marcar como jugado al terminar
        GameStorage.setLastPlayed(this.gameId);
        
        const message = won ? `¡Ganaste! Puntuación: ${this.score}` : `Juego terminado. Puntuación: ${this.score}`;
        const prize = this.determinePrize();
        this.showGameOverScreen(message, won, prize);
    }
    
    determinePrize() {
        const rules = BaseGame.prizeRules();
        for (let r of rules) {
            if (this.score >= r.min) {
                return r;
            }
        }
        return null;
    }

    showGameOverScreen(message, won, prize) {
        // Remover cualquier pantalla de game over anterior
        const existingScreens = document.querySelectorAll('div[style*="z-index: 100"][style*="rgba(0, 0, 0, 0.8)"]');
        existingScreens.forEach(screen => screen.remove());
        
        const screen = document.createElement('div');
        screen.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 1rem;
            z-index: 100;
        `;
        
        const alreadyClaimed = prize && GameStorage.isPrizeClaimed(this.gameId);
        const escapedReward = prize ? prize.reward.replace(/'/g, "\\'") : '';
        
        screen.innerHTML = `
            <div style="text-align: center; color: white;">
                <h2 style="font-size: 2rem; margin-bottom: 1rem;">${won ? '🎉' : '😅'}</h2>
                <p style="font-size: 1.5rem; margin-bottom: 2rem;">${message}</p>
                ${prize ? (`<div style="margin-bottom:1rem;"><strong style="font-size:1.25rem;">${prize.emoji} ${prize.title}</strong><p style="margin:0.25rem 0 0 0; color:var(--text-secondary);">Premio: ${escapedReward}</p></div>`) : ''}
                <div style="display:flex; gap:0.5rem; justify-content:center;">
                    <button class="btn btn-primary" onclick="location.reload()">Volver a Jugar</button>
                    ${prize ? (alreadyClaimed ? `<button class="btn btn-secondary" disabled style="opacity:0.5;">✓ Premio Reclamado</button>` : `<button class="btn btn-secondary" onclick="GameStorage.setPrizeClaimed('${this.gameId}'); alert('¡Premio reclamado: ${escapedReward}!')">Reclamar Premio</button>`) : ''}
                </div>
            </div>
        `;
        
        const gameEl = document.querySelector('.game-container');
        const container = gameEl && gameEl.parentElement ? gameEl.parentElement : document.getElementById('gameContainer');
        if (container) {
            container.appendChild(screen);
        }
    }
    
    // Reiniciar el juego individual
    resetGame() {
        GameStorage.resetGameData(this.gameId);
        this.score = 0;
        this.sessionMaxScore = 0;
        this.updateScore();
    }
}

// ========================
// JUEGO 1: MEMORIA
// ========================
class MemoryGame extends BaseGame {
    constructor() {
        super('memory');  // Pasar gameId único
        this.cards = [];
        this.flipped = [];
        this.matched = [];
        this.moves = 0;
        this.maxMoves = 16;
    }
    
    render(container) {
        this.container = container;
        this.initializeDeck();
        
        // Asegurarse de que el container está limpio ANTES de renderizar
        container.innerHTML = '';
        
        container.innerHTML = `
            <div style="max-width: 500px; margin: 0 auto;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 2rem; align-items: center;">
                    <div>
                        <h2 style="margin: 0; color: var(--primary);">🎮 Juego de Memoria</h2>
                        <p style="margin: 0.5rem 0 0 0; color: var(--text-secondary);">Encuentra los pares</p>
                    </div>
                    <div style="text-align: right;">
                        <p style="margin: 0;">Puntuación: <strong id="memory-score">0</strong></p>
                        <p style="margin: 0.5rem 0 0 0;">Movimientos: <strong id="memory-moves">0</strong></p>
                        <p style="margin: 0.5rem 0 0 0;">Encontrados: <strong id="memory-matched">0</strong>/8</p>
                    </div>
                </div>
                <div class="memory-game" id="memory-grid"></div>
            </div>
        `;
        
        this.renderCards();
        this.updateScore();
    }
    
    initializeDeck() {
        const emojis = ['🌟', '🎨', '🎭', '🎪', '🎯', '🎲', '🎸', '🎬'];
        this.cards = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
    }
    
    renderCards() {
        const grid = document.getElementById('memory-grid');
        if (!grid) {
            log.error('Elemento memory-grid no encontrado');
            return;
        }
        
        grid.innerHTML = '';
        
        this.cards.forEach((emoji, index) => {
            const card = document.createElement('div');
            card.className = 'memory-card';
            card.dataset.index = index;
            card.dataset.emoji = emoji;
            card.textContent = this.matched.includes(index) ? emoji : '?';
            
            if (this.matched.includes(index)) {
                card.classList.add('flipped');
            }
            
            card.addEventListener('click', () => this.flipCard(index, card));
            grid.appendChild(card);
        });
    }
    
    flipCard(index, element) {
        if (!this.gameActive || this.flipped.includes(index) || this.matched.includes(index)) {
            return;
        }
        
        this.flipped.push(index);
        element.textContent = element.dataset.emoji;
        element.classList.add('flipped');
        
        if (this.flipped.length === 2) {
            this.moves++;
            const movesEl = document.getElementById('memory-moves');
            if (movesEl) {
                movesEl.textContent = this.moves;
            }
            
            this.checkMatch();
        }
    }
    
    checkMatch() {
        const [first, second] = this.flipped;
        const firstEmoji = this.cards[first];
        const secondEmoji = this.cards[second];
        
        if (firstEmoji === secondEmoji) {
            this.matched.push(first, second);
            const matchedEl = document.getElementById('memory-matched');
            if (matchedEl) {
                matchedEl.textContent = this.matched.length / 2;
            }
            this.flipped = [];
            this.addScore(10);
            
            if (this.matched.length === this.cards.length) {
                setTimeout(() => this.gameOver(true), 500);
            }
        } else {
            setTimeout(() => {
                this.flipped.forEach(idx => {
                    const card = document.querySelector(`.memory-card[data-index="${idx}"]`);
                    if (card && !this.matched.includes(idx)) {
                        card.textContent = '?';
                        card.classList.remove('flipped');
                    }
                });
                this.flipped = [];
            }, 1000);
        }
    }
}

// ========================
// JUEGO 2: LÓGICA
// ========================
class LogicGame extends BaseGame {
    constructor() {
        super('logic');  // Pasar gameId único
        this.currentProblem = 0;
        this.correctAnswers = 0;
        this.problems = [
            {
                question: '¿Cuál es el siguiente número? 2, 4, 6, 8, ?',
                options: [10, 12, 14],
                correct: 0
            },
            {
                question: '¿Completa la secuencia: A, C, E, G, ?',
                options: ['I', 'H', 'J'],
                correct: 0
            },
            {
                question: '¿Cuál número no pertenece? 5, 10, 15, 20, 23',
                options: [20, 23, 15],
                correct: 1
            },
            {
                question: '¿Cuál es el patrón? 1, 1, 2, 3, 5, 8, ?',
                options: [13, 12, 11],
                correct: 0
            },
            {
                question: '¿Qué letra sigue? B, D, F, H, ?',
                options: ['J', 'I', 'K'],
                correct: 0
            },
            {
                question: '¿Cuál es el siguiente en la serie? 3, 6, 12, 24, ?',
                options: [36, 48, 50],
                correct: 1
            },
            {
                question: '¿Qué número completa la serie? 100, 90, 81, 73, ?',
                options: [64, 66, 68],
                correct: 1
            },
            {
                question: '¿Cuál letra no pertenece? A, E, I, O, U, X',
                options: ['X', 'A', 'E'],
                correct: 0
            },
            {
                question: '¿Cuál es el siguiente? 1, 4, 9, 16, 25, ?',
                options: [36, 35, 30],
                correct: 0
            },
            {
                question: '¿Completa la secuencia: 2, 6, 12, 20, 30, ?',
                options: [40, 42, 45],
                correct: 1
            },
            {
                question: '¿Qué sigue en la serie? Z, Y, X, W, V, ?',
                options: ['U', 'T', 'S'],
                correct: 0
            },
            {
                question: '¿Cuál número falta? 5, 10, 20, ?, 80',
                options: [40, 35, 50],
                correct: 0
            },
            {
                question: '¿Qué letra completa? D, E, F, G, H, I, J, ?',
                options: ['K', 'L', 'M'],
                correct: 0
            },
            {
                question: '¿Cuál es el patrón? 11, 22, 33, 44, ?',
                options: [55, 54, 56],
                correct: 0
            },
            {
                question: '¿Qué número sigue? 2, 3, 5, 7, 11, ?',
                options: [13, 12, 15],
                correct: 0
            }
        ];
        this.rounds = this.problems.length;
    }
    
    render(container) {
        // Limpiar COMPLETAMENTE el container antes de renderizar
        container.innerHTML = '';
        
        container.innerHTML = `
            <div style="max-width: 600px; margin: 0 auto;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 2rem;">
                    <h2 style="margin: 0;">🧩 Juego de Lógica</h2>
                    <div style="text-align: right;">
                        <p style="margin: 0;">Puntuación: <strong id="logic-score">0</strong></p>
                        <p style="margin: 0.5rem 0 0 0;">Progreso: <strong id="logic-progress">1</strong>/${this.rounds}</p>
                        <p style="margin: 0.5rem 0 0 0;">Correctas: <strong id="logic-correct">0</strong></p>
                    </div>
                </div>
                <div id="logic-game"></div>
            </div>
        `;
        // Reordenar problemas para que cambien cada partida
        BaseGame.shuffleArray(this.problems);
        this.currentProblem = 0;
        this.correctAnswers = 0;
        this.updateScore();
        this.showProblem();
    }
    
    showProblem() {
        const gameDiv = document.getElementById('logic-game');
        if (!gameDiv) {
            log.error('Elemento logic-game no encontrado');
            return;
        }
        
        const problem = this.problems[this.currentProblem];
        if (!problem) {
            log.error('Problema no encontrado en índice:', this.currentProblem);
            return;
        }
        
        if (!window.logicGame) {
            log.warn('Referencia window.logicGame no disponible');
        }
        
        gameDiv.innerHTML = `
            <div class="quiz-game">
                <div class="quiz-question">
                    <h4>${problem.question}</h4>
                    <div class="options-grid">
                        ${problem.options.map((opt, idx) => `
                            <button class="option-btn" onclick="if(window.logicGame) window.logicGame.selectAnswer(${idx})">
                                ${opt}
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }
    
    selectAnswer(selectedIdx) {
        if (!this.gameActive || selectedIdx === undefined || selectedIdx === null) {
            log.warn('selectAnswer llamado en estado inválido');
            return;
        }
        
        const problem = this.problems[this.currentProblem];
        if (!problem) {
            log.error('Problema no encontrado en índice:', this.currentProblem);
            return;
        }
        
        if (selectedIdx === problem.correct) {
            this.correctAnswers++;
            this.addScore(20);
            showNotification('✅ ¡Correcto!', 'success');
        } else {
            showNotification('❌ Incorrecto. Intenta otra vez.', 'error');
        }
        
        const correctEl = document.getElementById('logic-correct');
        if (correctEl) {
            correctEl.textContent = this.correctAnswers;
        }
        
        this.currentProblem++;
        
        if (this.currentProblem < this.problems.length) {
            setTimeout(() => {
                if (this.gameActive) {
                    const progressEl = document.getElementById('logic-progress');
                    if (progressEl) {
                        progressEl.textContent = this.currentProblem + 1;
                    }
                    this.showProblem();
                }
            }, 1000);
        } else {
            setTimeout(() => this.gameOver(true), 500);
        }
    }
}

// ========================
// JUEGO 3: ATENCIÓN VISUAL
// ========================
class AttentionGame extends BaseGame {
    constructor() {
        super('attention');  // Pasar gameId único
        this.spots = [];
        this.foundSpots = [];
        this.totalSpots = 5;
    }
    
    render(container) {
        // Limpiar COMPLETAMENTE el container antes de renderizar
        container.innerHTML = '';
        
        container.innerHTML = `
            <div style="max-width: 600px; margin: 0 auto;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 2rem;">
                    <h2 style="margin: 0;">👁️ Atención Visual</h2>
                    <div style="text-align: right;">
                        <p style="margin: 0;">Puntuación: <strong id="attention-score">0</strong></p>
                        <p style="margin: 0.5rem 0 0 0;">Encontrados: <strong id="attention-found">0</strong>/${this.totalSpots}</p>
                    </div>
                </div>
                <div class="game-image" id="attention-game">
                    <p style="color: white; margin: 0; line-height: 300px;">Busca y haz click en los puntos verdes</p>
                </div>
                <p style="text-align: center; color: var(--text-secondary);">Haz click en los círculos que encuentres</p>
            </div>
        `;
        
        this.updateScore();
        this.generateSpots();
    }
    
    generateSpots() {
        const gameEl = document.getElementById('attention-game');
        if (!gameEl) {
            log.error('Elemento attention-game no encontrado');
            return;
        }
        
        const rect = gameEl.getBoundingClientRect();
        
        this.spots = [];
        
        for (let i = 0; i < this.totalSpots; i++) {
            const x = Math.random() * (rect.width - 60);
            const y = Math.random() * (rect.height - 60);
            
            const spot = document.createElement('div');
            spot.className = 'game-image spot';
            spot.style.left = x + 'px';
            spot.style.top = y + 'px';
            spot.dataset.index = i;
            
            spot.addEventListener('click', (e) => {
                e.stopPropagation();
                this.findSpot(i, spot);
            });
            
            gameEl.appendChild(spot);
            this.spots.push({ element: spot, index: i });
        }
    }
    
    findSpot(index, element) {
        if (this.foundSpots.includes(index)) return;
        
        this.foundSpots.push(index);
        element.classList.add('found');
        this.addScore(20);
        
        const foundEl = document.getElementById('attention-found');
        if (foundEl) {
            foundEl.textContent = this.foundSpots.length;
        }
        
        if (this.foundSpots.length === this.totalSpots) {
            setTimeout(() => this.gameOver(true), 300);
        }
    }
}

// ========================
// JUEGO 4: REFLEJOS
// ========================
class ReflexGame extends BaseGame {
    constructor() {
        super('reflexes');  // Pasar gameId único
        this.reactionTimes = [];
        this.rounds = 5;
        this.currentRound = 0;
    }
    
    render(container) {
        // Limpiar COMPLETAMENTE el container antes de renderizar
        container.innerHTML = '';
        
        container.innerHTML = `
            <div style="max-width: 500px; margin: 0 auto; text-align: center;">
                <h2 style="margin: 0 0 1rem 0;">⚡ Reflejos</h2>
                <p style="color: var(--text-secondary); margin-bottom: 1rem;">El botón cambiará de color. ¡Haz click lo más rápido posible!</p>
                <p style="color: var(--text-secondary); margin-bottom: 2rem;">Puntuación: <strong id="reflexes-score">0</strong></p>
                <div class="reflex-game">
                    <button class="reflex-button waiting" id="reflex-button">Preparándose...</button>
                    <div style="margin-top: 2rem;">
                        <p>Ronda: <strong id="reflexes-round">1</strong>/5</p>
                        <p>Tiempo promedio: <strong id="reflexes-avg-time">--ms</strong></p>
                    </div>
                </div>
            </div>
        `;
        
        this.updateScore();
        this.startRound();
    }
    
    startRound() {
        const button = document.getElementById('reflex-button');
        if (!button) {
            log.error('Elemento reflex-button no encontrado');
            this.gameOver(false);
            return;
        }
        
        button.classList.remove('active');
        button.classList.add('waiting');
        button.textContent = 'Espera...';
        button.disabled = true;
        
        const delay = 1000 + Math.random() * 4000;
        
        setTimeout(() => {
            const startTime = Date.now();
            button.classList.remove('waiting');
            button.classList.add('active');
            button.textContent = '¡AHORA!';
            button.disabled = false;
            
            const clickHandler = () => {
                const reactionTime = Date.now() - startTime;
                this.reactionTimes.push(reactionTime);
                button.removeEventListener('click', clickHandler);
                this.displayReactionTime(reactionTime);
            };
            
            button.addEventListener('click', clickHandler);
        }, delay);
    }
    
    displayReactionTime(time) {
        this.currentRound++;
        showNotification(`⏱️ Tiempo: ${time}ms`, 'info');
        this.addScore(100 - Math.min(time / 10, 100));
        
        const roundEl = document.getElementById('reflexes-round');
        if (roundEl) {
            roundEl.textContent = this.currentRound;
        }
        
        if (this.currentRound < this.rounds) {
            setTimeout(() => this.startRound(), 2000);
        } else {
            if (this.reactionTimes && this.reactionTimes.length > 0) {
                const avgTime = this.reactionTimes.reduce((a, b) => a + b) / this.reactionTimes.length;
                const avgTimeEl = document.getElementById('reflexes-avg-time');
                if (avgTimeEl) {
                    avgTimeEl.textContent = Math.round(avgTime) + 'ms';
                }
                
                setTimeout(() => {
                    const message = `¡Juego Terminado!\nTiempo promedio: ${Math.round(avgTime)}ms\nPuntuación: ${Math.round(this.score)}`;
                    this.gameOver(true);
                }, 1000);
            } else {
                log.error('No hay datos de tiempo de reacción');
                this.gameOver(false);
            }
        }
    }
}

// ========================
// JUEGO 5: QUIZ EDUCATIVO
// ========================
class QuizGame extends BaseGame {
    constructor() {
        super('quiz');  // Pasar gameId único
        this.currentQuestion = 0;
        this.correctAnswers = 0;
        this.questions = [
            {
                question: '¿Cuál es la capital de Francia?',
                options: ['París', 'Lyon', 'Marsella'],
                correct: 0
            },
            {
                question: '¿Cuál es el planeta más grande del sistema solar?',
                options: ['Saturno', 'Júpiter', 'Neptuno'],
                correct: 1
            },
            {
                question: '¿En qué año se inventó el teléfono?',
                options: ['1876', '1895', '1850'],
                correct: 0
            },
            {
                question: '¿Cuál es el río más largo de América del Sur?',
                options: ['Orinoco', 'Amazonas', 'Paraná'],
                correct: 1
            },
            {
                question: '¿Cuántos continentes hay en la Tierra?',
                options: ['6', '7', '8'],
                correct: 1
            },
            {
                question: '¿Cuál es la capital de España?',
                options: ['Barcelona', 'Madrid', 'Valencia'],
                correct: 1
            },
            {
                question: '¿Cuál es el océano más grande del mundo?',
                options: ['Atlántico', 'Índico', 'Pacífico'],
                correct: 2
            },
            {
                question: '¿En qué año se inventó la bombilla?',
                options: ['1879', '1890', '1865'],
                correct: 0
            },
            {
                question: '¿Cuál es la montaña más alta del mundo?',
                options: ['K2', 'Monte Everest', 'Kilimanjaro'],
                correct: 1
            },
            {
                question: '¿Cuántos lados tiene un pentágono?',
                options: ['4', '5', '6'],
                correct: 1
            },
            {
                question: '¿Cuál es el gas más abundante en la atmósfera?',
                options: ['Oxígeno', 'Nitrógeno', 'Dióxido de carbono'],
                correct: 1
            },
            {
                question: '¿En qué país se encuentra la Gran Muralla?',
                options: ['Japón', 'Tailandia', 'China'],
                correct: 2
            },
            {
                question: '¿Cuántos huesos tiene un adulto humano?',
                options: ['186', '206', '216'],
                correct: 1
            },
            {
                question: '¿Cuál es el animal terrestre más rápido?',
                options: ['Caballo', 'Guepardo', 'Gacela'],
                correct: 1
            },
            {
                question: '¿En qué año se firmó la Declaración de Independencia de EE.UU.?',
                options: ['1774', '1776', '1778'],
                correct: 1
            }
        ];
        this.rounds = this.questions.length;
    }
    
    render(container) {
        // Limpiar COMPLETAMENTE el container antes de renderizar
        container.innerHTML = '';
        
        container.innerHTML = `
            <div style="max-width: 600px; margin: 0 auto;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 2rem;">
                    <h2 style="margin: 0;">📚 Quiz Educativo</h2>
                    <div style="text-align: right;">
                        <p style="margin: 0;">Puntuación: <strong id="quiz-score">0</strong></p>
                        <p style="margin: 0.5rem 0 0 0;">Pregunta: <strong id="quiz-question-num">1</strong>/${this.rounds}</p>
                        <p style="margin: 0.5rem 0 0 0;">Correctas: <strong id="quiz-correct">0</strong></p>
                    </div>
                </div>
                <div id="quiz-container"></div>
            </div>
        `;
        // Barajar preguntas para que cambien cada partida
        BaseGame.shuffleArray(this.questions);
        this.currentQuestion = 0;
        this.correctAnswers = 0;
        this.updateScore();
        this.showQuestion();
    }
    
    showQuestion() {
        const container = document.getElementById('quiz-container');
        if (!container) {
            log.error('Elemento quiz-container no encontrado');
            return;
        }
        
        const question = this.questions[this.currentQuestion];
        if (!question) {
            log.error('Pregunta no encontrada en índice:', this.currentQuestion);
            return;
        }
        
        if (!window.quizGame) {
            log.warn('Referencia window.quizGame no disponible');
        }
        
        container.innerHTML = `
            <div class="quiz-game">
                <div class="quiz-question">
                    <h4>${question.question}</h4>
                    <div class="quiz-options">
                        ${question.options.map((opt, idx) => `
                            <button class="quiz-option" onclick="if(window.quizGame) window.quizGame.answerQuestion(${idx})">
                                ${opt}
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }
    
    answerQuestion(selectedIdx) {
        if (!this.gameActive || selectedIdx === undefined || selectedIdx === null) {
            log.warn('answerQuestion llamado en estado inválido');
            return;
        }
        
        const question = this.questions[this.currentQuestion];
        if (!question) {
            log.error('Pregunta no encontrada en índice:', this.currentQuestion);
            return;
        }
        
        const options = document.querySelectorAll('.quiz-option');
        
        if (!options || options.length === 0) {
            log.warn('Opciones no encontradas en el DOM');
            return;
        }
        
        options.forEach((opt, idx) => {
            opt.disabled = true;
            if (idx === question.correct) {
                opt.classList.add('correct');
            } else if (idx === selectedIdx && selectedIdx !== question.correct) {
                opt.classList.add('incorrect');
            }
        });
        
        if (selectedIdx === question.correct) {
            this.correctAnswers++;
            this.addScore(25);
            showNotification('✅ ¡Correcto!', 'success');
        } else {
            showNotification('❌ Respuesta incorrecta', 'error');
        }
        
        const correctQuizEl = document.getElementById('quiz-correct');
        if (correctQuizEl) {
            correctQuizEl.textContent = this.correctAnswers;
        }
        
        this.currentQuestion++;
        
        if (this.currentQuestion < this.questions.length) {
            setTimeout(() => {
                if (this.gameActive) {
                    const questionNumEl = document.getElementById('quiz-question-num');
                    if (questionNumEl) {
                        questionNumEl.textContent = this.currentQuestion + 1;
                    }
                    this.showQuestion();
                }
            }, 1500);
        } else {
            setTimeout(() => {
                const percentage = (this.correctAnswers / this.rounds) * 100;
                const message = `¡Quiz Terminado!\nRespuestas correctas: ${this.correctAnswers}/${this.rounds}\nPuntuación: ${Math.round(percentage)}%`;
                this.gameOver(true);
            }, 1000);
        }
    }
}

// ========================
// INICIALIZAR GAME MANAGER
// ========================
let gameManager;

document.addEventListener('DOMContentLoaded', () => {
    gameManager = new GameManager();
    
    // Exportar al contexto global
    window.gameManager = gameManager;
    window.logicGame = null;
    window.quizGame = null;
});

// Funciones globales para iniciar juegos
window.startGame = function(gameName) {
    gameManager.startGame(gameName);
};

window.closeGame = function() {
    gameManager.closeGame();
};

// Exportar clases
window.BaseGame = BaseGame;
window.MemoryGame = MemoryGame;
window.LogicGame = LogicGame;
window.AttentionGame = AttentionGame;
window.ReflexGame = ReflexGame;
window.QuizGame = QuizGame;
