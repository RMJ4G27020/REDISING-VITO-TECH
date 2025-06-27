import React, { useState } from 'react'
import { ShoppingCart, X, Plus, Minus, Trash2, ExternalLink } from 'lucide-react'
import { useCart } from '../contexts/CartContext'
import { useNavigate } from 'react-router-dom'

const CartFloat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { state, updateQuantity, removeItem, clearCart } = useCart()
  const navigate = useNavigate()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(price)
  }

  const handleCheckout = () => {
    // TODO: Navigate to checkout page or implement checkout logic
    alert('Funcionalidad de checkout en desarrollo')
    setIsOpen(false)
  }

  const handleViewProduct = (productId: number, category: string) => {
    navigate(`/productos/${category}/${productId}`)
    setIsOpen(false)
  }

  return (
    <>
      {/* Cart Float Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-vito-blue text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 hover:scale-105 relative"
        >
          <ShoppingCart className="w-6 h-6" />
          {state.itemCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
              {state.itemCount > 99 ? '99+' : state.itemCount}
            </span>
          )}
        </button>
      </div>

      {/* Cart Sidebar */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Cart Panel */}
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-bold text-gray-900">
                  Carrito de Compras
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6">
                {state.items.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg">Tu carrito está vacío</p>
                    <p className="text-gray-400 text-sm mt-2">
                      Agrega productos para comenzar tu compra
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {state.items.map((item) => (
                      <div key={item.product.id} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-start space-x-4">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm font-semibold text-gray-900 mb-1 line-clamp-2">
                              {item.product.name}
                            </h3>
                            <p className="text-xs text-gray-500 mb-2">
                              {item.product.brand} • SKU: {item.product.sku}
                            </p>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-vito-blue">
                                {formatPrice(item.product.price)}
                              </span>
                              <button
                                onClick={() => handleViewProduct(item.product.id, item.product.category)}
                                className="text-xs text-gray-500 hover:text-vito-blue flex items-center"
                              >
                                Ver <ExternalLink className="w-3 h-3 ml-1" />
                              </button>
                            </div>
                          </div>
                        </div>
                        
                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center space-x-3">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 text-gray-400 hover:text-gray-600"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="text-sm font-semibold w-8 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="p-1 text-gray-400 hover:text-gray-600"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="text-red-400 hover:text-red-600 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        
                        {/* Subtotal */}
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Subtotal:</span>
                            <span className="text-sm font-bold text-gray-900">
                              {formatPrice(item.product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {state.items.length > 0 && (
                <div className="border-t p-6 space-y-4">
                  {/* Total */}
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-vito-blue">{formatPrice(state.total)}</span>
                  </div>
                  
                  {/* Actions */}
                  <div className="space-y-2">
                    <button
                      onClick={handleCheckout}
                      className="w-full bg-vito-blue text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                    >
                      Proceder al Pago
                    </button>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                    >
                      Continuar Comprando
                    </button>
                    <button
                      onClick={clearCart}
                      className="w-full text-red-600 py-2 px-4 text-sm hover:text-red-700 transition-colors"
                    >
                      Vaciar Carrito
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default CartFloat
