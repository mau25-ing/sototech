# Assets Directory

Estructura escalable de assets para el portafolio.

## Estructura

```
assets/
├── images/          # Imágenes generales
│   ├── avatar.png   # Avatar de perfil (207KB)
│   └── logo.png     # Logo principal usado como favicon (425KB)
└── README.md
```

## Uso de Assets

### Imágenes

**Avatar:**
- Ubicación: `/assets/images/avatar.png`
- Uso: Sección de perfil
- Componente: `<Image>` de Next.js con optimización automática

**Logo:**
- Ubicación: `/assets/images/logo.png`
- Uso: Favicon (ícono de pestaña del navegador)
- Configurado en: `app/layout.js` metadata

## Cómo Agregar Nuevos Assets

### Imágenes
1. Coloca las imágenes en `public/assets/images/`
2. Usa rutas absolutas: `/assets/images/nombre.png`
3. Usa el componente `<Image>` de Next.js para optimización

### Iconos
1. Crea carpeta `public/assets/icons/` si necesitas
2. Sigue la misma convención de rutas absolutas

### Otros Assets
Crea subcarpetas según necesites:
- `public/assets/fonts/` - Fuentes personalizadas
- `public/assets/videos/` - Videos
- `public/assets/docs/` - Documentos descargables

## Optimización

- Next.js optimiza automáticamente las imágenes usando el componente `<Image>`
- Lazy loading automático
- Responsive images automático
- Conversión a WebP cuando es posible
