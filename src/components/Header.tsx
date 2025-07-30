import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Search, ShoppingCart, Phone, Mail } from 'lucide-react'
import { useSecurity } from '../hooks/useSecurity'

interface HeaderProps {
  onGoToStore?: () => void
}

const Header: React.FC<HeaderProps> = ({ onGoToStore }) => {
  const { safeNavigate } = useSecurity()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)  
  const [pendingHash, setPendingHash] = useState<string | null>(null)
  const location = useLocation()
  const headerRef = useRef<HTMLElement>(null)

  // Cerrar menús al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false)
        setIsSearchOpen(false)
      }
    }

    if (isMenuOpen || isSearchOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMenuOpen, isSearchOpen])

  // Cerrar menús al cambiar de ruta
  useEffect(() => {
    setIsMenuOpen(false)
    setIsSearchOpen(false)
    
    // Manejar scroll a ancla después de navegación
    if (pendingHash) {
      const timer = setTimeout(() => {
        const element = document.getElementById(pendingHash)
        if (element) {
          const headerOffset = 80
          const elementPosition = element.offsetTop
          const offsetPosition = elementPosition - headerOffset

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          })
          setPendingHash(null)
        }
      }, 300) // Tiempo para que la página se renderice completamente
      
      return () => clearTimeout(timer)
    }
  }, [location.pathname, pendingHash])
  
  const menuItems = [
    { name: 'Home', href: '/', route: '/' },    { 
      name: 'Nosotros', 
      href: '/nosotros',
      route: '/nosotros',
      submenu: [
        { 
          name: 'Historia de Vito Technologies', 
          route: '/nosotros#historia',
          description: 'Nuestro viaje desde 2013 hasta convertirnos en líderes del sector'
        },
        { 
          name: 'Misión, visión y valores', 
          route: '/nosotros#mision-vision',
          description: 'Nuestro propósito, objetivos y principios fundamentales'
        },
        { 
          name: 'Alianzas estratégicas', 
          route: '/nosotros#alianzas',
          description: 'Partners tecnológicos y marcas de reconocimiento mundial'
        },
        { 
          name: 'Casos de éxito', 
          route: '/nosotros#casos-exito',
          description: 'Historias reales de transformación digital en empresas líderes'
        }
      ]
    },    { 
      name: 'Productos', 
      href: '/productos',
      route: '/productos',
      submenu: [
        {
          category: 'Impresión & Identificación',
          description: 'Impresoras, escáneres y consumibles',
          route: '/productos/impresion',
          icon: '🖨️'
        },
        {
          category: 'Movilidad Empresarial',
          description: 'Terminales móviles y tablets industriales',
          route: '/productos/movilidad',
          icon: '📱'
        },
        {
          category: 'Tecnología & Cómputo',
          description: 'Equipos de cómputo y accesorios',
          route: '/productos/computo',
          icon: '💻'
        },
        {
          category: 'Seguridad & Vigilancia',
          description: 'Sistemas de seguridad y videovigilancia',
          route: '/productos/seguridad',
          icon: '🛡️'
        },
        {
          category: 'Redes & Comunicación',
          description: 'Infraestructura de red y comunicaciones',
          route: '/productos/redes',
          icon: '🌐'
        },
        {
          category: 'Energía & Protección',
          description: 'UPS, baterías y respaldos energéticos',
          route: '/productos/energia',
          icon: '🔋'
        },
        {
          category: 'Ver Todos los Productos',
          description: 'Explora nuestro catálogo completo',
          route: '/productos',
          icon: '📋',
          featured: true
        }
      ]
    },    { 
      name: 'Servicios', 
      href: '/servicios',
      route: '/servicios',
      submenu: [
        {
          category: 'Soporte & Mantenimiento',
          description: 'Soporte técnico 24/7 y mantenimiento',
          route: '/servicios/soporte',
          icon: '🔧'
        },
        {
          category: 'Infraestructura IT',
          description: 'Cableado estructurado y redes',
          route: '/servicios/infraestructura',
          icon: '🏗️'
        },
        {
          category: 'Soluciones Especializadas',
          description: 'Proyectos a medida y consultoría',
          route: '/servicios/especializadas',
          icon: '⚙️'
        },
        {
          category: 'Plataformas de Elevación',
          description: 'Renta y venta de plataformas',
          route: '/servicios/elevacion',
          icon: '🏗️'
        },
        {
          category: 'Ver Todos los Servicios',
          description: 'Conoce nuestra oferta completa',
          route: '/servicios',
          icon: '📋',
          featured: true
        }
      ]
    },    { 
      name: 'Recursos', 
      href: '/recursos',
      route: '/recursos',
      submenu: [
        {
          category: 'Centro de Descargas',
          description: 'Manuales, drivers y documentación',
          route: '/recursos',
          icon: '📥'
        },
        {
          category: 'Soporte Técnico',
          description: 'FAQ y asistencia especializada',
          route: '/recursos',
          icon: '❓'
        },
        {
          category: 'Contactar Soporte',
          description: 'Asistencia inmediata',
          route: '/contacto',
          icon: '📞',
          featured: true
        }
      ]
    },    { 
      name: 'Blog & actualidad', 
      href: '/blog',
      route: '/blog',
      submenu: [
        {
          category: 'Novedades y Tendencias',
          description: 'Últimas innovaciones tecnológicas',
          route: '/blog/novedades',
          icon: '🚀'
        },
        {
          category: 'Noticias Corporativas',
          description: 'Actualizaciones de la empresa',
          route: '/blog/noticias',
          icon: '📰'
        },
        {
          category: 'Casos de Éxito',
          description: 'Historias de clientes exitosos',
          route: '/blog/casos-exito',
          icon: '🏆'
        },
        {
          category: 'Guías Técnicas',
          description: 'Tutoriales y mejores prácticas',
          route: '/blog/guias',
          icon: '📖'
        },
        {
          category: 'Eventos y Webinars',
          description: 'Próximos eventos y capacitaciones',
          route: '/blog/eventos',
          icon: '🎥'
        },
        {
          category: 'Ver Todo el Blog',
          description: 'Explora todo nuestro contenido',
          route: '/blog',
          icon: '📝',
          featured: true
        }
      ]
    },{ name: 'Contacto', href: '/contacto', route: '/contacto' },
  ]
    const renderSubmenuItem = (subItem: any, subIndex: number, isMobile: boolean = false) => {
    // Si es un objeto con category (para Productos y Servicios con nueva estructura)
    if (subItem.category && subItem.route) {
      const isFeatureItem = subItem.featured;
      
      return (
        <a
          key={subIndex}
          href={subItem.route}
          className={`block px-4 py-3 hover:bg-vito-gray transition-colors border-b border-gray-100 last:border-b-0 group ${
            isFeatureItem ? 'bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200' : ''
          }`}
          onClick={(e) => {
            if (isMobile) setIsMenuOpen(false)
            
            // Solo prevenir el comportamiento por defecto si es un link con hash
            if (subItem.route.includes('#')) {
              e.preventDefault()
              handleAnchorNavigation(subItem.route)
            }
          }}
        >
          <div className="flex items-start space-x-3">
            {/* Icono */}
            {subItem.icon && (
              <span className={`text-lg flex-shrink-0 mt-0.5 ${
                isFeatureItem ? 'text-blue-600' : 'text-gray-600'
              }`}>
                {subItem.icon}
              </span>
            )}
            <div className="flex-1">
              {/* Nombre de la categoría */}
              <div className={`text-sm font-semibold mb-1 transition-colors ${
                isFeatureItem 
                  ? 'text-blue-700 group-hover:text-blue-800' 
                  : 'text-gray-900 group-hover:text-vito-blue'
              }`}>
                {subItem.category}
              </div>
              {/* Descripción */}
              {subItem.description && (
                <div className={`text-xs transition-colors ${
                  isFeatureItem 
                    ? 'text-blue-600 group-hover:text-blue-700' 
                    : 'text-gray-500 group-hover:text-gray-600'
                }`}>
                  {subItem.description}
                </div>
              )}
            </div>
            {/* Flecha para elementos destacados */}
            {isFeatureItem && (
              <span className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">
                →
              </span>
            )}
          </div>
        </a>
      )
    }
    
    // Si es un objeto con name y route (para Nosotros con descripción)
    else if (subItem.name && subItem.route) {
      return (
        <a
          key={subIndex}
          href={subItem.route}
          className={`block px-4 py-3 hover:bg-vito-gray transition-colors group ${
            isMobile ? 'text-gray-600' : 'border-b border-gray-100 last:border-b-0'
          }`}
          onClick={(e) => {
            if (isMobile) setIsMenuOpen(false)
            
            // Solo prevenir el comportamiento por defecto si es un link con hash
            if (subItem.route.includes('#')) {
              e.preventDefault()
              handleAnchorNavigation(subItem.route)
            }
          }}
        >
          <div className="text-sm font-medium text-gray-900 group-hover:text-vito-blue transition-colors">
            {subItem.name}
          </div>
          {subItem.description && (
            <div className="text-xs text-gray-500 mt-1 group-hover:text-gray-600 transition-colors">
              {subItem.description}
            </div>
          )}
        </a>
      )
    }
    
    // Si es un string (para otros menús legacy)
    else if (typeof subItem === 'string') {
      // Mapear elementos específicos a secciones existentes
      let targetHref = '/recursos'; // Por defecto para recursos
      
      // Elementos de Nosotros
      if (subItem.toLowerCase().includes('historia') || subItem.toLowerCase().includes('misión') || subItem.toLowerCase().includes('alianzas') || subItem.toLowerCase().includes('casos')) {
        targetHref = '/nosotros';
      } 
      // Elementos de Blog/Recursos
      else if (subItem.toLowerCase().includes('novedades') || subItem.toLowerCase().includes('noticias')) {
        targetHref = '/#blog';
      }
      // Elementos de Recursos
      else if (subItem.toLowerCase().includes('descargas') || subItem.toLowerCase().includes('manuales') || subItem.toLowerCase().includes('folletos')) {
        targetHref = '/recursos';
      }
      // FAQ específico
      else if (subItem.toLowerCase().includes('faq') || subItem.toLowerCase().includes('preguntas')) {
        targetHref = '/recursos';
      }
      // Contacto
      else if (subItem.toLowerCase().includes('contacto')) {
        targetHref = '/contacto';
      }
      
      return (
        <a
          key={subIndex}
          href={targetHref}
          className={`block px-4 py-2 text-sm text-gray-700 hover:bg-vito-gray hover:text-vito-blue transition-colors ${
            isMobile ? 'text-gray-600' : ''
          }`}
          onClick={(e) => {
            if (isMobile) setIsMenuOpen(false)
            
            // Solo prevenir el comportamiento por defecto si es un link con hash
            if (targetHref.includes('#')) {
              e.preventDefault()
              handleAnchorNavigation(targetHref)
            }
          }}
        >
          {subItem}
        </a>
      )
    }
    
    // Estructura legacy con items anidados (por compatibilidad)
    else if (subItem.category && subItem.items) {
      const categoryRoute = subItem.route || '/productos';
      return (
        <div key={subIndex} className="px-4 py-2 border-b border-gray-100 last:border-b-0">
          <a 
            href={categoryRoute}
            className="font-semibold text-vito-blue text-sm mb-1 block hover:text-blue-700 transition-colors"
            onClick={(e) => {
              if (isMobile) setIsMenuOpen(false)
              
              // Solo prevenir el comportamiento por defecto si es un link con hash
              if (categoryRoute.includes('#')) {
                e.preventDefault()
                handleAnchorNavigation(categoryRoute)
              }
            }}
          >
            {subItem.category}
          </a>
          {subItem.items.map((item: string, itemIndex: number) => (
            <a
              key={itemIndex}
              href={categoryRoute}
              className="block px-2 py-1 text-xs text-gray-600 hover:text-vito-blue transition-colors"
              onClick={(e) => {
                if (isMobile) setIsMenuOpen(false)
                
                // Solo prevenir el comportamiento por defecto si es un link con hash
                if (categoryRoute.includes('#')) {
                  e.preventDefault()
                  handleAnchorNavigation(categoryRoute)
                }
              }}
            >
              • {item}
            </a>
          ))}
        </div>
      )
    }
  }

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen)
  }
  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen)
  }

  const handleAnchorNavigation = (route: string) => {
    const [path, hash] = route.split('#')
    
    if (hash) {
      if (location.pathname === path) {
        // Si ya estamos en la página correcta, hacer scroll suave al elemento
        setTimeout(() => {
          const element = document.getElementById(hash)
          if (element) {
            const headerOffset = 80
            const elementPosition = element.offsetTop
            const offsetPosition = elementPosition - headerOffset

            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            })
          }
        }, 100)
      } else {
        // Si no estamos en la página correcta, guardar el hash y navegar
        setPendingHash(hash)
        navigate(path)
      }
    } else {
      // Si no hay hash, navegación normal
      navigate(route)
    }
    
    // Cerrar menús después de la navegación
    setIsMenuOpen(false)
    setIsSearchOpen(false)
  }
  const handleGoToStore = (e: React.MouseEvent) => {
    e.preventDefault()
    if (onGoToStore) {
      onGoToStore()
    } else {
      // Fallback to direct navigation using React Router
      safeNavigate('/tienda')
    }
    setIsMenuOpen(false)
  }

  return (
    <>
      {/* Top bar with contact info */}
      <div className="bg-vito-dark-blue text-white py-2 hidden md:block">
        <div className="container-custom max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <a href="tel:+5218117413496" className="flex items-center hover:text-blue-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 focus:ring-offset-vito-dark-blue rounded-sm px-1">
              <Phone className="w-4 h-4 mr-2" />
              +52 (811) 741-3496
            </a>
            <a href="mailto:contacto@vitotechnologies.com" className="flex items-center hover:text-blue-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 focus:ring-offset-vito-dark-blue rounded-sm px-1">
              <Mail className="w-4 h-4 mr-2" />
              contacto@vitotechnologies.com
            </a>
          </div>
          <div className="text-sm">
            Más de 11 años transformando empresas con tecnología
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <header ref={headerRef} className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-20">            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center hover:opacity-80 transition-opacity group" aria-label="VITO Technologies - Ir al inicio">
                <div className="relative">
                  <img 
                    src="/assets/videos/vito logo azul.png" 
                    alt="VITO Technologies - Soluciones Tecnológicas Empresariales"
                    className="h-12 w-auto object-contain relative z-10 transition-all duration-300"
                    loading="eager"
                  />
                  {/* Glow effect */}
                  <div className="absolute inset-0 h-12 w-auto bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 rounded-lg blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300 animate-pulse"></div>
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-out"></div>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {menuItems.map((item, index) => (
                <div key={index} className="relative group">
                  {item.route && item.route.startsWith('/') && !item.route.includes('#') ? (
                    <Link
                      to={item.route}
                      className={`text-gray-700 hover:text-vito-blue font-medium transition-colors duration-300 py-2 ${
                        location.pathname === item.route ? 'text-vito-blue border-b-2 border-vito-blue' : ''
                      }`}
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className="text-gray-700 hover:text-vito-blue font-medium transition-colors duration-300 py-2"
                    >
                      {item.name}
                    </a>
                  )}                  {item.submenu && (
                    <div className={`absolute top-full left-0 mt-2 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 max-h-96 overflow-y-auto ${
                      item.name === 'Productos' || item.name === 'Servicios' ? 'w-96' : 
                      item.name === 'Nosotros' || item.name === 'Blog & actualidad' ? 'w-96' : 'w-80'
                    }`}>
                      <div className="py-3">
                        {item.submenu.map((subItem, subIndex) => renderSubmenuItem(subItem, subIndex, false))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* Search */}
              <button 
                onClick={handleSearchToggle}
                aria-label="Abrir búsqueda"
                aria-expanded={isSearchOpen}
                className="p-2 text-gray-600 hover:text-vito-blue transition-colors focus:outline-none focus:ring-2 focus:ring-vito-blue focus:ring-offset-2 rounded-md"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Store Button */}
              <button
                onClick={handleGoToStore}
                aria-label="Ir a la tienda en línea"
                className="btn-primary text-white px-6 py-3 rounded-lg font-semibold flex items-center hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-vito-blue focus:ring-offset-2"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Ir a Vito Store
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center space-x-2">
              <button 
                onClick={handleSearchToggle}
                aria-label="Abrir búsqueda"
                aria-expanded={isSearchOpen}
                className="p-2 text-gray-600 hover:text-vito-blue transition-colors focus:outline-none focus:ring-2 focus:ring-vito-blue focus:ring-offset-2 rounded-md"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={handleMenuToggle}
                aria-label={isMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
                aria-expanded={isMenuOpen}
                className="p-2 text-gray-600 hover:text-vito-blue transition-colors focus:outline-none focus:ring-2 focus:ring-vito-blue focus:ring-offset-2 rounded-md"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Search bar */}
          {isSearchOpen && (
            <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t z-40 animate-slide-up">
              <div className="container-custom max-w-7xl mx-auto px-4 py-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Buscar productos, servicios o información..."
                    className="w-full px-4 py-3 pl-12 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vito-blue focus:border-transparent transition-all duration-200"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') {
                        setIsSearchOpen(false)
                      }
                    }}
                  />
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <button
                    onClick={() => setIsSearchOpen(false)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="Cerrar búsqueda"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="mt-2 text-xs text-gray-500 text-center">
                  Presiona Escape para cerrar
                </div>
              </div>
            </div>
          )}

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t z-40 animate-slide-up">              <nav className="py-4">
                {menuItems.map((item, index) => (
                  <div key={index}>
                    {item.route && item.route.startsWith('/') && !item.route.includes('#') ? (
                      <Link
                        to={item.route}
                        className={`block px-4 py-3 text-gray-700 hover:bg-vito-gray hover:text-vito-blue transition-colors ${
                          location.pathname === item.route ? 'text-vito-blue bg-blue-50 border-r-4 border-vito-blue' : ''
                        }`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        className="block px-4 py-3 text-gray-700 hover:bg-vito-gray hover:text-vito-blue transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </a>
                    )}{item.submenu && (
                      <div className="bg-gray-50 border-l-4 border-vito-blue ml-4">
                        {item.submenu.map((subItem, subIndex) => renderSubmenuItem(subItem, subIndex, true))}
                      </div>
                    )}
                  </div>
                ))}
                {/* Mobile Store Button */}
                <div className="px-4 pt-4">
                  <button
                    onClick={handleGoToStore}
                    aria-label="Ir a la tienda en línea"
                    className="btn-primary text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center w-full hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-vito-blue focus:ring-offset-2"
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Ir a Vito Store
                  </button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  )
}

export default Header