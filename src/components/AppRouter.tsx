import React, { Suspense, lazy, useEffect, memo } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import LoadingSpinner from './LoadingSpinner'

// Component to scroll to top on route change
const ScrollToTop: React.FC = memo(() => {
  const { pathname } = useLocation()

  useEffect(() => {
    // Use requestAnimationFrame for smoother scrolling
    requestAnimationFrame(() => {
      window.scrollTo(0, 0)
    })
  }, [pathname])

  return null
})

// Lazy load pages with better chunking strategy
const MainPage = lazy(() => import('../pages/MainPage'))
const ContactPage = lazy(() => import('../pages/ContactPage'))

// Group related pages for better caching
const AboutPages = {
  NosotrosPage: lazy(() => import('../pages/NosotrosPage')),
}

const ProductPages = {
  ProductosPage: lazy(() => import('../pages/ProductosPage')),
  ImpresionPage: lazy(() => import('../pages/ImpresionPage')),
  MovilidadPage: lazy(() => import('../pages/MovilidadPage')),
  ComputoPage: lazy(() => import('../pages/ComputoPage')),
  SeguridadPage: lazy(() => import('../pages/SeguridadPage')),
  RedesPage: lazy(() => import('../pages/RedesPage')),
  EnergiaPage: lazy(() => import('../pages/EnergiaPage')),
  ProductDetailPage: lazy(() => import('../pages/ProductDetailPage.tsx')),
}

const ServicePages = {
  ServiciosPage: lazy(() => import('../pages/ServiciosPage')),
  SoportePage: lazy(() => import('../pages/SoportePage')),
  InfraestructuraPage: lazy(() => import('../pages/InfraestructuraPage')),
  SolucionesEspecializadasPage: lazy(() => import('../pages/SolucionesEspecializadasPage')),
  PlataformasElevacionPage: lazy(() => import('../pages/PlataformasElevacionPage')),
}

const ContentPages = {
  RecursosPage: lazy(() => import('../pages/RecursosPage')),
  BlogPage: lazy(() => import('../pages/BlogPage')),
  NovedadesPage: lazy(() => import('../pages/NovedadesPage')),
  NoticiasPage: lazy(() => import('../pages/NoticiasPage')),
  CasosExitoPage: lazy(() => import('../pages/CasosExitoPage')),
  GuiasTecnicasPage: lazy(() => import('../pages/GuiasTecnicasPage')),
  EventosWebinarsPage: lazy(() => import('../pages/EventosWebinarsPage')),
}

const EcommercePage = lazy(() => import('../pages/AdvancedEcommerce'))

// Optimized loading component
const OptimizedLoadingSpinner: React.FC = memo(() => (
  <div className="min-h-screen flex items-center justify-center">
    <LoadingSpinner />
  </div>
))

const AppRouter: React.FC = memo(() => {
  const navigate = useNavigate()

  const goToEcommerce = () => {
    navigate('/tienda')
  }

  const goToMain = () => {
    navigate('/')
  }

  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<OptimizedLoadingSpinner />}>
        <Routes>
          {/* Main landing page */}
          <Route path="/" element={<MainPage onGoToStore={goToEcommerce} />} />
          
          {/* Main navigation pages */}
          <Route path="/nosotros" element={<AboutPages.NosotrosPage />} />
          <Route path="/productos" element={<ProductPages.ProductosPage />} />
          <Route path="/servicios" element={<ServicePages.ServiciosPage />} />
          <Route path="/recursos" element={<ContentPages.RecursosPage />} />
          <Route path="/blog" element={<ContentPages.BlogPage />} />
          <Route path="/contacto" element={<ContactPage />} />
          
          {/* Ecommerce */}
          <Route path="/tienda" element={<EcommercePage onBackToMain={goToMain} />} />
          
          {/* Product subcategories */}
          <Route path="/productos/impresion" element={<ProductPages.ImpresionPage />} />
          <Route path="/productos/movilidad" element={<ProductPages.MovilidadPage />} />
          <Route path="/productos/computo" element={<ProductPages.ComputoPage />} />
          <Route path="/productos/seguridad" element={<ProductPages.SeguridadPage />} />
          <Route path="/productos/redes" element={<ProductPages.RedesPage />} />
          <Route path="/productos/energia" element={<ProductPages.EnergiaPage />} />
          
          {/* Individual product pages */}
          <Route path="/productos/:category/:productId" element={<ProductPages.ProductDetailPage />} />
          
          {/* Service subcategories */}
          <Route path="/servicios/soporte" element={<ServicePages.SoportePage />} />
          <Route path="/servicios/infraestructura" element={<ServicePages.InfraestructuraPage />} />
          <Route path="/servicios/especializadas" element={<ServicePages.SolucionesEspecializadasPage />} />
          <Route path="/servicios/elevacion" element={<ServicePages.PlataformasElevacionPage />} />
          
          {/* Blog subcategories */}
          <Route path="/blog/novedades" element={<ContentPages.NovedadesPage />} />
          <Route path="/blog/noticias" element={<ContentPages.NoticiasPage />} />
          <Route path="/blog/casos-exito" element={<ContentPages.CasosExitoPage />} />
          <Route path="/blog/guias" element={<ContentPages.GuiasTecnicasPage />} />
          <Route path="/blog/eventos" element={<ContentPages.EventosWebinarsPage />} />
          
          {/* Fallback for unmatched routes */}
          <Route path="*" element={<MainPage onGoToStore={goToEcommerce} />} />
        </Routes>
      </Suspense>
    </>
  )
})

export default AppRouter
