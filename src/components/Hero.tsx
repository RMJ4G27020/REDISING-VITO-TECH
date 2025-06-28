import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { ArrowRight, CheckCircle, Play, Zap, Award } from 'lucide-react'
import { useSecurity } from '../hooks/useSecurity'

// 📋 CONFIGURACIÓN GLOBAL DEL COMPONENTE HERO
// Centraliza toda la configuración para facilitar el mantenimiento
const HERO_CONFIG = {
  // 🏆 Información de certificaciones empresariales
  certification: {
    text: "Partner Certificado Zebra & Honeywell",
    badge: "Socios Oficiales"
  },
  // 📊 Estadísticas de confianza para mostrar credibilidad
  stats: [
    { number: "11+", label: "Años de experiencia", icon: "🏆" },
    { number: "500+", label: "Clientes satisfechos", icon: "👥" },
    { number: "99%", label: "Tasa de éxito", icon: "✅" }
  ],
  // ✨ Número de partículas para el efecto visual de fondo
  particleCount: 50
}

// 🎯 PROPS DEL COMPONENTE HERO
// Define qué parámetros puede recibir el componente desde su padre
interface HeroProps {
  onGoToStore?: () => void // Función opcional para manejar clic en botón de tienda
}

const Hero: React.FC<HeroProps> = ({ onGoToStore }) => {
  // 🔒 HOOK DE SEGURIDAD - Proporciona navegación segura y protección
  const { safeNavigate } = useSecurity()
  
  // 🎮 ESTADOS DEL COMPONENTE
  // Controlan el comportamiento y apariencia del hero
  const [isLoaded, setIsLoaded] = useState(false)           // ⏳ Controla animaciones de entrada
  const [videoError, setVideoError] = useState(false)       // ❌ Maneja errores de carga de video
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false) // ♿ Respeta preferencias de accesibilidad
  const [videoLoaded, setVideoLoaded] = useState(false)     // ✅ Indica si el video se cargó correctamente
  // ✨ PARTÍCULAS MEMOIZADAS PARA EFECTOS VISUALES
  // useMemo evita recalcular las partículas en cada render, mejorando performance
  const particles = useMemo(() => 
    Array.from({ length: HERO_CONFIG.particleCount }, (_, i) => ({
      id: i,                                    // 🆔 Identificador único de cada partícula
      left: Math.random() * 100,               // 📍 Posición horizontal aleatoria (0-100%)
      top: Math.random() * 100,                // 📍 Posición vertical aleatoria (0-100%)
      delay: i * 0.1,                          // ⏱️ Retraso de animación escalonado
      duration: 3 + Math.random() * 4         // ⏰ Duración aleatoria de animación (3-7s)
    })), []
  )

  // 🧭 UTILIDAD DE NAVEGACIÓN CON SOPORTE DE ACCESIBILIDAD
  // Permite hacer scroll suave a secciones específicas de la página
  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      // 🎯 Scroll suave respetando preferencias de movimiento reducido
      element.scrollIntoView({ 
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start'
      })
      return true
    }
    // ⚠️ Log de advertencia si la sección no existe
    console.warn(`Section "${sectionId}" not found`)
    return false
  }, [prefersReducedMotion])

  // ⚙️ EFECTO DE INICIALIZACIÓN DEL COMPONENTE
  useEffect(() => {
    // 👁️‍🗨️ Detecta si el usuario prefiere movimiento reducido (accesibilidad)
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)
    
    // 🎧 Escucha cambios en las preferencias de movimiento
    const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handleChange)
    
    // ⏱️ Temporizador para activar animaciones de entrada escalonadas
    const timer = setTimeout(() => setIsLoaded(true), 300)
    
    // 🧹 Limpieza: Remueve listeners y cancela timers al desmontar
    return () => {
      clearTimeout(timer)
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])
  // 🎯 MANEJADORES DE EVENTOS PARA BOTONES CTA (Call-to-Action)
  
  // 📖 BOTÓN "VER SOLUCIONES" - Navega a la sección de soluciones
  const handleLearnMore = useCallback(() => {
    // 🔍 Busca primero la sección en la página actual
    const solutionsSection = document.getElementById('soluciones')
    if (solutionsSection) {
      // ✅ Si existe, hace scroll hacia ella
      scrollToSection('soluciones')
    } else {
      // 🚀 Si no está en la página actual, navega a productos
      safeNavigate('/productos')
    }
  }, [scrollToSection, safeNavigate])

  // 📞 BOTÓN "CONTACTO" - Navega a la sección de contacto
  const handleContactUs = useCallback(() => {
    // 🔍 Busca primero la sección de contacto en la página actual
    const contactSection = document.getElementById('contacto')
    if (contactSection) {
      // ✅ Si existe, hace scroll hacia ella
      scrollToSection('contacto')
    } else {
      // 🚀 Si no está en la página actual, navega a la página de contacto
      safeNavigate('/contacto')
    }
  }, [scrollToSection, safeNavigate])
  
  // 🛒 BOTÓN "TIENDA" - Navega a la tienda online
  const handleVisitStore = useCallback(() => {
    if (onGoToStore) {
      // 🎯 Si hay una función custom definida, la ejecuta
      onGoToStore()
    } else {
      // 🚀 Navegación por defecto a la página de tienda
      safeNavigate('/tienda')
    }
  }, [onGoToStore, safeNavigate])
  // 🎬 MANEJADORES DE EVENTOS PARA EL VIDEO DE FONDO
  
  // ❌ Maneja errores de carga del video
  const handleVideoError = useCallback(() => {
    setVideoError(true)      // 🚨 Activa el estado de error
    setVideoLoaded(false)    // ❌ Marca el video como no cargado
    console.warn('Video failed to load, using fallback background') // 📝 Log para debugging
  }, [])
  
  // ⏳ Maneja el inicio de carga del video
  const handleVideoLoad = useCallback(() => {
    setVideoError(false)     // ✅ Limpia cualquier error previo
    setVideoLoaded(true)     // ✅ Marca el video como cargado
  }, [])

  // ✅ Maneja cuando el video está listo para reproducir
  const handleVideoCanPlay = useCallback(() => {
    setVideoLoaded(true)     // ✅ Confirma que el video está listo
  }, [])

  // 📜 INDICADOR DE SCROLL - Ayuda al usuario a navegar hacia abajo
  const handleScrollIndicatorClick = useCallback(() => {
    // 🔍 Busca la sección "nosotros" o "about" en la página
    const aboutSection = document.getElementById('nosotros') || document.getElementById('about')
    if (aboutSection) {
      // ✅ Si encuentra la sección, hace scroll hacia ella
      scrollToSection('nosotros')
    } else {
      // 🔍 Si no encuentra, busca la primera sección disponible
      const firstSection = document.querySelector('section:nth-of-type(2)')
      if (firstSection && firstSection.id) {
        // ✅ Hace scroll a la primera sección encontrada
        scrollToSection(firstSection.id)
      } else {
        // 🚀 Como último recurso, navega a la página "nosotros"
        safeNavigate('/nosotros')
      }
    }
  }, [scrollToSection, safeNavigate])
  
  // ⌨️ Maneja navegación por teclado para accesibilidad
  const handleScrollIndicatorKeyDown = useCallback((e: React.KeyboardEvent) => {
    // 🎯 Activa con Enter o Espacio (estándares de accesibilidad)
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()        // 🚫 Previene comportamiento por defecto
      handleScrollIndicatorClick() // 🎯 Ejecuta la acción de scroll
    }
  }, [handleScrollIndicatorClick])
  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20"
      style={{ minHeight: 'calc(100vh - 80px)', maxWidth: '100vw' }}
      aria-label="Sección principal de hero"
    >
      {/* Video Background - Full screen coverage */}
      <div className="absolute inset-0 z-0 w-full h-full overflow-hidden">
        <div className="relative w-full h-full bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
          {/* Loading indicator for video */}
          {!videoLoaded && !videoError && (
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="flex flex-col items-center text-white">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mb-4"></div>
                <p className="text-sm opacity-75">Cargando experiencia visual...</p>
              </div>
            </div>          )}
            {!videoError ? (            <div className="absolute inset-0 w-full h-full overflow-hidden">
              <video 
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-full object-contain"
                style={{ transform: 'translate(-50%, -50%) scaleX(1.2)' }}
                autoPlay
                loop
                muted
                playsInline
                poster="/images/Slide01.png"
                onError={handleVideoError}
                onLoadStart={handleVideoLoad}
                onCanPlay={handleVideoCanPlay}
                onLoadedData={handleVideoCanPlay}
                aria-label="Video promocional de Vito Technologies"
              ><source src="/assets/videos/VITOVIDEO.mp4" type="video/mp4" />
                {/* Fallback message for browsers that don't support video */}
                <p className="absolute inset-0 flex items-center justify-center text-white bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
                  Tu navegador no soporta video HTML5. 
                  <a href="/assets/videos/VITOVIDEO.mp4" className="underline ml-2">Descargar video</a>
                </p>
              </video>
            </div>          ) : (
            <div className="absolute inset-0">
              {/* Degradado sofisticado de fallback cuando el video falla */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
                {/* Capas adicionales para profundidad visual */}
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-900/30 via-transparent to-purple-800/40" />
                <div className="absolute inset-0 bg-gradient-to-bl from-blue-800/20 via-transparent to-slate-800/60" />
                
                {/* Elementos geométricos para textura */}
                <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-full blur-2xl" />
                <div className="absolute bottom-32 right-16 w-40 h-40 bg-gradient-to-br from-purple-500/10 to-pink-600/10 rounded-full blur-2xl" />
                <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-gradient-to-br from-blue-400/15 to-cyan-500/15 rounded-full blur-xl" />
                
                {/* Grid pattern sutil para textura tecnológica */}
                <div className="absolute inset-0 opacity-5" style={{
                  backgroundImage: `
                    linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px'
                }} />
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white z-10">
                  <div className="text-sm opacity-75 mb-2">Experiencia optimizada</div>
                  <div className="text-lg font-semibold">Tecnología que transforma</div>
                </div>
              </div>
            </div>
          )}
          
          {/* Enhanced gradient overlay for better visual hierarchy */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60" />
          
          {/* Dynamic particle background - optimized and accessible */}
          {!prefersReducedMotion && (
            <div className="absolute inset-0 opacity-30" aria-hidden="true">
              {particles.map((particle) => (
                <div 
                  key={particle.id} 
                  className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse" 
                  style={{ 
                    left: `${particle.left}%`,
                    top: `${particle.top}%`,
                    animationDelay: `${particle.delay}s`,
                    animationDuration: `${particle.duration}s`
                  }}
                />
              ))}
            </div>
          )}
          
          {/* Tech grid overlay */}
          <div className="absolute inset-0 opacity-10" aria-hidden="true">
            <div className="w-full h-full bg-grid-pattern" />
          </div>
        </div>
      </div>      {/* Main Content */}
      <div className="relative z-10 container-custom max-w-6xl mx-auto px-4 text-center text-white py-8">
          {/* Enhanced Badge with glassmorphism and accessibility */}
        <div 
          className={`inline-flex items-center backdrop-blur-xl bg-white/15 border border-white/30 rounded-xl px-4 py-2 mb-6 shadow-2xl transition-all duration-1000 ease-out ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          role="banner"
          aria-label="Certificación empresarial"
        >
          <div className="flex items-center mr-3">
            <CheckCircle className="w-5 h-5 mr-2 text-emerald-400 animate-pulse" aria-hidden="true" />
            <Award className="w-4 h-4 text-yellow-400" aria-hidden="true" />
          </div>
          <div className="flex flex-col items-start">
            <span className="text-sm font-bold text-white">{HERO_CONFIG.certification.badge}</span>
            <span className="text-xs text-cyan-300 font-medium">{HERO_CONFIG.certification.text}</span>
          </div>
        </div>{/* Enhanced Main Headline with staggered animation and accessibility */}
        <div className="max-w-4xl mx-auto">
          <h1 
            className={`text-3xl md:text-5xl lg:text-6xl font-black mb-4 leading-[0.95] transition-all duration-1000 ease-out ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`} 
            style={{ transitionDelay: prefersReducedMotion ? '0ms' : '200ms' }}
          >
            <span className="block mb-2 text-white">Tecnología que</span>
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                transforma
              </span>
              {/* Animated underline - respects motion preferences */}
              {!prefersReducedMotion && (
                <div 
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 transform scale-x-0 animate-[scaleX_1.5s_ease-out_1s_forwards] origin-left"
                  aria-hidden="true"
                />
              )}
            </span>
          </h1>          {/* Enhanced Subheadline with accessibility */}
          <h2 
            className={`text-lg md:text-xl lg:text-2xl font-medium mb-6 text-gray-200 transition-all duration-1000 ease-out ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`} 
            style={{ transitionDelay: prefersReducedMotion ? '0ms' : '400ms' }}
          >
            <Zap className="inline w-6 h-6 mr-2 text-yellow-400 animate-pulse" aria-hidden="true" />
            Soluciones que impulsan tu industria hacia el futuro
          </h2>

          {/* Stats prominently displayed for trust */}
          <div 
            className={`flex flex-wrap justify-center gap-6 mb-6 transition-all duration-1000 ease-out ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`} 
            style={{ transitionDelay: prefersReducedMotion ? '0ms' : '500ms' }}
            role="region"
            aria-label="Estadísticas de la empresa"
          >
            {HERO_CONFIG.stats.map((stat, index) => (
              <div 
                key={`stat-${index}`} 
                className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-center min-w-[120px]"
              >
                <div className="text-xl mb-1" role="img" aria-label={stat.label}>
                  {stat.icon}
                </div>
                <div className="text-xl font-black text-cyan-400 mb-1" aria-label={`${stat.number} ${stat.label}`}>
                  {stat.number}
                </div>
                <div className="text-xs text-gray-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Enhanced Description with better typography and accessibility */}
          <p 
            className={`text-base md:text-lg text-gray-300 mb-6 max-w-3xl mx-auto leading-relaxed transition-all duration-1000 ease-out ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`} 
            style={{ transitionDelay: prefersReducedMotion ? '0ms' : '600ms' }}
          >
            Modernizamos tu infraestructura tecnológica con <strong className="text-cyan-400">soluciones inteligentes</strong> para manufactura, retail y logística.
            <br />
            <strong className="text-white text-lg">Optimiza procesos, reduce costos y aumenta la productividad.</strong>
          </p>          {/* Enhanced CTA Buttons with better hierarchy */}
          <div 
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 transition-all duration-1000 ease-out ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`} 
            style={{ transitionDelay: prefersReducedMotion ? '0ms' : '700ms' }}
          >
            
            {/* Primary CTA - Most prominent */}
            <button
              onClick={handleLearnMore}
              className="group relative backdrop-blur-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 hover:scale-105 border border-cyan-400/30 focus:outline-none focus:ring-4 focus:ring-cyan-500/50"
              aria-label="Conocer nuestras soluciones tecnológicas"
              type="button"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
              <div className="relative flex items-center">
                <Play className="mr-3 w-6 h-6" aria-hidden="true" />
                Ver Soluciones
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" aria-hidden="true" />
              </div>
            </button>

            {/* Secondary CTAs - Smaller and less prominent */}
            <div className="flex gap-3">
              <button
                onClick={handleContactUs}
                className="backdrop-blur-xl bg-white/10 border border-white/40 text-white px-5 py-3 rounded-lg font-semibold text-sm hover:bg-white/20 hover:border-white/60 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/50"
                aria-label="Contactar con nuestro equipo"
                type="button"
              >
                Contacto
              </button>

              <button
                onClick={handleVisitStore}
                className="backdrop-blur-xl bg-emerald-600/80 border border-emerald-400/30 text-white px-5 py-3 rounded-lg font-semibold text-sm hover:bg-emerald-600 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                aria-label="Visitar tienda online de productos"
                type="button"
              >
                🛒 Tienda
              </button>
            </div>
          </div>        </div>
      </div>

      {/* Enhanced Scroll Indicator with accessibility */}
      {!prefersReducedMotion && (
        <div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
          role="button"
          aria-label="Desplázate hacia abajo para ver más contenido"
          tabIndex={0}
          onClick={handleScrollIndicatorClick}
          onKeyDown={handleScrollIndicatorKeyDown}
        >
          <div className="w-8 h-12 border-2 border-white/60 rounded-full flex justify-center backdrop-blur-sm bg-white/10 cursor-pointer hover:border-white/80 transition-colors">
            <div className="w-1.5 h-4 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full mt-2 animate-pulse" aria-hidden="true" />
          </div>
          <p className="text-white/60 text-xs mt-2 font-medium">Scroll</p>
        </div>      )}

      {/* Floating elements for visual interest - respects motion preferences */}
      {!prefersReducedMotion && (
        <>
          <div 
            className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full blur-xl animate-pulse" 
            aria-hidden="true"
            style={{ animationDuration: '4s' }}
          />
          <div 
            className="absolute bottom-32 right-16 w-16 h-16 bg-gradient-to-r from-purple-400/20 to-pink-500/20 rounded-full blur-xl animate-pulse" 
            aria-hidden="true"
            style={{ 
              animationDelay: '2s',
              animationDuration: '4s'
            }}
          />
        </>
      )}
    </section>
  )
}

export default Hero
