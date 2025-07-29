# 🚀 INSTRUCCIONES DE DESPLIEGUE COMPLETO - VITO TECHNOLOGIES

## 📧 FORMULARIO DE CONTACTO 100% FUNCIONAL

### ✅ Estado Actual
- **Frontend:** ✅ Funcionando en puerto 5173
- **Backend:** ✅ Funcionando en puerto 3001  
- **API:** ✅ Endpoint `/api/contact` operativo
- **Email:** ✅ Configurado en modo MOCK (desarrollo)

---

## 🔧 CONFIGURACIÓN PARA PRODUCCIÓN

### Paso 1: Configurar Credenciales de Gmail

1. **Obtener Contraseña de Aplicación de Gmail:**
   - Ve a [Google Account Settings](https://myaccount.google.com/)
   - Activa la verificación en 2 pasos
   - Ve a "Contraseñas de aplicación"
   - Genera una nueva contraseña para "Correo"
   - Copia la contraseña de 16 caracteres

2. **Actualizar Variables de Entorno:**
   ```bash
   # Editar backend/.env
   SMTP_MOCK=false
   SMTP_USER=info@vitotechnologies.com  # Tu email real
   SMTP_PASS=abcd efgh ijkl mnop        # Contraseña de aplicación (16 caracteres)
   COMPANY_EMAIL=info@vitotechnologies.com  # Donde recibirás los formularios
   ```

### Paso 2: Configurar Servidor de Producción

#### Opción A: Servidor VPS/Dedicado
```bash
# 1. Instalar Node.js y PM2
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
sudo npm install -g pm2

# 2. Clonar proyecto
git clone tu-repositorio.git
cd vito_tech_website_redesign_1

# 3. Instalar dependencias
npm install
cd backend && npm install

# 4. Configurar variables de entorno de producción
# Editar backend/.env con credenciales reales

# 5. Build del frontend
npm run build

# 6. Iniciar servicios con PM2
pm2 start backend/simple-server.js --name "vito-backend"
pm2 serve dist/ 3000 --name "vito-frontend"
pm2 startup
pm2 save
```

#### Opción B: Hosting Compartido (cPanel)
```bash
# 1. Build local
npm run build

# 2. Subir archivos
# - Subir carpeta dist/ al public_html/
# - Subir carpeta backend/ a una carpeta privada
# - Configurar Node.js app en cPanel apuntando a backend/simple-server.js

# 3. Configurar variables de entorno en cPanel
# SMTP_MOCK=false
# SMTP_USER=tu-email@gmail.com
# SMTP_PASS=tu-contraseña-de-aplicacion
```

---

## 🧪 TESTING EN PRODUCCIÓN

### Test Manual del Formulario
1. Ve a `https://tu-dominio.com/contacto`
2. Llena el formulario con datos reales
3. Envía el formulario
4. Verifica que llegue el email a tu bandeja

### Test Automatizado
```bash
# Crear archivo test-production.js
const testContact = async () => {
  const response = await fetch('https://tu-dominio.com/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Test Usuario',
      email: 'test@ejemplo.com',
      phone: '+52 123 456 7890',
      company: 'Empresa Test',
      subject: 'cotizacion',
      message: 'Este es un test de producción.',
      source: 'contact-form'
    })
  })
  
  const result = await response.json()
  console.log('Resultado:', result)
}

testContact()
```

---

## 🔐 CONFIGURACIÓN DE SEGURIDAD

### Variables de Entorno Seguras
```bash
# backend/.env (PRODUCCIÓN)
NODE_ENV=production
PORT=3001
SMTP_MOCK=false
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=info@vitotechnologies.com
SMTP_PASS=tu-contraseña-de-aplicacion-real
COMPANY_EMAIL=info@vitotechnologies.com

# Rate Limiting más restrictivo en producción
RATE_LIMIT_WINDOW_MS=900000  # 15 minutos
RATE_LIMIT_MAX_REQUESTS=5    # 5 máximo por ventana

# CORS para dominio real
ALLOWED_ORIGINS=https://vitotechnologies.com,https://www.vitotechnologies.com
```

### Certificado SSL
```bash
# Con Let's Encrypt (recomendado)
sudo certbot --nginx -d vitotechnologies.com -d www.vitotechnologies.com
```

---

## 📊 MONITOREO Y LOGS

### Logs del Backend
```bash
# Ver logs en tiempo real
pm2 logs vito-backend

# Logs guardados en
backend/logs/app.log
backend/logs/error.log
```

### Métricas de Rendimiento
```bash
# Monitoreo PM2
pm2 monit

# Status de servicios
pm2 status
```

---

## 🆘 TROUBLESHOOTING

### Problema: "Error al enviar formulario"
```bash
# 1. Verificar que el backend esté corriendo
pm2 status

# 2. Verificar logs de error
pm2 logs vito-backend --err

# 3. Verificar conectividad SMTP
# Probar credenciales de Gmail manualmente
```

### Problema: "CORS error"
```bash
# Verificar que ALLOWED_ORIGINS incluya tu dominio
# En backend/.env:
ALLOWED_ORIGINS=https://tu-dominio.com
```

### Problema: "Rate limit exceeded"
```bash
# Verificar límites en backend/.env
RATE_LIMIT_MAX_REQUESTS=5  # Aumentar si es necesario
```

---

## 📋 CHECKLIST FINAL DE PRODUCCIÓN

### Pre-despliegue
- [ ] Credenciales de Gmail configuradas
- [ ] Variables de entorno de producción actualizadas
- [ ] Build del frontend exitoso (`npm run build`)
- [ ] Test local del backend funcionando
- [ ] Dominio y SSL configurados

### Post-despliegue
- [ ] Formulario de contacto funcionando en producción
- [ ] Emails llegando correctamente
- [ ] Logs sin errores críticos
- [ ] Rate limiting funcionando
- [ ] Todos los endpoints respondiendo (GET /health)

### Mantenimiento
- [ ] Backup de configuración realizado
- [ ] Monitoreo configurado
- [ ] Documentación actualizada
- [ ] Acceso SSH/cPanel configurado

---

## 🎉 ¡LISTO!

Con estos pasos, el formulario de contacto estará **100% funcional en producción** y los emails llegarán correctamente a la bandeja de entrada configurada.

**Soporte:** Revisar `docs/features/FORMULARIO_CONTACTO_FUNCIONAL.md` para más detalles técnicos.
