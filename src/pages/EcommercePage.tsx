import React, { useState, useEffect } from 'react'
import { ArrowLeft, ShoppingCart, Search, User, Heart } from 'lucide-react'
import type { Product, Category, Cart, StoreState } from '../types/store'
import ProductCatalog from '../components/ecommerce/ProductCatalog'
import ProductDetail from '../components/ecommerce/ProductDetail'
import ShoppingCartModal from '../components/ecommerce/ShoppingCartModal'
import CheckoutFlow from '../components/ecommerce/CheckoutFlow'

interface EcommercePageProps {
  onBackToMain: () => void
}

const EcommercePage: React.FC<EcommercePageProps> = ({ onBackToMain }) => {
  console.log('EcommercePage component rendering')

  const [storeState, setStoreState] = useState<StoreState>({
    currentView: 'catalog',
    cart: {
      items: [],
      subtotal: 0,
      shipping: 0,
      tax: 0,
      total: 0
    },
    categories: [],
    products: [],
    filters: {
      categories: [],
      priceRange: [0, 50000],
      brands: [],
      rating: 0,
      inStock: true,
      sortBy: 'bestseller'
    },
    searchQuery: '',
    isLoading: false
  })

  const [showCart, setShowCart] = useState(false)

  // Mock data for demonstration - same as in EcommerceStore
  useEffect(() => {
    console.log('Loading store data...')
    
    const mockCategories: Category[] = [
      {
        id: 'impresion',
        name: 'Impresión Industrial',
        description: 'Impresoras Zebra, etiquetas y consumibles',
        image: '/api/placeholder/300/200',
        productCount: 45
      },
      {
        id: 'autoid',
        name: 'Auto-ID & RFID',
        description: 'Lectores de códigos de barras, RFID y escáneres',
        image: '/api/placeholder/300/200',
        productCount: 67
      },
      {
        id: 'movilidad',
        name: 'Computación Móvil',
        description: 'Tablets ruggerizadas, handhelds y PDAs',
        image: '/api/placeholder/300/200',
        productCount: 32
      },
      {
        id: 'software',
        name: 'Software & Licencias',
        description: 'Software de gestión y aplicaciones empresariales',
        image: '/api/placeholder/300/200',
        productCount: 28
      }
    ]

    const mockProducts: Product[] = [
      {
        id: 1,
        name: 'Impresora Zebra ZT230',
        category: 'Impresión Industrial',
        description: 'Impresora térmica directa/transferencia térmica de 4 pulgadas con conectividad USB, serie y Ethernet',
        price: 12500,
        originalPrice: 15000,
        image: '/api/placeholder/400/300',
        images: ['/api/placeholder/400/300', '/api/placeholder/400/300', '/api/placeholder/400/300'],
        rating: 4.8,
        reviewCount: 124,
        badge: 'Más vendido',
        inStock: true,
        stockCount: 15,
        features: [
          'Resolución de impresión de 203 dpi',
          'Velocidad de hasta 6 ips',
          'Pantalla LCD de 10 caracteres',
          'Conectividad múltiple (USB, Serie, Ethernet)',
          'Compatible con ZPL y EPL'
        ],
        specifications: {
          'Tipo de impresión': 'Térmica directa/Transferencia térmica',
          'Resolución': '203 dpi (8 puntos/mm)',
          'Velocidad máxima': '6 ips (152 mm/s)',
          'Ancho de medios': 'Hasta 4.09" (104 mm)',
          'Memoria': '256 MB Flash, 256 MB DRAM'
        },
        brand: 'Zebra',
        sku: 'ZT23042-T0E000FZ',
        discount: 17
      },
      {
        id: 2,
        name: 'Lector Honeywell Voyager 1900g',
        category: 'Auto-ID & RFID',
        description: 'Lector de códigos de barras 2D con tecnología de imagen de área completa',
        price: 3200,
        originalPrice: 3800,
        image: '/api/placeholder/400/300',
        images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
        rating: 4.9,
        reviewCount: 89,
        badge: 'Recomendado',
        inStock: true,
        stockCount: 8,
        features: [
          'Lee códigos 1D y 2D',
          'Tecnología de imagen de área',
          'Resistente a caídas de 1.5m',
          'Interfaz USB plug-and-play',
          'Decodificación omnidireccional'
        ],
        specifications: {
          'Tipo de escáner': 'Imagen de área',
          'Códigos soportados': '1D, 2D, PDF417, QR, Data Matrix',
          'Resistencia a caídas': '1.5 m sobre concreto',
          'Interfaz': 'USB, RS232, Keyboard Wedge',
          'Dimensiones': '104 x 68 x 160 mm'
        },
        brand: 'Honeywell',
        sku: '1900GSR-2',
        discount: 16
      },
      {
        id: 3,
        name: 'Tablet Zebra ET51',
        category: 'Computación Móvil',
        description: 'Tablet ruggerizada Android de 8.4 pulgadas para aplicaciones empresariales',
        price: 8900,
        originalPrice: 10200,
        image: '/api/placeholder/400/300',
        images: ['/api/placeholder/400/300', '/api/placeholder/400/300', '/api/placeholder/400/300'],
        rating: 4.7,
        reviewCount: 56,
        badge: 'Nuevo',
        inStock: true,
        stockCount: 5,
        features: [
          'Pantalla de 8.4" Full HD',
          'Android 10 con certificación GMS',
          'Procesador Snapdragon 660',
          'Resistente al agua y polvo IP65',
          'Batería de larga duración'
        ],
        specifications: {
          'Sistema operativo': 'Android 10',
          'Pantalla': '8.4" WUXGA (1920 x 1200)',
          'Procesador': 'Qualcomm Snapdragon 660',
          'Memoria': '4 GB RAM, 64 GB almacenamiento',
          'Conectividad': 'Wi-Fi 802.11 a/b/g/n/ac, Bluetooth 5.0'
        },
        brand: 'Zebra',
        sku: 'ET51CE-G21E-00A6',
        discount: 13
      },
      {
        id: 4,
        name: 'Software BarTender Professional',
        category: 'Software & Licencias',
        description: 'Software profesional para diseño e impresión de etiquetas y códigos de barras',
        price: 5600,
        image: '/api/placeholder/400/300',
        rating: 4.6,
        reviewCount: 34,
        inStock: true,
        stockCount: 99,
        features: [
          'Diseño de etiquetas avanzado',
          'Integración con bases de datos',
          'Impresión automática',
          'Administración centralizada',
          'Soporte para múltiples impresoras'
        ],
        specifications: {
          'Versión': 'Professional 2024',
          'Licencias': '1 usuario',
          'Sistemas compatibles': 'Windows 10/11, Server 2019/2022',
          'Idiomas': 'Español, Inglés, Francés',
          'Soporte': '1 año incluido'
        },
        brand: 'Seagull Scientific',
        sku: 'BT-PRO-1',
        discount: 0
      }
    ]

    setStoreState(prev => ({
      ...prev,
      categories: mockCategories,
      products: mockProducts
    }))
  }, [])

  const updateCart = (newCart: Cart) => {
    console.log('Updating cart:', newCart)
    setStoreState(prev => ({
      ...prev,
      cart: newCart
    }))
  }

  const addToCart = (product: Product, quantity: number = 1) => {
    console.log('Adding to cart:', product.name, 'qty:', quantity)
    
    const existingItem = storeState.cart.items.find(item => item.product.id === product.id)
    
    let newItems
    if (existingItem) {
      newItems = storeState.cart.items.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      )
    } else {
      newItems = [...storeState.cart.items, { product, quantity }]
    }
    
    const subtotal = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
    const shipping = subtotal > 2000 ? 0 : 200
    const tax = subtotal * 0.16
    const total = subtotal + shipping + tax
    
    const newCart: Cart = {
      items: newItems,
      subtotal,
      shipping,
      tax,
      total
    }
    
    updateCart(newCart)
  }

  const removeFromCart = (productId: number) => {
    console.log('Removing from cart:', productId)
    
    const newItems = storeState.cart.items.filter(item => item.product.id !== productId)
    
    const subtotal = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
    const shipping = subtotal > 2000 ? 0 : 200
    const tax = subtotal * 0.16
    const total = subtotal + shipping + tax
    
    const newCart: Cart = {
      items: newItems,
      subtotal,
      shipping,
      tax,
      total
    }
    
    updateCart(newCart)
  }

  const navigateToProduct = (product: Product) => {
    console.log('Navigating to product:', product.name)
    setStoreState(prev => ({
      ...prev,
      currentView: 'product',
      selectedProduct: product
    }))
  }

  const navigateBack = () => {
    console.log('Navigating back to catalog')
    setStoreState(prev => ({
      ...prev,
      currentView: 'catalog',
      selectedProduct: undefined
    }))
  }

  const cartItemCount = storeState.cart.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBackToMain}
              className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors flex items-center"
            >
              <ArrowLeft className="w-6 h-6 mr-2" />
              <span className="hidden md:inline">Volver al sitio principal</span>
            </button>
            
            <div className="border-l border-white border-opacity-30 pl-4">
              <h1 className="text-xl md:text-2xl font-bold">Vito Store</h1>
              <p className="text-blue-100 text-sm">Tecnología industrial profesional</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar productos..."
                className="pl-10 pr-4 py-2 w-64 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
                value={storeState.searchQuery}
                onChange={(e) => setStoreState(prev => ({ ...prev, searchQuery: e.target.value }))}
              />
            </div>

            {/* Account */}
            <button className="p-3 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors">
              <User className="w-6 h-6" />
            </button>

            {/* Wishlist */}
            <button className="p-3 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors">
              <Heart className="w-6 h-6" />
            </button>

            {/* Cart */}
            <button
              onClick={() => setShowCart(true)}
              className="relative p-3 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {storeState.currentView === 'catalog' && (
          <ProductCatalog
            categories={storeState.categories}
            products={storeState.products}
            filters={storeState.filters}
            searchQuery={storeState.searchQuery}
            onProductClick={navigateToProduct}
            onAddToCart={addToCart}
            onFiltersChange={(filters) => setStoreState(prev => ({ ...prev, filters }))}
          />
        )}

        {storeState.currentView === 'product' && storeState.selectedProduct && (
          <ProductDetail
            product={storeState.selectedProduct}
            onAddToCart={addToCart}
            onBack={navigateBack}
          />
        )}

        {storeState.currentView === 'checkout' && (
          <CheckoutFlow
            cart={storeState.cart}
            onBack={() => setStoreState(prev => ({ ...prev, currentView: 'catalog' }))}
            onOrderComplete={() => {
              // Reset cart and go back to catalog
              updateCart({
                items: [],
                subtotal: 0,
                shipping: 0,
                tax: 0,
                total: 0
              })
              setStoreState(prev => ({ ...prev, currentView: 'catalog' }))
            }}
          />
        )}
      </main>

      {/* Shopping Cart Modal */}
      <ShoppingCartModal
        isOpen={showCart}
        onClose={() => setShowCart(false)}
        cart={storeState.cart}
        onUpdateQuantity={(productId, quantity) => {
          console.log('Updating quantity:', productId, quantity)
          const newItems = storeState.cart.items.map(item =>
            item.product.id === productId ? { ...item, quantity } : item
          ).filter(item => item.quantity > 0)
          
          const subtotal = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
          const shipping = subtotal > 2000 ? 0 : 200
          const tax = subtotal * 0.16
          const total = subtotal + shipping + tax
          
          updateCart({
            items: newItems,
            subtotal,
            shipping,
            tax,
            total
          })
        }}
        onRemoveItem={removeFromCart}
        onProceedToCheckout={() => {
          setShowCart(false)
          setStoreState(prev => ({ ...prev, currentView: 'checkout' }))
        }}
      />
    </div>
  )
}

export default EcommercePage