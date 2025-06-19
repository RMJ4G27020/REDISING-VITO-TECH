import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import './TechnologyCarousel.css'

interface Technology {
  id: string
  title: string
  subtitle: string
  description: string
  image: string
  category: string
  cta: string
}

const TechnologyCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const technologies: Technology[] = [
    {
      id: '1',      title: 'REDES Y',
      subtitle: 'CONECTIVIDAD',
      description: 'Conectividad inalámbrica confiable para mantener todos tus sistemas industriales comunicados en tiempo real.',
      image: '/assets/videos/01Redesyconectividad.png',
      category: 'CONECTIVIDAD',
      cta: 'Conocer más'
    },
    {
      id: '2',      title: 'SOLUCIONES RFID Y',
      subtitle: 'AUTO-ID',
      description: 'Tecnología inteligente para identificar, rastrear y gestionar productos de forma automática y precisa.',
      image: '/assets/videos/02SoucionesRFIDyAuto-ID.jpg',
      category: 'IDENTIFICACIÓN INTELIGENTE',
      cta: 'Ver Soluciones'
    },
    {
      id: '3',      title: 'MOVILIDAD',
      subtitle: 'EMPRESARIAL',
      description: 'Dispositivos portátiles robustos que permiten trabajar desde cualquier lugar con acceso instantáneo a la información.',
      image: '/assets/videos/03Movilidadempresarial.jpg',
      category: 'MOVILIDAD EMPRESARIAL',
      cta: 'Ver Dispositivos'
    },
    {
      id: '4',      title: 'IMPRESIÓN',
      subtitle: 'INDUSTRIAL',
      description: 'Impresoras de alto rendimiento para etiquetas, credenciales y códigos de barras, diseñadas para entornos exigentes.',
      image: '/assets/videos/04Impresionindustrial.jpg',
      category: 'IMPRESIÓN INDUSTRIAL',
      cta: 'Ver Impresoras'
    },
    {
      id: '5',      title: 'PLATAFORMAS DE',
      subtitle: 'ELEVACIÓN',
      description: 'Equipos seguros y versátiles para trabajos en altura, ideales para mantenimiento, construcción o logística industrial.',
      image: '/assets/videos/05Plataformasdeelevacion.jpg',
      category: 'ELEVACIÓN INDUSTRIAL',
      cta: 'Ver Equipos'
    }  ]
  const itemsPerView = 1
  const maxIndex = Math.max(0, technologies.length - itemsPerView)
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1))
    }, 6000) // Auto-play cada 6 segundos (5 slides x 6s = 30s total)

    return () => clearInterval(interval)
  }, [maxIndex])
  
  const goToPrevious = () => {
    setCurrentIndex(prev => (prev <= 0 ? maxIndex : prev - 1))
  }
  const goToNext = () => {
    setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1))
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }
  
  return (
    <section className="py-8 md:py-12 lg:py-16 xl:py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 relative overflow-hidden min-h-screen">      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        
        {/* Carousel */}
        <div className="relative max-w-7xl mx-auto">          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 lg:gap-20 items-center min-h-[600px] lg:min-h-[700px]">
              {/* Left Content - Text */}
            <div className="order-2 lg:order-1 px-2 sm:px-4 lg:px-0 lg:pr-8 w-full">
              <div className="max-w-xl mx-auto lg:mx-0 space-y-4 md:space-y-6">                {/* Category Pills - moved to top */}
                <div className="flex flex-wrap gap-4 mb-6">
                  <span 
                    key={`category-${currentIndex}`}
                    className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium border border-white/30 animate-slide-left"
                    style={{animationDelay: '0.1s'}}
                  >
                    {technologies[currentIndex].category}
                  </span>
                </div>                {/* Company Logo and Name */}
                <div className="flex items-center mb-8 animate-fade-in professional-hover" style={{animationDelay: '0.2s'}}>
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mr-4 border-2 border-white/30 animate-soft-float">
                    <span className="text-2xl font-black text-white">V</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">VITO</h3>
                    <p className="text-sm text-cyan-200">TECHNOLOGIES</p>
                  </div>
                </div>

                {/* Main Title */}
                <h1 
                  key={`title-${currentIndex}`}
                  className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-4 leading-tight animate-slide-up"
                  style={{animationDelay: '0.3s'}}
                >
                  {technologies[currentIndex].title}
                </h1>
                  {/* Subtitle */}
                <h2 
                  key={`subtitle-${currentIndex}`}
                  className="text-2xl md:text-4xl lg:text-5xl font-bold mb-6 animate-slide-up"
                  style={{animationDelay: '0.4s'}}
                >
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    {technologies[currentIndex].subtitle}
                  </span>
                </h2>

                {/* Description */}
                <p 
                  key={`description-${currentIndex}`}
                  className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed animate-fade-in"
                  style={{animationDelay: '0.5s'}}
                >
                  {technologies[currentIndex].description}
                </p>

                {/* CTA Button */}
                <button 
                  key={`cta-${currentIndex}`}
                  className="group bg-cyan-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-cyan-600 business-transition flex items-center shadow-xl animate-gentle-scale professional-hover"
                  style={{animationDelay: '0.6s'}}
                >
                  {technologies[currentIndex].cta}
                  <svg className="ml-3 w-5 h-5 business-hover transition-transform duration-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>            {/* Right Content - Image Carousel */}
            <div className="order-1 lg:order-2 relative px-2 sm:px-4 lg:px-0 lg:pl-8 w-full">
              {/* Glass Container with Glow - Square aspect ratio */}
              <div className="relative aspect-square w-full max-w-[400px] sm:max-w-[480px] md:max-w-[550px] lg:max-w-[600px] xl:max-w-[650px] mx-auto">
                
                {/* Glass Frame - Outer glow */}
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-cyan-400/20 via-white/10 to-blue-400/20 blur-lg animate-subtle-glow"></div>
                
                {/* Glass Frame - Main container */}
                <div className="relative h-full w-full rounded-2xl overflow-hidden shadow-2xl animate-gentle-scale border border-white/30 bg-white/5 backdrop-blur-sm">
                  
                  {/* Glass Inner Border - Bright highlight */}
                  <div className="absolute inset-1 rounded-xl border border-white/50 bg-gradient-to-br from-white/10 via-transparent to-white/5"></div>
                  
                  {/* Image Container - NO blur here to maintain clarity */}
                  <div className="absolute inset-2 rounded-lg overflow-hidden">
                    <img 
                      key={`image-${currentIndex}`}
                      src={technologies[currentIndex].image}
                      alt={technologies[currentIndex].title}
                      className="w-full h-full object-cover smooth-transition animate-slide-right"
                    />
                  </div>
                    {/* Glass Highlights - Only on edges */}
                  <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-white/20 to-transparent rounded-t-2xl"></div>
                  <div className="absolute top-0 left-0 bottom-0 w-4 bg-gradient-to-r from-white/15 to-transparent rounded-l-2xl"></div>
                  
                  {/* Glass Shimmer - Only on frame */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12 animate-discrete-shimmer pointer-events-none"></div>
                  
                  {/* Glass Reflections */}
                  <div className="absolute top-4 left-4 w-12 h-12 bg-white/30 rounded-full blur-xl animate-glass-reflection"></div>
                  <div className="absolute top-2 left-2 w-6 h-6 bg-white/60 rounded-full blur-sm"></div>
                  <div className="absolute top-8 right-8 w-4 h-16 bg-white/20 rounded-full blur-md rotate-45 animate-glass-shine"></div>
                  
                  {/* Crystal-like corner highlights */}
                  <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-white/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 w-8 h-8 bg-gradient-to-tr from-white/30 to-transparent"></div>
                </div>
              </div>              {/* Navigation Arrows */}
              <button
                onClick={goToPrevious}
                className="absolute left-2 lg:left-4 top-1/2 transform -translate-y-1/2 bg-white/10 backdrop-blur-sm rounded-full p-3 lg:p-4 hover:bg-white/20 border border-white/20 z-10 shadow-md transition-colors duration-200"
              >
                <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
              </button>
              
              <button
                onClick={goToNext}
                className="absolute right-2 lg:right-4 top-1/2 transform -translate-y-1/2 bg-white/10 backdrop-blur-sm rounded-full p-3 lg:p-4 hover:bg-white/20 border border-white/20 z-10 shadow-md transition-colors duration-200"
              >
                <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
              </button>

              {/* Slide Counter */}
              <div className="absolute bottom-4 lg:bottom-8 right-4 lg:right-8 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 lg:px-4 lg:py-2 text-white font-mono text-sm z-10 border border-white/20 shadow-md">
                {String(currentIndex + 1).padStart(2, '0')} / {String(technologies.length).padStart(2, '0')}
              </div>
            </div>
          </div>          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-4 animate-fade-in" style={{animationDelay: '0.7s'}}>
            {technologies.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`relative h-3 rounded-full elegant-transition ${
                  index === currentIndex 
                    ? 'w-12 bg-gradient-to-r from-cyan-400 to-blue-400 shadow-md' 
                    : 'w-3 bg-white/40 hover:bg-white/60 border border-white/30'
                }`}
              >
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TechnologyCarousel
