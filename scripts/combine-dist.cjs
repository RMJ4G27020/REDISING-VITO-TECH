// 🏗️ SCRIPT PARA COMBINAR FRONTEND Y BACKEND EN UN SOLO DIST
// Este script crea un directorio dist unificado para cPanel

const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

console.log('🚀 Iniciando build combinado para cPanel...\n')

// Rutas principales
const rootDir = process.cwd()
const distDir = path.join(rootDir, 'dist')
const frontendDistDir = path.join(rootDir, 'dist')
const backendDir = path.join(rootDir, 'backend')
const backendDistDir = path.join(backendDir, 'dist')

// Función para copiar archivos recursivamente
function copyFolderRecursiveSync(source, target) {
  if (!fs.existsSync(target)) {
    fs.mkdirSync(target, { recursive: true })
  }

  if (fs.lstatSync(source).isDirectory()) {
    const files = fs.readdirSync(source)
    files.forEach(file => {
      const curSource = path.join(source, file)
      const curTarget = path.join(target, file)

      if (fs.lstatSync(curSource).isDirectory()) {
        copyFolderRecursiveSync(curSource, curTarget)
      } else {
        fs.copyFileSync(curSource, curTarget)
      }
    })
  }
}

// Función para copiar archivo individual
function copyFileSync(source, target) {
  const targetDir = path.dirname(target)
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true })
  }
  fs.copyFileSync(source, target)
}

try {
  // 1. Crear directorio API dentro de dist (para el backend)
  const apiDir = path.join(distDir, 'api')
  console.log('📁 Creando estructura de directorios...')
  
  if (!fs.existsSync(apiDir)) {
    fs.mkdirSync(apiDir, { recursive: true })
  }

  // 2. Copiar archivos del backend a dist/api
  console.log('📦 Copiando archivos del backend...')
  
  // Copiar el servidor de producción optimizado
  const backendFiles = [
    { source: 'server-production.js', target: 'server-production.js' },
    { source: 'simple-server.js', target: 'simple-server.js' }, // Backup
    { source: 'package.json', target: 'package.json' },
    { source: '.env', target: '.env' }
  ]

  backendFiles.forEach(fileInfo => {
    const source = path.join(backendDir, fileInfo.source)
    const target = path.join(apiDir, fileInfo.target)
    
    if (fs.existsSync(source)) {
      copyFileSync(source, target)
      console.log(`   ✅ Copiado: ${fileInfo.source}`)
    } else {
      console.log(`   ⚠️  No encontrado: ${fileInfo.source}`)
    }
  })

  // Copiar node_modules esenciales (solo las dependencias de producción)
  console.log('📚 Instalando dependencias de producción para el backend...')
  
  // Crear package.json optimizado para producción
  const backendPackageJson = JSON.parse(fs.readFileSync(path.join(backendDir, 'package.json'), 'utf8'))
  const prodPackageJson = {
    name: backendPackageJson.name,
    version: backendPackageJson.version,
    main: "server-production.js", // Usar el servidor optimizado
    scripts: {
      start: "node server-production.js"
    },
    dependencies: backendPackageJson.dependencies
  }

  fs.writeFileSync(
    path.join(apiDir, 'package.json'),
    JSON.stringify(prodPackageJson, null, 2)
  )

  // 3. Crear archivo de configuración para cPanel
  console.log('⚙️ Creando configuración para cPanel...')
  
  // Crear .htaccess para el frontend (SPA routing)
  const htaccessContent = `# Configuración para React SPA
RewriteEngine On
RewriteBase /

# Handle API routes
RewriteRule ^api/(.*)$ api/simple-server.js [L]

# Handle client-side routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_URI} !^/api/
RewriteRule . /index.html [L]

# Security headers
Header always set X-Content-Type-Options nosniff
Header always set X-Frame-Options DENY
Header always set X-XSS-Protection "1; mode=block"

# Cache static assets
<filesMatch "\\.(css|js|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$">
  ExpiresActive On
  ExpiresDefault "access plus 1 month"
  Header append Cache-Control "public"
</filesMatch>`

  fs.writeFileSync(path.join(distDir, '.htaccess'), htaccessContent)

  // 4. Crear script de inicio para cPanel (Node.js apps)
  const startupScript = `#!/bin/bash
# Script de inicio para aplicación Node.js en cPanel
cd /home/usuario/public_html/api
npm install --production
node server-production.js`

  fs.writeFileSync(path.join(apiDir, 'startup.sh'), startupScript)
  
  // Hacer ejecutable el script
  try {
    execSync('chmod +x "' + path.join(apiDir, 'startup.sh') + '"')
  } catch (error) {
    console.log('   ⚠️  No se pudo hacer ejecutable startup.sh (normal en Windows)')
  }

  // 5. Crear archivo de variables de entorno para producción
  const prodEnvContent = `# Variables de entorno para producción
PORT=3001
NODE_ENV=production

# SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=contactovitotechnologies@gmail.com
SMTP_PASS=your_gmail_app_password_here

# Email settings
COMPANY_EMAIL=contacto@vitotechnologies.com
SMTP_MOCK=false

# Security
CORS_ORIGIN=https://tu-dominio.com
RATE_LIMIT_WINDOW=900000
RATE_LIMIT_MAX=10`

  fs.writeFileSync(path.join(apiDir, '.env.production'), prodEnvContent)

  // 6. Crear archivo README para deployment
  const deploymentReadme = `# 📦 DEPLOYMENT A CPANEL

## Archivos incluidos en este build:

### Frontend (Archivos estáticos)
- \`index.html\` - Página principal
- \`assets/\` - CSS, JS, imágenes optimizados
- \`.htaccess\` - Configuración Apache para SPA routing

### Backend (API)
- \`api/simple-server.js\` - Servidor Node.js
- \`api/package.json\` - Dependencias de producción
- \`api/.env.production\` - Variables de entorno
- \`api/startup.sh\` - Script de inicio

## Instrucciones de deployment:

### 1. Subir archivos
- Sube todo el contenido de \`dist/\` a \`public_html/\`
- Los archivos del frontend van en la raíz
- Los archivos del backend van en \`public_html/api/\`

### 2. Configurar Node.js en cPanel
1. Ve a "Node.js Apps" en cPanel
2. Crea nueva aplicación:
   - **Node.js Version:** 18.x o superior
   - **Application Root:** api
   - **Application URL:** tu-dominio.com/api
   - **Application Startup File:** simple-server.js

### 3. Variables de entorno
En cPanel > Node.js Apps > Environment Variables:
\`\`\`
NODE_ENV=production
SMTP_USER=contactovitotechnologies@gmail.com
SMTP_PASS=tu_contraseña_gmail
COMPANY_EMAIL=contacto@vitotechnologies.com
SMTP_MOCK=false
\`\`\`

### 4. Instalar dependencias
En cPanel Terminal o File Manager:
\`\`\`bash
cd public_html/api
npm install --production
\`\`\`

### 5. Iniciar aplicación
- En cPanel > Node.js Apps
- Click "START APP"

## URLs finales:
- **Frontend:** https://tu-dominio.com
- **API:** https://tu-dominio.com/api/contact
- **Health Check:** https://tu-dominio.com/api/health

## Troubleshooting:
- Verifica que Node.js esté habilitado en tu hosting
- Confirma que las variables de entorno estén configuradas
- Revisa los logs en cPanel > Node.js Apps > Log Files

---
✅ **Build generado el:** ${new Date().toLocaleString('es-MX')}
`

  fs.writeFileSync(path.join(distDir, 'DEPLOYMENT_INSTRUCTIONS.md'), deploymentReadme)

  // 7. Crear script de instalación rápida
  const quickInstallScript = `@echo off
echo 🚀 Instalando dependencias del backend para produccion...
cd api
call npm install --production
echo.
echo ✅ Instalacion completada!
echo.
echo 📝 Proximos pasos:
echo 1. Sube todo el contenido de esta carpeta a public_html/
echo 2. Configura Node.js en cPanel (ver DEPLOYMENT_INSTRUCTIONS.md)
echo 3. Configura las variables de entorno
echo 4. Inicia la aplicacion
echo.
pause`

  fs.writeFileSync(path.join(distDir, 'install.bat'), quickInstallScript)

  // 8. Mostrar resumen
  console.log('\n🎉 ¡Build combinado completado exitosamente!')
  console.log('\n📁 Estructura generada:')
  console.log('   dist/')
  console.log('   ├── index.html (Frontend)')
  console.log('   ├── assets/ (CSS, JS, imágenes)')
  console.log('   ├── .htaccess (Configuración Apache)')
  console.log('   ├── api/')
  console.log('   │   ├── simple-server.js (Backend)')
  console.log('   │   ├── package.json')
  console.log('   │   ├── .env.production')
  console.log('   │   └── startup.sh')
  console.log('   ├── DEPLOYMENT_INSTRUCTIONS.md')
  console.log('   └── install.bat')
  
  console.log('\n📤 Para subir a cPanel:')
  console.log('   1. Sube todo el contenido de dist/ a public_html/')
  console.log('   2. Sigue las instrucciones en DEPLOYMENT_INSTRUCTIONS.md')
  
  console.log('\n✅ ¡Listo para deployment!')

} catch (error) {
  console.error('❌ Error durante el build combinado:', error.message)
  process.exit(1)
}
