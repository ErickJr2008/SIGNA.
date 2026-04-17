# SIGNA - Sistema Completo de Autenticación
## Guía de Configuración Completa

---

## 📋 Tabla de Contenidos
1. [Requisitos Previos](#requisitos-previos)
2. [Configuración de Firebase](#configuración-de-firebase)
3. [Configuración de EmailJS](#configuración-de-emailjs)
4. [Integración en el Proyecto](#integración-en-el-proyecto)
5. [Pruebas](#pruebas)
6. [Troubleshooting](#troubleshooting)

---

## 🔧 Requisitos Previos

✅ Una cuenta de Google (para Firebase)
✅ Una cuenta de Gmail (para EmailJS - signa.2025.2026@gmail.com)
✅ Un navegador web moderno
✅ Conexión a Internet

---

## 🔐 Configuración de Firebase

### Paso 1: Crear Proyecto Firebase

1. Visita [Firebase Console](https://console.firebase.google.com/)
2. Haz clic en **"Agregar proyecto"**
3. Nombre del proyecto: `signa-authentication`
4. Acepta los términos y haz clic en **"Crear proyecto"**
5. Espera a que se complete (2-3 minutos)

### Paso 2: Configurar Autenticación

1. En la consola, ve a **Build → Authentication**
2. Haz clic en **"Comenzar"**
3. Selecciona **"Email/Contraseña"** como método de inicio de sesión
4. Activa las opciones:
   - ✅ Email/Contraseña
   - ✅ Correo con enlace (Email Link) - Opcional
5. Haz clic en **"Guardar"**

### Paso 3: Obtener Credenciales Firebase

1. Haz clic en el ícono de engranaje (⚙️) arriba a la izquierda
2. Selecciona **"Configuración del proyecto"**
3. Ve a la pestaña **"Apps"**
4. Haz clic en **"Agregar app"** y selecciona **"Web"**
5. Ingresa el nombre: `signa-web`
6. Marca la casilla **"También configuro Firebase Hosting para este app"**
7. Copia la sección de configuración que aparece:

```javascript
const FIREBASE_CONFIG = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### Paso 4: Reemplazar en el Código

1. Abre `js/auth.js`
2. Busca la sección **"CONFIGURACIÓN DE FIREBASE"**
3. Reemplaza el objeto `FIREBASE_CONFIG` con tus credenciales reales
4. **Guarda el archivo**

**⚠️ IMPORTANTE:** Aunque estas credenciales son públicas en navegadores web, sigue estas medidas:
- Habilita restricciones de dominio en Firebase
- Configura Reglas de Seguridad apropiadas
- Usa dominio verificado en producción

---

## 📧 Configuración de EmailJS

### Paso 1: Crear Cuenta en EmailJS

1. Visita [EmailJS.com](https://www.emailjs.com/)
2. Haz clic en **"Sign Up Free"**
3. Regístrate con tu gmail: `signa.2025.2026@gmail.com`
4. Completa el proceso de verificación

### Paso 2: Conectar Gmail

1. En el dashboard de EmailJS, ve a **"Email Services"**
2. Haz clic en **"Add New Service"**
3. Selecciona **"Gmail"**
4. Haz clic en **"Connect Account"**
5. Autoriza la conexión con tu cuenta Gmail
6. Copia el **Service ID** (ejemplo: `gmail_service`)

### Paso 3: Crear Plantillas de Email

Crea 3 plantillas:

#### **Plantilla 1: Welcome Email**
1. Ve a **"Email Templates"**
2. Haz clic en **"Create New Template"**
3. Nombre: `welcome_template`
4. Contenido:

```
Subject: ¡Bienvenido a SIGNA, {{user_name}}!

From: SIGNA <signa.2025.2026@gmail.com>
To: {{to_email}}

---

¡Hola {{user_name}}!

Bienvenido a SIGNA - Sistema Integral de Gestión, Navegación y Asistencia.

Detalles de tu cuenta:
📧 Email: {{user_email}}
📅 Fecha de registro: {{timestamp}}

Tu cuenta está lista para usar. Inicia sesión y explora todas las funcionalidades:
- 🎮 Juegos educativos e interactivos
- ♿ Herramientas de accesibilidad avanzada
- 💬 Asistente inteligente con IA
- 📚 Recursos educativos

Si no creaste esta cuenta, por favor ignora este mensaje.

¡Gracias por confiar en SIGNA!

Saludos,
El Equipo de SIGNA
```

5. Haz clic en **"Save"**
6. Copia el **Template ID** (en la URL): `welcome_template`

#### **Plantilla 2: Password Reset**
Nombre: `password_reset_template`

```
Subject: Instrucciones para Recuperar tu Contraseña - SIGNA

From: SIGNA <signa.2025.2026@gmail.com>
To: {{to_email}}

---

¡Hola!

Recibimos una solicitud para recuperar tu contraseña en SIGNA.

Para restablecer tu contraseña, haz clic en el enlace que enviamos a tu correo
(Nota: Este enlace será enviado automáticamente por Firebase)

Si no solicitaste esto, ignora este mensaje. Tu cuenta sigue siendo segura.

📅 Solicitud realizada: {{timestamp}}

¿Necesitas ayuda? Contacta con nuestro equipo de soporte.

Saludos,
El Equipo de SIGNA
```

#### **Plantilla 3: Admin Notification**
Nombre: `admin_notification_template`

```
Subject: [SIGNA] Nueva {{notification_type}} - {{user_name}}

From: SIGNA System <signa.2025.2026@gmail.com>
To: {{to_email}}

---

📊 NOTIFICACIÓN DE SISTEMA SIGNA

Tipo: {{notification_type}}
Usuario: {{user_name}}
Email: {{user_email}}
Timestamp: {{timestamp}}

---

Este es un mensaje automático del sistema SIGNA.
```

### Paso 4: Obtener Credenciales EmailJS

1. Ve a **"Account"** en EmailJS
2. Copia tu **Public Key**
3. Copia tu **Private Key** (guarda en lugar seguro)
4. Copia tu **Service ID** de Gmail

### Paso 5: Reemplazar en el Código

En `js/auth.js`, busca la sección **"INICIALIZACIÓN"** y reemplaza:

```javascript
emailjs.init({
    publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
    privateKey: "YOUR_EMAILJS_PRIVATE_KEY"
});
```

Con tus credenciales reales:

```javascript
emailjs.init({
    publicKey: "k1234567890abcdef",
    privateKey: "your_private_key_here"
});
```

Y luego busca las funciones de envío de email y reemplaza:

```javascript
await emailjs.send(
    "YOUR_EMAILJS_SERVICE_ID",  // Reemplaza con "gmail_service"
    "welcome_template",
    templateParams
);
```

---

## 🔗 Integración en el Proyecto

### Paso 1: Agregar Botón de Login en la Página Principal

En `index.html`, en la navbar, agrega:

```html
<button class="btn btn-primary" onclick="window.location.href='auth.html'">
    Iniciar Sesión
</button>
```

O en el navbar-logo:

```html
<a href="auth.html" class="nav-link auth-link">Acceso</a>
```

### Paso 2: Proteger Contenido (Opcional)

En el `<head>` de `index.html`, agrega:

```html
<script>
    // Si quieres requerir login para ver la página:
    if (!document.querySelector('[data-public]')) {
        // Verificar si está autenticado
        const isAuth = sessionStorage.getItem('signa_user_id');
        if (!isAuth && window.location.pathname.includes('dashboard')) {
            window.location.href = 'auth.html';
        }
    }
</script>
```

### Paso 3: Mostrar Nombre de Usuario (Opcional)

En el navbar, agrega:

```html
<div class="user-info" id="userInfo" style="display:none;">
    <span id="userName"></span>
    <button onclick="logout()" class="btn btn-small">Cerrar Sesión</button>
</div>

<script>
    function updateUserUI() {
        const user = getCurrentUser();
        if (user.id) {
            document.getElementById('userInfo').style.display = 'flex';
            document.getElementById('userName').textContent = `Hola, ${user.name}!`;
        }
    }
    updateUserUI();
</script>
```

---

## 🧪 Pruebas

### Prueba 1: Registro (Sign Up)

1. Abre `auth.html` en el navegador
2. Haz clic en "Regístrate aquí"
3. Completa el formulario:
   - Nombre: `Juan Prueba`
   - Email: `tuprueba@gmail.com`
   - Contraseña: `TestPassword123`
   - Confirmar: `TestPassword123`
   - Marca los términos
4. Haz clic en "Crear Cuenta"
5. Verifica que:
   - ✅ Aparezca modal de éxito
   - ✅ Recibas correo de bienvenida en `signa.2025.2026@gmail.com`
   - ✅ Se redirija a `index.html` después de 2 segundos

### Prueba 2: Inicio de Sesión (Login)

1. En `auth.html`, formulario de login
2. Ingresa las credenciales creadas
3. Verifica que:
   - ✅ Inicie sesión exitosamente
   - ✅ Guarde datos en sessionStorage
   - ✅ Redirija a `index.html`

### Prueba 3: Recuperación de Contraseña

1. Haz clic en "¿Olvidaste tu contraseña?"
2. Ingresa el email
3. Verifica que:
   - ✅ Recibas correo de recuperación
   - ✅ Puedas resetear contraseña desde Firebase

### Prueba 4: Validaciones

Intenta:
- ❌ Dejar campos vacios
- ❌ Usar email inválido
- ❌ Contraseña débil (corta, sin mayúscula)
- ✅ Debe mostrar errores apropiados

---

## 🐛 Troubleshooting

### Problema: "Firebase is not defined"
**Solución:** Asegúrate que los scripts de Firebase estén cargados:
```html
<script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js"></script>
```

### Problema: "emailjs is not defined"
**Solución:** Carga EmailJS antes de auth.js:
```html
<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/index.min.js"></script>
<script src="js/auth.js"></script>
```

### Problema: No se envían correos
**Solución:**
1. Verifica credentials de EmailJS en `auth.js`
2. Verifica que Gmail esté conectado en EmailJS
3. Comprueba en EmailJS dashboard → "Email Activity"
4. Gmail puede requerir permisos adicionales

### Problema: CORS Error
**Solución:**
1. En Firebase Console → Project Settings
2. Ve a "Authorized domains"
3. Agrega tu dominio (localhost:3000 para desarrollo)

### Problema: Credenciales no funcionan
**Solución:**
1. Verifica los valores en la consola del navegador (F12)
2. Asegúrate de copiar EXACTAMENTE (sin espacios)
3. Regenera las credenciales en Firebase Console

---

## 🚀 Deployment en Producción

### Para Netlify:

1. Crea repositorio en GitHub
2. Conecta con Netlify
3. Configura variables de entorno:
   ```
   REACT_APP_FIREBASE_API_KEY=...
   REACT_APP_EMAILJS_PUBLIC_KEY=...
   ```

### Para Firebase Hosting:

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### Para cPanel/Hosting Compartido:

1. Sube archivos vía FTP
2. Asegúrate HTTPS esté habilitado
3. Whitelist tu dominio en Firebase Console
4. Configure CORS headers si es necesario

---

## 📊 Estructura de Archivos

```
SIGNA/
├── auth.html              ← Página de autenticación
├── index.html             ← Página principal
├── css/
│   ├── style.css         ← Estilos principales
│   └── auth.css          ← Estilos de autenticación
├── js/
│   ├── main.js           ← JavaScript principal
│   ├── chatbot.js        ← Lógica del chatbot
│   └── auth.js           ← Lógica de autenticación
└── AUTHENTICATION_SETUP.md (este archivo)
```

---

## 🔒 Medidas de Seguridad Implementadas

✅ **Hashing de contraseñas:** Firebase maneja esto automáticamente
✅ **Validación de campos:** En cliente y servidor
✅ **HTTPS:** Requerido para autenticación
✅ **SessionStorage:** No localStorage (más seguro)
✅ **Verificación de email:** Obligatoria
✅ **Rate limiting:** Firebase protege contra fuerza bruta
✅ **SQL Injection:** No aplicable (sin backend tradicional)
✅ **XSS Protection:** Sanitización de entrada

---

## 📞 Contacto y Soporte

Para preguntas o problemas:
- 📧 Email: signa.2025.2026@gmail.com
- 📚 Documentación: Firebase.google.com / EmailJS.com
- 🔗 GitHub Issues: [Tu repositorio]

---

## 📄 Licencia

Este código es parte del proyecto SIGNA y se proporciona bajo licencia MIT.

---

**Última actualización:** Febrero 2026
**Status:** ✅ Producción-Ready
