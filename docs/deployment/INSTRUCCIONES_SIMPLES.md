# 🚀 Instrucciones SIMPLES para Subir VITO Technologies

## Proceso Rápido (15 minutos)

### 1. BACKUP RÁPIDO (2 minutos)
1. En cPanel → File Manager → `public_html`
2. Seleccionar solo: `index.html`, `assets/`, `css/`, `js/`, `images/`
3. **Comprimir** → `backup_sydt_20250620.zip`
4. **Descargar** el backup

### 2. LIMPIAR ARCHIVOS DEL SITIO ACTUAL (1 minuto)
**⚠️ SOLO eliminar archivos de SyDT, NO tocar subdominios**

Eliminar de `public_html`:
- [ ] `index.html` (29.4 KB)
- [ ] `assets/` (carpeta)
- [ ] `css/` (si existe)
- [ ] `js/` (si existe)
- [ ] `images/` (si existe)
- [ ] Otros archivos sueltos de SyDT

**✅ CONSERVAR** todas las carpetas de subdominios:
- `vitotechnologies.com/`
- `armonsolutions.com.mx/`
- `dashboard.vitotechnologies.com/`
- etc.

### 3. SUBIR ARCHIVOS DE VITO (5 minutos)

**MÉTODO DIRECTO (Recomendado):**

1. En tu PC: Abrir `c:\Users\ricoj\Workspace\vito_tech_website_redesign_1\dist\`
2. **Seleccionar TODO** el contenido de `dist/`
3. En cPanel → File Manager → `public_html`
4. **Upload** → Arrastrar archivos desde `dist/`
5. Confirmar que se suben a la raíz de `public_html`

**MÉTODO ZIP (Más Fácil):**

1. Usar el archivo **`vito_website_final.zip`** (recién creado)
2. En cPanel → File Manager → `public_html`
3. **Upload** → Subir `vito_website_final.zip`
4. **Extract** → Extraer contenido
5. Mover archivos a la raíz de `public_html`
6. Eliminar ZIP y carpeta temporal

### 4. VERIFICAR (2 minutos)

1. Abrir **sydt.com.mx** en navegador
2. Debe cargar **VITO Technologies** (no SyDT)
3. Probar navegación principal

## ✅ Resultado Final

```
public_html/
├── index.html (VITO Technologies)
├── .htaccess (VITO)
├── assets/ (VITO)
│   ├── css/
│   ├── js/
│   └── images/
├── vitotechnologies.com/ (subdominio conservado)
├── armonsolutions.com.mx/ (subdominio conservado)
└── [otros subdominios conservados]
```

## 🎯 Lo que vas a lograr:

- ✅ **sydt.com.mx** → VITO Technologies
- ✅ **vitotechnologies.com** → Sigue funcionando  
- ✅ **Otros subdominios** → Sin cambios
- ✅ **Backup** → Sitio anterior guardado

---

**¡Es así de simple!** Solo reemplazar los archivos de la raíz, conservar subdominios.
