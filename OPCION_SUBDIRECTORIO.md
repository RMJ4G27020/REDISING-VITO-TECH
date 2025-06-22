# 🗂️ INSTALACIÓN EN SUBDIRECTORIO

## Mantener ambos sitios web temporalmente

### 📁 Estructura Propuesta:
```
/public_html/
├── [sitio actual existente]
├── vito/                    ← Nueva carpeta para VITO Technologies
│   ├── index.html
│   ├── .htaccess
│   ├── assets/
│   └── images/
```

### 🔗 URLs Resultantes:
- **Sitio actual**: https://sydt.com.mx
- **Nuevo sitio VITO**: https://sydt.com.mx/vito/

### 📋 Pasos para Subdirectorio:

1. **Crear carpeta "vito"** en `/public_html/`
2. **Subir contenido de `dist/`** a `/public_html/vito/`
3. **Modificar .htaccess** para subdirectorio
4. **Probar el nuevo sitio** en https://sydt.com.mx/vito/
5. **Cuando esté listo**, mover a la raíz

### ⚙️ Modificaciones al .htaccess para subdirectorio:
```apache
# En /public_html/vito/.htaccess
RewriteEngine On
RewriteBase /vito/

# Resto de configuraciones iguales
```
