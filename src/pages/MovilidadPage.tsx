import React, { useState } from 'react'
import { 
  Search, 
  ShoppingCart, 
  Eye, 
  Heart,
  Star,
  Check,
  ArrowRight,
  Shield,
  Wifi,
  Battery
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

const MovilidadPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSubcategory, setSelectedSubcategory] = useState('all')

  const breadcrumbs = [
    { label: 'Productos', href: '/productos' },
    { label: 'Movilidad Empresarial', active: true }
  ]

  const subcategories = [
    { id: 'all', name: 'Todos los Productos', count: 18 },
    { id: 'warehouse', name: 'Terminales de Almacén', count: 6 },
    { id: 'tablets', name: 'Tablets Industriales', count: 4 },
    { id: 'rfid', name: 'Dispositivos RFID', count: 3 },
    { id: 'readers', name: 'Lectores Móviles', count: 3 },
    { id: 'accessories', name: 'Accesorios', count: 2 }
  ]

  const products: Product[] = [
    {
      id: 'tc52',
      name: 'Zebra TC52 Mobile Computer',
      price: 18500,
      originalPrice: 21000,
      image: '/api/placeholder/300/300',
      category: 'movilidad',
      subcategory: 'warehouse',
      rating: 4.8,
      reviews: 45,
      inStock: true,
      discount: 12,
      features: ['Android 11 profesional', 'Escáner 2D integrado', 'Batería de 4620 mAh', 'Pantalla táctil de 5"'],
      specifications: {
        'Sistema operativo': 'Android 11',
        'Pantalla': '5" Full HD',
        'Procesador': 'Qualcomm 660 2.2 GHz',
        'Memoria': '4GB/32GB'
      }
    },
    {
      id: 'et51',
      name: 'Zebra ET51 Enterprise Tablet',
      price: 22800,
      originalPrice: 26000,
      image: '/api/placeholder/300/300',
      category: 'movilidad',
      subcategory: 'tablets',
      rating: 4.7,
      reviews: 32,
      inStock: true,
      discount: 12,
      features: ['Pantalla de 10.1"', 'Diseño ultra resistente', 'Batería intercambiable', 'Windows 10 IoT'],
      specifications: {
        'Sistema operativo': 'Windows 10 IoT / Android',
        'Pantalla': '10.1" WUXGA',
        'Procesador': 'Intel Atom x5',
        'Memoria': '4GB/64GB'
      }
    },
    {
      id: 'fx9600',
      name: 'Zebra FX9600 RFID Reader',
      price: 35000,
      originalPrice: 39500,
      image: '/api/placeholder/300/300',
      category: 'movilidad',
      subcategory: 'rfid',
      rating: 4.9,
      reviews: 18,
      inStock: true,
      discount: 11,
      features: ['8 puertos de antena', 'Alta sensibilidad', 'Conectividad Ethernet', 'Fácil configuración'],
      specifications: {
        'Protocolo': 'EPC Class 1 Gen 2',
        'Frecuencia': '902-928 MHz',
        'Puertos': '8 antenas',
        'Conectividad': 'Ethernet, USB'
      }
    },
    {
      id: 'rfd8500',
      name: 'Zebra RFD8500 RFID Sled',
      price: 28000,
      originalPrice: 31500,
      image: '/api/placeholder/300/300',
      category: 'movilidad',
      subcategory: 'readers',
      rating: 4.6,
      reviews: 25,
      inStock: true,
      discount: 11,
      features: ['Compatible con TC52/TC57', 'Lectura UHF RFID', 'Bluetooth integrado', 'Batería extendida'],
      specifications: {
        'Protocolo': 'EPC Class 1 Gen 2',
        'Rango de lectura': 'Hasta 8 metros',
        'Conectividad': 'Bluetooth',
        'Compatibilidad': 'TC52, TC57, MC33'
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
      icon: Shield,
      title: 'Resistencia Industrial',
      description: 'Dispositivos diseñados para entornos exigentes con certificación IP65/IP67'
    },
    {
      icon: Wifi,
      title: 'Conectividad Avanzada',
      description: 'WiFi 6, Bluetooth, 4G/5G para mantener tu equipo siempre conectado'
    },
    {
      icon: Battery,
      title: 'Batería de Larga Duración',
      description: 'Autonomía extendida para jornadas completas sin interrupciones'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <PageHero
        title="Movilidad"
        subtitle="Empresarial"
        description="Terminales móviles, tablets industriales y dispositivos RFID para optimizar la productividad de tu equipo de trabajo."
        breadcrumbs={breadcrumbs}
        backgroundGradient="from-emerald-600 to-teal-700"
      />

      {/* Benefits Section */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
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
                placeholder="Buscar terminales, tablets, RFID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="lg:w-80">
              <select
                value={selectedSubcategory}
                onChange={(e) => setSelectedSubcategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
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
                    <span className="text-2xl font-bold text-emerald-600">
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
                    <button className="flex-1 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2">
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
      <section className="bg-emerald-600 text-white py-16">
        <div className="container-custom max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Moviliza tu operación con tecnología de vanguardia
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Descubre cómo nuestras soluciones móviles pueden transformar la eficiencia de tu equipo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/#contacto"
              className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 inline-flex items-center justify-center"
            >
              Solicitar Demo
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link 
              to="/servicios"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-emerald-600 transition-all duration-300"
            >
              Ver Servicios
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default MovilidadPage
