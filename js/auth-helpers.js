/* ============================================================
   SIGNA - Funciones Auxiliares de Autenticación
   Funciones opcionales para integración avanzada
   ============================================================ */

// ============================================================
// 1. INTEGRACIÓN CON NAVBAR
// ============================================================

/**
 * Actualizar UI de navegación basada en estado de autenticación
 */
function updateAuthUI() {
    const user = getCurrentUser();
    
    if (user.id) {
        // Usuario autenticado
        showAuthenticatedUI(user);
    } else {
        // Usuario no autenticado
        showLoginUI();
    }
}

function showAuthenticatedUI(user) {
    const navControls = document.querySelector('.nav-controls');
    if (navControls) {
        const html = `
            <div class="user-menu" id="userMenu">
                <button class="btn-user-profile" onclick="toggleUserMenu()">
                    <span class="user-avatar">${user.name.charAt(0).toUpperCase()}</span>
                    <span class="user-name">${user.name}</span>
                </button>
                <div class="user-dropdown" id="userDropdown" style="display:none;">
                    <a href="#perfil" class="dropdown-item">Perfil</a>
                    <a href="#configuracion" class="dropdown-item">Configuración</a>
                    <a href="#historial" class="dropdown-item">Mi Historial</a>
                    <hr>
                    <a href="#" onclick="logout()" class="dropdown-item logout">Cerrar Sesión</a>
                </div>
            </div>
        `;
        navControls.insertAdjacentHTML('afterbegin', html);
    }
}

function showLoginUI() {
    const navControls = document.querySelector('.nav-controls');
    if (navControls) {
        const html = `
            <button class="btn btn-primary" onclick="window.location.href='auth.html'">
                Iniciar Sesión
            </button>
        `;
        navControls.insertAdjacentHTML('afterbegin', html);
    }
}

function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) {
        dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
    }
}

// ============================================================
// 2. PROTECCIÓN DE RUTAS
// ============================================================

/**
 * Verificar si el usuario puede acceder a una ruta protegida
 */
function canAccessRoute(routeName) {
    const user = getCurrentUser();
    const protectedRoutes = ['dashboard', 'perfil', 'historial'];
    
    if (protectedRoutes.includes(routeName) && !user.id) {
        return false;
    }
    
    return true;
}

/**
 * Redirigir a login si no está autenticado
 */
function requireAuth() {
    const user = getCurrentUser();
    if (!user.id) {
        window.location.href = 'auth.html?redirect=' + window.location.pathname;
        return false;
    }
    return true;
}

// ============================================================
// 3. MANEJO DE SESIÓN
// ============================================================

/**
 * Guardar datos adicionales de usuario
 */
function saveUserProfile(additionalData) {
    const user = getCurrentUser();
    if (user.id) {
        sessionStorage.setItem('signa_user_profile', JSON.stringify(additionalData));
    }
}

/**
 * Obtener datos de perfil
 */
function getUserProfile() {
    const profile = sessionStorage.getItem('signa_user_profile');
    return profile ? JSON.parse(profile) : {};
}

/**
 * Actualizar última actividad
 */
function updateLastActivity() {
    sessionStorage.setItem('signa_last_activity', new Date().getTime());
}

/**
 * Verificar si la sesión ha expirado (30 minutos de inactividad)
 */
function checkSessionExpiry() {
    const lastActivity = sessionStorage.getItem('signa_last_activity');
    if (lastActivity) {
        const timeDiff = new Date().getTime() - parseInt(lastActivity);
        const thirtyMinutes = 30 * 60 * 1000;
        
        if (timeDiff > thirtyMinutes) {
            logout();
            return false;
        }
    }
    return true;
}

// ============================================================
// 4. HISTORIAL DE USUARIO
// ============================================================

/**
 * Guardar evento de usuario
 */
function logUserEvent(eventName, eventData = {}) {
    const user = getCurrentUser();
    if (!user.id) return;
    
    const event = {
        id: Date.now(),
        name: eventName,
        data: eventData,
        timestamp: new Date().toISOString(),
        userId: user.id
    };
    
    // Guardar en sessionStorage (máximo 10 eventos)
    let events = JSON.parse(sessionStorage.getItem('signa_user_events') || '[]');
    events.push(event);
    if (events.length > 10) {
        events = events.slice(-10);
    }
    sessionStorage.setItem('signa_user_events', JSON.stringify(events));
    
    console.log('Evento registrado:', event);
}

/**
 * Obtener historial de eventos
 */
function getUserEvents() {
    const events = sessionStorage.getItem('signa_user_events');
    return events ? JSON.parse(events) : [];
}

/**
 * Limpiar historial de eventos
 */
function clearUserEvents() {
    sessionStorage.removeItem('signa_user_events');
}

// ============================================================
// 5. VALIDACIONES AVANZADAS
// ============================================================

/**
 * Verificar si email pertenece a dominio autorizado
 */
function isAuthorizedEmail(email) {
    const authorizedDomains = ['@signa.com', '@education.com', '@school.com'];
    return authorizedDomains.some(domain => email.endsWith(domain));
}

/**
 * Detectar intentos de ataque
 */
function detectSuspiciousActivity(attempts = 5, timeWindow = 60000) {
    let loginAttempts = JSON.parse(sessionStorage.getItem('signa_failed_attempts') || '[]');
    const now = Date.now();
    
    // Limpiar intentos antiguos
    loginAttempts = loginAttempts.filter(attempt => now - attempt < timeWindow);
    
    if (loginAttempts.length >= attempts) {
        return true; // Actividad sospechosa detectada
    }
    
    return false;
}

/**
 * Registrar intento fallido
 */
function recordFailedAttempt() {
    let attempts = JSON.parse(sessionStorage.getItem('signa_failed_attempts') || '[]');
    attempts.push(Date.now());
    sessionStorage.setItem('signa_failed_attempts', JSON.stringify(attempts));
}

// ============================================================
// 6. EXPORTAR DATOS DE USUARIO (GDPR)
// ============================================================

/**
 * Exportar datos del usuario en formato JSON
 */
function exportUserData() {
    const user = getCurrentUser();
    const profile = getUserProfile();
    const events = getUserEvents();
    
    const data = {
        user: user,
        profile: profile,
        events: events,
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `signa-user-data-${user.id}.json`;
    link.click();
}

// ============================================================
// 7. AUTENTICACIÓN BIOMÉTRICA (Opcional - Futuro)
// ============================================================

/**
 * Inicializar autenticación biométrica
 */
async function initBiometric() {
    if (!window.PublicKeyCredential) {
        console.log('WebAuthn no está soportado');
        return false;
    }
    
    try {
        const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
        return available;
    } catch (error) {
        console.error('Error verificando biometric:', error);
        return false;
    }
}

// ============================================================
// 8. INTEGRACIÓN CON REDES SOCIALES (Futuro)
// ============================================================

/**
 * Estructura para futuro login con Google
 */
function loginWithGoogle() {
    if (!firebase.auth()) return;
    
    const provider = new firebase.auth.GoogleAuthProvider();
    firebase.auth().signInWithPopup(provider)
        .then(result => {
            const user = result.user;
            sessionStorage.setItem('signa_user_id', user.uid);
            sessionStorage.setItem('signa_user_email', user.email);
            sessionStorage.setItem('signa_user_name', user.displayName);
            window.location.href = 'index.html';
        })
        .catch(error => {
            console.error('Error en login de Google:', error);
        });
}

/**
 * Estructura para futuro login con GitHub
 */
function loginWithGithub() {
    if (!firebase.auth()) return;
    
    const provider = new firebase.auth.GithubAuthProvider();
    firebase.auth().signInWithPopup(provider)
        .then(result => {
            const user = result.user;
            sessionStorage.setItem('signa_user_id', user.uid);
            sessionStorage.setItem('signa_user_email', user.email);
            sessionStorage.setItem('signa_user_name', user.displayName);
            window.location.href = 'index.html';
        })
        .catch(error => {
            console.error('Error en login de GitHub:', error);
        });
}

// ============================================================
// 9. LOGGING Y DEBUGGING
// ============================================================

/**
 * Logger de eventos de autenticación
 */
const authLogger = {
    log: function(message, data = {}) {
        console.log(`[SIGNA AUTH] ${message}`, data);
    },
    
    error: function(message, error) {
        console.error(`[SIGNA AUTH ERROR] ${message}`, error);
    },
    
    warn: function(message, data = {}) {
        console.warn(`[SIGNA AUTH WARN] ${message}`, data);
    },
    
    debug: function(message, data = {}) {
        if (DEBUG_MODE) {
            console.debug(`[SIGNA AUTH DEBUG] ${message}`, data);
        }
    }
};

const DEBUG_MODE = false; // Cambiar a true para debug

// ============================================================
// 10. MONITORES DE SESIÓN
// ============================================================

/**
 * Iniciar monitor de sesión
 */
function startSessionMonitor() {
    // Verificar sesión cada 5 minutos
    setInterval(() => {
        if (!checkSessionExpiry()) {
            console.warn('Sesión expirada');
        }
        updateLastActivity();
    }, 5 * 60 * 1000);
    
    // Limpiar datos al cerrar navegador
    window.addEventListener('beforeunload', () => {
        logUserEvent('session_end', {
            duration: new Date().getTime() - parseInt(sessionStorage.getItem('signa_session_start') || 0)
        });
    });
}

/**
 * Registrar inicio de sesión
 */
function recordSessionStart() {
    sessionStorage.setItem('signa_session_start', new Date().getTime());
    logUserEvent('session_start', {
        userAgent: navigator.userAgent
    });
}

// ============================================================
// 11. INICIALIZACIÓN AL CARGAR
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    // Actualizar UI de autenticación
    updateAuthUI();
    
    // Iniciar monitor de sesión
    if (getCurrentUser().id) {
        startSessionMonitor();
        recordSessionStart();
    }
    
    // Monitorear actividad
    document.addEventListener('click', updateLastActivity);
    document.addEventListener('keypress', updateLastActivity);
});

// ============================================================
// 12. UTILIDADES DE DEBUGGING
// ============================================================

/**
 * Mostrar info de sesión en consola
 */
function debugSession() {
    console.group('📊 SIGNA Session Debug');
    console.log('Current User:', getCurrentUser());
    console.log('User Profile:', getUserProfile());
    console.log('User Events:', getUserEvents());
    console.log('Session Start:', sessionStorage.getItem('signa_session_start'));
    console.log('Last Activity:', sessionStorage.getItem('signa_last_activity'));
    console.groupEnd();
}

/**
 * Limpiar sesión de desarrollo
 */
function clearDevSession() {
    sessionStorage.clear();
    localStorage.clear();
    console.log('Session limpiada');
    window.location.reload();
}
