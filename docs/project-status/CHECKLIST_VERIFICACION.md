# ✅ CHECKLIST DE VERIFICACIÓN POST-SUBIDA

## Después de subir el sitio a sydt.com.mx, verificar:

### 🔥 **NUEVA PRIORIDAD: Formulario de Contacto**
- [ ] **Backend API funcionando** en puerto 3001 o dominio configurado
- [ ] **Endpoint /api/contact responde** correctamente (status 200)
- [ ] **Formulario envía datos** y muestra mensaje de éxito
- [ ] **Emails llegan a la bandeja** configurada (verificar spam también)
- [ ] **Sistema de referencias** genera códigos únicos (VITO-XXXXXXXXX)
- [ ] **Rate limiting activo** (máximo 5 envíos por 15 minutos por IP)
- [ ] **Validaciones de seguridad** funcionan (email inválido muestra error)

### 🎓 **NUEVA: Plataforma de Guías Técnicas**
- [ ] **Página /guias-tecnicas** carga correctamente
- [ ] **Sistema de búsqueda** funciona con filtros
- [ ] **Laboratorios virtuales** son interactivos
- [ ] **Sistema de certificaciones** muestra progreso
- [ ] **Responsive design** funciona en móviles

### 🌐 Navegación y Funcionalidad
- [ ] El sitio carga correctamente en https://sydt.com.mx
- [ ] El header muestra todos los elementos de navegación
- [ ] Los enlaces del menú funcionan correctamente:
  - [ ] Home → va a la sección Hero
  - [ ] Nosotros → va a la sección About
  - [ ] Productos → va a la sección Solutions
  - [ ] Servicios → va a la sección Solutions
  - [ ] Recursos → va a la sección Blog
  - [ ] Blog & actualidad → va a la sección Blog
  - [ ] **Contacto → va al formulario funcional**
  - [ ] **Guías Técnicas → plataforma interactiva**

### 🎨 Diseño y Recursos
- [ ] El logo de VITO aparece correctamente
- [ ] Las imágenes del carrusel se muestran (Slide01, Slide02, Slide03)
- [ ] Los efectos visuales y animaciones funcionan
- [ ] El diseño es responsivo en móvil y tablet
- [ ] Los colores y fonts se muestran correctamente

### 📱 Componentes Específicos
- [ ] Carrusel de "Nosotros" funciona con navegación automática
- [ ] Sección Solutions muestra todas las categorías
- [ ] Blog section muestra los artículos
- [ ] **Formulario de contacto funciona y envía emails reales**
- [ ] **Mapa interactivo** de Google Maps se muestra correctamente
- [ ] WhatsApp flotante aparece y funciona
- [ ] Botón "Ir a Vito Store" funciona

### 🔧 Aspectos Técnicos
- [ ] El sitio carga rápido (menos de 3 segundos)
- [ ] **Backend API responde** en el endpoint configurado
- [ ] **No hay errores relacionados con CORS** en la consola
- [ ] No hay errores en la consola del navegador
- [ ] Las rutas HTTPS funcionan correctamente
- [ ] El archivo .htaccess está aplicando las reglas
- [ ] Los recursos estáticos se cargan desde /assets/

### 🔒 **NUEVA: Seguridad Avanzada**
- [ ] **Rate limiting funciona** (bloquea después de 5 intentos)
- [ ] **Sanitización de inputs** previene XSS
- [ ] **Validaciones del lado servidor** funcionan
- [ ] **Headers de seguridad** están configurados
- [ ] **Variables de entorno** no son accesibles públicamente

### 📊 SEO y Metadatos
- [ ] El título de la página es correcto
- [ ] Los meta tags aparecen en el código fuente
- [ ] La descripción del sitio es apropiada
- [ ] Los links canónicos funcionan

### 🛡️ Seguridad
- [ ] HTTPS está habilitado y funciona
- [ ] Los headers de seguridad están configurados
- [ ] No se pueden acceder a archivos sensibles directamente
- [ ] **Backend .env no es accesible** desde web

## 🚨 Problemas Comunes y Soluciones

### 🔥 **NUEVO: Problemas del Formulario de Contacto**

#### Si el formulario no envía:
1. **Verificar que el backend esté corriendo:**
   ```bash
   curl http://tu-dominio.com:3001/health
   # Debe devolver: {"status":"OK",...}
   ```

2. **Verificar CORS en la consola:**
   - Abrir DevTools → Network
   - Enviar formulario y verificar respuesta del endpoint
   - Si hay error CORS, actualizar `ALLOWED_ORIGINS` en backend/.env

3. **Verificar logs del servidor:**
   ```bash
   pm2 logs vito-backend
   # Debe mostrar: "📧 Email enviado exitosamente"
   ```

#### Si los emails no llegan:
1. **Verificar credenciales de Gmail:**
   - Contraseña de aplicación correcta (16 caracteres)
   - Verificación en 2 pasos habilitada
   - Email configurado correctamente en SMTP_USER

2. **Verificar carpeta de spam** en el email destino

3. **Test manual de SMTP:**
   ```bash
   node backend/test-contact.js
   # Debe devolver: "✅ Respuesta del servidor: {...success: true}"
   ```

#### Si hay errores de rate limiting:
1. **Verificar límites en backend/.env:**
   ```bash
   RATE_LIMIT_MAX_REQUESTS=5      # Máximo 5 por ventana
   RATE_LIMIT_WINDOW_MS=900000    # 15 minutos
   ```

2. **Para development, aumentar límites temporalmente**

### Si las imágenes no cargan:
1. Verificar que la carpeta `/assets/videos/` existe
2. Verificar permisos de archivos (644 para archivos, 755 para carpetas)
3. Comprobar que las rutas en el código coinciden con las del servidor

### Si el CSS no se aplica:
1. Verificar que `/assets/index-[hash].css` existe
2. Limpiar cache del navegador
3. Verificar que el .htaccess permite cargar archivos CSS

### Si los enlaces no funcionan:
1. Verificar que todas las secciones tienen los IDs correctos
2. Comprobar que el JavaScript se carga correctamente
3. Verificar la consola del navegador para errores

### Si hay errores 404:
1. Verificar que `index.html` está en la raíz de `/public_html`
2. Comprobar que el .htaccess está configurado correctamente
3. Verificar que DirectoryIndex incluye index.html

## 📞 Contacto para Soporte
Si encuentras algún problema durante la verificación, documenta:
- URL específica donde ocurre el problema
- Navegador y versión utilizada
- Mensaje de error específico (si aplica)
- Screenshot del problema

## 🎉 ¡Felicidades!
Si todos los elementos del checklist están funcionando, ¡tu sitio web está en línea exitosamente!

**URL del sitio**: https://sydt.com.mx
**Fecha de subida**: [Completar fecha]
**Versión**: VITO Technologies Website v1.0
