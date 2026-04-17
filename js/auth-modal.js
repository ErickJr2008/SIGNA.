/* ============================================================
   SIGNA - Modal de Autenticación JavaScript
   Control de apertura/cierre del modal de login/registro
   ============================================================ */

// ============================================================
// VARIABLES GLOBALES
// ============================================================

const authModal = document.getElementById('authModal');
const authOverlay = document.getElementById('authOverlay');
const userBtn = document.getElementById('userBtn');
const closeBtn = document.getElementById('authModalClose');

// ============================================================
// INICIALIZACIÓN
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    setupAuthModalListeners();
    setupKeyboardShortcuts();
});

// ============================================================
// FUNCIONES PRINCIPALES
// ============================================================

/**
 * Configurar event listeners del modal
 */
function setupAuthModalListeners() {
    // Abrir modal al hacer clic en el botón de usuario
    userBtn.addEventListener('click', openAuthModal);

    // Cerrar modal al hacer clic en el botón X
    closeBtn.addEventListener('click', closeAuthModal);

    // Cerrar modal al hacer clic en el overlay
    authOverlay.addEventListener('click', closeAuthModal);

    // Prevenir cierre al hacer clic dentro del modal
    authModal.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

/**
 * Abrir modal de autenticación
 */
function openAuthModal() {
    authModal.classList.add('active');
    authOverlay.classList.add('active');

    // Prevenir scroll del body
    preventBodyScroll(true);

    // Enfocar el primer input para accesibilidad
    setTimeout(() => {
        const firstInput = authModal.querySelector('input:not([type="hidden"])');
        if (firstInput) {
            firstInput.focus();
        }
    }, 100);

    // Anunciar a lectores de pantalla
    announceToScreenReader('Modal de autenticación abierto. Presiona Escape para cerrar.');
}

/**
 * Cerrar modal de autenticación
 */
function closeAuthModal() {
    authModal.classList.remove('active');
    authOverlay.classList.remove('active');

    // Permitir scroll del body
    preventBodyScroll(false);

    // Devolver foco al botón de usuario
    userBtn.focus();

    // Anunciar a lectores de pantalla
    announceToScreenReader('Modal de autenticación cerrado.');
}

/**
 * Cambiar entre formularios (Mantener compatibilidad con auth.js)
 */
function switchForm(formName) {
    // Ocultar todos los formularios
    document.querySelectorAll('.auth-form-container').forEach(form => {
        form.classList.remove('active');
    });

    // Mostrar el formulario seleccionado
    const selectedForm = document.getElementById(formName);
    if (selectedForm) {
        selectedForm.classList.add('active');
    }

    // Limpiar todos los campos y errores
    document.querySelectorAll('.auth-form input').forEach(input => {
        input.value = '';
    });

    document.querySelectorAll('.error-message').forEach(msg => {
        msg.textContent = '';
        msg.classList.remove('show');
    });

    document.querySelectorAll('.auth-message').forEach(msg => {
        msg.classList.remove('show');
    });

    // Enfocar el primer input del nuevo formulario
    setTimeout(() => {
        const firstInput = selectedForm.querySelector('input:not([type="hidden"])');
        if (firstInput) {
            firstInput.focus();
        }
    }, 100);

    // Anunciar cambio a usuarios con lector de pantalla
    const formNames = {
        'loginForm': 'Formulario de inicio de sesión',
        'registerForm': 'Formulario de registro',
        'forgotForm': 'Formulario de recuperación de contraseña'
    };

    announceToScreenReader(formNames[formName] || `Formulario ${formName}`);
}

// ============================================================
// UTILIDADES
// ============================================================

/**
 * Prevenir/permitir scroll del body
 */
function preventBodyScroll(prevent) {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    if (prevent) {
        document.body.style.overflow = 'hidden';
        document.body.style.paddingRight = scrollbarWidth + 'px';
    } else {
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
    }
}

/**
 * Anunciar mensaje a lectores de pantalla
 */
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.style.position = 'absolute';
    announcement.style.left = '-9999px';
    announcement.textContent = message;

    document.body.appendChild(announcement);

    setTimeout(() => {
        announcement.remove();
    }, 1000);
}

/**
 * Mostrar/ocultar contraseña
 */
function togglePasswordVisibility(inputId) {
    const input = document.getElementById(inputId);
    if (input) {
        const currentType = input.type;
        input.type = currentType === 'password' ? 'text' : 'password';

        // Actualizar aria-label del botón
        const btn = input.nextElementSibling;
        if (btn && btn.classList.contains('toggle-password')) {
            const isPasswordVisible = input.type === 'text';
            btn.setAttribute('aria-label', isPasswordVisible ? 'Ocultar contraseña' : 'Mostrar contraseña');
        }
    }
}

/**
 * Validar email
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validar fortaleza de contraseña
 */
function isStrongPassword(password) {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
}

/**
 * Limpiar mensajes de error
 */
function clearErrorMessage(fieldId) {
    const errorElement = document.getElementById(fieldId + 'Error');
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}

/**
 * Mostrar mensaje de error
 */
function showErrorMessage(fieldId, message) {
    const errorElement = document.getElementById(fieldId + 'Error');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

/**
 * Mostrar mensaje en formulario
 */
function showFormMessage(formName, message, type = 'info') {
    const messageElement = document.getElementById(formName + 'Message');
    if (messageElement) {
        messageElement.textContent = message;
        messageElement.className = `auth-message show ${type}`;

        setTimeout(() => {
            messageElement.classList.remove('show');
        }, 5000);
    }
}

// ============================================================
// ATAJOS DE TECLADO
// ============================================================

/**
 * Configurar atajos de teclado
 */
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Escape para cerrar modal
        if (e.key === 'Escape' && authModal.classList.contains('active')) {
            closeAuthModal();
        }

        // Ctrl + Alt + U para abrir modal de usuario (acceso rápido)
        if (e.ctrlKey && e.altKey && e.key === 'u') {
            e.preventDefault();
            if (authModal.classList.contains('active')) {
                closeAuthModal();
            } else {
                openAuthModal();
            }
        }
    });
}

// ============================================================
// GESTOR DE FORMULARIOS Y VALIDACIÓN
// ============================================================

/**
 * Validar y enviar formulario de login
 */
function handleLogin(e) {
    if (e) e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    // Limpiar errores previos
    clearErrorMessage('loginEmail');
    clearErrorMessage('loginPassword');

    let isValid = true;

    // Validar email
    if (!email) {
        showErrorMessage('loginEmail', 'El email es requerido');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showErrorMessage('loginEmail', 'Por favor ingresa un email válido');
        isValid = false;
    }

    // Validar contraseña
    if (!password) {
        showErrorMessage('loginPassword', 'La contraseña es requerida');
        isValid = false;
    }

    if (isValid) {
        // Aquí iría la lógica de autenticación con Firebase
        showFormMessage('login', 'Iniciando sesión...', 'info');

        // Ejemplo de validación exitosa
        setTimeout(() => {
            showFormMessage('login', 'Sesión iniciada correctamente', 'success');
            setTimeout(() => {
                closeAuthModal();
            }, 1500);
        }, 1000);
    }
}

/**
 * Validar y enviar formulario de registro
 */
function handleRegister(e) {
    if (e) e.preventDefault();

    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value.trim();
    const confirmPassword = document.getElementById('registerConfirmPassword').value.trim();
    const terms = document.getElementById('registerTerms').checked;

    // Limpiar errores previos
    clearErrorMessage('registerName');
    clearErrorMessage('registerEmail');
    clearErrorMessage('registerPassword');
    clearErrorMessage('registerConfirmPassword');
    clearErrorMessage('registerTerms');

    let isValid = true;

    // Validar nombre
    if (!name || name.length < 3) {
        showErrorMessage('registerName', 'El nombre debe tener al menos 3 caracteres');
        isValid = false;
    }

    // Validar email
    if (!email) {
        showErrorMessage('registerEmail', 'El email es requerido');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showErrorMessage('registerEmail', 'Por favor ingresa un email válido');
        isValid = false;
    }

    // Validar contraseña
    if (!password) {
        showErrorMessage('registerPassword', 'La contraseña es requerida');
        isValid = false;
    } else if (!isStrongPassword(password)) {
        showErrorMessage('registerPassword', 'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número');
        isValid = false;
    }

    // Validar confirmación de contraseña
    if (password !== confirmPassword) {
        showErrorMessage('registerConfirmPassword', 'Las contraseñas no coinciden');
        isValid = false;
    }

    // Validar términos
    if (!terms) {
        showErrorMessage('registerTerms', 'Debes aceptar los términos y condiciones');
        isValid = false;
    }

    if (isValid) {
        // Aquí iría la lógica de registro con Firebase
        showFormMessage('register', 'Creando cuenta...', 'info');

        // Ejemplo de registro exitoso
        setTimeout(() => {
            showFormMessage('register', 'Cuenta creada correctamente', 'success');
            setTimeout(() => {
                closeAuthModal();
                switchForm('loginForm');
            }, 1500);
        }, 1000);
    }
}

/**
 * Validar y enviar formulario de recuperación de contraseña
 */
function handleForgotPassword(e) {
    if (e) e.preventDefault();

    const email = document.getElementById('forgotEmail').value.trim();

    // Limpiar errores previos
    clearErrorMessage('forgotEmail');

    let isValid = true;

    // Validar email
    if (!email) {
        showErrorMessage('forgotEmail', 'Por favor ingresa tu email');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showErrorMessage('forgotEmail', 'Por favor ingresa un email válido');
        isValid = false;
    }

    if (isValid) {
        showFormMessage('forgot', 'Enviando instrucciones...', 'info');

        // Ejemplo de envío exitoso
        setTimeout(() => {
            showFormMessage('forgot', 'Hemos enviado instrucciones a tu email', 'success');
            setTimeout(() => {
                switchForm('loginForm');
            }, 2000);
        }, 1000);
    }
}

// ============================================================
// CONFIGURAR EVENT LISTENERS DE FORMULARIOS
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    // Formulario de Login
    const loginForm = document.getElementById('loginFormElement');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Formulario de Registro
    const registerForm = document.getElementById('registerFormElement');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Formulario de Recuperación de Contraseña
    const forgotForm = document.getElementById('forgotFormElement');
    if (forgotForm) {
        forgotForm.addEventListener('submit', handleForgotPassword);
    }

    // Validación en tiempo real
    const loginEmail = document.getElementById('loginEmail');
    if (loginEmail) {
        loginEmail.addEventListener('blur', () => {
            const email = loginEmail.value.trim();
            if (email && !isValidEmail(email)) {
                showErrorMessage('loginEmail', 'Email inválido');
            } else {
                clearErrorMessage('loginEmail');
            }
        });
    }

    const registerEmail = document.getElementById('registerEmail');
    if (registerEmail) {
        registerEmail.addEventListener('blur', () => {
            const email = registerEmail.value.trim();
            if (email && !isValidEmail(email)) {
                showErrorMessage('registerEmail', 'Email inválido');
            } else {
                clearErrorMessage('registerEmail');
            }
        });
    }

    const registerPassword = document.getElementById('registerPassword');
    if (registerPassword) {
        registerPassword.addEventListener('input', () => {
            const password = registerPassword.value.trim();
            if (password && !isStrongPassword(password)) {
                showErrorMessage('registerPassword', 'Contraseña débil');
            } else if (password) {
                clearErrorMessage('registerPassword');
            }
        });
    }

    const registerConfirmPassword = document.getElementById('registerConfirmPassword');
    if (registerConfirmPassword) {
        registerConfirmPassword.addEventListener('blur', () => {
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = registerConfirmPassword.value;
            if (confirmPassword && password !== confirmPassword) {
                showErrorMessage('registerConfirmPassword', 'Las contraseñas no coinciden');
            } else {
                clearErrorMessage('registerConfirmPassword');
            }
        });
    }
});

// ============================================================
// EXPORTAR FUNCIONES GLOBALES (Para compatibilidad)
// ============================================================

// Hacer funciones disponibles globalmente si es necesario para la integración con auth.js
window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.switchForm = switchForm;
window.togglePasswordVisibility = togglePasswordVisibility;
window.showErrorMessage = showErrorMessage;
window.showFormMessage = showFormMessage;
window.clearErrorMessage = clearErrorMessage;
window.isValidEmail = isValidEmail;
window.isStrongPassword = isStrongPassword;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.handleForgotPassword = handleForgotPassword;
