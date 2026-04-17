# 🧪 GUÍA DE PRUEBAS RÁPIDAS

## ✅ Checklist de Pruebas Funcionales

### 1. VISUALIZACIÓN INICIAL
- [ ] Abrir `index.html` en navegador
- [ ] Verificar que el botón "Usuario" está visible en la navbar
- [ ] Verificar que el modal de autenticación NO está visible
- [ ] Verificar que formularios NO están en la página principal

### 2. ABRIR MODAL
- [ ] Click en botón "Usuario" en navbar
- [ ] Verificar que overlay aparece
- [ ] Verificar que modal aparece con animación
- [ ] Verificar que el fondo tiene efecto blur
- [ ] Verificar que el focus va al primer input
- [ ] Verificar que el botón X está visible en esquina superior derecha

### 3. FORMULARIO DE LOGIN
- [ ] Intentar enviar sin llenar campos → Ver errores
- [ ] Ingresa email inválido → Ver error específico
- [ ] Ingresa contraseña → Acepta
- [ ] Click en ojo → Muestra/oculta contraseña
- [ ] Click en "¿Olvidaste tu contraseña?" → Cambia form
- [ ] Click en "Regístrate aquí" → Cambia form

### 4. FORMULARIO DE REGISTRO
- [ ] Nombre: Menos de 3 caracteres → Error
- [ ] Email: Inválido → Error
- [ ] Contraseña: Débil (sin mayúscula/número) → Error
- [ ] Confirmar: Diferente a contraseña → Error
- [ ] Rechaza términos → Deshabilitado botón
- [ ] Acepta términos → Habilitado botón
- [ ] Click en toggle password → Muestra/oculta

### 5. FORMULARIO DE RECUPERACIÓN
- [ ] Click en "¿Olvidaste tu contraseña?"
- [ ] Intentar enviar sin email → Error
- [ ] Email inválido → Error
- [ ] Email válido → Muestra éxito
- [ ] Click en "Volver al inicio de sesión" → Cambia form

### 6. CERRAR MODAL (3 formas)

#### Opción 1: Click en X
- [ ] Click en el botón X en esquina superior derecha
- [ ] Modal desaparece suavemente
- [ ] Overlay desaparece
- [ ] Focus vuelve al botón Usuario

#### Opción 2: Click fuera del modal
- [ ] Click en el área oscura (overlay)
- [ ] Modal desaparece suavemente
- [ ] Overlay desaparece
- [ ] Focus vuelve al botón Usuario

#### Opción 3: Tecla ESC
- [ ] Presionar ESC en teclado
- [ ] Modal desaparece suavemente
- [ ] Focus vuelve al botón Usuario

### 7. ATAJOS DE TECLADO
- [ ] ESC: Cierra modal cuando está abierto
- [ ] Ctrl + Alt + U: Abre/cierra modal

### 8. NAVEGACIÓN POR TECLADO
- [ ] Tab: Navega entre inputs
- [ ] Shift + Tab: Navega hacia atrás
- [ ] Enter en forma: Envía formulario
- [ ] Tab en último campo: Va a botón
- [ ] Tab en botón: Va al siguiente elemento

### 9. VALIDACIONES EN TIEMPO REAL
- [ ] Email: Blur después de ingresar
- [ ] Contraseña (registro): Al escribir
- [ ] Confirmar contraseña: Blur después

### 10. RESPONSIVIDAD

#### Desktop (1024px+)
- [ ] Modal centrado
- [ ] Botón Usuario con texto
- [ ] Scroll dentro del modal si es muy largo
- [ ] Overlay con blur

#### Tablet (768px)
- [ ] Modal ajustado al ancho
- [ ] Padding reducido
- [ ] Fuentes legibles
- [ ] Inputs accesibles

#### Móvil (≤480px)
- [ ] **Modal tipo drawer** (desde abajo)
- [ ] Botón Usuario solo muestra icono
- [ ] Modal ocupa ancho completo
- [ ] Modal es cerrable arriba
- [ ] Inputs font-size 16px (evita zoom iOS)

### 11. MODO OSCURO
- [ ] Abrir panel de accesibilidad (botón 🎨)
- [ ] Click en "🌙 Oscuro"
- [ ] Modal también en modo oscuro
- [ ] Inputs con fondo oscuro
- [ ] Texto legible
- [ ] Colores acordes

### 12. ALTO CONTRASTE
- [ ] Abrir panel de accesibilidad
- [ ] Click en "⚡ Contraste"
- [ ] Modal con bordes gruesos
- [ ] Colores en blanco y negro
- [ ] Completamente visible

### 13. ACCESIBILIDAD
- [ ] Abrir DevTools (F12)
- [ ] Console: Sin errores de JavaScript
- [ ] Accessibility Inspector: Estructura correcta
- [ ] ARIA labels: Presentes en botones
- [ ] Focus indicators: Visibles en azul

### 14. NAVEGACIÓN GENERAL
- [ ] Escroll en página principal: Modal no interfiere
- [ ] Modal abierto: Página detrás no scrollea
- [ ] Modal cerrado: Página vuelve a scrollear normalmente
- [ ] Cambio de formulario: Scroll dentro del modal si es necesario

### 15. REUTILIZACIÓN
- [ ] Abrir y cerrar modal: 5 veces
- [ ] Cambiar entre formularios: Múltiples veces
- [ ] Validaciones: Funcionan consistentemente
- [ ] Mensajes: Se limpian correctamente

---

## 🔍 Test de Validación

### Emails válidos ✅
- usuario@example.com
- test.email@domain.co.uk
- user+tag@service.org

### Emails inválidos ❌
- usuario (sin @)
- @example.com (sin usuario)
- usuario@ (sin dominio)
- usuario@.com (sin dominio)

### Contraseñas válidas ✅
- Password123
- SecureP@ss2024
- MyP@ss8

### Contraseñas inválidas ❌
- pass (menos de 8)
- PASSWORD (sin minúscula)
- password (sin mayúscula)
- PASSWORD1 (sin minúscula)
- Pasword1 (válida, similar arriba)

---

## 🖼️ Inspección Visual

### Estados de los inputs:
- [ ] Hover: Borde más oscuro
- [ ] Focus: Borde azul + shadow
- [ ] Error: Borde rojo
- [ ] Válido: Borde azul

### Botones:
- [ ] Normal: Gradiente visible
- [ ] Hover: Sombra más oscura + eleva
- [ ] Active/Click: Se aplasta levemente
- [ ] Disabled: Opacidad reducida

### Modal:
- [ ] Entrada: Zoom in suave
- [ ] Salida: Zoom out suave
- [ ] Overlay: Blur correcto
- [ ] Scrollbar: Personalizada azul

---

## 📌 Checklist DevTools

### Console (F12 → Console)
```javascript
// Verificar que las funciones existen:
typeof openAuthModal // "function"
typeof closeAuthModal // "function"
typeof switchForm // "function"
typeof togglePasswordVisibility // "function"

// Probar manualmente:
openAuthModal() // Abre modal
closeAuthModal() // Cierra modal
switchForm('registerForm') // Cambia a registro
```

### Elements (F12 → Elements)
- [ ] Inspeccionar botón Usuario: Clase `btn-user`
- [ ] Inspeccionar modal: ID `authModal`, clase `active` cuando abierto
- [ ] Inspeccionar overlay: ID `authOverlay`, clase `active` cuando activo
- [ ] Verificar estructura HTML completa

### Styles (F12 → Styles)
- [ ] Estilos de `auth-modal.css` aplicados
- [ ] Variables CSS funcionan (`--primary`, `--bg-primary`, etc.)
- [ ] Respuesta a dark mode
- [ ] Animaciones presentes

### Performance (F12 → Performance)
- [ ] Recording: Abrir modal
- [ ] Verificar animaciones suaves (60 FPS idealmente)
- [ ] Sin lag en transiciones
- [ ] Cierre rápido

---

## 📱 Test en Navegadores Reales

### Escritorio
- [ ] Chrome
- [ ] Firefox
- [ ] Safari (si es macOS)
- [ ] Edge

### Móvil
- [ ] Samsung Android Chrome
- [ ] iPhone Safari
- [ ] Android Firefox
- [ ] Verificar drawer desde abajo

---

## 🚀 Test de Integración Futura

### Cuando se agregue Firebase:

```javascript
// En Console, simulando login:
const email = 'test@example.com';
const password = 'Password123';

// Debería conectar a Firebase
firebase.auth().signInWithEmailAndPassword(email, password)
    .then(result => console.log('Login OK:', result))
    .catch(error => console.error('Login Error:', error))
```

---

## 💾 Test de Estado

### Información almacenada:
- [ ] localStorage: Sin conflictos con auth
- [ ] sessionStorage: Estado del modal se limpia
- [ ] Cookies: No se requieren

### Persistencia:
- [ ] Recargar página: Modal reinicia oculto
- [ ] Datos del formulario: Se limpian al cerrar
- [ ] Preferencias: Accesibilidad se mantiene

---

## ✨ Test de Casos Extremos

- [ ] Modal abierto + scroll en desktop: No scrollea
- [ ] Modal abierto + scroll en móvil: No scrollea
- [ ] Múltiples clics rápidos en botón Usuario: No abre múltiples
- [ ] Tecla ESC múltiples veces: Cierra solo una vez
- [ ] Click fuera + ESC + X simultáneamente: Manejo correcto
- [ ] Formulario muy largo: Scroll interno funciona
- [ ] Ventana muy pequeña: Modal se adapta

---

¡Completa estos tests para garantizar calidad! 🎉
