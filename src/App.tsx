import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import CartFloat from './components/CartFloat'
import AppRouter from './components/AppRouter'
import { WishlistProvider } from './contexts/WishlistContext'
import { CompareProvider } from './contexts/CompareContext'
import { CartProvider } from './contexts/CartContext'

function App() {

  
  const navigate = useNavigate()
  const location = useLocation()

  // Performance tracking
  useEffect(() => {
    // Track page views for analytics
    if (window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: document.title,
        page_location: window.location.href,
        page_path: location.pathname
      });
    }
    
    // Track client-side navigation timing    // Track navigation timing
    return () => {
      // Navigation completed
    };
  }, [location.pathname]);
  const goToEcommerce = () => {

    navigate('/tienda')
  }

  // Check if current route is ecommerce page
  const isEcommercePage = location.pathname === '/tienda'

  return (
    <CartProvider>
      <WishlistProvider>
        <CompareProvider>
          <div className="App">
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
}

export default App