import React, { Suspense, lazy } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import LoadingSpinner from './LoadingSpinner'

// Lazy load pages for better performance
const MainPage = lazy(() => import('../pages/MainPage'))
const NosotrosPage = lazy(() => import('../pages/NosotrosPage'))
const ProductosPage = lazy(() => import('../pages/ProductosPage'))
const ServiciosPage = lazy(() => import('../pages/ServiciosPage'))
const RecursosPage = lazy(() => import('../pages/RecursosPage'))
const AdvancedEcommerce = lazy(() => import('../pages/AdvancedEcommerce'))
const ImpresionPage = lazy(() => import('../pages/ImpresionPage'))
const MovilidadPage = lazy(() => import('../pages/MovilidadPage'))
const SoportePage = lazy(() => import('../pages/SoportePage'))
const BlogPage = lazy(() => import('../pages/BlogPage'))

const AppRouter: React.FC = () => {
  const navigate = useNavigate()

  const goToEcommerce = () => {
    navigate('/tienda')
  }

  const goToMain = () => {
    navigate('/')
  }

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>        {/* Main landing page */}
        <Route path="/" element={<MainPage onGoToStore={goToEcommerce} />} />
          {/* Main navigation pages */}
        <Route path="/nosotros" element={<NosotrosPage />} />
        <Route path="/productos" element={<ProductosPage />} />
        <Route path="/servicios" element={<ServiciosPage />} />
        <Route path="/recursos" element={<RecursosPage />} />
        <Route path="/blog" element={<BlogPage />} />
        
        {/* Ecommerce */}
        <Route path="/tienda" element={<AdvancedEcommerce onBackToMain={goToMain} />} />
          {/* Product subcategories - implementation in progress */}
        <Route path="/productos/impresion" element={<ImpresionPage />} />
        <Route path="/productos/movilidad" element={<MovilidadPage />} />
        <Route path="/productos/computo" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-2xl">Página de Cómputo (en desarrollo)</h1></div>} />
        <Route path="/productos/seguridad" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-2xl">Página de Seguridad (en desarrollo)</h1></div>} />
        <Route path="/productos/redes" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-2xl">Página de Redes (en desarrollo)</h1></div>} />
        <Route path="/productos/energia" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-2xl">Página de Energía (en desarrollo)</h1></div>} />
          {/* Service subcategories - implementation in progress */}
        <Route path="/servicios/soporte" element={<SoportePage />} />
        <Route path="/servicios/infraestructura" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-2xl">Página de Infraestructura (en desarrollo)</h1></div>} />
        <Route path="/servicios/especializadas" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-2xl">Página de Soluciones Especializadas (en desarrollo)</h1></div>} />        <Route path="/servicios/elevacion" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-2xl">Página de Plataformas de Elevación (en desarrollo)</h1></div>} />
        
        {/* Blog subcategories - implementation in progress */}
        <Route path="/blog/novedades" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-2xl">Novedades y Tendencias (en desarrollo)</h1></div>} />
        <Route path="/blog/noticias" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-2xl">Noticias Corporativas (en desarrollo)</h1></div>} />
        <Route path="/blog/casos-exito" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-2xl">Casos de Éxito (en desarrollo)</h1></div>} />
        <Route path="/blog/guias" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-2xl">Guías Técnicas (en desarrollo)</h1></div>} />
        <Route path="/blog/eventos" element={<div className="min-h-screen flex items-center justify-center"><h1 className="text-2xl">Eventos y Webinars (en desarrollo)</h1></div>} />
        
        {/* Fallback for unmatched routes */}
        <Route path="*" element={<MainPage onGoToStore={goToEcommerce} />} />
      </Routes>
    </Suspense>
  )
}

export default AppRouter
