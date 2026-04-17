# 🏗️ ARQUITECTURA Y FLUJO DEL SISTEMA

## 📊 Diagrama de Flujo

```
┌─────────────────────────────────────────────────────────────────────┐
│                      SIGNA - PÁGINA PRINCIPAL                        │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │ NAVBAR: [Logo] [Menu] [Inicio] [¿Qué es?] [👤 Usuario] [🌙] │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                          ↑                                            │
│                    Click aquí                                         │
│                          ↓                                            │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │                    <!-- OVERLAY -->                          │   │
│  │  ┌────────────────────────────────────────────────────────┐  │   │
│  │  │             MODAL AUTH (POPUP)                          │  │   │
│  │  │  ┌──────────────────────────────────────────────────┐  │  │   │
│  │  │  │  Bienvenido        [× CERRAR]                   │  │  │   │
│  │  │  │  ¿Ya tienes cuenta?                             │  │  │   │
│  │  │  │                                                 │  │  │   │
│  │  │  │  Email:      [________________]                │  │  │   │
│  │  │  │  Contraseña: [________________] [👁]           │  │  │   │
│  │  │  │                                                 │  │  │   │
│  │  │  │  [INICIAR SESIÓN]                              │  │  │   │
│  │  │  │                                                 │  │  │   │
│  │  │  │  ¿No tienes cuenta? [Regístrate]              │  │  │   │
│  │  │  └──────────────────────────────────────────────────┘  │  │   │
│  │  │                                                        │  │   │
│  │  │  [Se puede cerrar con X, ESC, o click fuera]         │  │   │
│  │  └────────────────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │ RESTO DE LA PÁGINA (hero, servicios, juegos, etc.)          │   │
│  └──────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Flujo de Estados

```
                    ┌─────────────┐
                    │  INICIALIZAR│
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
              ┌─────│ MODAL OCULTO │
              │     └──────────────┘
              │             │
              │      Click "Usuario"
              │             │
              │     ┌───────▼────────┐
              │     │ MODAL VISIBLE   │
              │     │ (Con animación) │
              │     └───────┬────────┘
              │             │
              │    ┌────────┴────────────┐
              │    │                      │
              │   [Cambiar Formula]  [Escribir datos]
              │    │                      │
              │    └────────┬─────────────┘
              │             │
              │        Click Cerrar (3 opciones)
              │        1. X en esquina
              │        2. Click fuera
              │        3. Tecla ESC
              │             │
              └─────────────▼
                   MODAL OCULTO
```

---

## 📦 Estructura de Archivos

```
SIGNA/
│
├── index.html *MODIFICADO*
│   ├── Meta tags
│   ├── Links CSS
│   │   ├── css/style.css
│   │   └── css/auth-modal.css *NUEVO*
│   ├── Navbar
│   │   └── Botón Usuario *NUEVO*
│   ├── Secciones principales
│   ├── Modal de Auth *NUEVO*
│   │   ├── Overlay
│   │   ├── Botón Cerrar
│   │   └── 3 Formularios
│   └── Scripts
│       ├── js/auth-modal.js *NUEVO*
│       ├── js/main.js
│       ├── js/accessibility.js
│       ├── js/chatbot.js
│       └── js/games.js
│
├── css/
│   ├── style.css
│   ├── auth-modal.css *NUEVO* (661 líneas)
│   │   ├── Variables CSS
│   │   ├── Botón Usuario
│   │   ├── Overlay
│   │   ├── Modal
│   │   ├── Formularios
│   │   ├── Inputs
│   │   ├── Validaciones
│   │   ├── Animaciones
│   │   ├── Responsive
│   │   └── Accesibilidad
│   └── auth-navbar-integration.css
│
├── js/
│   ├── main.js
│   ├── accessibility.js
│   ├── chatbot.js
│   ├── games.js
│   ├── auth.js
│   ├── auth-helpers.js
│   └── auth-modal.js *NUEVO* (320+ líneas)
│       ├── Inicialización
│       ├── Event Listeners
│       ├── Abrir/Cerrar Modal
│       ├── Cambiar Formularios
│       ├── Validaciones
│       ├── Manejo de Formularios
│       ├── Accesibilidad
│       ├── Atajos de Teclado
│       └── Funciones Globales
│
├── auth.html (Sin cambios - página separada)
│
└── Documentación:
    ├── AUTHENTICATION_ON_DEMAND.md *NUEVO*
    ├── TESTING_AUTH_MODAL.md *NUEVO*
    └── QUICK_START_AUTH.md *NUEVO*
```

---

## 🧩 Componentes del Modal

```
┌────────────────────────────────────────────────────────────┐
│                    MODAL CONTAINER                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                  auth-modal                          │  │
│  │  ┌────────────────────────────────────────────────┐  │  │
│  │  │            auth-modal-content                  │  │  │
│  │  │                                                │  │  │
│  │  │  ┌─────────────────────────────────────────┐  │  │  │
│  │  │  │        auth-modal-close (X)             │  │  │  │
│  │  │  └─────────────────────────────────────────┘  │  │  │
│  │  │                                                │  │  │
│  │  │  ┌─────────────────────────────────────────┐  │  │  │
│  │  │  │    auth-form-container (activo)         │  │  │  │
│  │  │  │                                         │  │  │  │
│  │  │  │  ┌───────────────────────────────────┐ │  │  │  │
│  │  │  │  │  auth-form-header                 │ │  │  │  │
│  │  │  │  │  <h2>Bienvenido</h2>             │ │  │  │  │
│  │  │  │  │  <p>Inicia sesión</p>           │ │  │  │  │
│  │  │  │  └───────────────────────────────────┘ │  │  │  │
│  │  │  │                                         │  │  │  │
│  │  │  │  ┌───────────────────────────────────┐ │  │  │  │
│  │  │  │  │        auth-form                  │ │  │  │  │
│  │  │  │  │                                   │ │  │  │  │
│  │  │  │  │  ┌─────────────────────────────┐ │ │  │  │  │
│  │  │  │  │  │   form-group                │ │ │  │  │  │
│  │  │  │  │  │   <label>Email</label>      │ │ │  │  │  │
│  │  │  │  │  │   <input><icon>📧</icon>   │ │ │  │  │  │
│  │  │  │  │  │   <error-msg>               │ │ │  │  │  │
│  │  │  │  │  └─────────────────────────────┘ │ │  │  │  │
│  │  │  │  │                                   │ │  │  │  │
│  │  │  │  │  ┌─────────────────────────────┐ │ │  │  │  │
│  │  │  │  │  │   form-group                │ │ │  │  │  │
│  │  │  │  │  │   <label>Contraseña</label> │ │ │  │  │  │
│  │  │  │  │  │   <input><toggle>👁</toggle>│ │ │  │  │  │
│  │  │  │  │  │   <error-msg>               │ │ │  │  │  │
│  │  │  │  │  └─────────────────────────────┘ │ │  │  │  │
│  │  │  │  │                                   │ │  │  │  │
│  │  │  │  │  <button>Iniciar Sesión</button> │ │  │  │  │
│  │  │  │  └───────────────────────────────────┘ │  │  │  │
│  │  │  │                                         │  │  │  │
│  │  │  │  ┌───────────────────────────────────┐ │  │  │  │
│  │  │  │  │      auth-divider                 │ │  │  │  │
│  │  │  │  │      ────────── O ────────────    │ │  │  │  │
│  │  │  │  └───────────────────────────────────┘ │  │  │  │
│  │  │  │                                         │  │  │  │
│  │  │  │  ┌───────────────────────────────────┐ │  │  │  │
│  │  │  │  │      auth-links                   │ │  │  │  │
│  │  │  │  │  [¿Olvidaste contraseña?]       │ │  │  │  │
│  │  │  │  │  ¿No tienes? [Regístrate]       │ │  │  │  │
│  │  │  │  └───────────────────────────────────┘ │  │  │  │
│  │  │  │                                         │  │  │  │
│  │  │  │  ┌───────────────────────────────────┐ │  │  │  │
│  │  │  │  │      auth-message                 │ │  │  │  │
│  │  │  │  │  (Error, éxito, o info)         │ │  │  │  │
│  │  │  │  └───────────────────────────────────┘ │  │  │  │
│  │  │  │                                         │  │  │  │
│  │  │  └─────────────────────────────────────────┘  │  │  │
│  │  │                                                │  │  │
│  │  │   [Similar para registerForm y forgotForm]    │  │  │
│  │  │                                                │  │  │
│  │  └──────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│             ┌──────────────────────────────────────┐           │
│             │        auth-overlay                  │           │
│             │    (Fondo oscuro con blur)           │           │
│             │    (Click aquí cierra modal)         │           │
│             └──────────────────────────────────────┘           │
└────────────────────────────────────────────────────────────────┘
```

---

## 🎛️ Estados CSS

```
OVERLAY
├── Inactivo (.auth-overlay)
│   └── opacity: 0, visibility: hidden
│
└── Activo (.auth-overlay.active)
    └── opacity: 1, visibility: visible

MODAL
├── Inactivo (.auth-modal)
│   └── opacity: 0, visibility: hidden
│   └── transform: scale(0.95)
│
└── Activo (.auth-modal.active)
    └── opacity: 1, visibility: visible
    └── transform: scale(1)

FORMULARIOS
├── Inactivo (.auth-form-container)
│   └── display: none
│
└── Activo (.auth-form-container.active)
    └── display: block
    └── animation: fadeIn 0.3s

INPUTS
├── Normal
│   └── border: 2px solid --gray-200
│
├── Focus
│   └── border-color: --primary
│   └── box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1)
│
└── Error (:invalid)
    └── border-color: #f56565
```

---

## 🔌 Integración JavaScript

```javascript
// Inicialización
DOMContentLoaded
    ↓
    setupAuthModalListeners()
    setupKeyboardShortcuts()
    ↓
Ready para usar

// Event Listeners
userBtn.click()
    ↓
    openAuthModal()
    ├── authModal.classList.add('active')
    ├── authOverlay.classList.add('active')
    ├── preventBodyScroll(true)
    ├── Focus en primer input
    └── announceToScreenReader()

authOverlay.click() ó closeBtn.click() ó ESC
    ↓
    closeAuthModal()
    ├── authModal.classList.remove('active')
    ├── authOverlay.classList.remove('active')
    ├── preventBodyScroll(false)
    ├── Focus al botón usuario
    └── announceToScreenReader()

Form.submit()
    ↓
    handleLogin/Register/ForgotPassword()
    ├── Validación de campos
    ├── Si inválido → showErrorMessage()
    └── Si válido → Firebase/Backend

// Cambiar Formularios
Link.click("switchForm('registerForm')")
    ↓
    switchForm('registerForm')
    ├── Ocultar todos los formularios
    ├── Mostrar el seleccionado
    ├── Limpiar campos y errores
    ├── Focus en primer input
    └── announceToScreenReader()
```

---

## 📱 Breakpoints Responsivos

```
RESPONSIVE CONFIG
├── Desktop (1024px+)
│   ├── Modal: 500px ancho, centrado
│   ├── Botón Usuario: Con texto
│   ├── Padding: 40px
│   └── Overlay: Con blur
│
├── Tablet (768px - 1023px)
│   ├── Modal: 95% ancho, centrado
│   ├── Botón Usuario: Con texto
│   ├── Padding: 32px
│   └── Fuentes: Reducidas
│
└── Móvil (<768px)
    │
    ├── Small Tablet (480px - 767px)
    │   ├── Modal: 95% ancho, centrado
    │   ├── Botón Usuario: Icono solamente
    │   ├── Padding: 24px
    │   └── Fuentes: Más pequeñas
    │
    └── Mobile (< 480px)
        ├── Modal: Drawer desde ABAJO
        ├── Modal: 100% ancho
        ├── Modal: Altura automática
        ├── Botón Usuario: Icono solamente
        ├── Padding: 16px - 24px
        ├── Inputs: font-size 16px (iOS)
        └── Transición: Slide up/down
```

---

## 🎭 Estados de Animación

```
ENTRADA (cuando abre):

Overlay:
  opacity: 0 → 1  (300ms)
  
Modal:
  scale: 0.95 → 1.0  (300ms, cubic-bezier)
  opacity: 0 → 1      (300ms)

Resultado: Efecto "zoom in" suave

SALIDA (cuando cierra):

Overlay:
  opacity: 1 → 0  (300ms)
  
Modal:
  scale: 1.0 → 0.95  (300ms)
  opacity: 1 → 0      (300ms)

Resultado: Efecto "zoom out" suave
```

---

## 🔐 Validaciones

```
LOGIN FORM
├── Email
│   ├── Requerido
│   ├── Formato válido
│   └── Error: "Email inválido"
│
└── Contraseña
    ├── Requerida
    └── Error: "Contraseña requerida"

REGISTRO FORM
├── Nombre
│   ├── Requerido
│   ├── Mínimo 3 caracteres
│   └── Error: "Mínimo 3 caracteres"
│
├── Email
│   ├── Requerido
│   ├── Formato válido
│   └── Error: "Email inválido"
│
├── Contraseña
│   ├── Requerida
│   ├── Mínimo 8 caracteres
│   ├── Debe tener mayúscula
│   ├── Debe tener minúscula
│   ├── Debe tener número
│   └── Error específico
│
├── Confirmar Contraseña
│   ├── Debe coincidir
│   └── Error: "No coinciden"
│
└── Términos
    ├── Debe estar checkeado
    └── Error: "Debes aceptar"

RECUPERACIÓN FORM
└── Email
    ├── Requerido
    ├── Formato válido
    └── Error: "Email inválido"
```

---

## 🎨 Paleta de Colores

```
PRIMARY: #667eea (Azul)
SECONDARY: #764ba2 (Púrpura)
ACCENT: #f093fb (Rosa)

BACKGROUNDS:
├── bg-primary: #ffffff (Blanco)
├── bg-secondary: #f8f9ff (Gris muy claro)
└── bg-tertiary: #eff1f8 (Gris claro)

TEXT:
├── text-primary: #1a1a2e (Casi negro)
├── text-secondary: #6b7485 (Gris)
└── text-light: #b0b4c8 (Gris claro)

GRAYS:
├── gray-100: #f8f9ff
├── gray-200: #e8ebf5
├── gray-300: #d4daea
├── gray-400: #a0a8c8
└── gray-500: #6b7485

ALERTS:
├── success: #48bb78 (Verde)
├── error: #f56565 (Rojo)
├── warning: #ed8936 (Naranja)
└── info: #667eea (Azul)

DARK MODE:
├── bg-primary: #0f0f1e
├── bg-secondary: #16192e
├── bg-tertiary: #1d2139
├── text-primary: #f0f1ff
└── text-secondary: #b0b4c8
```

---

## 🎯 Casos de Uso

```
CASO 1: Usuario nuevo visitando por primera vez
├── Ve página principal normal
├── Click en "Usuario"
├── Modal abierto con Login
├── Click en "Regístrate"
├── Completa registro
└── Login automático

CASO 2: Usuario olvidó contraseña
├── Click en "Usuario"
├── Modal abierto con Login
├── Click en "¿Olvidaste?"
├── Ingresa email
└── Recibe instrucciones

CASO 3: Usuario cierra modal accidentalmente
├── Click en "Usuario" nuevamente
├── Modal abierto con último formulario
├── Puede continuar

CASO 4: Usuario en móvil
├── Click en "Usuario" (solo icono)
├── Modal aparece desde abajo
├── Completa formulario
├── Cierra con X o ESC
└── Modal desaparece

CASO 5: Usuario con lector de pantalla
├── TAB: navega entre elementos
├── Anuncios automáticos
├── Botones claramente etiquetados
├── Focus indicators visibles
└── Acceso completo
```

---

¡La arquitectura está completa y lista! 🎉
