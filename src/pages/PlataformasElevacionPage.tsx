import React, { useState, useEffect } from 'react'
import { ArrowUp, Zap, Shield, Wrench, Users, Award, Clock, TrendingUp, Layers, Cog, Building, Truck, ArrowRight, Star, CheckCircle, Phone, Mail } from 'lucide-react'
import PageHero from '../components/PageHero'

const PlataformasElevacionPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState('industrial')
  const [elevatorPosition, setElevatorPosition] = useState(0)
  const [currentFloor, setCurrentFloor] = useState(1)

  // Animación del elevador
  useEffect(() => {
    const interval = setInterval(() => {
      setElevatorPosition(prev => {
        const newPos = (prev + 1) % 4
        setCurrentFloor(newPos + 1)
        return newPos
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const platformTypes = [
    {
      id: 'industrial',
      title: 'Plataformas Industriales',
      icon: Building,
      subtitle: 'Máxima resistencia y durabilidad',
      description: 'Diseñadas para entornos industriales exigentes con capacidades de carga superiores.',
      capacity: '500-5000 kg',
      height: 'Hasta 20m',
      features: [
        'Estructura reforzada en acero',
        'Sistemas hidráulicos de alta presión',
        'Controles industriales avanzados',
        'Certificaciones de seguridad internacionales',
        'Mantenimiento predictivo',
        'Resistencia a ambientes adversos'
      ],
      applications: [
        'Almacenes y centros logísticos',
        'Plantas manufactureras',
        'Instalaciones petroquímicas',
        'Centros de distribución'
      ],
      color: 'from-orange-500 to-red-600',
      bgPattern: 'industrial'
    },
    {
      id: 'comercial',
      title: 'Plataformas Comerciales',
      icon: Users,
      subtitle: 'Elegancia y funcionalidad',
      description: 'Soluciones estéticas y funcionales para espacios comerciales y corporativos.',
      capacity: '300-2000 kg',
      height: 'Hasta 15m',
      features: [
        'Diseño arquitectónico personalizable',
        'Acabados premium disponibles',
        'Operación silenciosa',
        'Integración con sistemas de edificio',
        'Eficiencia energética',
        'Interfaz de usuario intuitiva'
      ],
      applications: [
        'Oficinas corporativas',
        'Centros comerciales',
        'Hoteles y restaurantes',
        'Instituciones educativas'
      ],
      color: 'from-blue-500 to-indigo-600',
      bgPattern: 'commercial'
    },
    {
      id: 'construccion',
      title: 'Plataformas de Construcción',
      icon: Truck,
      subtitle: 'Movilidad y versatilidad',
      description: 'Equipos móviles y temporales para proyectos de construcción y mantenimiento.',
      capacity: '200-1500 kg',
      height: 'Hasta 25m',
      features: [
        'Montaje rápido y desmontaje',
        'Portabilidad mejorada',
        'Sistemas de seguridad múltiples',
        'Adaptabilidad a terrenos irregulares',
        'Autonomía energética',
        'Controles remotos inalámbricos'
      ],
      applications: [
        'Construcción de edificios',
        'Mantenimiento industrial',
        'Trabajos en altura',
        'Instalaciones temporales'
      ],
      color: 'from-emerald-500 to-teal-600',
      bgPattern: 'construction'
    }
  ]

  const currentPlatform = platformTypes.find(p => p.id === activeSection) || platformTypes[0]

  const stats = [
    { number: '500+', label: 'Plataformas Instaladas', icon: Building },
    { number: '99.8%', label: 'Disponibilidad Operativa', icon: Award },
    { number: '24/7', label: 'Soporte Técnico', icon: Clock },
    { number: '25+', label: 'Años de Experiencia', icon: TrendingUp }
  ]

  const floors = [
    { level: 4, name: 'Azotea', color: 'bg-sky-400' },
    { level: 3, name: 'Piso 3', color: 'bg-indigo-400' },
    { level: 2, name: 'Piso 2', color: 'bg-purple-400' },
    { level: 1, name: 'Planta Baja', color: 'bg-emerald-400' }
  ]

  const services = [
    {
      icon: Cog,
      title: 'Instalación Profesional',
      description: 'Montaje e instalación por técnicos certificados',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Wrench,
      title: 'Mantenimiento Integral',
      description: 'Programas de mantenimiento preventivo y correctivo',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: Shield,
      title: 'Certificación de Seguridad',
      description: 'Inspecciones y certificaciones según normativas',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Zap,
      title: 'Modernización',
      description: 'Actualización de sistemas existentes',
      color: 'from-purple-500 to-purple-600'
    }
  ]

  const testimonials = [
    {
      quote: "Las plataformas industriales han transformado completamente nuestras operaciones de almacén. La eficiencia aumentó un 40%.",
      author: "Roberto García",
      position: "Gerente de Operaciones",
      company: "LogiCorp Industries",
      rating: 5
    },
    {
      quote: "El diseño elegante de las plataformas comerciales se integró perfectamente con la arquitectura de nuestro edificio corporativo.",
      author: "Ana Mendoza",
      position: "Directora de Facilities",
      company: "TechTower S.A.",
      rating: 5
    },
    {
      quote: "Las plataformas de construcción móviles nos permitieron completar el proyecto en tiempo récord con máxima seguridad.",
      author: "Carlos Ruiz",
      position: "Jefe de Proyecto",
      company: "ConstructoMax",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-yellow-50">
      {/* Hero Section */}
      <PageHero
        title="Plataformas de Elevación"
        subtitle="Innovación vertical que eleva tu productividad"
        description="Soluciones avanzadas de elevación diseñadas para maximizar la eficiencia operacional en cualquier entorno. Desde plataformas industriales hasta sistemas comerciales especializados."
      />

      {/* Interactive Elevator Demo Section */}
      <section className="py-20 bg-gradient-to-r from-slate-800 via-gray-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-900/20 to-yellow-900/20"></div>
        
        {/* Animated Building */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-slate-700/80 backdrop-blur-sm px-6 py-3 rounded-full mb-6 border border-orange-500/30">
              <Layers className="h-5 w-5 mr-3 text-orange-400" />
              <span className="text-orange-300 text-sm font-medium uppercase tracking-wider">
                Sistema en Operación
              </span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-6">
              Tecnología de Elevación Inteligente
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Observa cómo nuestras plataformas optimizan el flujo vertical en tiempo real
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Interactive Building Visualization */}
            <div className="lg:w-1/2">
              <div className="relative bg-slate-700/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-600/50">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Simulación en Vivo</h3>
                  <p className="text-slate-300">Piso actual: <span className="text-orange-400 font-bold">{currentFloor}</span></p>
                </div>
                
                <div className="relative h-96 bg-slate-800/50 rounded-2xl border border-slate-600/30 overflow-hidden">
                  {/* Building Floors */}
                  {floors.map((floor, index) => (
                    <div
                      key={floor.level}
                      className={`absolute left-0 right-0 h-24 border-b border-slate-600/50 flex items-center justify-between px-6 transition-all duration-300 ${
                        currentFloor === floor.level ? 'bg-orange-500/20' : 'bg-slate-700/30'
                      }`}
                      style={{ bottom: `${index * 96}px` }}
                    >
                      <span className="text-white font-semibold">{floor.name}</span>
                      <div className={`w-3 h-3 rounded-full ${floor.color} ${
                        currentFloor === floor.level ? 'animate-pulse' : ''
                      }`}></div>
                    </div>
                  ))}
                  
                  {/* Elevator Car */}
                  <div
                    className="absolute right-4 w-16 h-20 bg-gradient-to-b from-orange-400 to-orange-600 rounded-lg shadow-lg transition-all duration-1000 ease-in-out flex items-center justify-center"
                    style={{
                      bottom: `${elevatorPosition * 96 + 8}px`,
                      transform: elevatorPosition > 0 ? 'translateY(-4px)' : 'translateY(0)'
                    }}
                  >
                    <ArrowUp className="h-6 w-6 text-white animate-bounce" />
                  </div>
                  
                  {/* Elevator Shaft */}
                  <div className="absolute right-2 top-0 bottom-0 w-20 bg-slate-600/30 rounded-lg border border-slate-500/50"></div>
                </div>
              </div>
            </div>

            {/* Statistics Dashboard */}
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="bg-slate-700/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-600/50 hover:border-orange-500/50 transition-all duration-300 group">
                    <div className="flex items-center justify-between mb-4">
                      <stat.icon className="h-8 w-8 text-orange-400 group-hover:text-orange-300 transition-colors" />
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                    </div>
                    <div className="text-3xl font-bold text-white mb-2 group-hover:text-orange-300 transition-colors">
                      {stat.number}
                    </div>
                    <div className="text-slate-400 text-sm font-medium uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Types Section - Creative Cards */}
      <section className="py-28 bg-gradient-to-br from-white via-orange-50 to-yellow-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-100 to-yellow-100 border border-orange-200/50 rounded-full text-sm font-semibold mb-8">
              <Building className="h-5 w-5 mr-3 text-orange-600" />
              <span className="bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">
                TIPOS DE PLATAFORMAS
              </span>
            </div>
            <h2 className="text-5xl font-bold bg-gradient-to-r from-slate-800 via-orange-700 to-yellow-700 bg-clip-text text-transparent mb-8 tracking-tight">
              SOLUCIONES
              <br />
              <span className="text-3xl font-light">Para Cada Necesidad</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Desde aplicaciones industriales pesadas hasta elegantes soluciones comerciales,
              tenemos la plataforma perfecta para tu proyecto
            </p>
          </div>

          {/* Platform Type Selector */}
          <div className="flex flex-wrap justify-center mb-16 gap-4">
            {platformTypes.map((platform) => (
              <button
                key={platform.id}
                onClick={() => setActiveSection(platform.id)}
                className={`group px-8 py-4 rounded-2xl font-semibold transition-all duration-500 relative overflow-hidden ${
                  activeSection === platform.id
                    ? `bg-gradient-to-r ${platform.color} text-white shadow-lg scale-105`
                    : 'bg-white text-slate-700 hover:bg-slate-50 border-2 border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                <span className="relative z-10 flex items-center">
                  <platform.icon className="h-5 w-5 mr-3" />
                  {platform.title}
                </span>
                {activeSection === platform.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-30"></div>
                )}
              </button>
            ))}
          </div>

          {/* Active Platform Details */}
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200/50">
              <div className="grid lg:grid-cols-3 gap-0">
                {/* Visual Section */}
                <div className={`lg:col-span-1 bg-gradient-to-br ${currentPlatform.color} p-12 flex items-center justify-center relative`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-black/20"></div>
                  <div className="relative z-10 text-center text-white">
                    <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 mb-6 border border-white/30">
                      <currentPlatform.icon className="h-16 w-16 mx-auto animate-float" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{currentPlatform.title}</h3>
                    <p className="text-lg opacity-90 mb-6">{currentPlatform.subtitle}</p>
                    
                    <div className="space-y-3">
                      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                        <div className="text-sm opacity-75">Capacidad</div>
                        <div className="text-lg font-bold">{currentPlatform.capacity}</div>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                        <div className="text-sm opacity-75">Altura Máxima</div>
                        <div className="text-lg font-bold">{currentPlatform.height}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="lg:col-span-2 p-12">
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-slate-800 mb-4">{currentPlatform.title}</h4>
                    <p className="text-slate-600 text-lg leading-relaxed mb-8">
                      {currentPlatform.description}
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Features */}
                    <div>
                      <h5 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
                        <div className={`w-2 h-8 bg-gradient-to-b ${currentPlatform.color} rounded-full mr-3`}></div>
                        Características Técnicas
                      </h5>
                      <div className="space-y-3">
                        {currentPlatform.features.map((feature, index) => (
                          <div key={index} className="flex items-start group">
                            <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mr-3 mt-0.5 group-hover:bg-emerald-200 transition-colors">
                              <CheckCircle className="h-3 w-3 text-emerald-600" />
                            </div>
                            <span className="text-slate-600 group-hover:text-slate-800 transition-colors">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Applications */}
                    <div>
                      <h5 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
                        <div className={`w-2 h-8 bg-gradient-to-b ${currentPlatform.color} rounded-full mr-3`}></div>
                        Aplicaciones Principales
                      </h5>
                      <div className="space-y-3">
                        {currentPlatform.applications.map((application, index) => (
                          <div key={index} className="flex items-start group">
                            <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center mr-3 mt-0.5 group-hover:bg-orange-200 transition-colors">
                              <Star className="h-3 w-3 text-orange-600" />
                            </div>
                            <span className="text-slate-600 group-hover:text-slate-800 transition-colors">
                              {application}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="mt-10 pt-6 border-t border-slate-200">
                    <button className={`group bg-gradient-to-r ${currentPlatform.color} text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105`}>
                      <span className="flex items-center">
                        Solicitar Cotización
                        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Hexagonal Grid */}
      <section className="py-20 bg-gradient-to-br from-slate-100 via-orange-50 to-yellow-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-orange-700 bg-clip-text text-transparent mb-6">
              Servicios Especializados
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Soporte integral desde la instalación hasta el mantenimiento avanzado
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200/50 hover:border-orange-300/50 group-hover:transform group-hover:scale-105">
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-orange-700 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section - Carousel Style */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-900/5 via-transparent to-yellow-900/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-100 to-yellow-100 border border-orange-200/50 rounded-full text-sm font-semibold mb-8">
              <Users className="h-5 w-5 mr-3 text-orange-600" />
              <span className="bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent">
                CASOS DE ÉXITO
              </span>
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-orange-700 bg-clip-text text-transparent mb-6">
              Testimonios de Clientes Satisfechos
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Historias reales de transformación y mejora operacional
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl transform rotate-2 group-hover:rotate-3 transition-transform duration-500 opacity-60"></div>
                <div className="relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-200/50">
                  {/* Rating Stars */}
                  <div className="flex items-center mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  {/* Quote */}
                  <blockquote className="text-slate-700 text-lg leading-relaxed mb-6 italic">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  {/* Author */}
                  <div className="border-t border-slate-200 pt-6">
                    <div className="font-bold text-slate-800 text-lg">{testimonial.author}</div>
                    <div className="text-orange-600 font-semibold text-sm">{testimonial.position}</div>
                    <div className="text-slate-500 text-sm">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section - Under Construction Theme */}
      <section className="py-24 bg-gradient-to-br from-orange-600 via-yellow-600 to-orange-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-800/30 to-yellow-800/30"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="grid grid-cols-8 h-full">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="border-r border-white/20 h-full relative">
                  <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white/30 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}></div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-sm font-semibold mb-8">
            <Cog className="h-5 w-5 mr-3 text-white animate-spin" />
            <span className="text-white uppercase tracking-wider">
              Proyecto en Desarrollo
            </span>
          </div>
          
          <h2 className="text-5xl font-bold text-white mb-8 tracking-tight">
            ¿Necesitas una
            <br />
            <span className="bg-gradient-to-r from-yellow-200 to-white bg-clip-text text-transparent">
              Plataforma de Elevación?
            </span>
          </h2>
          
          <p className="text-xl text-orange-100 mb-12 leading-relaxed max-w-3xl mx-auto">
            Estamos desarrollando soluciones innovadoras. Contacta con nosotros para 
            información sobre nuestros proyectos actuales y futuros lanzamientos.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group bg-white text-orange-600 px-10 py-5 rounded-xl font-bold text-lg hover:bg-orange-50 transition-all duration-300 hover:scale-105 shadow-xl">
              <span className="flex items-center">
                <Phone className="h-5 w-5 mr-3" />
                Contactar Ventas
                <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="group border-2 border-white/40 text-white px-10 py-5 rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
              <span className="flex items-center">
                <Mail className="h-5 w-5 mr-3" />
                Solicitar Info
              </span>
            </button>
          </div>
          
          <div className="mt-12 text-orange-100/80 text-sm">
            <p>📍 Próximamente disponible en toda la región</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PlataformasElevacionPage
