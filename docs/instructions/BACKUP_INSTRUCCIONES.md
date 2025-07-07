# 💾 BACKUP DE SITIO WEB EXISTENTE

## ⚠️ IMPORTANTE: Hacer Backup ANTES de Subir el Nuevo Sitio

### 📋 Pasos para Backup Completo:

1. **Acceder a cPanel** de sydt.com.mx
2. **Ir al Administrador de Archivos**
3. **Seleccionar todo el contenido de `/public_html`**
4. **Crear archivo comprimido**:
   - Clic derecho → "Compress" → "Zip Archive"
   - Nombrar: `backup_sitio_anterior_[fecha].zip`
5. **Descargar el backup** a tu computadora

### 📁 Qué incluir en el Backup:
- ✅ Todos los archivos HTML, CSS, JS
- ✅ Imágenes y recursos multimedia
- ✅ Base de datos (si la hay)
- ✅ Configuraciones (.htaccess, etc.)
- ✅ Correos electrónicos (si los hay)
- ✅ Certificados SSL

### 🗄️ Backup de Base de Datos (si aplica):
1. **Ir a phpMyAdmin** en cPanel
2. **Seleccionar la base de datos**
3. **Exportar** → Descargar archivo SQL

### 📧 Backup de Correos (si aplica):
1. **Ir a "Email Accounts"** en cPanel
2. **Exportar configuraciones** de cuentas de correo
3. **Hacer backup de buzones** si es necesario
