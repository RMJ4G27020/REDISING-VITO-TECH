import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ShoppingCart, 
  Heart, 
  Share2, 
  Star, 
  Truck, 
  Shield, 
  Plus,
  Minus,
  Check,
  Info,
  Award,
  Clock
} from 'lucide-react'
import type { Product } from '../../types/store'

interface ProductDetailProps {
  product: Product
  onAddToCart: (product: Product, quantity: number) => void
  onBack: () => void
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onAddToCart, onBack }) => {
  console.log('ProductDetail rendering for:', product.name)

  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<'description' | 'specifications' | 'reviews'>('description')

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(price)
  }

  const handleAddToCart = () => {
    console.log('Adding to cart:', product.name, 'quantity:', quantity)
    onAddToCart(product, quantity)
  }

  const mockReviews = [
    {
      id: '1',
      customerName: 'Carlos Mendoza',
      rating: 5,
      title: 'Excelente producto',
      comment: 'La impresora funciona perfectamente, muy fácil de configurar y la calidad de impresión es excelente.',
      date: '2024-01-15',
      verified: true
    },
    {
      id: '2',
      customerName: 'Ana García',
      rating: 4,
      title: 'Muy recomendable',
      comment: 'Buena relación calidad-precio. El servicio de entrega fue rápido y sin problemas.',
      date: '2024-01-10',
      verified: true
    }
  ]

  return (
    <div className="h-full bg-white overflow-auto">
      <div className="max-w-7xl mx-auto p-6">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <button onClick={onBack} className="hover:text-blue-600 transition-colors">
            Catálogo
          </button>
          <span>→</span>
          <span className="text-blue-600">{product.category}</span>
          <span>→</span>
          <span className="text-gray-900 font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <motion.div
              key={selectedImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-gray-100 rounded-xl overflow-hidden aspect-square"
            >
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
                <div className="text-center text-blue-400">
                  <ShoppingCart className="w-24 h-24 mx-auto mb-4" />
                  <span className="text-lg">Imagen del producto</span>
                </div>
              </div>
            </motion.div>

            {/* Thumbnail Images */}
            {product.images && product.images.length > 1 && (
              <div className="flex space-x-4">
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImageIndex === index
                        ? 'border-blue-600 shadow-lg'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                      <ShoppingCart className="w-8 h-8 text-gray-400" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-blue-600 font-medium">{product.category}</span>
                <div className="flex items-center space-x-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Heart className="w-5 h-5 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Share2 className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating) 
                          ? 'text-yellow-400 fill-current' 
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600">
                  {product.rating} ({product.reviewCount} reseñas)
                </span>
              </div>

              {/* Badge */}
              {product.badge && (
                <div className="mb-4">
                  <span className={`inline-flex items-center px-3 py-1 text-sm font-medium rounded-full ${
                    product.badge === 'Más vendido' ? 'bg-green-100 text-green-800' :
                    product.badge === 'Nuevo' ? 'bg-blue-100 text-blue-800' :
                    product.badge === 'Recomendado' ? 'bg-orange-100 text-orange-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    <Award className="w-4 h-4 mr-1" />
                    {product.badge}
                  </span>
                </div>
              )}
            </div>

            {/* Price */}
            <div className="border-b border-gray-200 pb-6">
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-4xl font-black text-gray-900">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <div className="flex flex-col">
                    <span className="text-lg text-gray-500 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    {product.discount && (
                      <span className="text-sm text-green-600 font-semibold">
                        Ahorras {product.discount}%
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center text-green-600">
                  <Truck className="w-4 h-4 mr-2" />
                  <span>Envío gratis +$2,000</span>
                </div>
                <div className="flex items-center text-blue-600">
                  <Shield className="w-4 h-4 mr-2" />
                  <span>Garantía incluida</span>
                </div>
                <div className="flex items-center text-orange-600">
                  <Clock className="w-4 h-4 mr-2" />
                  <span>Entrega 2-5 días</span>
                </div>
              </div>
            </div>

            {/* Stock Status */}
            <div>
              {product.inStock ? (
                <div className="flex items-center text-green-600 mb-4">
                  <Check className="w-5 h-5 mr-2" />
                  <span className="font-medium">
                    {product.stockCount > 10 
                      ? 'En stock (disponible)' 
                      : `Últimas ${product.stockCount} unidades disponibles`
                    }
                  </span>
                </div>
              ) : (
                <div className="flex items-center text-red-600 mb-4">
                  <Info className="w-5 h-5 mr-2" />
                  <span className="font-medium">Producto agotado</span>
                </div>
              )}
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label className="text-gray-700 font-medium">Cantidad:</label>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-100 transition-colors"
                    disabled={!product.inStock}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 text-center py-2 border-0 focus:outline-none"
                    min="1"
                    max={product.stockCount}
                    disabled={!product.inStock}
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                    className="p-2 hover:bg-gray-100 transition-colors"
                    disabled={!product.inStock}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center ${
                  product.inStock
                    ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <ShoppingCart className="w-6 h-6 mr-3" />
                {product.inStock ? 'Agregar al carrito' : 'Producto agotado'}
              </button>

              <p className="text-sm text-gray-600 text-center">
                SKU: {product.sku} | Marca: {product.brand}
              </p>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              {[
                { id: 'description', label: 'Descripción' },
                { id: 'specifications', label: 'Especificaciones' },
                { id: 'reviews', label: `Reseñas (${product.reviewCount})` }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="py-8">
            {activeTab === 'description' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Descripción del producto</h3>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {product.description}
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">Características principales</h3>
                  <ul className="space-y-3">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="w-5 h-5 text-green-600 mt-0.5 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div>
                <h3 className="text-xl font-semibold mb-6">Especificaciones técnicas</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="border-b border-gray-200 pb-3">
                      <dt className="font-medium text-gray-900 mb-1">{key}</dt>
                      <dd className="text-gray-700">{value}</dd>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <h3 className="text-xl font-semibold mb-6">Reseñas de clientes</h3>
                <div className="space-y-6">
                  {mockReviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-4">
                          <span className="font-medium text-gray-900">{review.customerName}</span>
                          {review.verified && (
                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                              Compra verificada
                            </span>
                          )}
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>

                      <div className="flex items-center mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating 
                                ? 'text-yellow-400 fill-current' 
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>

                      <h4 className="font-medium text-gray-900 mb-2">{review.title}</h4>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail