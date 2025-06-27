import React, { useState, useEffect } from 'react'
import { 
  Battery, 
  Power,
  ShieldCheck,
  Lightbulb,
  Star,
  Award,
  Truck,
  CheckCircle,
  Users,
  Eye,
  ShoppingCart,
  Grid3X3,
  List,
  Search,
  Clock
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

const EnergiaPage: React.FC = () => {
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
    { label: 'Energía & Protección', active: true }
  ]

  const subcategories = [
    { id: 'all', name: 'Todos los productos', count: 60 },
    { id: 'ups', name: 'Sistemas UPS', count: 25 },
    { id: 'batteries', name: 'Baterías', count: 15 },
    { id: 'power-supplies', name: 'Fuentes de Poder', count: 10 },
    { id: 'pdu', name: 'PDU', count: 8 },
    { id: 'emergency', name: 'Lámparas de Emergencia', count: 2 }
  ]

  const products = [
    {
      id: 1,
      name: 'APC Smart-UPS RT 3000VA',
      subcategory: 'ups',
      price: 25000,
      originalPrice: null,
      image: '/assets/videos/ups-system.jpg',
      rating: 4.9,
      inStock: true,
      isNew: false,
      isFeatured: true,
      description: 'UPS en línea doble conversión para servidores críticos',
      specs: ['3000VA/2700W', 'Doble conversión', 'LCD Display', 'Hot-swap'],
      brand: 'APC'
    },
    {
      id: 2,
      name: 'Tripp Lite SmartOnline SU5000RT3U',
      subcategory: 'ups',
      price: 35000,
      originalPrice: 38000,
      image: '/assets/videos/rackmount-ups.jpg',
      rating: 4.8,
      inStock: true,
      isNew: true,
      isFeatured: true,
      description: 'UPS rack mount 5000VA con administración SNMP',
      specs: ['5000VA/4500W', 'Rack 3U', 'SNMP', 'Baterías externas'],
      brand: 'Tripp Lite'
    },
    {
      id: 3,
      name: 'CSB GP12120 Batería 12V 12Ah',
      subcategory: 'batteries',
      price: 450,
      originalPrice: null,
      image: '/assets/videos/lead-battery.jpg',
      rating: 4.6,
      inStock: true,
      isNew: false,
      isFeatured: false,
      description: 'Batería de plomo ácido sellada para UPS',
      specs: ['12V 12Ah', 'Plomo ácido', 'Sellada', '5 años vida'],
      brand: 'CSB'
    },
    {
      id: 4,
      name: 'Corsair RM850x Fuente Modular',
      subcategory: 'power-supplies',
      price: 3200,
      originalPrice: null,
      image: '/assets/videos/modular-psu.jpg',
      rating: 4.9,
      inStock: true,
      isNew: true,
      isFeatured: true,
      description: 'Fuente de poder 80+ Gold completamente modular',
      specs: ['850W', '80+ Gold', 'Modular', 'Ventilador 135mm'],
      brand: 'Corsair'
    },
    {
      id: 5,
      name: 'APC Rack PDU AP8959',
      subcategory: 'pdu',
      price: 8500,
      originalPrice: 9200,
      image: '/assets/videos/rack-pdu.jpg',
      rating: 4.7,
      inStock: false,
      isNew: false,
      isFeatured: true,
      description: 'PDU administrable con monitoreo de consumo',
      specs: ['32A', '16 salidas', 'Administrable', 'Display LCD'],
      brand: 'APC'
    },
    {
      id: 6,
      name: 'Emergi-Lite LED Emergency Light',
      subcategory: 'emergency',
      price: 1200,
      originalPrice: null,
      image: '/assets/videos/emergency-light.jpg',
      rating: 4.5,
      inStock: true,
      isNew: false,
      isFeatured: false,
      description: 'Lámpara de emergencia LED con batería integrada',
      specs: ['LED 6W', 'Batería NiMH', '3 horas autonomía', 'Autotest'],
      brand: 'Emergi-Lite'
    }
  ]

  const handleProductView = (productId: number) => {
    navigate(`/productos/energia/${productId}`)
  }

  const handleAddToCart = (productId: number) => {
    const product = products.find(p => p.id === productId)
    if (product) {
      // Convert the product to the correct type for cart
      const cartProduct = {
        id: product.id,
        name: product.name,
        category: 'energia',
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
        sku: `ENE-${product.id}`,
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
        case '2000-10000':
          matchesPrice = product.price >= 2000 && product.price <= 10000
          break
        case '10000-30000':
          matchesPrice = product.price >= 10000 && product.price <= 30000
          break
        case 'over-30000':
          matchesPrice = product.price > 30000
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
        title="Energía &"
        subtitle="Protección"
        description="Sistemas de respaldo energético, UPS y protección eléctrica para garantizar la continuidad operativa de tu empresa."
        breadcrumbs={breadcrumbs}
      >
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar UPS, baterías, fuentes de poder..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
        </div>

        <div className="flex items-center justify-center space-x-6 text-blue-200">
          <div className="flex items-center space-x-2">
            <Battery className="w-6 h-6" />
            <span className="text-lg font-semibold">60+ productos</span>
          </div>
          <div className="flex items-center space-x-2">
            <Award className="w-6 h-6" />
            <span className="text-lg font-semibold">Calidad garantizada</span>
          </div>
          <div className="flex items-center space-x-2">
            <Truck className="w-6 h-6" />
            <span className="text-lg font-semibold">Instalación especializada</span>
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
                      ? 'bg-yellow-600 text-white' 
                      : 'text-gray-600 hover:text-yellow-600 bg-gray-100 hover:bg-gray-200'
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
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
                >
                  <option value="all">Todos los precios</option>
                  <option value="under-2000">Menos de $2,000</option>
                  <option value="2000-10000">$2,000 - $10,000</option>
                  <option value="10000-30000">$10,000 - $30,000</option>
                  <option value="over-30000">Más de $30,000</option>
                </select>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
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
              <Battery className="w-16 h-16 text-gray-400 mx-auto mb-4" />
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
                      <span className="text-sm text-yellow-600 font-semibold">{product.brand}</span>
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
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Especificaciones:</h4>
                      <ul className="space-y-1">
                        {product.specs.slice(0, viewMode === 'list' ? 4 : 2).map((spec, index) => (
                          <li key={index} className="text-sm text-gray-600 flex items-center">
                            <div className="w-1.5 h-1.5 bg-yellow-600 rounded-full mr-2"></div>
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
                        <span className="text-2xl font-black text-yellow-600">
                          ${product.price.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleProductView(product.id)}
                          className="p-2 text-gray-400 hover:text-yellow-600 transition-colors"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleAddToCart(product.id)}
                          disabled={!product.inStock}
                          className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center space-x-2 ${
                            product.inStock
                              ? 'bg-yellow-600 text-white hover:bg-yellow-700'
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

      {/* Power Solutions Section */}
      <section className="py-16 bg-white">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              Soluciones de Energía Confiables
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Protección eléctrica integral para tu infraestructura crítica
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Protección UPS</h3>
              <p className="text-gray-600">Respaldo de energía ininterrumpible</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Power className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Fuentes Eficientes</h3>
              <p className="text-gray-600">Alimentación estable y eficiente</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Battery className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Baterías Premium</h3>
              <p className="text-gray-600">Larga duración y alta confiabilidad</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Emergencias</h3>
              <p className="text-gray-600">Iluminación de emergencia LED</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-yellow-900 to-orange-900 text-white py-16">
        <div className="container-custom max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            ¿Necesitas un análisis de tu sistema eléctrico?
          </h2>
          <p className="text-xl text-yellow-100 mb-8 max-w-2xl mx-auto">
            Nuestros especialistas pueden evaluar tus necesidades de protección eléctrica sin costo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/#contacto"
              className="bg-white text-yellow-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center justify-center"
            >
              <Users className="w-5 h-5 mr-2" />
              Evaluación Gratuita
            </Link>
            <Link 
              to="/#contacto"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-yellow-900 transition-all duration-300 flex items-center justify-center"
            >
              <Clock className="w-5 h-5 mr-2" />
              Servicio 24/7
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default EnergiaPage
