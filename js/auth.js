/* ============================================================
   SIGNA - Autenticación JavaScript
   Lógica completa con Firebase y EmailJS
   ============================================================ */

// ============================================================
// 1. CONFIGURACIÓN DE FIREBASE
// ============================================================

const FIREBASE_CONFIG = {
    apiKey: "AIzaSyDU7v9c6RJzL7mZ9k5Q3pXwLqM2nR8tYvA",
    authDomain: "signa-authentication.firebaseapp.com",
    projectId: "signa-authentication",
    storageBucket: "signa-authentication.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef1234567890"
};

// ============================================================
// 2. INICIALIZACIÓN
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar Firebase
    firebase.initializeApp(FIREBASE_CONFIG);
    
    // Inicializar EmailJS
    emailjs.init({
        publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
        privateKey: "YOUR_EMAILJS_PRIVATE_KEY"
    });

    // Configurar event listeners de formularios
    setupFormListeners();
    
    // Monitorear estado de autenticación
    firebase.auth().onAuthStateChanged(handleAuthStateChange);
});

// ============================================================
// 3. UTILIDADES
// ============================================================

/**
 * Validar formato de email
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validar fortaleza de contraseña
 * Requisitos: mínimo 8 caracteres, mayúscula, minúscula, número
 */
function isStrongPassword(password) {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
}

/**
 * Validar nombre (mínimo 3 caracteres)
 */
function isValidName(name) {
    return name.trim().length >= 3;
}

/**
 * Mostrar/ocultar contraseña
 */
function togglePasswordVisibility(inputId) {
    const input = document.getElementById(inputId);
    const currentType = input.type;
    input.type = currentType === 'password' ? 'text' : 'password';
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

/**
 * Mostrar modal de carga
 */
function showLoadingModal(text = 'Procesando...') {
    const modal = document.getElementById('loadingModal');
    document.getElementById('loadingText').textContent = text;
    modal.classList.add('show');
}

/**
 * Ocultar modal de carga
 */
function hideLoadingModal() {
    document.getElementById('loadingModal').classList.remove('show');
}

/**
 * Mostrar modal de éxito
 */
function showSuccessModal(title, message) {
    const modal = document.getElementById('successModal');
    document.getElementById('successTitle').textContent = title;
    document.getElementById('successMessage').textContent = message;
    modal.classList.add('show');
}

/**
 * Ocultar modal de éxito
 */
function hideSuccessModal() {
    document.getElementById('successModal').classList.remove('show');
}

/**
 * Cambiar de formulario
 */
function switchForm(formName) {
    // Ocultar todos los formularios
    document.querySelectorAll('.auth-form-container').forEach(form => {
        form.classList.remove('active');
    });
    
    // Mostrar el formulario seleccionado
    document.getElementById(formName).classList.add('active');
    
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
}

/**
 * Manejar cierre del modal de éxito
 */
function handleSuccessClose() {
    hideSuccessModal();
    // Redirigir a página principal después de registro exitoso
    window.location.href = 'index.html';
}

// ============================================================
// 4. CONFIGURACIÓN DE EVENT LISTENERS
// ============================================================

function setupFormListeners() {
    // Formulario de Login
    document.getElementById('loginFormElement').addEventListener('submit', handleLogin);
    
    // Formulario de Registro
    document.getElementById('registerFormElement').addEventListener('submit', handleRegister);
    
    // Formulario de Recuperación de Contraseña
    document.getElementById('forgotFormElement').addEventListener('submit', handleForgotPassword);
    
    // Validación en tiempo real
    document.getElementById('loginEmail').addEventListener('blur', validateLoginEmail);
    document.getElementById('registerEmail').addEventListener('blur', validateRegisterEmail);
    document.getElementById('registerPassword').addEventListener('input', validateRegisterPassword);
    document.getElementById('registerConfirmPassword').addEventListener('blur', validateConfirmPassword);
}

// ============================================================
// 5. VALIDACIONES EN TIEMPO REAL
// ============================================================

function validateLoginEmail() {
    const email = document.getElementById('loginEmail').value;
    clearErrorMessage('loginEmail');
    
    if (!email) {
        showErrorMessage('loginEmail', 'El correo es requerido');
        return false;
    }
    
    if (!isValidEmail(email)) {
        showErrorMessage('loginEmail', 'Ingresa un correo válido');
        return false;
    }
    
    return true;
}

function validateRegisterEmail() {
    const email = document.getElementById('registerEmail').value;
    clearErrorMessage('registerEmail');
    
    if (!email) {
        showErrorMessage('registerEmail', 'El correo es requerido');
        return false;
    }
    
    if (!isValidEmail(email)) {
        showErrorMessage('registerEmail', 'Ingresa un correo válido');
        return false;
    }
    
    return true;
}

function validateRegisterPassword() {
    const password = document.getElementById('registerPassword').value;
    clearErrorMessage('registerPassword');
    
    if (!password) {
        return true; // No mostrar error si está vacío
    }
    
    if (password.length < 8) {
        showErrorMessage('registerPassword', 'Mínimo 8 caracteres');
        return false;
    }
    
    if (!isStrongPassword(password)) {
        showErrorMessage('registerPassword', 'Incluye mayúscula, minúscula y número');
        return false;
    }
    
    return true;
}

function validateConfirmPassword() {
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    clearErrorMessage('registerConfirmPassword');
    
    if (password !== confirmPassword) {
        showErrorMessage('registerConfirmPassword', 'Las contraseñas no coinciden');
        return false;
    }
    
    return true;
}

// ============================================================
// 6. MANEJO DE AUTENTICACIÓN
// ============================================================

/**
 * Monitorea cambios en el estado de autenticación
 */
function handleAuthStateChange(user) {
    if (user) {
        console.log('Usuario autenticado:', user.email);
        // Si está autenticado, redirigir a la página principal
        // Descomentar cuando esté lista la integración completa
        // window.location.href = 'index.html';
    } else {
        console.log('Usuario no autenticado');
    }
}

/**
 * Manejo del registro
 */
async function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    const terms = document.getElementById('registerTerms').checked;
    
    // Limpiar mensajes previos
    document.querySelectorAll('.error-message').forEach(msg => {
        msg.textContent = '';
        msg.classList.remove('show');
    });
    
    // Validaciones
    let isValid = true;
    
    if (!isValidName(name)) {
        showErrorMessage('registerName', 'Ingresa un nombre válido (mínimo 3 caracteres)');
        isValid = false;
    }
    
    if (!isValidEmail(email)) {
        showErrorMessage('registerEmail', 'Ingresa un correo válido');
        isValid = false;
    }
    
    if (!isStrongPassword(password)) {
        showErrorMessage('registerPassword', 'Incluye mayúscula, minúscula, número y mínimo 8 caracteres');
        isValid = false;
    }
    
    if (password !== confirmPassword) {
        showErrorMessage('registerConfirmPassword', 'Las contraseñas no coinciden');
        isValid = false;
    }
    
    if (!terms) {
        showErrorMessage('registerTerms', 'Debes aceptar los términos y condiciones');
        isValid = false;
    }
    
    if (!isValid) return;
    
    try {
        showLoadingModal('Creando tu cuenta...');
        
        // Crear usuario en Firebase
        const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;
        
        // Actualizar perfil del usuario
        await user.updateProfile({
            displayName: name
        });
        
        // Enviar correo de bienvenida
        await sendWelcomeEmail(email, name);
        
        // Enviar notificación al admin
        await sendAdminNotification(name, email, 'registro');
        
        hideLoadingModal();
        
        // Mostrar modal de éxito
        showSuccessModal(
            '¡Cuenta Creada Exitosamente!',
            `Bienvenido ${name}, tu cuenta ha sido creada. Se te enviará un correo de confirmación.`
        );
        
        // Limpiar formulario
        document.getElementById('registerFormElement').reset();
        
    } catch (error) {
        hideLoadingModal();
        handleAuthError(error, 'register');
    }
}

/**
 * Manejo del inicio de sesión
 */
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    // Limpiar mensajes previos
    document.querySelectorAll('.error-message').forEach(msg => {
        msg.textContent = '';
        msg.classList.remove('show');
    });
    
    // Validaciones básicas
    if (!email || !password) {
        showFormMessage('login', 'Completa todos los campos', 'error');
        return;
    }
    
    try {
        showLoadingModal('Iniciando sesión...');
        
        // Autenticar con Firebase
        const userCredential = await firebase.auth().signInWithEmailAndPassword(email, password);
        const user = userCredential.user;
        
        // Verificar si el email está verificado
        if (!user.emailVerified) {
            await user.sendEmailVerification();
            hideLoadingModal();
            showFormMessage(
                'login',
                'Por favor verifica tu email. Te enviamos un link de confirmación.',
                'info'
            );
            await firebase.auth().signOut();
            return;
        }
        
        hideLoadingModal();
        
        // Login exitoso
        showSuccessModal(
            '¡Bienvenido!',
            `Iniciando sesión como ${user.displayName || email}`
        );
        
        // Guardar datos en sessionStorage (no en localStorage por seguridad)
        sessionStorage.setItem('signa_user_id', user.uid);
        sessionStorage.setItem('signa_user_email', user.email);
        sessionStorage.setItem('signa_user_name', user.displayName || 'Usuario');
        
        // Redirigir después de 2 segundos
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
        
    } catch (error) {
        hideLoadingModal();
        handleAuthError(error, 'login');
    }
}

/**
 * Manejo de recuperación de contraseña
 */
async function handleForgotPassword(e) {
    e.preventDefault();
    
    const email = document.getElementById('forgotEmail').value.trim();
    
    clearErrorMessage('forgotEmail');
    
    if (!isValidEmail(email)) {
        showErrorMessage('forgotEmail', 'Ingresa un correo válido');
        return;
    }
    
    try {
        showLoadingModal('Enviando instrucciones...');
        
        // Enviar link de recuperación
        await firebase.auth().sendPasswordResetEmail(email);
        
        hideLoadingModal();
        
        // Enviar notificación por email
        await sendPasswordResetEmail(email);
        
        showFormMessage(
            'forgot',
            'Se ha enviado un link de recuperación a tu correo. Por favor verifica tu bandeja de entrada.',
            'success'
        );
        
        // Limpiar formulario
        document.getElementById('forgotFormElement').reset();
        
        // Volver a login después de 3 segundos
        setTimeout(() => {
            switchForm('loginForm');
        }, 3000);
        
    } catch (error) {
        hideLoadingModal();
        handleAuthError(error, 'forgot');
    }
}

/**
 * Manejo de errores de autenticación
 */
function handleAuthError(error, form) {
    console.error('Error de autenticación:', error);
    
    let message = 'Ocurrió un error. Intenta nuevamente.';
    
    switch (error.code) {
        case 'auth/email-already-in-use':
            message = 'Este correo ya está registrado. Intenta con otro.';
            showErrorMessage('registerEmail', message);
            break;
        case 'auth/weak-password':
            message = 'La contraseña es muy débil. Usa al menos 8 caracteres.';
            showErrorMessage('registerPassword', message);
            break;
        case 'auth/invalid-email':
            message = 'El correo no es válido.';
            showErrorMessage(form + 'Email', message);
            break;
        case 'auth/user-not-found':
            message = 'No existe una cuenta con este correo.';
            showFormMessage(form, message, 'error');
            break;
        case 'auth/wrong-password':
            message = 'Contraseña incorrecta.';
            showFormMessage(form, message, 'error');
            break;
        case 'auth/too-many-requests':
            message = 'Demasiados intentos fallidos. Intenta más tarde.';
            showFormMessage(form, message, 'error');
            break;
        default:
            showFormMessage(form, message, 'error');
    }
}

// ============================================================
// 7. ENVÍO DE CORREOS CON EMAILJS
// ============================================================

/**
 * Enviar correo de bienvenida
 */
async function sendWelcomeEmail(email, name) {
    try {
        const templateParams = {
            to_email: email,
            admin_email: "signa.2025.2026@gmail.com",
            user_name: name,
            user_email: email,
            message_type: "welcome",
            timestamp: new Date().toLocaleString('es-ES')
        };
        
        await emailjs.send(
            "YOUR_EMAILJS_SERVICE_ID",
            "welcome_template",
            templateParams
        );
        
        console.log('Correo de bienvenida enviado');
    } catch (error) {
        console.error('Error al enviar correo de bienvenida:', error);
    }
}

/**
 * Enviar correo de recuperación de contraseña
 */
async function sendPasswordResetEmail(email) {
    try {
        const templateParams = {
            to_email: email,
            admin_email: "signa.2025.2026@gmail.com",
            user_email: email,
            message_type: "password_reset",
            timestamp: new Date().toLocaleString('es-ES')
        };
        
        await emailjs.send(
            "YOUR_EMAILJS_SERVICE_ID",
            "password_reset_template",
            templateParams
        );
        
        console.log('Correo de recuperación enviado');
    } catch (error) {
        console.error('Error al enviar correo de recuperación:', error);
    }
}

/**
 * Notificar al admin sobre nuevo registro
 */
async function sendAdminNotification(name, email, type) {
    try {
        const templateParams = {
            to_email: "signa.2025.2026@gmail.com",
            notification_type: type,
            user_name: name,
            user_email: email,
            timestamp: new Date().toLocaleString('es-ES')
        };
        
        await emailjs.send(
            "YOUR_EMAILJS_SERVICE_ID",
            "admin_notification_template",
            templateParams
        );
        
        console.log('Notificación al admin enviada');
    } catch (error) {
        console.error('Error al enviar notificación al admin:', error);
    }
}

// ============================================================
// 8. FUNCIONES DE SESIÓN
// ============================================================

/**
 * Obtener usuario actual de sesión
 */
function getCurrentUser() {
    return {
        id: sessionStorage.getItem('signa_user_id'),
        email: sessionStorage.getItem('signa_user_email'),
        name: sessionStorage.getItem('signa_user_name')
    };
}

/**
 * Cerrar sesión
 */
async function logout() {
    try {
        await firebase.auth().signOut();
        sessionStorage.clear();
        window.location.href = 'auth.html';
    } catch (error) {
        console.error('Error al cerrar sesión:', error);
    }
}

/**
 * Verificar si el usuario está autenticado
 */
function isUserAuthenticated() {
    const user = getCurrentUser();
    return user.id && user.email;
}
