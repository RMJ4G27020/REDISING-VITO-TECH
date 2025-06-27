import React, { useState, useEffect } from 'react'
import { 
  Printer, 
  Smartphone, 
  Monitor, 
  Shield, 
  Network,
  Battery,
  ArrowRight,
  Zap,
  Search,
  Filter,
  Star,
  Award,
  Truck,
  Clock,
  CheckCircle,
  Users,
  TrendingUp,
  Eye,
  ShoppingCart,
  Grid3X3,
  List,
  ChevronDown,
  Tag,
  MapPin
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import type { Product } from '../types/store'

const ProductosPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()
  const { addItem } = useCart()

  // Manejar navegación con hash al cargar la página
  useEffect(() => {
    const hash = window.location.hash.substring(1)
    if (hash) {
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
      }, 500)
    }
  }, [])

  const breadcrumbs = [
    { label: 'Productos', active: true }
  ]

  const productCategories = [
    {
      id: 'impresion',
      icon: Printer,
      title: 'Impresión & Identificación',
      description: 'Soluciones completas de impresión, escaneo y consumibles para identificación automática.',
      subcategories: ['Impresoras de Escritorio', 'Impresoras Industriales', 'Escáneres Fijos', 'Escáneres Portátiles', 'Etiquetas y Ribbons'],
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      route: '/productos/impresion',
      productCount: 150,
      trending: true
    },
    {
      id: 'movilidad',
      icon: Smartphone,
      title: 'Movilidad Empresarial',
      description: 'Terminales móviles, tablets y dispositivos RFID para optimizar operaciones empresariales.',
      subcategories: ['Terminales de Almacén', 'Tablets Industriales', 'Dispositivos RFID', 'Lectores Móviles', 'Accesorios'],
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      route: '/productos/movilidad',
      productCount: 120,
      trending: false
    },
    {
      id: 'computo',
      icon: Monitor,
      title: 'Tecnología & Cómputo',
      description: 'Equipos de cómputo, accesorios y soluciones tecnológicas para todas las necesidades.',
      subcategories: ['Computadoras de Escritorio', 'Laptops Empresariales', 'Equipos Gaming', 'Accesorios', 'Periféricos'],
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50',
      route: '/productos/computo',
      productCount: 200,
      trending: true
    },
    {
      id: 'seguridad',
      icon: Shield,
      title: 'Seguridad & Vigilancia',
      description: 'Sistemas integrales de seguridad, videovigilancia y control de acceso.',
      subcategories: ['Cámaras CCTV', 'Sistemas de Alarma', 'Control de Acceso', 'Video Porteros', 'Protección Perimetral'],
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      route: '/productos/seguridad',
      productCount: 85,
      trending: false
    },
    {
      id: 'redes',
      icon: Network,
      title: 'Redes & Comunicación',
      description: 'Infraestructura de red, comunicaciones y conectividad empresarial.',
      subcategories: ['Equipos de Red', 'Sistemas WLAN', 'Radio Comunicación', 'Servidores', 'Accesorios de Red'],
      color: 'from-cyan-500 to-cyan-600',
      bgColor: 'bg-cyan-50',
      route: '/productos/redes',
      productCount: 95,
      trending: true
    },
    {
      id: 'energia',
      icon: Battery,
      title: 'Energía & Protección',
      description: 'Sistemas de respaldo energético, UPS y protección para continuidad operativa.',
      subcategories: ['Sistemas UPS', 'Baterías', 'Fuentes de Poder', 'PDU', 'Lámparas de Emergencia'],
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-50',
      route: '/productos/energia',
      productCount: 60,
      trending: false
    }
  ]

  const featuredProducts: Product[] = [
    {
      id: 1,
      name: 'Zebra ZT610 Industrial',
      category: 'impresion',
      price: 2850,
      originalPrice: 3200,
      image: '/assets/videos/04Impresionindustrial.jpg',
      rating: 4.8,
      reviewCount: 45,
      inStock: true,
      stockCount: 12,
      brand: 'Zebra',
      sku: 'ZT610-001',
      description: 'Impresora industrial de alta velocidad para entornos exigentes',
      features: ['Alta velocidad de impresión', 'Resistente a condiciones industriales', 'Conectividad múltiple'],
      specifications: {
        'Velocidad': 'Hasta 12 ips',
        'Resolución': '203, 300, 600 dpi',
        'Ancho máximo': '4.09" (104 mm)',
        'Conectividad': 'USB, Serial, Ethernet, Wi-Fi'
      },
      badge: 'Nuevo',
      discount: 11
    },
    {
      id: 2,
      name: 'Honeywell CT60 Terminal',
      category: 'movilidad',
      price: 1450,
      originalPrice: 1650,
      image: '/assets/videos/03Movilidadempresarial.jpg',
      rating: 4.9,
      reviewCount: 78,
      inStock: true,
      stockCount: 25,
      brand: 'Honeywell',
      sku: 'CT60-001',
      description: 'Terminal móvil resistente para almacén y logística',
      features: ['Android OS', 'Escáner 2D avanzado', 'Batería de larga duración'],
      specifications: {
        'OS': 'Android 10',
        'Escáner': '2D FlexRange',
        'Batería': '4000 mAh',
        'Pantalla': '4.7" HD'
      },
      badge: 'Destacado',
      discount: 12
    },
    {
      id: 3,
      name: 'Ubiquiti Dream Machine',
      category: 'redes',
      price: 650,
      originalPrice: 750,
      image: '/assets/videos/01Redesyconectividad.png',
      rating: 4.7,
      reviewCount: 156,
      inStock: false,
      stockCount: 0,
      brand: 'Ubiquiti',
      sku: 'UDM-001',
      description: 'Router empresarial con gestión unificada de red',
      features: ['Wi-Fi 6', 'IDS/IPS integrado', 'Controlador UniFi', 'Protección Threat Management'],
      specifications: {
        'Wi-Fi': 'Wi-Fi 6 (802.11ax)',
        'Puertos': '8 puertos Gigabit',
        'Throughput': 'Hasta 3.5 Gbps',
        'Cobertura': 'Hasta 185 m²'
      },
      badge: 'Nuevo',
      discount: 13
    }
  ]

  const benefits = [
    {
      icon: Award,
      title: 'Garantía Extendida',
      description: 'Hasta 3 años de garantía en productos seleccionados'
    },
    {
      icon: Truck,
      title: 'Envío Gratuito',
      description: 'Envío sin costo en pedidos mayores a $5,000 MXN'
    },
    {
      icon: Clock,
      title: 'Soporte 24/7',
      description: 'Asistencia técnica disponible cuando la necesites'
    },
    {
      icon: Users,
      title: 'Instalación',
      description: 'Servicio de instalación y configuración profesional'
    }
  ]
  const handleCategoryClick = (category: any) => {
    // Navigating to category
    navigate(category.route)
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(price)
  }

  const handleProductView = (productId: number) => {
    // Navigate to individual product page
    const product = featuredProducts.find(p => p.id === productId)
    if (product) {
      navigate(`/productos/${product.category}/${productId}`)
    }
  }

  const handleAddToCart = (productId: number) => {
    const product = featuredProducts.find(p => p.id === productId)
    if (product) {
      addItem(product as Product, 1)
      // Optional: Show success notification
      alert(`${product.name} agregado al carrito`)
    }
  }
  const filteredCategories = productCategories.filter(category =>
    selectedCategory === 'all' || category.id === selectedCategory
  )
  
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}      <PageHero
        title="Nuestros"
        subtitle="Productos"
        description="Descubre nuestra amplia gama de soluciones tecnológicas diseñadas para impulsar la eficiencia y productividad de tu empresa."
        breadcrumbs={breadcrumbs}
      >
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar productos, marcas o modelos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
        </div>

        <div className="flex items-center justify-center space-x-6 text-blue-200">
          <div className="flex items-center space-x-2">
            <Zap className="w-6 h-6" />
            <span className="text-lg font-semibold">+1000 productos</span>
          </div>
          <div className="flex items-center space-x-2">
            <Award className="w-6 h-6" />
            <span className="text-lg font-semibold">Marcas certificadas</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-6 h-6" />
            <span className="text-lg font-semibold">El Carmen, N.L.</span>
          </div>
        </div>      </PageHero>

      {/* Quick Filter Tabs */}
      <section className="bg-white shadow-sm border-b">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center space-x-6">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  selectedCategory === 'all' 
                    ? 'bg-vito-blue text-white' 
                    : 'text-gray-600 hover:text-vito-blue'
                }`}
              >
                Todas las categorías
              </button>
              {productCategories.slice(0, 4).map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    selectedCategory === category.id 
                      ? 'bg-vito-blue text-white' 
                      : 'text-gray-600 hover:text-vito-blue'
                  }`}
                >
                  {category.title.split('&')[0].trim()}
                </button>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
              <button className="flex items-center space-x-2 text-gray-600 hover:text-vito-blue">
                <Filter className="w-4 h-4" />
                <span>Filtros</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              Productos Destacados
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Los productos más populares y mejor valorados por nuestros clientes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.badge && (
                    <span className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {product.badge}
                    </span>
                  )}
                  <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded-lg flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">{product.rating}</span>
                  </div>
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold">
                        Agotado
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-vito-blue font-semibold">{product.category}</span>
                    {product.inStock && (
                      <span className="text-green-600 text-sm flex items-center">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        En stock
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-vito-blue">{formatPrice(product.price)}</span>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleProductView(product.id)}
                        className="p-2 text-gray-400 hover:text-vito-blue transition-colors"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleAddToCart(product.id)}
                        disabled={!product.inStock}
                        className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                          product.inStock
                            ? 'bg-vito-blue text-white hover:bg-blue-700'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 md:py-24">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              Categorías de Productos
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explora nuestras categorías especializadas y encuentra la solución perfecta para tu negocio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCategories.map((category) => {
              const IconComponent = category.icon
              return (
                <div
                  key={category.id}
                  className={`${category.bgColor} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 cursor-pointer group border border-gray-100 relative overflow-hidden`}
                  onClick={() => handleCategoryClick(category)}
                >
                  {/* Trending Badge */}
                  {category.trending && (
                    <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Trending
                    </div>
                  )}

                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-vito-blue transition-colors">
                    {category.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Product Count */}
                  <div className="mb-4">
                    <span className="text-vito-blue font-bold text-lg">{category.productCount}</span>
                    <span className="text-gray-600 ml-1">productos disponibles</span>
                  </div>

                  {/* Subcategories */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Incluye:</h4>
                    <ul className="space-y-2">
                      {category.subcategories.slice(0, 3).map((sub, subIndex) => (
                        <li key={subIndex} className="flex items-center text-gray-600">
                          <div className="w-2 h-2 bg-vito-blue rounded-full mr-3"></div>
                          {sub}
                        </li>
                      ))}
                      {category.subcategories.length > 3 && (
                        <li className="text-vito-blue font-semibold">
                          +{category.subcategories.length - 3} más...
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="flex items-center justify-between">
                    <span className="text-vito-blue font-semibold">Ver productos</span>
                    <ArrowRight className="w-5 h-5 text-vito-blue group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gradient-to-br from-blue-900 to-indigo-900 text-white">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              ¿Por qué elegir VITO Technologies?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Más que productos, ofrecemos soluciones completas con el respaldo que tu empresa necesita.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon
              return (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                  <p className="text-blue-100">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300">
              <Tag className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Solicitar Cotización</h3>
              <p className="text-gray-600 mb-6">Obtén precios personalizados para tu proyecto</p>
              <Link 
                to="/#contacto"
                className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors inline-block"
              >
                Cotizar Ahora
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300">
              <Users className="w-12 h-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Asesoría Especializada</h3>
              <p className="text-gray-600 mb-6">Habla con nuestros expertos en tecnología</p>
              <Link 
                to="/#contacto"
                className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors inline-block"
              >
                Contactar Experto
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300">
              <Eye className="w-12 h-12 text-purple-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Demo Personalizada</h3>
              <p className="text-gray-600 mb-6">Solicita una demostración de nuestros productos</p>
              <Link 
                to="/servicios"
                className="w-full bg-purple-500 text-white py-3 rounded-lg font-semibold hover:bg-purple-600 transition-colors inline-block"
              >
                Ver Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-16">
        <div className="container-custom max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">
            ¿No encuentras lo que buscas?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Nuestro equipo de especialistas puede ayudarte a encontrar la solución perfecta para tus necesidades específicas.
          </p>          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/#contacto"
              className="btn-primary text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center"
            >
              <Users className="w-5 h-5 mr-2" />
              Contactar Especialista
            </Link>
            <Link 
              to="/#contacto"
              className="btn-secondary border-2 border-vito-blue text-vito-blue px-8 py-4 rounded-lg font-semibold hover:bg-vito-blue hover:text-white transition-all duration-300 flex items-center justify-center"
            >
              <Tag className="w-5 h-5 mr-2" />
              Solicitar Cotización
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProductosPage
