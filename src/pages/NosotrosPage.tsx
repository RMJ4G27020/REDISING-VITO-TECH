import React, { useState, useEffect } from 'react'
import { 
  Building2, 
  Target, 
  Users, 
  Award, 
  Star,
  Globe,
  Shield,
  Zap,
  Heart,
  TrendingUp,
  ChevronDown,
  ArrowRight,
  CheckCircle,
  Calendar,
  MapPin,
  Phone,
  Mail
} from 'lucide-react'

const NosotrosPage: React.FC = () => {
  const [countersVisible, setCountersVisible] = useState(false)

  // Sistema avanzado de Intersection Observer para animaciones profesionales
  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '-20px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id || 'hero'
            // Activar contadores cuando la sección hero es visible
          if (sectionId === 'hero' && !countersVisible) {
            setCountersVisible(true)
          }

          // Activar animaciones específicas por sección
          entry.target.classList.add('animate-in')
          
          // Animaciones específicas para elementos hijo
          const animatedElements = entry.target.querySelectorAll('.animate-on-scroll')
          animatedElements.forEach((element, index) => {
            setTimeout(() => {
              element.classList.add('animate-in')
            }, index * 100) // Delay escalonado
          })
        }
      })
    }, observerOptions)

    // Observar todas las secciones
    const sections = document.querySelectorAll('section[id]')
    sections.forEach((section) => {
      section.classList.add('animate-on-scroll')
      observer.observe(section)
    })

    // Observer específico para elementos con animaciones
    const elementObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement
          const animationType = element.dataset.animation
          
          if (animationType) {
            element.classList.add(animationType)
          }
        }
      })
    }, { threshold: 0.1 })

    // Observar elementos con data-animation
    const animatedElements = document.querySelectorAll('[data-animation]')
    animatedElements.forEach(element => elementObserver.observe(element))

    return () => {
      observer.disconnect()
      elementObserver.disconnect()
    }
  }, [countersVisible])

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
      }, 500)
    }
  }, [])
  // Animación de contadores profesional
  const AnimatedCounter: React.FC<{ value: number; suffix?: string; delay?: number }> = ({ 
    value, 
    suffix = '', 
    delay = 0 
  }) => {
    const [count, setCount] = useState(0)
    const [isAnimating, setIsAnimating] = useState(false)

    useEffect(() => {
      if (!countersVisible) return

      const startAnimation = () => {
        setIsAnimating(true)
        const duration = 2500 + (Math.random() * 500) // Variación natural
        const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)
        
        let startTime: number
        const animateCount = (timestamp: number) => {
          if (!startTime) startTime = timestamp
          const progress = Math.min((timestamp - startTime) / duration, 1)
          const easedProgress = easeOutCubic(progress)
          
          setCount(Math.floor(value * easedProgress))
          
          if (progress < 1) {
            requestAnimationFrame(animateCount)
          } else {
            setCount(value)
            setIsAnimating(false)
          }
        }
        
        requestAnimationFrame(animateCount)
      }

      const timer = setTimeout(startAnimation, delay)
      return () => clearTimeout(timer)
    }, [countersVisible, value, delay])

    return (
      <span className={`inline-block transition-all duration-300 ${
        isAnimating ? 'animate-counter-pulse' : ''
      }`}>
        {count.toLocaleString()}{suffix}
      </span>
    )
  }
  const historyMilestones = [
    {
      year: '2013',
      title: 'Fundación de VITO Technologies',
      description: 'Iniciamos operaciones con el objetivo de transformar empresas a través de la tecnología.'
    },
    {
      year: '2015',
      title: 'Expansión de Servicios',
      description: 'Ampliamos nuestro portafolio incluyendo soluciones de identificación automática y movilidad empresarial.'
    },
    {
      year: '2018',
      title: 'Alianzas Estratégicas',
      description: 'Establecimos partnerships con las principales marcas tecnológicas a nivel mundial.'
    },
    {
      year: '2020',
      title: 'Transformación Digital',
      description: 'Lideramos la adopción de soluciones digitales durante la pandemia.'
    },
    {
      year: '2023',
      title: 'Innovación Continua',
      description: 'Más de 500 empresas confían en nuestras soluciones tecnológicas.'
    }
  ]

  const values = [
    {
      icon: Shield,
      title: 'Confiabilidad',
      description: 'Ofrecemos soluciones robustas y confiables que nuestros clientes pueden depender.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Zap,
      title: 'Innovación',
      description: 'Mantenemos la vanguardia tecnológica para ofrecer las mejores soluciones del mercado.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Heart,
      title: 'Compromiso',
      description: 'Nos comprometemos con el éxito de nuestros clientes y su crecimiento empresarial.',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: TrendingUp,
      title: 'Excelencia',
      description: 'Buscamos la excelencia en cada proyecto y en cada interacción con nuestros clientes.',
      color: 'from-green-500 to-green-600'
    }
  ]

  const partners = [
    {
      name: 'Zebra Technologies',
      description: 'Líder mundial en soluciones de identificación automática',
      logo: '/assets/partners/zebra.png' // placeholder
    },
    {
      name: 'Honeywell',
      description: 'Tecnología industrial y soluciones de automatización',
      logo: '/assets/partners/honeywell.png' // placeholder
    },
    {
      name: 'Datalogic',
      description: 'Soluciones de captura de datos y automatización industrial',
      logo: '/assets/partners/datalogic.png' // placeholder
    },
    {
      name: 'Impinj',
      description: 'Plataforma de conectividad RFID líder en el mercado',
      logo: '/assets/partners/impinj.png' // placeholder
    }
  ]

  const successCases = [
    {
      company: 'Grupo Industrial Saltillo',
      industry: 'Manufactura Automotriz',
      challenge: 'Optimización de procesos de producción y trazabilidad',
      solution: 'Implementación de sistema RFID para seguimiento de componentes',
      results: ['40% reducción en tiempo de búsqueda', '25% mejora en eficiencia', '99.9% precisión en inventarios'],
      icon: Building2
    },
    {
      company: 'Liverpool',
      industry: 'Retail',
      challenge: 'Gestión de inventarios en múltiples sucursales',
      solution: 'Sistema integrado de códigos de barras y terminales móviles',
      results: ['60% reducción en tiempo de inventario', '35% mejora en precisión', '50% menos errores manuales'],
      icon: Users
    },
    {
      company: 'CEMEX',
      industry: 'Construcción',
      challenge: 'Control de activos y equipos en múltiples obras',
      solution: 'Plataforma de rastreo con tecnología GPS y RFID',
      results: ['30% reducción en pérdida de equipos', '45% mejora en utilización', '20% ahorro en costos operativos'],
      icon: Globe
    }
  ]
  return (
    <div className="min-h-screen bg-gray-50">      {/* Hero Section Mejorada */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">        {/* Background con gradiente animado profesional */}
        <div className="absolute inset-0 bg-gradient-to-br from-vito-blue via-blue-600 to-vito-dark-blue">
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
          
          {/* Partículas flotantes sutiles y profesionales */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white rounded-full mix-blend-overlay animate-floating-particles-subtle"></div>
            <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-white rounded-full mix-blend-overlay animate-particle-drift-subtle delay-500"></div>
            <div className="absolute bottom-1/4 left-1/2 w-32 h-32 bg-white rounded-full mix-blend-overlay animate-floating-particles-subtle delay-300"></div>
          </div>
        </div>

        {/* Contenido principal con animaciones profesionales */}
        <div className="relative z-10 container-custom max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Texto principal con animaciones escalonadas */}
            <div className="text-white space-y-8">
              <div className="space-y-6">                <div 
                  className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium animate-professional-fadeIn delay-100"
                  data-animation="animate-professional-scaleIn"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  El Carmen, Nuevo León
                </div>
                
                <h1 className="text-6xl lg:text-7xl font-black leading-tight animate-professional-slideInLeft delay-200">
                  <span className="block">Nosotros</span>
                  <span className="block text-3xl lg:text-4xl font-light text-blue-200 mt-2 animate-professional-fadeIn delay-400">
                    Transformando empresas con tecnología
                  </span>
                </h1>                <div className="text-xl leading-relaxed space-y-4 text-blue-100 animate-professional-fadeIn delay-500">
                  <p className="animate-on-scroll" data-animation="animate-professional-slideInLeft">
                    Somos una empresa dedicada a ofrecer <strong className="text-white">servicios y soluciones tecnológicas de calidad</strong> para la optimización de procesos en Automatización en la cadena de suministros, trazabilidad en producción de inventarios, desarrollo de software y gestión de información.
                  </p>                  <p className="animate-on-scroll" data-animation="animate-professional-slideInLeft delay-200">
                    Con <strong className="text-white">más de 10 años de experiencia</strong> en el mercado industrial, nuestra sede principal se encuentra en <strong className="text-white">El Carmen, Nuevo León, C.P 66583, Buena Vista</strong>, con cobertura en toda la región.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-professional-scaleIn delay-700">
                  <button className="group bg-white text-vito-blue px-8 py-4 rounded-xl font-semibold hover-professional-lift-subtle transition-all-smooth flex items-center justify-center">
                    Conoce Nuestros Servicios
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-vito-blue transition-all-smooth hover-professional-lift-subtle">
                    Ver Casos de Éxito
                  </button>
                </div>
              </div>
            </div>

            {/* Estadísticas mejoradas con animaciones profesionales */}
            <div className="grid grid-cols-2 gap-6 animate-professional-slideInRight delay-600">
              {[
                { value: 500, label: 'Clientes satisfechos', icon: Users, color: 'from-emerald-400 to-emerald-500' },
                { value: 250, label: 'Proyectos exitosos', icon: CheckCircle, color: 'from-blue-400 to-blue-500' },
                { value: 1500, label: 'Instalaciones', icon: Building2, color: 'from-purple-400 to-purple-500' },
                { value: 10, label: 'Años de experiencia', icon: Calendar, color: 'from-orange-400 to-orange-500' }
              ].map((stat, index) => (                <div 
                  key={index} 
                  className={`bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover-professional-lift-subtle transition-all-smooth animate-professional-scaleIn delay-${800 + (index * 100)}`}
                  data-animation="animate-professional-fadeIn"
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-black text-white mb-2">
                    <AnimatedCounter 
                      value={stat.value} 
                      suffix={stat.label.includes('Años') ? '+' : ''} 
                      delay={index * 200}
                    />
                  </div>
                  <div className="text-blue-200 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>          {/* Scroll indicator animado */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-8 h-8 text-white/70" />
          </div>
        </div>
      </section>      {/* Historia de VITO Technologies - Diseño Profesional y Sutil */}
      <section id="historia" className="py-24 bg-white relative overflow-hidden">
        {/* Background decorativo sutil */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-100/30 to-transparent"></div>
        
        <div className="relative container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 animate-on-scroll" data-animation="animate-professional-fadeIn">
            <div className="inline-flex items-center px-4 py-2 bg-vito-blue/10 rounded-full text-vito-blue font-medium mb-4 animate-professional-scaleIn">
              <Calendar className="w-4 h-4 mr-2" />
              Nuestra Trayectoria
            </div>
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Historia de <span className="text-vito-blue">VITO Technologies</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-professional-fadeIn delay-300">
              Una década de evolución constante, innovación tecnológica y crecimiento empresarial que nos ha posicionado como líderes del sector.
            </p>
          </div>

          <div className="relative max-w-6xl mx-auto">
            {/* Timeline moderna con animación sutil */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-vito-blue via-blue-400 to-purple-500 rounded-full animate-timeline-draw"></div>
            
            {historyMilestones.map((milestone, index) => (
              <div 
                key={index} 
                className={`relative flex items-center mb-16 group animate-on-scroll ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
                data-animation={`animate-timeline-card-reveal delay-${index * 100}`}
              >
                <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                  <div className={`bg-white rounded-3xl shadow-lg p-8 hover-professional-lift-subtle border border-gray-100 hover:border-blue-200 transition-all duration-300 ${
                    index % 2 === 0 ? 'lg:text-right' : ''
                  }`}>
                    <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold mb-4 animate-professional-scaleIn delay-${index * 150} ${
                      index % 4 === 0 ? 'bg-blue-100 text-blue-600' :
                      index % 4 === 1 ? 'bg-emerald-100 text-emerald-600' :
                      index % 4 === 2 ? 'bg-purple-100 text-purple-600' :
                      'bg-orange-100 text-orange-600'
                    }`}>
                      <Calendar className="w-4 h-4 mr-2" />
                      {milestone.year}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{milestone.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
                
                {/* Timeline dot sutil */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                  <div className={`w-6 h-6 rounded-full border-3 border-white shadow-md animate-timeline-dot-pop delay-${index * 200} ${
                    index % 4 === 0 ? 'bg-blue-500' :
                    index % 4 === 1 ? 'bg-emerald-500' :
                    index % 4 === 2 ? 'bg-purple-500' :
                    'bg-orange-500'
                  }`}>
                  </div>
                </div>
                
                <div className="w-full lg:w-5/12"></div>
              </div>
            ))}
          </div>
        </div>
      </section>      {/* Misión, Visión y Valores - Diseño Profesional Sutil */}
      <section id="mision-vision" className="py-24 relative overflow-hidden">
        {/* Background profesional sutil */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-vito-dark-blue to-black"></div>
        <div className="absolute inset-0 bg-gray-900/10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
        
        <div className="relative container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-20 animate-on-scroll" data-animation="animate-professional-fadeIn">
            <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-white font-medium mb-6 animate-professional-scaleIn">
              <Target className="w-5 h-5 mr-3" />
              Nuestros Fundamentos
            </div>
            <h2 className="text-5xl font-black text-white mb-6">
              Misión, Visión y <span className="text-blue-400">Valores</span>
            </h2>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto animate-professional-fadeIn delay-300">
              Los principios que guían cada decisión y nos impulsan hacia la excelencia tecnológica.
            </p>
          </div>

          {/* Misión y Visión con efectos sutiles */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            {/* Misión */}
            <div className="group relative animate-on-scroll" data-animation="animate-professional-slideInLeft">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl blur-xl opacity-10 group-hover:opacity-20 transition-opacity duration-500"></div>
              <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/20 hover:border-white/30 hover-professional-lift-subtle transition-all duration-300">
                <div className="flex items-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-500 rounded-2xl flex items-center justify-center mr-6">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-black text-white">Nuestra Misión</h3>
                </div>
                <p className="text-blue-100 leading-relaxed text-lg">
                  Transformar la operación de las empresas a través de <strong className="text-white">soluciones tecnológicas innovadoras</strong>, proporcionando herramientas de identificación automática, movilidad empresarial y tecnología industrial que optimicen sus procesos y potencien su crecimiento.
                </p>
              </div>
            </div>

            {/* Visión */}
            <div className="group relative animate-on-scroll" data-animation="animate-professional-slideInRight">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-purple-600 rounded-3xl blur-xl opacity-10 group-hover:opacity-20 transition-opacity duration-500"></div>
              <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-10 border border-white/20 hover:border-white/30 hover-professional-lift-subtle transition-all duration-300">
                <div className="flex items-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-purple-500 rounded-2xl flex items-center justify-center mr-6">
                    <Globe className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-black text-white">Nuestra Visión</h3>
                </div>
                <p className="text-purple-100 leading-relaxed text-lg">
                  Ser la empresa <strong className="text-white">líder en México</strong> en soluciones tecnológicas empresariales, reconocida por nuestra innovación, calidad de servicio y capacidad de transformar digitalmente a las organizaciones hacia un futuro más eficiente y competitivo.
                </p>
              </div>
            </div>
          </div>

          {/* Valores con diseño profesional sutil */}
          <div className="animate-on-scroll" data-animation="animate-professional-fadeIn delay-400">
            <h3 className="text-4xl font-black text-center text-white mb-16">
              Nuestros <span className="text-blue-400">Valores</span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon
                return (
                  <div 
                    key={index} 
                    className="group relative hover-professional-lift-subtle transition-all-smooth animate-on-scroll"
                    data-animation={`animate-professional-scaleIn delay-${index * 100}`}
                  >
                    <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 group-hover:border-white/30 transition-all duration-300 h-full">
                      <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="text-2xl font-bold text-white mb-4">{value.title}</h4>
                      <p className="text-gray-300 leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>{/* Alianzas Estratégicas - Diseño Moderno */}
      <section id="alianzas" className="py-24 bg-white relative overflow-hidden">
        {/* Background decorativo */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-blue-50 to-transparent"></div>
        
        <div className="relative container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full text-blue-600 font-medium mb-4">
              <Award className="w-4 h-4 mr-2" />
              Partners Tecnológicos
            </div>
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Alianzas <span className="text-vito-blue">Estratégicas</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Colaboramos con las marcas tecnológicas más reconocidas del mundo para ofrecer 
              las mejores soluciones a nuestros clientes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partners.map((partner, index) => (
              <div 
                key={index} 
                className="group bg-white rounded-3xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 text-center border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2"
              >
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-blue-100 group-hover:to-blue-200 transition-all duration-500">
                  <Award className="w-12 h-12 text-vito-blue group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-vito-blue transition-colors">{partner.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{partner.description}</p>
              </div>
            ))}
          </div>

          {/* Stats adicionales */}
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: '15+', label: 'Marcas Partner', icon: Award },
              { value: '99%', label: 'Productos Originales', icon: CheckCircle },
              { value: '24/7', label: 'Soporte Técnico', icon: Phone },
              { value: '500+', label: 'Certificaciones', icon: Star }
            ].map((stat, index) => (
              <div key={index} className="bg-blue-50 rounded-2xl p-6">
                <stat.icon className="w-8 h-8 text-vito-blue mx-auto mb-3" />
                <div className="text-3xl font-black text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Casos de Éxito - Diseño Premium */}
      <section id="casos-exito" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
        
        <div className="relative container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-emerald-100 rounded-full text-emerald-600 font-medium mb-4">
              <Star className="w-4 h-4 mr-2" />
              Resultados Comprobados
            </div>
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Casos de <span className="text-emerald-600">Éxito</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Historias reales de transformación digital que demuestran el impacto de nuestras soluciones 
              en empresas líderes de diferentes industrias.
            </p>
          </div>

          <div className="space-y-12">
            {successCases.map((case_item, index) => {
              const IconComponent = case_item.icon
              return (
                <div 
                  key={index} 
                  className="group bg-white rounded-3xl shadow-xl p-10 hover:shadow-2xl transition-all duration-700 border border-gray-100 hover:border-emerald-200 transform hover:scale-[1.02]"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-10">
                    {/* Información de la empresa */}
                    <div className="lg:w-1/3">
                      <div className="flex items-center mb-6">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mr-6 ${
                          index % 3 === 0 ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                          index % 3 === 1 ? 'bg-gradient-to-r from-emerald-500 to-emerald-600' :
                          'bg-gradient-to-r from-purple-500 to-purple-600'
                        } group-hover:scale-110 transition-transform duration-500`}>
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-black text-gray-900 group-hover:text-emerald-600 transition-colors">{case_item.company}</h3>
                          <p className={`font-semibold ${
                            index % 3 === 0 ? 'text-blue-600' :
                            index % 3 === 1 ? 'text-emerald-600' :
                            'text-purple-600'
                          }`}>{case_item.industry}</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Detalles del caso */}
                    <div className="lg:w-2/3">
                      <div className="grid md:grid-cols-3 gap-8">
                        <div className="space-y-3">
                          <h4 className="font-black text-gray-900 text-lg flex items-center">
                            <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                            Desafío
                          </h4>
                          <p className="text-gray-600 leading-relaxed">{case_item.challenge}</p>
                        </div>
                        <div className="space-y-3">
                          <h4 className="font-black text-gray-900 text-lg flex items-center">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                            Solución
                          </h4>
                          <p className="text-gray-600 leading-relaxed">{case_item.solution}</p>
                        </div>
                        <div className="space-y-3">
                          <h4 className="font-black text-gray-900 text-lg flex items-center">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                            Resultados
                          </h4>
                          <ul className="space-y-2">
                            {case_item.results.map((result, resultIndex) => (
                              <li key={resultIndex} className="flex items-start text-gray-600">
                                <CheckCircle className="w-5 h-5 text-emerald-500 mr-2 flex-shrink-0 mt-0.5" />
                                <span className="text-sm leading-relaxed">{result}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Call to Action Final */}
      <section className="py-24 bg-gradient-to-br from-vito-blue via-blue-600 to-vito-dark-blue text-white relative overflow-hidden">
        {/* Background efectos */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative container-custom max-w-7xl mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl font-black mb-8">
              ¿Listo para <span className="text-blue-300">Transformar</span> tu Empresa?
            </h2>
            <p className="text-2xl mb-12 text-blue-100 leading-relaxed">
              Únete a las más de <strong className="text-white">500 empresas</strong> que han confiado en VITO Technologies para su transformación digital.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="group bg-white text-vito-blue px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all duration-300 flex items-center justify-center shadow-xl hover:shadow-2xl transform hover:scale-105">
                <Phone className="w-6 h-6 mr-3" />
                Solicitar Consultoría
                <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-white text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white hover:text-vito-blue transition-all duration-300 flex items-center justify-center transform hover:scale-105">
                <Globe className="w-6 h-6 mr-3" />
                Ver Nuestros Productos
              </button>
            </div>

            {/* Información de contacto */}            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="flex items-center justify-center space-x-3">
                <Phone className="w-6 h-6 text-blue-300" />
                <span className="text-blue-100">+52 (811) 741-3496</span>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <Mail className="w-6 h-6 text-blue-300" />
                <span className="text-blue-100">contacto@vitotechnologies.com</span>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <MapPin className="w-6 h-6 text-blue-300" />
                <span className="text-blue-100">El Carmen, Nuevo León C.P 66583</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default NosotrosPage
