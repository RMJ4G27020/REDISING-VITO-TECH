import React, { lazy, Suspense } from 'react'

// Lazy load non-critical components for better performance
const Hero = lazy(() => import('../components/Hero'))
const About = lazy(() => import('../components/About'))
const Certifications = lazy(() => import('../components/Certifications'))
const Solutions = lazy(() => import('../components/Solutions'))
const TechnologyCarousel = lazy(() => import('../components/TechnologyCarousel'))
const Store = lazy(() => import('../components/Store'))
const Testimonials = lazy(() => import('../components/Testimonials'))
const Blog = lazy(() => import('../components/Blog'))
const Contact = lazy(() => import('../components/Contact'))

interface MainPageProps {
  onGoToStore?: () => void
}

const MainPage: React.FC<MainPageProps> = ({ onGoToStore }) => {
  console.log('MainPage component rendering - Vito Technologies main page')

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
      window.location.href = '/tienda'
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
      
      {/* Contact section - Formulario de contacto */}
      <Suspense fallback={<LoadingIndicator />}>
        <Contact />
      </Suspense>
    </main>
  )
}

export default MainPage
