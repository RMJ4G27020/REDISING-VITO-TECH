import React from 'react'
import { ShoppingCart, Star, Truck, Shield, ArrowRight } from 'lucide-react'

interface StoreProps {
  onGoToStore?: () => void
}

const Store: React.FC<StoreProps> = ({ onGoToStore }) => {
  console.log('Store component rendering')

  const featuredProducts = [
    {
      id: 1,
      name: 'Impresora Zebra ZT230',
      category: 'Impresión Industrial',
      price: '$12,500',
      originalPrice: '$15,000',
      image: '/api/placeholder/300/200',
      rating: 4.8,
      badge: 'Más vendido'
    },
    {
      id: 2,
      name: 'Lector Honeywell 1900g',
      category: 'Auto-ID',
      price: '$3,200',
      originalPrice: '$3,800',
      image: '/api/placeholder/300/200',
      rating: 4.9,
      badge: 'Recomendado'
    },
    {
      id: 3,
      name: 'Tablet Zebra ET51',
      category: 'Movilidad',
      price: '$8,900',
      originalPrice: '$10,200',
      image: '/api/placeholder/300/200',
      rating: 4.7,
      badge: 'Nuevo'
    }
  ]

  const benefits = [
    {
      icon: Truck,
      title: 'Envío gratis',
      description: 'En compras mayores a $2,000'
    },
    {
      icon: Shield,
      title: 'Garantía extendida',
      description: 'Hasta 3 años en productos seleccionados'
    },
    {
      icon: Star,
      title: 'Productos originales',
      description: 'Directamente de fabricantes certificados'
    }
  ]

  const handleVisitStore = () => {
    console.log('Visit store clicked from store section')
    if (onGoToStore) {
      onGoToStore()
    } else {
      // Fallback to direct navigation
      window.location.hash = '#tienda'
    }
  }

  const handleViewProduct = (productId: number) => {
    console.log(`View product ${productId} clicked`)
    handleVisitStore()
  }

  return (
    <section id="tienda-preview" className="section-padding bg-gradient-to-br from-vito-blue to-vito-dark-blue text-white relative overflow-hidden">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-6 gap-8 h-full">
          {Array.from({ length: 36 }).map((_, i) => (
            <div 
              key={i} 
              className="bg-white rounded-lg opacity-20 animate-float" 
              style={{ animationDelay: `${i * 0.2}s` }}
            ></div>
          ))}
        </div>
      </div>

      <div className="container-custom max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-6 py-2 text-sm font-medium inline-block mb-4">
            Vito Store Online
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 leading-tight">
            Encuentra las soluciones tecnológicas
            <span className="block mt-2 text-blue-200">
              que necesitas
            </span>
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Explora nuestro catálogo completo de productos industriales, equipos de Auto-ID, 
            impresoras Zebra y mucho más. Compra online con la confianza de siempre.
          </p>
        </div>

        {/* Featured Products */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {featuredProducts.map((product, index) => (
            <div 
              key={product.id}
              className="card-hover bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 border border-white border-opacity-20 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Badge */}
              <div className="flex justify-between items-start mb-4">
                <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {product.badge}
                </span>
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                  <span className="text-sm text-blue-100">{product.rating}</span>
                </div>
              </div>

              {/* Product Image Placeholder */}
              <div className="bg-white bg-opacity-20 rounded-lg h-48 mb-4 flex items-center justify-center">
                <div className="text-center text-blue-200">
                  <ShoppingCart className="w-12 h-12 mx-auto mb-2" />
                  <span className="text-sm">Imagen del producto</span>
                </div>
              </div>

              {/* Product Info */}
              <div className="mb-4">
                <p className="text-blue-200 text-sm mb-1">{product.category}</p>
                <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-black">{product.price}</span>
                  <span className="text-blue-200 line-through text-sm">{product.originalPrice}</span>
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={() => handleViewProduct(product.id)}
                className="w-full bg-white text-vito-blue font-semibold py-3 rounded-lg hover:bg-blue-50 transition-all duration-300"
              >
                Ver producto
              </button>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon
            return (
              <div 
                key={index}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                <p className="text-blue-100">{benefit.description}</p>
              </div>
            )
          })}
        </div>

        {/* Main CTA */}
        <div className="text-center animate-fade-in">
          <button
            onClick={handleVisitStore}
            className="bg-white text-vito-blue px-12 py-4 rounded-lg font-black text-lg hover:bg-blue-50 transition-all duration-300 hover:shadow-2xl hover:scale-105 flex items-center mx-auto group"
          >
            <ShoppingCart className="w-6 h-6 mr-3" />
            Comprar ahora en Vito Store
            <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <p className="text-blue-200 mt-4 text-sm">
            Más de 1,000 productos disponibles • Envío a toda la República Mexicana
          </p>
        </div>
      </div>
    </section>
  )
}

export default Store