import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Star, ShoppingCart, Eye, Heart } from 'lucide-react'

const ProductDetailPage: React.FC = () => {
  const { category, productId } = useParams<{ category: string; productId: string }>()
  const navigate = useNavigate()

  const handleBack = () => {
    if (category) {
      navigate(`/productos/${category}`)
    } else {
      navigate('/productos')
    }
  }

  const handleAddToCart = () => {
    alert(`Producto ${productId} agregado al carrito`)
  }

  // Mock product data for demo
  const product = {
    id: parseInt(productId || '0'),
    name: 'Producto de Ejemplo',
    brand: 'Marca Ejemplo',
    price: 15000,
    originalPrice: 18000,
    rating: 4.5,
    reviewCount: 89,
    inStock: true,
    image: '/assets/videos/01Redesyconectividad.png',
    description: 'Este es un producto de ejemplo para demostrar la funcionalidad de la página de detalle.',
    features: [
      'Característica 1',
      'Característica 2',
      'Característica 3',
      'Característica 4'
    ],
    specifications: {
      'Especificación 1': 'Valor 1',
      'Especificación 2': 'Valor 2',
      'Especificación 3': 'Valor 3'
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(price)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={handleBack}
            className="flex items-center text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Volver a {category || 'productos'}
          </button>
          
          <nav className="text-sm text-gray-600">
            <span>Productos</span>
            {category && (
              <>
                <span className="mx-2">/</span>
                <span className="capitalize">{category}</span>
              </>
            )}
            <span className="mx-2">/</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Detail */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-blue-600 font-semibold">{product.brand}</span>
                  {product.inStock ? (
                    <span className="text-green-600 text-sm font-medium">En stock</span>
                  ) : (
                    <span className="text-red-600 text-sm font-medium">Agotado</span>
                  )}
                </div>
                
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {product.name}
                </h1>

                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{product.rating}</span>
                    <span className="text-gray-600">({product.reviewCount} reseñas)</span>
                  </div>
                </div>

                <p className="text-gray-600 text-lg leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Price */}
              <div className="border-t border-b py-6">
                <div className="flex items-center space-x-4">
                  {product.originalPrice && (
                    <span className="text-xl text-gray-500 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                  <span className="text-4xl font-bold text-blue-600">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                      Ahorra {formatPrice(product.originalPrice - product.price)}
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-4">
                <div className="flex space-x-4">
                  <button
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 rounded-xl font-semibold transition-all ${
                      product.inStock
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingCart className="w-5 h-5" />
                    <span>{product.inStock ? 'Agregar al Carrito' : 'No Disponible'}</span>
                  </button>
                  
                  <button className="p-4 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>

                <button className="w-full flex items-center justify-center space-x-2 py-3 px-6 border border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 transition-colors">
                  <Eye className="w-5 h-5" />
                  <span>Vista Rápida</span>
                </button>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Características Principales
                </h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specifications */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Especificaciones Técnicas
                </h3>
                <div className="bg-gray-50 rounded-xl p-4">
                  <dl className="space-y-2">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <dt className="font-medium text-gray-700">{key}:</dt>
                        <dd className="text-gray-600">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage
