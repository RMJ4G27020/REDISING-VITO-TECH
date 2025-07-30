@echo off
echo.
echo 🚀 ======================================
echo    VITO TECHNOLOGIES - BUILD COMBINADO
echo    Generando dist unificado para cPanel
echo ======================================
echo.

echo 📦 Paso 1: Limpiando directorios anteriores...
if exist "dist" rmdir /s /q "dist"
echo    ✅ Directorio dist eliminado

echo.
echo 🏗️ Paso 2: Construyendo frontend (React + Vite)...
call npm run build:frontend
if %errorlevel% neq 0 (
    echo    ❌ Error en build del frontend
    pause
    exit /b 1
)
echo    ✅ Frontend construido exitosamente

echo.
echo 🔧 Paso 3: Preparando backend...
call npm run build:backend
if %errorlevel% neq 0 (
    echo    ❌ Error en build del backend
    pause
    exit /b 1
)
echo    ✅ Backend preparado exitosamente

echo.
echo 🔄 Paso 4: Combinando frontend y backend...
call npm run combine:dist
if %errorlevel% neq 0 (
    echo    ❌ Error al combinar archivos
    pause
    exit /b 1
)
echo    ✅ Archivos combinados exitosamente

echo.
echo 📊 Paso 5: Mostrando resumen del build...
echo.
echo 📁 Contenido generado en dist/:
dir /b dist
echo.
echo 📁 Contenido de dist/api/:
dir /b dist\api
echo.

echo 🎉 ¡BUILD COMBINADO COMPLETADO!
echo.
echo 📤 Para subir a cPanel:
echo    1. Sube todo el contenido de 'dist/' a 'public_html/'
echo    2. Sigue las instrucciones en 'dist/DEPLOYMENT_INSTRUCTIONS.md'
echo    3. Configura Node.js en cPanel apuntando a 'api/server-production.js'
echo.
echo 📋 Archivos importantes generados:
echo    • dist/index.html (Frontend)
echo    • dist/assets/ (CSS, JS, imágenes)
echo    • dist/.htaccess (Configuración Apache)
echo    • dist/api/server-production.js (Backend optimizado)
echo    • dist/api/package.json (Dependencias de producción)
echo    • dist/DEPLOYMENT_INSTRUCTIONS.md (Guía completa)
echo.

pause
