import React, { useState } from 'react'
import { Search, Grid, List, Heart, ShoppingCart, Eye } from 'lucide-react'
import { useWishlist } from '../contexts/WishlistContext'
import { useCompare } from '../contexts/CompareContext'

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  rating: number
  reviews: number
  inStock: boolean
  specifications: Record<string, string>
}

interface AdvancedEcommerceProps {
  onBackToMain?: () => void
}

const AdvancedEcommerce: React.FC<AdvancedEcommerceProps> = ({ onBackToMain }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  
  const { addToWishlist, isInWishlist, removeFromWishlist } = useWishlist()
  const { addToCompare, isInCompare, removeFromCompare } = useCompare()
  // Sample products data
  const products: Product[] = [
    {
      id: '1',
      name: 'Zebra ZT411 Industrial Printer',
      price: 25000,
      originalPrice: 28000,
      image: '/api/placeholder/300/300',
      category: 'printing',
      rating: 4.8,
      reviews: 24,
      inStock: true,
      specifications: {
        'Print Method': 'Thermal Transfer',
        'Resolution': '203 dpi',
        'Print Width': '4.09 inches',
        'Print Speed': '14 ips'
      }
    },
    {
      id: '2',
      name: 'Zebra ZT230 Desktop Printer',
      price: 12500,
      originalPrice: 15000,
      image: '/api/placeholder/300/300',
      category: 'printing',
      rating: 4.6,
      reviews: 18,
      inStock: true,
      specifications: {
        'Print Method': 'Direct Thermal',
        'Resolution': '203 dpi',
        'Print Width': '4.09 inches',
        'Print Speed': '6 ips'
      }
    },
    {
      id: '3',
      name: 'Honeywell Granit 1911i Scanner',
      price: 8500,
      originalPrice: 9200,
      image: '/api/placeholder/300/300',
      category: 'rfid',
      rating: 4.9,
      reviews: 32,
      inStock: true,
      specifications: {
        'Scan Rate': '550 scans/sec',
        'Interface': 'USB, RS232',
        'Drop Spec': '5000 drops at 1.5m',
        'IP Rating': 'IP65'
      }
    },
    {
      id: '4',
      name: 'Zebra ET51 Enterprise Tablet',
      price: 18900,
      originalPrice: 21000,
      image: '/api/placeholder/300/300',
      category: 'mobility',
      rating: 4.7,
      reviews: 15,
      inStock: true,
      specifications: {
        'Display': '10.1" Android',
        'Processor': 'Qualcomm Snapdragon',
        'Memory': '4GB RAM',
        'Storage': '64GB'
      }
    },
    {
      id: '5',
      name: 'Cisco Meraki MR36 Access Point',
      price: 15200,
      originalPrice: 17500,
      image: '/api/placeholder/300/300',
      category: 'networking',
      rating: 4.8,
      reviews: 28,
      inStock: true,
      specifications: {
        'Standard': 'Wi-Fi 6 (802.11ax)',
        'Throughput': '1.7 Gbps',
        'Power': 'PoE+',
        'Antennas': '4x4:4 MU-MIMO'
      }
    },
    {
      id: '6',
      name: 'Zebra RFID Reader FX9600',
      price: 32000,
      originalPrice: 35500,
      image: '/api/placeholder/300/300',
      category: 'rfid',
      rating: 4.9,
      reviews: 12,
      inStock: false,
      specifications: {
        'Frequency': '865-928 MHz',
        'Power': '33 dBm',
        'Antennas': '8-port',
        'Protocol': 'EPC Gen2v2'
      }
    },
    {
      id: '7',
      name: 'Honeywell CK75 Mobile Computer',
      price: 22800,
      originalPrice: 25000,
      image: '/api/placeholder/300/300',
      category: 'mobility',
      rating: 4.5,
      reviews: 21,
      inStock: true,
      specifications: {
        'OS': 'Windows Embedded',
        'Processor': 'TI OMAP 4',
        'Memory': '1GB RAM',
        'Scanner': 'Integrated 2D'
      }
    },
    {
      id: '8',
      name: 'Zebra ZD621 Desktop Printer',
      price: 8900,
      originalPrice: 10500,
      image: '/api/placeholder/300/300',
      category: 'printing',
      rating: 4.4,
      reviews: 35,
      inStock: true,
      specifications: {
        'Print Method': 'Direct Thermal/Transfer',
        'Resolution': '203/300 dpi',
        'Print Width': '4.09 inches',
        'Connectivity': 'USB, Ethernet, Wi-Fi'
      }
    },
    {
      id: '9',
      name: 'Cisco Catalyst 2960-X Switch',
      price: 45000,
      originalPrice: 48000,
      image: '/api/placeholder/300/300',
      category: 'networking',
      rating: 4.7,
      reviews: 19,
      inStock: true,
      specifications: {
        'Ports': '24x 1GbE',
        'Uplinks': '4x 10GbE SFP+',
        'Power': 'PoE+',
        'Switching': '108 Gbps'
      }
    },
    {
      id: '10',
      name: 'Honeywell Voyager 1472g Scanner',
      price: 3200,
      originalPrice: 3800,
      image: '/api/placeholder/300/300',
      category: 'rfid',
      rating: 4.6,
      reviews: 42,
      inStock: true,
      specifications: {
        'Technology': '2D Area Imager',
        'Interface': 'USB, Bluetooth',
        'Decode': 'Omnidirectional',
        'Range': 'Contact to 17 inches'
      }
    }
  ]

  const categories = [
    { id: 'all', name: 'Todas las categorías' },
    { id: 'printing', name: 'Impresión Industrial' },
    { id: 'mobility', name: 'Movilidad Empresarial' },
    { id: 'networking', name: 'Redes y Conectividad' },
    { id: 'rfid', name: 'RFID y Auto-ID' }
  ]

  const handleWishlistToggle = (product: Product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  const handleCompareToggle = (product: Product) => {
    if (isInCompare(product.id)) {
      removeFromCompare(product.id)
    } else {
      addToCompare(product)
    }
  }

  // Filter and sort products
  const filteredAndSortedProducts = products
    .filter(product => {
      // Filter by search term
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.specifications && Object.values(product.specifications).some(spec => 
                             spec.toLowerCase().includes(searchTerm.toLowerCase())
                           );
      
      // Filter by category
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Tienda Vito Technologies</h1>
            <p className="text-gray-600 mt-2">Encuentra los mejores productos tecnológicos para tu empresa</p>
          </div>
          {onBackToMain && (
            <button
              onClick={onBackToMain}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2"
            >
              ← Volver al inicio
            </button>
          )}        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="name">Nombre A-Z</option>
              <option value="price-low">Precio: Menor a Mayor</option>
              <option value="price-high">Precio: Mayor a Menor</option>
              <option value="rating">Mejor Calificados</option>
            </select>

            {/* View Mode */}
            <div className="flex">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-l-lg border ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-r-lg border ${viewMode === 'list' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>        {/* Products Grid */}
        <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {filteredAndSortedProducts.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              
              {/* Product Image */}
              <div className="relative">
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400">📱 {product.name}</span>
                </div>
                {!product.inStock && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
                    Agotado
                  </div>
                )}
                {product.originalPrice && product.originalPrice > product.price && (
                  <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold">
                    Oferta
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-4">
                <div className="text-sm text-blue-600 font-medium mb-1">
                  {categories.find(cat => cat.id === product.category)?.name}
                </div>
                <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
                
                {/* Rating */}
                <div className="flex items-center mb-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}>
                        ⭐
                      </span>
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">
                    {product.rating} ({product.reviews} reseñas)
                  </span>
                </div>
                
                <div className="flex items-center mb-4">
                  <span className="text-2xl font-bold text-blue-600">
                    ${product.price.toLocaleString()}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="ml-2 text-lg text-gray-500 line-through">
                      ${product.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>

                {/* Stock Status */}
                <div className="mb-4">
                  {product.inStock ? (
                    <span className="text-green-600 text-sm font-medium">✅ En stock</span>
                  ) : (
                    <span className="text-red-600 text-sm font-medium">❌ Sin stock</span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleWishlistToggle(product)}
                    className={`p-2 rounded-lg transition-colors ${
                      isInWishlist(product.id) 
                        ? 'bg-red-100 text-red-600' 
                        : 'bg-gray-100 text-gray-600 hover:bg-red-200'
                    }`}
                    title="Lista de deseos"
                  >
                    <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={() => handleCompareToggle(product)}
                    className={`p-2 rounded-lg transition-colors ${
                      isInCompare(product.id) 
                        ? 'bg-blue-100 text-blue-600' 
                        : 'bg-gray-100 text-gray-600 hover:bg-blue-200'
                    }`}
                    title="Comparar"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                  <button 
                    className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-colors ${
                      product.inStock 
                        ? 'bg-blue-600 text-white hover:bg-blue-700' 
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    disabled={!product.inStock}
                  >
                    <ShoppingCart className="w-5 h-5 inline mr-2" />
                    {product.inStock ? 'Agregar al carrito' : 'Sin stock'}                  </button>
                </div>
              </div>
            </div>
          ))}
          {filteredAndSortedProducts.length === 0 && (
            <div className="col-span-full text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No se encontraron productos</h3>
              <p className="text-gray-500">
                Intenta ajustar tus filtros de búsqueda o explora otras categorías.
              </p>            </div>
          )}
        </div>

        {/* Results Summary */}
        <div className="mt-8 text-center text-gray-600">
          <p>Mostrando {filteredAndSortedProducts.length} de {products.length} productos</p>
        </div>
      </div>
    </div>
  )
}

export default AdvancedEcommerce
