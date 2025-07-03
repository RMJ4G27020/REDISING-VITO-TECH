import { memo } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import CartFloat from './components/CartFloat'
import AppRouter from './components/AppRouter'
import { WishlistProvider } from './contexts/WishlistContext'
import { CompareProvider } from './contexts/CompareContext'
import { CartProvider } from './contexts/CartContext'

const App = memo(() => {
  const navigate = useNavigate()
  const location = useLocation()

  const goToEcommerce = () => {
    navigate('/tienda')
  }

  // Check if current route is ecommerce page
  const isEcommercePage = location.pathname === '/tienda'

  return (
    <CartProvider>
      <WishlistProvider>
        <CompareProvider>
          <div className="App page-container no-horizontal-scroll">
            {/* Header with navigation - always visible except on ecommerce */}
            {!isEcommercePage && <Header onGoToStore={goToEcommerce} />}
            
            {/* WhatsApp float button - always available */}
            <WhatsAppFloat />
            
            {/* Cart float button - always available except on ecommerce */}
            {!isEcommercePage && <CartFloat />}
            
            {/* Main router content */}
            <AppRouter />
            
            {/* Footer - always visible except on ecommerce */}
            {!isEcommercePage && <Footer />}
          </div>
        </CompareProvider>
      </WishlistProvider>
    </CartProvider>
  )
})

export default App