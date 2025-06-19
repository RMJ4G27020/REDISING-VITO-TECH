import React, { useState } from 'react'
import { Menu, X, Search, ShoppingCart, Phone, Mail } from 'lucide-react'

interface HeaderProps {
  onGoToStore?: () => void
}

const Header: React.FC<HeaderProps> = ({ onGoToStore }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  console.log('Header component rendering, menu state:', isMenuOpen)
  
  const menuItems = [
    { name: 'Home', href: '#home' },
    { name: 'Nosotros', href: '#nosotros' },
    { 
      name: 'Productos', 
      href: '#soluciones',
      submenu: [
        'Impresoras',
        'Escáneres', 
        'Consumibles',
        'Terminales',
        'Cómputo',
        'Seguridad',
        'Redes y comunicación',
        'Protección y energía'
      ]
    },
    { 
      name: 'Servicios', 
      href: '#soluciones',
      submenu: [
        'Soporte y mantenimiento',
        'Infraestructura IT',
        'Soluciones especializadas',
        'Plataformas de elevación'
      ]
    },
    { 
      name: 'Recursos', 
      href: '#blog',
      submenu: [
        'Descargas',
        'Manuales',
        'Folletos técnicos',
        'Preguntas frecuentes (FAQ)'
      ]
    },
    { name: 'Contacto', href: '#contacto' },
  ]

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen)
    console.log('Menu toggled, new state:', !isMenuOpen)
  }

  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen)
    console.log('Search toggled, new state:', !isSearchOpen)
  }

  const handleGoToStore = (e: React.MouseEvent) => {
    e.preventDefault()
    console.log('Go to store clicked from header')
    if (onGoToStore) {
      onGoToStore()
    } else {
      // Fallback to direct navigation
      window.location.hash = '#tienda'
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
          <div className="flex justify-between items-center h-20">            {/* Logo */}            <div className="flex-shrink-0">
              <a href="#home" className="flex items-center hover:opacity-80 transition-opacity group">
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
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {menuItems.map((item, index) => (
                <div key={index} className="relative group">
                  <a
                    href={item.href}
                    className="text-gray-700 hover:text-vito-blue font-medium transition-colors duration-300 py-2"
                  >
                    {item.name}
                  </a>
                  {item.submenu && (
                    <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                      <div className="py-3">
                        {item.submenu.map((subItem, subIndex) => (
                          <a
                            key={subIndex}
                            href={`#${subItem.toLowerCase().replace(/\s+/g, '-')}`}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-vito-gray hover:text-vito-blue transition-colors"
                          >
                            {subItem}
                          </a>
                        ))}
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
            <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t z-40 animate-slide-up">
              <nav className="py-4">
                {menuItems.map((item, index) => (
                  <div key={index}>
                    <a
                      href={item.href}
                      className="block px-4 py-3 text-gray-700 hover:bg-vito-gray hover:text-vito-blue transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                    {item.submenu && (
                      <div className="bg-gray-50 border-l-4 border-vito-blue ml-4">
                        {item.submenu.map((subItem, subIndex) => (
                          <a
                            key={subIndex}
                            href={`#${subItem.toLowerCase().replace(/\s+/g, '-')}`}
                            className="block px-4 py-2 text-sm text-gray-600 hover:text-vito-blue transition-colors"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {subItem}
                          </a>
                        ))}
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