# 🚀 INSTRUCCIONES PARA SUBIR VITO TECHNOLOGIES WEBSITE A CPANEL

## 📋 Información del Dominio
- **Dominio**: sydt.com.mx
- **Document Root**: /public_html
- **Fecha de build**: 20 de junio, 2025

## 📁 Archivos Generados
El build de producción se encuentra en la carpeta `dist/` y contiene:
- `index.html` (archivo principal)
- `assets/` (CSS, JS y recursos optimizados)
- `images/` (imágenes del sitio)
- `.htaccess` (configuración del servidor)

## 🔧 PASOS PARA SUBIR EL SITIO WEB

### 1. Acceder a cPanel
- Ingresar a: https://sydt.com.mx/cpanel (o el enlace que te proporcione tu hosting)
- Usuario y contraseña de cPanel

### 2. Abrir el Administrador de Archivos
- En cPanel, buscar "Administrador de Archivos" o "File Manager"
- Navegar a la carpeta `/public_html`

### 3. Limpiar la carpeta public_html (si es necesario)
- Eliminar archivos existentes en `/public_html` si los hay
- ⚠️ **IMPORTANTE**: Hacer backup de archivos importantes antes de eliminar

### 4. Subir los archivos del sitio web
- Seleccionar todos los archivos de la carpeta `dist/`:
  - `index.html`
  - Carpeta `assets/`
  - Carpeta `images/`
  - Archivo `.htaccess`
- Subir usando "Upload" o arrastrando los archivos
- Extraer archivos si se subieron comprimidos

### 5. Verificar la estructura de archivos
La estructura final en `/public_html` debe ser:
```
/public_html/
├── index.html
├── .htaccess
├── assets/
│   ├── *.css
│   ├── *.js
│   └── videos/
│       ├── *.png
│       ├── *.jpg
│       ├── *.mp4
│       └── *.pdf
└── images/
    ├── Slide01.png
    ├── Slide02.png
    └── Slide03.png
```

### 6. Configurar permisos (si es necesario)
- Archivos: 644
- Carpetas: 755
- `.htaccess`: 644

### 7. Verificar el sitio web
- Abrir: https://sydt.com.mx
- Verificar que todas las secciones funcionen:
  - ✅ Home/Hero
  - ✅ Nosotros (carrusel)
  - ✅ Soluciones/Productos
  - ✅ Blog & actualidad
  - ✅ Contacto
  - ✅ Navegación del header
  - ✅ Footer
  - ✅ WhatsApp float

## 🔧 CONFIGURACIONES INCLUIDAS

### Optimizaciones de rendimiento:
- ✅ Compresión GZIP
- ✅ Cache de recursos estáticos
- ✅ Minificación de CSS/JS
- ✅ Optimización de imágenes

### Seguridad:
- ✅ Headers de seguridad
- ✅ Protección contra XSS
- ✅ Configuración HTTPS
- ✅ Redirección www → no-www

### SEO:
- ✅ Meta tags optimizados
- ✅ URLs amigables
- ✅ Sitemap (si se requiere)

## 📞 CONTACTO DE SOPORTE
Si necesitas ayuda adicional con:
- Configuración de SSL
- Configuración de correos (@sydt.com.mx)
- Optimizaciones adicionales
- Problemas de subida

## 🎯 FUNCIONALIDADES DEL SITIO

### Header completo con navegación:
- Home → Hero section
- Nosotros → About section (con carrusel)
- Productos → Solutions section (con categorías completas)
- Servicios → Solutions section (con servicios detallados)
- Recursos → Blog section
- Blog & actualidad → Blog section
- Contacto → Contact section

### Características técnicas:
- ⚡ Sitio web responsivo (móvil, tablet, desktop)
- 🎨 Diseño moderno con efectos visuales
- 🛒 E-commerce integrado (VITO Store)
- 📱 WhatsApp flotante
- 📧 Formulario de contacto funcional
- 🔍 Buscador integrado
- 📊 Analytics ready

¡Tu sitio web está listo para producción! 🚀
