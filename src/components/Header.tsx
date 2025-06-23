import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Search, ShoppingCart, Phone, Mail } from 'lucide-react'

interface HeaderProps {
  onGoToStore?: () => void
}

const Header: React.FC<HeaderProps> = ({ onGoToStore }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const location = useLocation()

  console.log('Header component rendering, menu state:', isMenuOpen)
  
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
    },
    { 
      name: 'Productos', 
      href: '/productos',
      route: '/productos',
      submenu: [
        {
          category: 'Impresión & Identificación',
          items: ['Impresoras de Escritorio', 'Impresoras Industriales', 'Escáneres Fijos', 'Escáneres Portátiles', 'Etiquetas y Ribbons'],
          route: '/productos/impresion'
        },
        {
          category: 'Movilidad Empresarial',
          items: ['Terminales de Almacén', 'Tablets Industriales', 'Dispositivos RFID', 'Lectores Móviles', 'Accesorios'],
          route: '/productos/movilidad'
        },
        {
          category: 'Tecnología & Cómputo',
          items: ['Computadoras de Escritorio', 'Laptops Empresariales', 'Equipos Gaming', 'Accesorios', 'Periféricos'],
          route: '/productos/computo'
        },
        {
          category: 'Seguridad & Vigilancia',
          items: ['Sistemas de Seguridad', 'Videovigilancia', 'Control de Acceso', 'Alarmas', 'Protección Perimetral'],
          route: '/productos/seguridad'
        },
        {
          category: 'Redes y Comunicación',
          items: ['Accesorios de red', 'Equipo WLAN/Inalámbrico', 'Radio comunicación', 'Servidores'],
          route: '/productos/redes'
        },
        {
          category: 'Protección y Energía',
          items: ['Baterías', 'Fuentes de poder', 'Lámparas de emergencia', 'PDU/UPS/Respaldos'],
          route: '/productos/energia'
        }
      ]
    },
    { 
      name: 'Servicios', 
      href: '/servicios',
      route: '/servicios',
      submenu: [
        {
          category: 'Soporte y Mantenimiento',
          items: ['Instalación y mantenimiento', 'Soporte técnico', 'Pólizas de soporte'],
          route: '/servicios/soporte'
        },
        {
          category: 'Infraestructura IT',
          items: ['Cableado estructurado', 'Cableado de red', 'Networking'],
          route: '/servicios/infraestructura'
        },
        {
          category: 'Soluciones Especializadas',
          items: ['Control de acceso', 'Energía solar', 'Maquila', 'Software a medida'],
          route: '/servicios/especializadas'
        },
        {
          category: 'Plataformas de Elevación',
          items: ['Telescópica', 'Tijera', 'Articuladas'],
          route: '/servicios/elevacion'
        }
      ]
    },
    { 
      name: 'Recursos', 
      href: '/recursos',
      route: '/recursos',
      submenu: [
        {
          category: 'Descargas',
          items: ['Manuales', 'Folletos técnicos']
        },
        'Preguntas frecuentes (FAQ)'
      ]
    },
    { 
      name: 'Blog & actualidad', 
      href: '#blog',
      route: '/#blog',
      submenu: [
        'Novedades y tendencias',        'Noticias corporativas'
      ]
    },    { name: 'Contacto', href: '/#contacto', route: '/#contacto' },
  ]
  
  const renderSubmenuItem = (subItem: any, subIndex: number, isMobile: boolean = false) => {
    // Si es un objeto con name y route (para Nosotros con descripción)
    if (subItem.name && subItem.route) {
      return (        <Link
          key={subIndex}
          to={subItem.route}
          className={`block px-4 py-3 hover:bg-vito-gray transition-colors ${
            isMobile ? 'text-gray-600' : 'border-b border-gray-100 last:border-b-0'
          }`}
          onClick={() => {
            if (isMobile) setIsMenuOpen(false)
            handleAnchorNavigation(subItem.route)
          }}
        >
          <div className="text-sm font-medium text-gray-900 hover:text-vito-blue">
            {subItem.name}
          </div>
          {subItem.description && (
            <div className="text-xs text-gray-500 mt-1">
              {subItem.description}
            </div>
          )}
        </Link>
      )
    }
    // Si es un string (para otros menús)
    else if (typeof subItem === 'string') {
      // Mapear elementos específicos a secciones existentes
      let targetHref = '/#soluciones'; // Por defecto
      
      if (subItem.toLowerCase().includes('historia') || subItem.toLowerCase().includes('misión') || subItem.toLowerCase().includes('alianzas') || subItem.toLowerCase().includes('casos')) {
        targetHref = '/nosotros';
      } else if (subItem.toLowerCase().includes('novedades') || subItem.toLowerCase().includes('noticias') || subItem.toLowerCase().includes('faq') || subItem.toLowerCase().includes('descargas')) {
        targetHref = '/#blog';
      } else if (subItem.toLowerCase().includes('contacto')) {
        targetHref = '/#contacto';
      }
      
      return (
        <Link
          key={subIndex}
          to={targetHref}
          className={`block px-4 py-2 text-sm text-gray-700 hover:bg-vito-gray hover:text-vito-blue transition-colors ${
            isMobile ? 'text-gray-600' : ''
          }`}
          onClick={isMobile ? () => setIsMenuOpen(false) : undefined}
        >
          {subItem}
        </Link>
      )
    } else if (subItem.category && subItem.items) {
      const categoryRoute = subItem.route || '/#soluciones';
      return (
        <div key={subIndex} className="px-4 py-2 border-b border-gray-100 last:border-b-0">
          <Link 
            to={categoryRoute}
            className="font-semibold text-vito-blue text-sm mb-1 block hover:text-blue-700 transition-colors"
            onClick={isMobile ? () => setIsMenuOpen(false) : undefined}
          >
            {subItem.category}
          </Link>
          {subItem.items.map((item: string, itemIndex: number) => (
            <Link
              key={itemIndex}
              to={categoryRoute}
              className="block px-2 py-1 text-xs text-gray-600 hover:text-vito-blue transition-colors"
              onClick={isMobile ? () => setIsMenuOpen(false) : undefined}
            >
              • {item}
            </Link>
          ))}
        </div>
      )
    }
  }

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen)
    console.log('Menu toggled, new state:', !isMenuOpen)
  }
  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen)
    console.log('Search toggled, new state:', !isSearchOpen)
  }

  const handleAnchorNavigation = (route: string) => {
    const [path, hash] = route.split('#')
    
    if (hash && location.pathname === path) {
      // Si ya estamos en la página correcta, hacer scroll suave al elemento
      setTimeout(() => {
        const element = document.getElementById(hash)
        if (element) {
          element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          })
        }
      }, 100)
    }
    // Si no estamos en la página correcta, React Router manejará la navegación normal
  }
  const handleGoToStore = (e: React.MouseEvent) => {
    e.preventDefault()
    console.log('Go to store clicked from header')
    if (onGoToStore) {
      onGoToStore()
    } else {
      // Fallback to direct navigation using React Router
      window.location.href = '/tienda'
    }
    setIsMenuOpen(false)
  }

  return (
    <>
      {/* Top bar with contact info */}
      <div className="bg-vito-dark-blue text-white py-2 hidden md:block">
        <div className="container-custom max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <a href="tel:+5218361117670" className="flex items-center hover:text-blue-200 transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              +52 (836) 111-7670
            </a>
            <a href="mailto:info@vitotechnologies.com" className="flex items-center hover:text-blue-200 transition-colors">
              <Mail className="w-4 h-4 mr-2" />
              info@vitotechnologies.com
            </a>
          </div>
          <div className="text-sm">
            Más de 11 años transformando empresas con tecnología
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-20">            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center hover:opacity-80 transition-opacity group">
                <div className="relative">
                  <img 
                    src="/assets/videos/vito logo azul.png" 
                    alt="VITO Technologies Logo" 
                    className="h-12 w-auto object-contain relative z-10 transition-all duration-300"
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
                      item.name === 'Nosotros' ? 'w-96' : 'w-80'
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
                className="p-2 text-gray-600 hover:text-vito-blue transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Store Button */}
              <button
                onClick={handleGoToStore}
                className="btn-primary text-white px-6 py-3 rounded-lg font-semibold flex items-center hover:shadow-lg transition-all duration-300"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Ir a Vito Store
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center space-x-2">
              <button 
                onClick={handleSearchToggle}
                className="p-2 text-gray-600 hover:text-vito-blue transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={handleMenuToggle}
                className="p-2 text-gray-600 hover:text-vito-blue transition-colors"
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
                    placeholder="Buscar productos, servicios..."
                    className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vito-blue focus:border-transparent"
                    autoFocus
                  />
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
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
                    className="btn-primary text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center w-full hover:shadow-lg transition-all duration-300"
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