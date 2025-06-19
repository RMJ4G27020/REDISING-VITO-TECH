import { useState, useEffect, lazy, Suspense } from 'react'
import Header from './components/Header'
import WhatsAppFloat from './components/WhatsAppFloat'
import { WishlistProvider } from './contexts/WishlistContext'
import { CompareProvider } from './contexts/CompareContext'
import AdvancedEcommerce from './pages/AdvancedEcommerce'

// Lazy load non-critical components for better performance
const Hero = lazy(() => import('./components/Hero'))
const About = lazy(() => import('./components/About'))
const Certifications = lazy(() => import('./components/Certifications'))
const Solutions = lazy(() => import('./components/Solutions'))
const TechnologyCarousel = lazy(() => import('./components/TechnologyCarousel'))
const Store = lazy(() => import('./components/Store'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const Blog = lazy(() => import('./components/Blog'))

const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))

function App() {
  console.log('App component rendering - Vito Technologies website')

  const [currentView, setCurrentView] = useState<'main' | 'ecommerce'>('main')

  // Listen for hash changes to navigate to ecommerce
  useEffect(() => {
    const handleHashChange = () => {
      console.log('Hash changed to:', window.location.hash)
      if (window.location.hash === '#tienda') {
        console.log('Navigating to ecommerce page')
        setCurrentView('ecommerce')
      } else {
        setCurrentView('main')
      }
    }

    // Check initial hash
    handleHashChange()

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange)
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  const goToEcommerce = () => {
    console.log('Navigating to ecommerce via function call')
    window.location.hash = '#tienda'
    setCurrentView('ecommerce')
  }

  const goToMain = () => {
    console.log('Navigating back to main site')
    window.location.hash = ''
    setCurrentView('main')
  }

  // Loading indicator for lazy-loaded components
  const LoadingIndicator = () => (
    <div className="flex items-center justify-center p-8">
      <div className="w-8 h-8 border-4 border-vito-blue border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
  
  // Performance tracking
  useEffect(() => {
    // Track page views for analytics
    if (window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: currentView === 'main' ? 'Home' : 'Ecommerce',
        page_location: window.location.href,
        page_path: window.location.pathname + window.location.hash
      });
    }
    
    // Track client-side navigation timing
    const startTime = performance.now();
    return () => {
      const endTime = performance.now();
      console.log(`Navigation to ${currentView} took ${Math.round(endTime - startTime)}ms`);
    };
  }, [currentView]);
  if (currentView === 'ecommerce') {
    return (
      <WishlistProvider>
        <CompareProvider>
          <Suspense fallback={<LoadingIndicator />}>
            <AdvancedEcommerce onBackToMain={goToMain} />
          </Suspense>
        </CompareProvider>
      </WishlistProvider>
    );
  }

  return (
    <WishlistProvider>
      <CompareProvider>
        <div className="App">
          {/* Header with navigation - not lazy loaded as it's critical */}
          <Header onGoToStore={goToEcommerce} />
          
          {/* WhatsApp float button - not lazy loaded for immediate access */}
          <WhatsAppFloat />
          
          {/* Main content with lazy-loaded components for better performance */}
          <main>        {/* Hero section - Banner principal */}
        <Suspense fallback={<LoadingIndicator />}>
          <Hero onGoToStore={goToEcommerce} />
        </Suspense>
        
        {/* About section - ¿Quiénes somos? */}
        <Suspense fallback={<LoadingIndicator />}>
          <About />
        </Suspense>
        
        {/* Certifications section - Certificaciones y partners */}
        <Suspense fallback={<LoadingIndicator />}>
          <Certifications />
        </Suspense>
        
        {/* Solutions section - Soluciones destacadas */}
        <Suspense fallback={<LoadingIndicator />}>
          <Solutions />
        </Suspense>
          {/* Technology Carousel section - Carrusel de tecnologías */}
        <Suspense fallback={<LoadingIndicator />}>
          <TechnologyCarousel />
        </Suspense>
        
        {/* Store section - Preview de la tienda */}
        <Suspense fallback={<LoadingIndicator />}>
          <Store onGoToStore={goToEcommerce} />
        </Suspense>
        
        {/* Testimonials section - Casos de éxito y testimonios */}
        <Suspense fallback={<LoadingIndicator />}>
          <Testimonials />
        </Suspense>
        
        {/* Blog section - Contenido de valor */}
        <Suspense fallback={<LoadingIndicator />}>
          <Blog />
        </Suspense>
        

        
        {/* Contact section - Formulario de contacto */}
        <Suspense fallback={<LoadingIndicator />}>
          <Contact />
        </Suspense>
      </main>
      
      {/* Footer */}
      <Suspense fallback={<LoadingIndicator />}>
        <Footer />
      </Suspense>
        </div>
      </CompareProvider>
    </WishlistProvider>
  )
}

export default App