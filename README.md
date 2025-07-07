# VITO Technologies Website

Sitio web oficial de VITO Technologies - Especialistas en soluciones tecnológicas avanzadas, RFID, Auto-ID, movilidad empresarial e impresión industrial.

## Descripción del Proyecto

Este es el sitio web corporativo de VITO Technologies, desarrollado con tecnologías modernas para ofrecer una experiencia de usuario excepcional y funcionalidades avanzadas.

## Tecnologías Utilizadas

- **React 18** con TypeScript
- **Vite** como bundler
- **Tailwind CSS** para estilos
- **React Query** para manejo de estado
- **React Router** para navegación
- **Responsive Design** optimizado para todos los dispositivos

## Características Principales

- ✅ Navegación completa con submenús jerárquicos
- ✅ **Navegación por anchors** - Sistema inteligente que hace scroll suave a secciones cuando ya estás en la página
- ✅ **Páginas principales independientes** - ProductosPage, ServiciosPage, RecursosPage, NosotrosPage
- ✅ Carrusel interactivo en sección "Nosotros"
- ✅ Catálogo de productos avanzado con comparación y wishlist
- ✅ Sistema de e-commerce integrado
- ✅ Blog y sección de actualidades
- ✅ Formularios de contacto
- ✅ Optimización SEO
- ✅ Performance optimizada
- ✅ **React Router** integrado para navegación SPA

## Estructura de Navegación

- **Inicio** (`/`): Página principal con hero y resumen
- **Nosotros** (`/nosotros`): Historia, misión/visión, valores y alianzas
  - Historia (`#historia`) - Con scroll suave
  - Misión & Visión (`#mision-vision`) - Con scroll suave
  - Alianzas (`#alianzas`) - Con scroll suave
  - Casos de Éxito (`#casos-exito`) - Con scroll suave
- **Productos** (`/productos`): Catálogo completo por categorías
- **Servicios** (`/servicios`): Soluciones y servicios especializados
- **Recursos** (`/recursos`): Documentación, manuales y soporte
- **Blog & Actualidad**: Noticias y artículos
- **Contacto**: Información de contacto y formularios
- **Tienda** (`/tienda`): E-commerce integrado

## Despliegue

El sitio está preparado para desplegarse en cPanel bajo el dominio sydt.com.mx. Los archivos de producción están en la carpeta `dist/` después de ejecutar `npm run build`.

## 📚 Documentación

Toda la documentación del proyecto ha sido organizada en la carpeta `/docs/`:

- **📊 [Estado del Proyecto](./docs/project-status/)** - Estado actual y verificaciones
- **🚀 [Despliegue](./docs/deployment/)** - Instrucciones de instalación y configuración
- **⚡ [Características](./docs/features/)** - Documentación de funcionalidades implementadas
- **📋 [Instrucciones](./docs/instructions/)** - Procedimientos y backups

Ver [Documentación Completa](./docs/README.md) para más detalles.

### Archivos Incluidos para Despliegue

- `vito_website_production_v2.zip` - Archivos listos para subir a cPanel
- `docs/deployment/INSTRUCCIONES_CPANEL.md` - Guía paso a paso para el despliegue
- `docs/project-status/CHECKLIST_VERIFICACION.md` - Lista de verificación post-despliegue
- `.htaccess` configurado para SEO y seguridad

## Instalación y Desarrollo

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Generar build de producción
npm run build

# Preview del build
npm run preview
```

## Contacto

**VITO Technologies**
- Sitio web: sydt.com.mx
- Email: contacto@sydt.com.mx

---

## Notas de Desarrollo