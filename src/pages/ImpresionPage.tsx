import React, { useState } from 'react'
import { 
  Search, 
  ShoppingCart, 
  Eye, 
  Heart,
  Star,
  Check,
  ArrowRight,
  Package,
  Truck,
  Award
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { Link } from 'react-router-dom'

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  subcategory: string
  rating: number
  reviews: number
  inStock: boolean
  features: string[]
  specifications: Record<string, string>
  discount?: number
}

const ImpresionPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSubcategory, setSelectedSubcategory] = useState('all')

  const breadcrumbs = [
    { label: 'Productos', href: '/productos' },
    { label: 'Impresión & Identificación', active: true }
  ]

  const subcategories = [
    { id: 'all', name: 'Todos los Productos', count: 24 },
    { id: 'desktop', name: 'Impresoras de Escritorio', count: 8 },
    { id: 'industrial', name: 'Impresoras Industriales', count: 6 },
    { id: 'scanners-fixed', name: 'Escáneres Fijos', count: 4 },
    { id: 'scanners-portable', name: 'Escáneres Portátiles', count: 3 },
    { id: 'supplies', name: 'Etiquetas y Ribbons', count: 3 }
  ]

  const products: Product[] = [
    {
      id: 'zd421',
      name: 'Zebra ZD421 Desktop Printer',
      price: 8500,
      originalPrice: 10200,
      image: '/api/placeholder/300/300',
      category: 'impresion',
      subcategory: 'desktop',
      rating: 4.8,
      reviews: 42,
      inStock: true,
      discount: 17,
      features: ['Conectividad USB y Ethernet', 'Impresión térmica directa', 'Fácil carga de medios', 'Diseño compacto'],
      specifications: {
        'Resolución': '203 dpi',
        'Ancho de impresión': '4.09"',
        'Velocidad': '6 ips',
        'Memoria': '256 MB Flash, 512 MB SDRAM'
      }
    },
    {
      id: 'zt411',
      name: 'Zebra ZT411 Industrial Printer',
      price: 32000,
      originalPrice: 36500,
      image: '/api/placeholder/300/300',
      category: 'impresion',
      subcategory: 'industrial',
      rating: 4.9,
      reviews: 28,
      inStock: true,
      discount: 12,
      features: ['Construcción robusta', 'Pantalla táctil a color', 'Conectividad avanzada', 'Aplicaciones integradas'],
      specifications: {
        'Resolución': '203/300/600 dpi',
        'Ancho de impresión': '4.09"',
        'Velocidad': '14 ips',
        'Memoria': '1 GB Flash, 1 GB DRAM'
      }
    },
    {
      id: 'ds9308',
      name: 'Zebra DS9308 Hands-Free Scanner',
      price: 4200,
      originalPrice: 4800,
      image: '/api/placeholder/300/300',
      category: 'impresion',
      subcategory: 'scanners-fixed',
      rating: 4.7,
      reviews: 35,
      inStock: true,
      discount: 13,
      features: ['Lectura omnidireccional', 'Presentación automática', 'Tecnología PRZM', 'Diseño ergonómico'],
      specifications: {
        'Tipo de escaneo': 'Omnidireccional',
        'Fuente de luz': 'LED blanco',
        'Resolución': '0.0033"',
        'Interfaces': 'USB, RS-232, Keyboard Wedge'
      }
    },
    {
      id: 'tc21',
      name: 'Zebra TC21 Mobile Computer',
      price: 12800,
      originalPrice: 14500,
      image: '/api/placeholder/300/300',
      category: 'impresion',
      subcategory: 'scanners-portable',
      rating: 4.6,
      reviews: 19,
      inStock: true,
      discount: 12,
      features: ['Android profesional', 'Escáner integrado', 'Batería de larga duración', 'Diseño resistente'],
      specifications: {
        'Sistema operativo': 'Android 11',
        'Pantalla': '4.3" HD',
        'Procesador': 'Qualcomm 660 2.2 GHz',
        'Memoria': '4GB/64GB'
      }
    }
  ]
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSubcategory = selectedSubcategory === 'all' || product.subcategory === selectedSubcategory
    
    return matchesSearch && matchesSubcategory
  })

  const benefits = [
    {
      icon: Award,
      title: 'Marcas Líderes',
      description: 'Solo trabajamos con las mejores marcas reconocidas mundialmente'
    },
    {
      icon: Truck,
      title: 'Envío Gratis',
      description: 'Envío gratuito en pedidos mayores a $5,000 pesos'
    },
    {
      icon: Package,
      title: 'Garantía Extendida',
      description: 'Cobertura completa y soporte técnico especializado'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <PageHero
        title="Impresión &"
        subtitle="Identificación"
        description="Impresoras de escritorio e industriales, escáneres y consumibles para todas tus necesidades de identificación y etiquetado."
        breadcrumbs={breadcrumbs}
        backgroundGradient="from-purple-600 to-blue-700"
      />

      {/* Benefits Section */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 bg-white border-b">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar impresoras, escáneres..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="lg:w-80">
              <select
                value={selectedSubcategory}
                onChange={(e) => setSelectedSubcategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {subcategories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} ({cat.count})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">
              {filteredProducts.length} productos encontrados
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 group">
                {/* Product Image */}
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.discount && (
                    <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                      -{product.discount}%
                    </div>
                  )}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50">
                      <Heart className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-2 line-clamp-2">{product.name}</h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({product.reviews})</span>
                  </div>

                  {/* Features */}
                  <ul className="text-sm text-gray-600 mb-3">
                    {product.features.slice(0, 2).map((feature, index) => (
                      <li key={index} className="flex items-center gap-1">
                        <Check className="w-3 h-3 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl font-bold text-purple-600">
                      ${product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && (
                      <span className="text-lg text-gray-500 line-through">
                        ${product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2">
                      <ShoppingCart className="w-4 h-4" />
                      Agregar
                    </button>
                    <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-purple-600 text-white py-16">
        <div className="container-custom max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            ¿Necesitas asesoría especializada?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Nuestros expertos te ayudan a elegir la solución de impresión perfecta para tu negocio.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/#contacto"
              className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 inline-flex items-center justify-center"
            >
              Contactar Especialista
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link 
              to="/recursos"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-all duration-300"
            >
              Ver Catálogos
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ImpresionPage
