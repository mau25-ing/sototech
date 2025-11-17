# 🚀 Portafolio de Mauricio Soto

Portafolio web moderno y disruptivo desarrollado con Next.js, Tailwind CSS y animaciones avanzadas.

## ✨ Características

- **Diseño Moderno**: Interface disruptiva con gradientes complejos y efectos glassmorphism
- **Animaciones Fluidas**: Implementado con Framer Motion y GSAP para transiciones suaves
- **Smooth Scroll**: Navegación fluida con Lenis
- **Partículas Interactivas**: Efectos de fondo dinámicos con tsParticles
- **Responsive**: Diseño adaptable a todos los dispositivos
- **Performance Optimizado**: Código optimizado para carga rápida

## 🛠️ Tecnologías Utilizadas

- **Framework**: Next.js 16
- **Styling**: Tailwind CSS 3
- **Animaciones**:
  - Framer Motion
  - GSAP + ScrollTrigger
  - Lenis (Smooth Scroll)
- **Efectos Visuales**:
  - tsParticles
  - Glassmorphism Effects
- **Iconos**: Lucide React
- **Pagos**: IziPay (Pasarela peruana)

## 📋 Requisitos Previos

- Node.js 18.x o superior
- npm o yarn

## 🚀 Instalación y Ejecución

### 1. Clonar el Repositorio

```bash
git clone <url-del-repositorio>
cd portafolio
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Ejecutar en Modo Desarrollo

```bash
npm run dev
```

El sitio estará disponible en `http://localhost:3000`

### 4. Compilar para Producción

```bash
npm run build
npm start
```

## 📦 Deploy en Vercel

### Opción 1: Deploy Automático desde GitHub

1. Sube tu código a GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <tu-repositorio-github>
git push -u origin main
```

2. Ve a [Vercel](https://vercel.com)
3. Haz clic en "Import Project"
4. Selecciona tu repositorio de GitHub
5. Vercel detectará automáticamente Next.js
6. Haz clic en "Deploy"

### Opción 2: Deploy desde CLI

1. Instala Vercel CLI:
```bash
npm i -g vercel
```

2. Ejecuta el comando de deploy:
```bash
vercel
```

3. Sigue las instrucciones en pantalla
4. Para producción:
```bash
vercel --prod
```

## 📁 Estructura del Proyecto

```
portafolio/
├── app/
│   ├── layout.js          # Layout principal con Lenis + favicon
│   ├── page.js            # Página principal
│   └── globals.css        # Estilos globales
├── components/
│   ├── Background.jsx     # Partículas y gradientes
│   ├── LenisProvider.jsx  # Provider de smooth scroll
│   ├── Navigation.jsx     # Navegación principal
│   ├── ScrollIndicators.jsx  # Indicadores de scroll
│   └── sections/
│       ├── Hero.jsx       # Sección Hero
│       ├── Profile.jsx    # Sección Perfil (con avatar)
│       ├── Projects.jsx   # Sección Proyectos
│       ├── Skills.jsx     # Sección Skills
│       └── Contact.jsx    # Sección Contacto (WhatsApp)
├── public/
│   └── assets/
│       └── images/
│           ├── avatar.png # Avatar de perfil
│           └── logo.png   # Logo (favicon)
├── tailwind.config.js     # Configuración de Tailwind
├── postcss.config.js      # Configuración de PostCSS
└── package.json           # Dependencias del proyecto
```

## 🎨 Paleta de Colores

- **Primary (Cian)**: `#00d9ff`
- **Secondary (Morado)**: `#8b5cf6`
- **Background Teal**: `#1a8b9d`
- **Background Blue**: `#1e3a5f`
- **Background Purple**: `#2d1b4e`

## 📝 Personalización

### Cambiar Información Personal

Edita los archivos en `components/sections/` para actualizar:
- Nombre y título en `Hero.jsx`
- Información de perfil en `Profile.jsx`
- Proyectos en `Projects.jsx`
- Skills y tecnologías en `Skills.jsx`
- Enlaces de contacto en `Contact.jsx`

### Cambiar Colores

Edita `tailwind.config.js`:
```javascript
colors: {
  primary: {
    DEFAULT: '#00d9ff',
  },
  secondary: {
    DEFAULT: '#8b5cf6',
  },
  // ...
}
```

### Modificar Animaciones

Las animaciones se pueden ajustar en cada componente:
- **Framer Motion**: Props `initial`, `animate`, `transition`
- **GSAP**: Configuración en hooks `useEffect`
- **Lenis**: Configuración en `app/layout.js`

## 🐛 Solución de Problemas

### El servidor no inicia

```bash
# Limpiar caché de Next.js
rm -rf .next
npm run dev
```

### Errores de dependencias

```bash
# Reinstalar dependencias
rm -rf node_modules
npm install
```

### Puerto 3000 en uso

El proyecto automáticamente usará el siguiente puerto disponible (3001, 3002, etc.)

## 💳 Sistema de Pagos (IziPay)

El portafolio incluye un sistema de pagos integrado con IziPay (pasarela peruana) para clientes.

### Características
- ✅ Pagos en Soles peruanos (PEN)
- ✅ Tarjetas de crédito/débito
- ✅ Yape, Plin (billeteras digitales)
- ✅ Apple Pay, Google Pay
- ✅ Formulario embebido seguro

### Acceso
- **URL**: `/donate` (página privada, no visible en navegación)
- Solo accesible conociendo la URL directa

### Testing en Desarrollo
- Tarjeta de prueba: `4970 1000 0000 0003`
- CVV: `123`
- Fecha: `12/26` (cualquier fecha futura)
- Nombre: `TEST USER`

### Documentación Completa
Ver `IZIPAY_PRODUCTION.md` para:
- Guía completa de producción
- Configuración del IPN (webhooks)
- Todas las tarjetas de prueba
- Deploy paso a paso a Vercel
- Configuración del Back Office
- Solución de problemas
- Monitoreo y reportes

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.

## 👤 Autor

**Mauricio Soto**
- Desarrollador Full-Stack
- Ingeniero de Sistemas
- Perú

---

Desarrollado con ❤️ usando Next.js y las mejores tecnologías web modernas.
