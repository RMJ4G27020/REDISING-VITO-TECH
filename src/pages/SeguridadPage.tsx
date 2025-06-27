import React, { useState, useEffect } from 'react'
import { 
  Shield, 
  Camera,
  Lock,
  Eye,
  Smartphone,
  Zap,
  Star,
  Award,
  Truck,
  CheckCircle,
  Users,
  ShoppingCart,
  Grid3X3,
  List,
  Search,
  Phone
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

const SeguridadPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [priceRange, setPriceRange] = useState<string>('all')
  const [sortBy, setSortBy] = useState<string>('featured')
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
    { label: 'Productos', href: '/productos' },
    { label: 'Seguridad & Vigilancia', active: true }
  ]

  const subcategories = [
    { id: 'all', name: 'Todos los productos', count: 85 },
    { id: 'cctv', name: 'Cámaras CCTV', count: 25 },
    { id: 'alarm', name: 'Sistemas de Alarma', count: 15 },
    { id: 'access', name: 'Control de Acceso', count: 20 },
    { id: 'intercom', name: 'Video Porteros', count: 12 },
    { id: 'perimeter', name: 'Protección Perimetral', count: 13 }
  ]

  const products = [
    {
      id: 1,
      name: 'Hikvision DS-2CD2385G1-I Turret 4K',
      subcategory: 'cctv',
      price: 3200,
      originalPrice: null,
      image: '/assets/videos/security-camera.jpg',
      rating: 4.9,
      inStock: true,
      isNew: false,
      isFeatured: true,
      description: 'Cámara IP turret 4K con visión nocturna avanzada',
      specs: ['4K Ultra HD', 'Visión nocturna 30m', 'IP67', 'PoE+'],
      brand: 'Hikvision'
    },
    {
      id: 2,
      name: 'Dahua DH-XVR5108HS-4KL-X DVR',
      subcategory: 'cctv',
      price: 4500,
      originalPrice: 5200,
      image: '/assets/videos/dvr-system.jpg',
      rating: 4.7,
      inStock: true,
      isNew: true,
      isFeatured: true,
      description: 'DVR 8 canales 4K con inteligencia artificial',
      specs: ['8 canales 4K', 'AI Analytics', '2TB HDD', 'H.265+'],
      brand: 'Dahua'
    },
    {
      id: 3,
      name: 'Paradox SP7000 Panel de Alarma',
      subcategory: 'alarm',
      price: 2800,
      originalPrice: null,
      image: '/assets/videos/alarm-panel.jpg',
      rating: 4.6,
      inStock: true,
      isNew: false,
      isFeatured: true,
      description: 'Panel de alarma wireless profesional',
      specs: ['32 zonas wireless', 'App móvil', 'Backup GSM', 'Sirena integrada'],
      brand: 'Paradox'
    },
    {
      id: 4,
      name: 'ZKTeco ProCapture X Lector Biométrico',
      subcategory: 'access',
      price: 6500,
      originalPrice: null,
      image: '/assets/videos/biometric-reader.jpg',
      rating: 4.8,
      inStock: false,
      isNew: true,
      isFeatured: true,
      description: 'Control de acceso biométrico facial y huella',
      specs: ['Reconocimiento facial', 'Huella dactilar', 'RFID', 'TCP/IP'],
      brand: 'ZKTeco'
    },
    {
      id: 5,
      name: 'Commax CDV-70A Video Portero',
      subcategory: 'intercom',
      price: 1850,
      originalPrice: 2100,
      image: '/assets/videos/video-intercom.jpg',
      rating: 4.5,
      inStock: true,
      isNew: false,
      isFeatured: false,
      description: 'Video portero con pantalla LCD de 7 pulgadas',
      specs: ['Pantalla 7" LCD', 'Visión nocturna', 'Memoria SD', 'Hands-free'],
      brand: 'Commax'
    },
    {
      id: 6,
      name: 'Optex VX-40AM Detector Perimetral',
      subcategory: 'perimeter',
      price: 3200,
      originalPrice: null,
      image: '/assets/videos/perimeter-sensor.jpg',
      rating: 4.7,
      inStock: true,
      isNew: false,
      isFeatured: false,
      description: 'Detector perimetral de doble tecnología',
      specs: ['40m alcance', 'PIR + Microondas', 'IP65', 'Anti-masking'],
      brand: 'Optex'
    }
  ]

  const handleProductView = (productId: number) => {
    navigate(`/productos/seguridad/${productId}`)
  }

  const handleAddToCart = (productId: number) => {
    const product = products.find(p => p.id === productId)
    if (product) {
      // Convert the product to the correct type for cart
      const cartProduct = {
        id: product.id,
        name: product.name,
        category: 'seguridad',
        description: product.description,
        price: product.price,
        originalPrice: product.originalPrice || undefined,
        image: product.image,
        rating: product.rating,
        reviewCount: 0,
        inStock: product.inStock,
        stockCount: 10,
        features: product.specs || [],
        specifications: {},
        brand: product.brand || 'N/A',
        sku: `SEG-${product.id}`,
        discount: product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0
      }
      addItem(cartProduct, 1)
      alert(`${product.name} agregado al carrito`)
    }
  }

  // Filtrar productos
  const filteredProducts = products.filter(product => {
    const matchesSubcategory = selectedSubcategory === 'all' || product.subcategory === selectedSubcategory
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase())
    
    let matchesPrice = true
    if (priceRange !== 'all') {
      switch (priceRange) {
        case 'under-2000':
          matchesPrice = product.price < 2000
          break
        case '2000-4000':
          matchesPrice = product.price >= 2000 && product.price <= 4000
          break
        case '4000-6000':
          matchesPrice = product.price >= 4000 && product.price <= 6000
          break
        case 'over-6000':
          matchesPrice = product.price > 6000
          break
      }
    }

    return matchesSubcategory && matchesSearch && matchesPrice
  })

  // Ordenar productos
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'name':
        return a.name.localeCompare(b.name)
      case 'featured':
      default:
        return b.isFeatured ? 1 : -1
    }
  })

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <PageHero
        title="Seguridad &"
        subtitle="Vigilancia"
        description="Protege tu empresa con nuestros sistemas integrales de seguridad, videovigilancia y control de acceso de última generación."
        breadcrumbs={breadcrumbs}
      >
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar cámaras, alarmas, control de acceso..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
        </div>

        <div className="flex items-center justify-center space-x-6 text-blue-200">
          <div className="flex items-center space-x-2">
            <Shield className="w-6 h-6" />
            <span className="text-lg font-semibold">85+ productos</span>
          </div>
          <div className="flex items-center space-x-2">
            <Award className="w-6 h-6" />
            <span className="text-lg font-semibold">Tecnología avanzada</span>
          </div>
          <div className="flex items-center space-x-2">
            <Truck className="w-6 h-6" />
            <span className="text-lg font-semibold">Instalación incluida</span>
          </div>
        </div>
      </PageHero>

      {/* Filters and Controls */}
      <section className="bg-white shadow-sm border-b">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="py-6">
            {/* Subcategory Tabs */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              {subcategories.map((subcat) => (
                <button
                  key={subcat.id}
                  onClick={() => setSelectedSubcategory(subcat.id)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    selectedSubcategory === subcat.id 
                      ? 'bg-red-600 text-white' 
                      : 'text-gray-600 hover:text-red-600 bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  {subcat.name} ({subcat.count})
                </button>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {/* Price Filter */}
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="all">Todos los precios</option>
                  <option value="under-2000">Menos de $2,000</option>
                  <option value="2000-4000">$2,000 - $4,000</option>
                  <option value="4000-6000">$4,000 - $6,000</option>
                  <option value="over-6000">Más de $6,000</option>
                </select>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <option value="featured">Destacados</option>
                  <option value="price-low">Precio: Menor a Mayor</option>
                  <option value="price-high">Precio: Mayor a Menor</option>
                  <option value="rating">Mejor Calificados</option>
                  <option value="name">Nombre A-Z</option>
                </select>
              </div>
              
              <div className="flex items-center space-x-4">
                <span className="text-gray-600">
                  {sortedProducts.length} productos encontrados
                </span>
                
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom max-w-7xl mx-auto px-4">
          {sortedProducts.length === 0 ? (
            <div className="text-center py-16">
              <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No se encontraron productos</h3>
              <p className="text-gray-600">Intenta ajustar los filtros de búsqueda</p>
            </div>
          ) : (
            <div className={`grid gap-8 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1'
            }`}>
              {sortedProducts.map((product) => (
                <div key={product.id} className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group ${
                  viewMode === 'list' ? 'flex' : ''
                }`}>
                  <div className={`relative ${viewMode === 'list' ? 'w-64 flex-shrink-0' : ''}`}>
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className={`object-cover group-hover:scale-105 transition-transform duration-300 ${
                        viewMode === 'list' ? 'w-full h-full' : 'w-full h-48'
                      }`}
                    />
                    {product.isNew && (
                      <span className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Nuevo
                      </span>
                    )}
                    {product.originalPrice && (
                      <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Oferta
                      </span>
                    )}
                    <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded-lg flex items-center space-x-1">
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
                  
                  <div className="p-6 flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-red-600 font-semibold">{product.brand}</span>
                      {product.inStock && (
                        <span className="text-green-600 text-sm flex items-center">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          En stock
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                    
                    {/* Specifications */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Características:</h4>
                      <ul className="space-y-1">
                        {product.specs.slice(0, viewMode === 'list' ? 4 : 2).map((spec, index) => (
                          <li key={index} className="text-sm text-gray-600 flex items-center">
                            <div className="w-1.5 h-1.5 bg-red-600 rounded-full mr-2"></div>
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through mr-2">
                            ${product.originalPrice.toLocaleString()}
                          </span>
                        )}
                        <span className="text-2xl font-black text-red-600">
                          ${product.price.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleProductView(product.id)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleAddToCart(product.id)}
                          disabled={!product.inStock}
                          className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center space-x-2 ${
                            product.inStock
                              ? 'bg-red-600 text-white hover:bg-red-700'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          <ShoppingCart className="w-4 h-4" />
                          <span>Agregar</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Security Features Section */}
      <section className="py-16 bg-white">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              Características de Seguridad Avanzadas
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tecnología de vanguardia para proteger lo que más te importa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Camera className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Videovigilancia 4K</h3>
              <p className="text-gray-600">Imágenes ultra nítidas día y noche</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Control de Acceso</h3>
              <p className="text-gray-600">Biometría y tarjetas inteligentes</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Monitoreo Remoto</h3>
              <p className="text-gray-600">Control desde tu smartphone</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Respuesta Inmediata</h3>
              <p className="text-gray-600">Alertas en tiempo real</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-red-900 to-orange-900 text-white py-16">
        <div className="container-custom max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            ¿Necesitas un sistema de seguridad personalizado?
          </h2>
          <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
            Nuestros especialistas en seguridad pueden diseñar una solución integral para tu empresa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/#contacto"
              className="bg-white text-red-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center justify-center"
            >
              <Users className="w-5 h-5 mr-2" />
              Consulta Gratuita
            </Link>
            <Link 
              to="/#contacto"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-red-900 transition-all duration-300 flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              Llamar Ahora
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SeguridadPage
