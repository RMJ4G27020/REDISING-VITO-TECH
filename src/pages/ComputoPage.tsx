import React, { useState, useEffect } from 'react'
import { 
  Monitor, 
  Star,
  Award,
  Truck,
  CheckCircle,
  Users,
  Eye,
  ShoppingCart,
  Grid3X3,
  List,
  Tag,
  Search
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { Link, useNavigate } from 'react-router-dom'
// import { useCart } from '../contexts/CartContext' // Comentado - no usado

const ComputoPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [priceRange, setPriceRange] = useState<string>('all')
  const [sortBy, setSortBy] = useState<string>('featured')
  const navigate = useNavigate()
  // const { addItem } = useCart() // Comentado - no usado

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
    { label: 'Tecnología & Cómputo', active: true }
  ]

  const subcategories = [
    { id: 'all', name: 'Todos los productos', count: 200 },
    { id: 'desktop', name: 'Computadoras de Escritorio', count: 45 },
    { id: 'laptop', name: 'Laptops Empresariales', count: 38 },
    { id: 'gaming', name: 'Equipos Gaming', count: 25 },
    { id: 'accessories', name: 'Accesorios', count: 67 },
    { id: 'peripherals', name: 'Periféricos', count: 25 }
  ]

  const products = [
    {
      id: 1,
      name: 'Dell OptiPlex 7090 Desktop',
      subcategory: 'desktop',
      price: 18500,
      originalPrice: 20000,
      image: '/assets/videos/desktop-computer.jpg',
      rating: 4.8,
      inStock: true,
      isNew: false,
      isFeatured: true,
      description: 'Computadora de escritorio empresarial con procesador Intel Core i7',
      specs: ['Intel Core i7-11700', '16GB RAM', '512GB SSD', 'Windows 11 Pro'],
      brand: 'Dell'
    },
    {
      id: 2,
      name: 'Lenovo ThinkPad E14 Gen 4',
      subcategory: 'laptop',
      price: 22000,
      originalPrice: null,
      image: '/assets/videos/laptop-business.jpg',
      rating: 4.9,
      inStock: true,
      isNew: true,
      isFeatured: true,
      description: 'Laptop empresarial con excelente durabilidad y rendimiento',
      specs: ['AMD Ryzen 7 5825U', '16GB RAM', '512GB SSD', '14" FHD IPS'],
      brand: 'Lenovo'
    },
    {
      id: 3,
      name: 'ASUS ROG Strix G15 Gaming',
      subcategory: 'gaming',
      price: 35000,
      originalPrice: 38000,
      image: '/assets/videos/gaming-laptop.jpg',
      rating: 4.7,
      inStock: false,
      isNew: true,
      isFeatured: true,
      description: 'Laptop gaming de alto rendimiento para profesionales',
      specs: ['Intel Core i7-12700H', '32GB RAM', '1TB SSD', 'RTX 4060 8GB'],
      brand: 'ASUS'
    },
    {
      id: 4,
      name: 'Logitech MX Master 3S Mouse',
      subcategory: 'peripherals',
      price: 2200,
      originalPrice: null,
      image: '/assets/videos/mouse-professional.jpg',
      rating: 4.9,
      inStock: true,
      isNew: false,
      isFeatured: false,
      description: 'Mouse ergonómico profesional para productividad',
      specs: ['8000 DPI', 'Bluetooth/USB-C', '70 días batería', 'Ergonómico'],
      brand: 'Logitech'
    },
    {
      id: 5,
      name: 'Samsung Monitor 27" 4K UHD',
      subcategory: 'accessories',
      price: 8500,
      originalPrice: 9200,
      image: '/assets/videos/monitor-4k.jpg',
      rating: 4.6,
      inStock: true,
      isNew: false,
      isFeatured: true,
      description: 'Monitor profesional 4K con excelente precisión de color',
      specs: ['27" 4K UHD', 'HDR10', 'USB-C Hub', 'Altura ajustable'],
      brand: 'Samsung'
    },
    {
      id: 6,
      name: 'HP LaserJet Pro M404dn',
      subcategory: 'peripherals',
      price: 4800,
      originalPrice: null,
      image: '/assets/videos/printer-laser.jpg',
      rating: 4.5,
      inStock: true,
      isNew: false,
      isFeatured: false,
      description: 'Impresora láser monocromática para oficina',
      specs: ['38 ppm', 'Dúplex automático', 'Ethernet', '256MB RAM'],
      brand: 'HP'
    }
  ]

  const handleProductView = (productId: number) => {
    navigate(`/productos/computo/${productId}`)
  }

  const handleAddToCart = (productId: number) => {
    const product = products.find(p => p.id === productId)
    if (product) {
      // Convert the product to the correct type for cart
      /*
      const cartProduct = {
        id: product.id,
        name: product.name,
        category: 'computo',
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
        sku: `COMP-${product.id}`,
        discount: product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0
      }
      */
      // Redirigir a WhatsApp para consulta
      const message = `Hola, me interesa el producto: ${product.name}. ¿Podrían proporcionarme más información?`
      const whatsappUrl = `https://wa.me/5218123456789?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, '_blank')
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
        case 'under-5000':
          matchesPrice = product.price < 5000
          break
        case '5000-15000':
          matchesPrice = product.price >= 5000 && product.price <= 15000
          break
        case '15000-30000':
          matchesPrice = product.price >= 15000 && product.price <= 30000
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
        title="Tecnología &"
        subtitle="Cómputo"
        description="Equipos de cómputo empresariales, laptops, accesorios y periféricos de las mejores marcas para impulsar tu productividad."
        breadcrumbs={breadcrumbs}
      >
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar computadoras, laptops, accesorios..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
        </div>

        <div className="flex items-center justify-center space-x-6 text-blue-200">
          <div className="flex items-center space-x-2">
            <Monitor className="w-6 h-6" />
            <span className="text-lg font-semibold">200+ productos</span>
          </div>
          <div className="flex items-center space-x-2">
            <Award className="w-6 h-6" />
            <span className="text-lg font-semibold">Marcas líderes</span>
          </div>
          <div className="flex items-center space-x-2">
            <Truck className="w-6 h-6" />
            <span className="text-lg font-semibold">Envío gratuito</span>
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
                      ? 'bg-indigo-600 text-white' 
                      : 'text-gray-600 hover:text-indigo-600 bg-gray-100 hover:bg-gray-200'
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
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="all">Todos los precios</option>
                  <option value="under-5000">Menos de $5,000</option>
                  <option value="5000-15000">$5,000 - $15,000</option>
                  <option value="15000-30000">$15,000 - $30,000</option>
                  <option value="over-30000">Más de $30,000</option>
                </select>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
              <Monitor className="w-16 h-16 text-gray-400 mx-auto mb-4" />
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
                      <span className="text-sm text-indigo-600 font-semibold">{product.brand}</span>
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
                            <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full mr-2"></div>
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
                        <span className="text-2xl font-black text-indigo-600">
                          ${product.price.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleProductView(product.id)}
                          className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleAddToCart(product.id)}
                          disabled={!product.inStock}
                          className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center space-x-2 ${
                            product.inStock
                              ? 'bg-indigo-600 text-white hover:bg-indigo-700'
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

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-indigo-900 to-purple-900 text-white py-16">
        <div className="container-custom max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            ¿Necesitas asesoría especializada?
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Nuestros expertos en tecnología pueden ayudarte a encontrar la solución perfecta para tu empresa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/#contacto"
              className="bg-white text-indigo-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center justify-center"
            >
              <Users className="w-5 h-5 mr-2" />
              Contactar Especialista
            </Link>
            <Link 
              to="/#contacto"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-indigo-900 transition-all duration-300 flex items-center justify-center"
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

export default ComputoPage
