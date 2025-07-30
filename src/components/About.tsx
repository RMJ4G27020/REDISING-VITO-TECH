import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const About: React.FC = () => {
  const navigate = useNavigate()
  
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [imageError, setImageError] = useState<{ [key: number]: boolean }>({})

  const handleImageError = (slideIndex: number) => {
    // Image error for slide, using fallback
    setImageError(prev => ({ ...prev, [slideIndex]: true }))
  }
    const slides = [
    {
      id: 1,
      title: "Historia de VITO Technologies",
      subtitle: "Más de 11 años de experiencia",
      description: "Desde nuestros inicios, hemos sido pioneros en transformación digital empresarial, ofreciendo soluciones tecnológicas innovadoras.",
      image: "/images/Slide01.png",
      fallbackImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 2,
      title: "Misión y Visión",
      subtitle: "Tecnología que transforma",
      description: "Nuestra misión es impulsar el crecimiento de las empresas a través de tecnología de vanguardia y servicio excepcional.",
      image: "/images/Slide02.png",
      fallbackImage: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 3,
      title: "Alianzas Estratégicas",
      subtitle: "Partners Certificados",
      description: "Partner Certificado de Zebra Technologies y Honeywell, garantizando soluciones de la más alta calidad.",
      image: "/images/Slide03.png",
      fallbackImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    }
  ]

  const nextSlide = () => {
    if (isTransitioning) return
    
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
      setTimeout(() => setIsTransitioning(false), 100)
    }, 300)
  }

  const prevSlide = () => {
    if (isTransitioning) return
    
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
      setTimeout(() => setIsTransitioning(false), 100)
    }, 300)
  }

  const goToSlide = (index: number) => {
    if (index === currentSlide || isTransitioning) return
    
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentSlide(index)
      setTimeout(() => setIsTransitioning(false), 100)
    }, 300)
  }

  // Auto-advance slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isTransitioning) {
        nextSlide()
      }
    }, 6000)
    
    return () => clearInterval(timer)
  }, [isTransitioning])

  const currentSlideData = slides[currentSlide]

  return (
    <section id="nosotros" className="relative py-12 md:py-20 overflow-hidden min-h-screen">
      
      {/* Top Border Separator */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-lg shadow-cyan-500/50"></div>
      
      {/* Animated divider line */}
      <div className="absolute top-0 left-0 right-0 h-px overflow-hidden">
        <div className="h-full bg-gradient-to-r from-transparent via-white to-transparent animate-shimmer opacity-75"></div>
      </div>
      
      {/* 3D Animated Technology Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
        
        {/* Animated geometric shapes */}
        <div className="absolute inset-0 opacity-20">
          {/* Floating cubes */}
          <div className="absolute top-20 left-20 w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 transform rotate-45 animate-float opacity-60"></div>
          <div className="absolute top-40 right-32 w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 transform rotate-12 animate-float opacity-40" style={{animationDelay: "2s"}}></div>
          <div className="absolute bottom-32 left-1/4 w-20 h-20 bg-gradient-to-r from-blue-400 to-cyan-500 transform -rotate-12 animate-float opacity-50" style={{animationDelay: "4s"}}></div>
          <div className="absolute bottom-20 right-20 w-14 h-14 bg-gradient-to-r from-pink-400 to-purple-500 transform rotate-45 animate-float opacity-70" style={{animationDelay: "1s"}}></div>
          
          {/* Circuit-like lines */}
          <div className="absolute top-0 left-0 w-full h-full">
            <svg className="w-full h-full opacity-30" viewBox="0 0 1000 1000">
              <defs>
                <linearGradient id="circuit-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="50%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
              <path d="M100,200 L300,200 L300,400 L500,400 L500,600 L700,600" fill="none" stroke="url(#circuit-gradient)" strokeWidth="2" className="animate-pulse">
                <animate attributeName="stroke-dasharray" values="0,1000;1000,0;0,1000" dur="8s" repeatCount="indefinite"/>
              </path>
              <path d="M200,100 L200,300 L400,300 L400,500 L600,500 L600,700" fill="none" stroke="url(#circuit-gradient)" strokeWidth="2" className="animate-pulse" style={{animationDelay: "2s"}}>
                <animate attributeName="stroke-dasharray" values="0,1000;1000,0;0,1000" dur="10s" repeatCount="indefinite"/>
              </path>
            </svg>
          </div>
          
          {/* Particle effect */}
          <div className="absolute inset-0">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: `${2 + Math.random() * 3}s`
                }}
              ></div>
            ))}
          </div>
        </div>

        {/* Gradient mesh overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/20 to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        
        {/* Section Header with glass effect */}
        <div className="text-center mb-8 md:mb-16">
          <div className="inline-block backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-8 py-4 mb-6 hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25 group">
            <button 
              onClick={() => navigate('/nosotros')}
              className="text-cyan-300 font-semibold text-sm tracking-wider uppercase hover:text-cyan-200 transition-all duration-300 cursor-pointer relative overflow-hidden"
            >
              <span className="relative z-10 group-hover:animate-pulse">Conoce a VITO</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded blur-sm"></div>
            </button>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 md:mb-6 leading-tight">
            ¿Quiénes 
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent ml-3">
              somos?
            </span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto px-4 text-lg">
            Conoce más sobre nuestra empresa y experiencia en tecnología
          </p>
        </div>

        {/* Liquid Glass Carousel Container */}
        <div className="relative max-w-7xl mx-auto px-4">
          
          {/* Main Carousel with Liquid Glass Effect */}
          <div className="relative">
            
            {/* Liquid Glass Container */}
            <div className={`relative h-[400px] md:h-[500px] lg:h-[600px] rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-700 ease-out ${
              isTransitioning ? 'scale-98 opacity-90' : 'scale-100 opacity-100'
            }`}>
              
              {/* Glass morphism frame */}
              <div className="absolute inset-0 backdrop-blur-sm bg-gradient-to-br from-white/20 via-white/10 to-white/5 border border-white/30 rounded-2xl md:rounded-3xl shadow-2xl shadow-cyan-500/10"></div>
              
              {/* Inner glass container */}
              <div className="absolute inset-2 md:inset-4 rounded-xl md:rounded-2xl overflow-hidden">
                
                {/* Image with smooth transition */}
                <div className={`relative w-full h-full transition-all duration-800 ease-out ${
                  isTransitioning ? 'blur-sm scale-105 opacity-70' : 'blur-none scale-100 opacity-100'
                }`}>
                  <img 
                    src={imageError[currentSlide] ? currentSlideData.fallbackImage : currentSlideData.image}
                    alt={currentSlideData.title}
                    className="w-full h-full object-cover transition-all duration-1000 ease-out"
                    onError={() => handleImageError(currentSlide)}
                    onLoad={() => {/* Image loaded */}}
                  />
                  
                  {/* Liquid glass overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 animate-shimmer"></div>
                </div>

                {/* Content overlay with glass morphism */}
                <div className="absolute inset-0 flex items-end">                  <div className={`w-full backdrop-blur-xl bg-black/30 border-t border-white/20 p-4 md:p-8 lg:p-10 transition-all duration-800 ease-out ${
                    isTransitioning ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
                  }`}>
                    <div className="max-w-4xl">
                      <h3 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-2 md:mb-3 leading-tight">
                        {currentSlideData.title}
                      </h3>
                      <h4 className="text-lg md:text-2xl lg:text-3xl font-semibold text-cyan-300 mb-3 md:mb-4">
                        {currentSlideData.subtitle}
                      </h4>
                      <p className="text-gray-200 text-sm md:text-lg lg:text-xl leading-relaxed max-w-2xl">
                        {currentSlideData.description}
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Navigation with glass effect */}
              <button
                onClick={prevSlide}
                disabled={isTransitioning}
                className="absolute left-2 md:left-6 top-1/2 transform -translate-y-1/2 z-40 w-10 h-10 md:w-14 md:h-14 backdrop-blur-xl bg-white/20 border border-white/30 text-white rounded-xl md:rounded-2xl flex items-center justify-center hover:bg-white/30 transition-all duration-300 disabled:opacity-50"
              >
                <ChevronLeft className="w-4 h-4 md:w-6 md:h-6" />
              </button>

              <button
                onClick={nextSlide}
                disabled={isTransitioning}
                className="absolute right-2 md:right-6 top-1/2 transform -translate-y-1/2 z-40 w-10 h-10 md:w-14 md:h-14 backdrop-blur-xl bg-white/20 border border-white/30 text-white rounded-xl md:rounded-2xl flex items-center justify-center hover:bg-white/30 transition-all duration-300 disabled:opacity-50"
              >
                <ChevronRight className="w-4 h-4 md:w-6 md:h-6" />
              </button>

              {/* Slide Counter with glass effect */}
              <div className="absolute top-6 right-6 z-40">
                <div className="backdrop-blur-xl bg-black/30 border border-white/20 text-white px-4 py-2 rounded-xl text-sm font-semibold">
                  {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </div>
              </div>

            </div>

            {/* Advanced Slide Indicators */}
            <div className="flex justify-center mt-8">
              <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl px-6 py-3">
                <div className="flex space-x-3">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      disabled={isTransitioning}
                      className={`relative h-2 rounded-full transition-all duration-500 ease-out ${
                        index === currentSlide 
                          ? 'w-8 bg-gradient-to-r from-cyan-400 to-blue-500 shadow-lg shadow-cyan-500/50' 
                          : 'w-2 bg-white/40 hover:bg-white/60'
                      }`}
                    >
                      {index === currentSlide && (
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur-sm opacity-75"></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>
          
        </div>
      </div>
    </section>
  )
}

export default About