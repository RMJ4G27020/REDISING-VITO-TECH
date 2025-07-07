# Instrucciones para Reemplazo Completo del Sitio Web

## ⚠️ IMPORTANTE: Esta operación reemplazará completamente el sitio actual

**Sitio actual**: SyDT (Sistemas y Desarrollos Tecnológicos)
**Sitio nuevo**: VITO Technologies

## Pasos para el Reemplazo

### 1. BACKUP DEL SITIO ACTUAL (CRÍTICO)

Antes de proceder, **OBLIGATORIAMENTE** crear backup:

1. Acceder a cPanel
2. Ir a **File Manager**
3. Seleccionar toda la carpeta `public_html`
4. **Comprimir** → Crear archivo `backup_sydt_[fecha].zip`
5. **Descargar** el backup a tu computadora
6. Verificar que el backup se descargó correctamente

### 2. LIMPIAR EL DIRECTORIO ACTUAL

Una vez confirmado el backup:

1. En cPanel → File Manager → `public_html`
2. **Seleccionar SOLO** los archivos del sitio actual (NO los subdominios):
   - `index.html`
   - `assets/` (carpeta)
   - `css/` (si existe)
   - `js/` (si existe)
   - `images/` (si existe)
   - Otros archivos de SyDT en la raíz
3. **Eliminar** solo esos archivos (CONSERVAR las carpetas de subdominios)

### 3. SUBIR LOS ARCHIVOS DE VITO

**OPCIÓN A: Subir archivos directamente desde tu PC**

1. En tu PC, abrir la carpeta `dist/` del proyecto VITO
2. **Seleccionar TODOS** los archivos de `dist/`:
   - `index.html`
   - `assets/` (carpeta completa)
   - `.htaccess`
   - Otros archivos generados
3. En cPanel → File Manager → `public_html`
4. **Upload** → Arrastrar todos los archivos de `dist/`
5. Confirmar que se suben directamente a `public_html` (NO en subcarpeta)

**OPCIÓN B: Usar el ZIP (MÁS FÁCIL - RECOMENDADO)**

1. Usar el archivo **`vito_website_final.zip`** (recién creado)
2. En cPanel → File Manager → `public_html`
3. **Upload** → Seleccionar `vito_website_final.zip`
4. **Extract** el archivo ZIP
5. Mover todos los archivos extraídos directamente a `public_html`
6. Eliminar la carpeta vacía y el ZIP

**OPCIÓN C: Usar el ZIP anterior**

1. Usar el archivo `vito_website_production_v2.zip`
2. En cPanel → File Manager → `public_html`
3. **Upload** → Seleccionar `vito_website_production_v2.zip`
4. **Extract** el archivo ZIP
5. Mover todos los archivos extraídos directamente a `public_html`
6. Eliminar la carpeta vacía y el ZIP

### 4. VERIFICACIÓN POST-DESPLIEGUE

Verificar que los siguientes archivos estén en `public_html`:

```
public_html/
├── index.html
├── .htaccess
├── assets/
│   ├── css/
│   ├── js/
│   └── images/
└── [otros archivos del build]
```

### 5. PRUEBAS FUNCIONALES

1. **Abrir** sydt.com.mx en el navegador
2. **Verificar** que carga la nueva página de VITO Technologies
3. **Probar navegación**:
   - ✅ Menú principal y submenús
   - ✅ Navegación a todas las secciones
   - ✅ Carrusel en "Nosotros"
   - ✅ Formularios de contacto
   - ✅ Responsive design en móvil

### 6. CONFIGURACIÓN DE DOMINIO (Si es necesario)

Si el dominio presenta problemas:

1. En cPanel → **DNS Zone Editor**
2. Verificar que el registro A apunte a la IP correcta
3. Verificar registro CNAME para www

### 7. CONFIGURACIÓN SSL

1. En cPanel → **SSL/TLS**
2. Activar **Force HTTPS Redirect**
3. Verificar certificado SSL válido

## ⚠️ Puntos Críticos

### ANTES de eliminar el sitio actual:
- [ ] Backup descargado y verificado
- [ ] Archivos de VITO listos para subir
- [ ] Acceso a cPanel confirmado

### DESPUÉS del despliegue:
- [ ] Sitio nuevo carga correctamente
- [ ] Todas las secciones funcionan
- [ ] Formularios de contacto operativos
- [ ] SSL activo y funcionando

## 🆘 Plan de Emergencia

Si algo sale mal:

1. **Restaurar backup**:
   - Subir `backup_sydt_[fecha].zip` a cPanel
   - Extraer en `public_html`
   - El sitio original estará restaurado

2. **Contacto de soporte**:
   - Proveedor de hosting
   - Documentar el problema específico

## Tiempo Estimado

- **Backup**: 5-10 minutos
- **Limpieza**: 2-3 minutos  
- **Subida**: 5-10 minutos
- **Verificación**: 10-15 minutos
- **Total**: 25-40 minutos

## Archivos de Referencia

- `vito_website_production_v2.zip` - Sitio listo para subir
- `CHECKLIST_VERIFICACION.md` - Lista de verificación detallada
- `BACKUP_INSTRUCCIONES.md` - Guía detallada de backup

---

**¡RECORDATORIO FINAL!** 
No proceder sin backup confirmado. Una vez reemplazado, el sitio actual de SyDT será irrecuperable sin el backup.
