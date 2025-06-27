import React, { lazy, Suspense, useEffect } from 'react'
import { useSecurity } from '../hooks/useSecurity'

// Lazy load non-critical components for better performance
const Hero = lazy(() => import('../components/Hero'))
const About = lazy(() => import('../components/About'))
const Certifications = lazy(() => import('../components/Certifications'))
const Solutions = lazy(() => import('../components/Solutions'))
const TechnologyCarousel = lazy(() => import('../components/TechnologyCarousel'))
const Store = lazy(() => import('../components/Store'))
const Testimonials = lazy(() => import('../components/Testimonials'))
const Blog = lazy(() => import('../components/Blog'))
const InteractiveMap = lazy(() => import('../components/InteractiveMap'))

interface MainPageProps {
  onGoToStore?: () => void
}

const MainPage: React.FC<MainPageProps> = ({ onGoToStore }) => {
  const { safeNavigate } = useSecurity()

  // Manejar navegación con hash al cargar la página
  useEffect(() => {
    const hash = window.location.hash.substring(1)
    if (hash) {
      // Delay para asegurar que el DOM esté completamente renderizado
      setTimeout(() => {
        const element = document.getElementById(hash)
        if (element) {
          const headerOffset = 80 // Altura del header sticky
          const elementPosition = element.offsetTop
          const offsetPosition = elementPosition - headerOffset

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          })
        }
      }, 1000) // Más delay en MainPage porque hay más componentes lazy
    }
  }, [])

  // Loading indicator for lazy-loaded components
  const LoadingIndicator = () => (
    <div className="flex items-center justify-center p-8">
      <div className="w-8 h-8 border-4 border-vito-blue border-t-transparent rounded-full animate-spin"></div>
    </div>
  )

  const handleGoToStore = () => {
    if (onGoToStore) {
      onGoToStore()
    } else {
      // Fallback navigation
      safeNavigate('/tienda')
    }
  }

  return (
    <main>
      {/* Hero section - Banner principal */}
      <Suspense fallback={<LoadingIndicator />}>
        <Hero onGoToStore={handleGoToStore} />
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
        <Store onGoToStore={handleGoToStore} />
      </Suspense>
      
      {/* Testimonials section - Casos de éxito y testimonios */}
      <Suspense fallback={<LoadingIndicator />}>
        <Testimonials />
      </Suspense>
      
      {/* Blog section - Contenido de valor */}
      <Suspense fallback={<LoadingIndicator />}>
        <Blog />
      </Suspense>
      
      {/* Interactive Map section - Ubicación y mapa */}
      <Suspense fallback={<LoadingIndicator />}>
        <InteractiveMap />
      </Suspense>
    </main>
  )
}

export default MainPage
