import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import AppRouter from './components/AppRouter'
import { WishlistProvider } from './contexts/WishlistContext'
import { CompareProvider } from './contexts/CompareContext'

function App() {
  console.log('App component rendering - Vito Technologies website')
  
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
    
    // Track client-side navigation timing
    const startTime = performance.now();
    return () => {
      const endTime = performance.now();
      console.log(`Navigation to ${location.pathname} took ${Math.round(endTime - startTime)}ms`);
    };
  }, [location.pathname]);
  const goToEcommerce = () => {
    console.log('Navigating to ecommerce via function call')
    navigate('/tienda')
  }

  // Check if current route is ecommerce page
  const isEcommercePage = location.pathname === '/tienda'

  return (
    <WishlistProvider>
      <CompareProvider>
        <div className="App">
          {/* Header with navigation - always visible except on ecommerce */}
          {!isEcommercePage && <Header onGoToStore={goToEcommerce} />}
          
          {/* WhatsApp float button - always available */}
          <WhatsAppFloat />
          
          {/* Main router content */}
          <AppRouter />
          
          {/* Footer - always visible except on ecommerce */}
          {!isEcommercePage && <Footer />}
        </div>
      </CompareProvider>
    </WishlistProvider>
  )
}

export default App