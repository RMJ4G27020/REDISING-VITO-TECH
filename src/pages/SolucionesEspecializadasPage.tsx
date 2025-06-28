import React, { useState } from 'react'
import { ArrowRight, Lightbulb, Database, Cloud, Shield, Smartphone, CheckCircle, Star, Users, Award, Clock, TrendingUp } from 'lucide-react'
import PageHero from '../components/PageHero'

const SolucionesEspecializadasPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('iot')

  const solutions = [
    {
      id: 'iot',
      title: 'Internet de las Cosas (IoT)',
      icon: Lightbulb,
      description: 'Conecta y automatiza tus procesos empresariales con soluciones IoT personalizadas.',
      features: [
        'Sensores inteligentes multifuncionales',
        'Plataformas de monitoreo en tiempo real',
        'Integración con sistemas existentes',
        'Análisis predictivo y alertas',
        'Edge computing y procesamiento local',
        'Conectividad segura y confiable'
      ],
      benefits: [
        'Optimización automática de procesos',
        'Reducción de costos operativos',
        'Mejora en la toma de decisiones',
        'Mantenimiento predictivo'
      ],
      image: '/assets/videos/01Redesyconectividad.png'
    },
    {
      id: 'bigdata',
      title: 'Big Data & Analytics',
      icon: Database,
      description: 'Transforma datos en insights accionables con nuestras soluciones de análisis avanzado.',
      features: [
        'Data lakes y warehouses modernos',
        'Machine learning e IA aplicada',
        'Visualización de datos interactiva',
        'Procesamiento en tiempo real',
        'ETL automatizado y pipelines',
        'Gobierno de datos empresarial'
      ],
      benefits: [
        'Decisiones basadas en datos',
        'Identificación de oportunidades',
        'Predicción de tendencias',
        'Optimización de recursos'
      ],
      image: '/assets/videos/01Redesyconectividad.png'
    },
    {
      id: 'cloud',
      title: 'Transformación Digital',
      icon: Cloud,
      description: 'Moderniza tu infraestructura y procesos con estrategias de transformación digital integral.',
      features: [
        'Migración a cloud híbrida',
        'Modernización de aplicaciones',
        'DevOps y automatización',
        'Arquitecturas de microservicios',
        'Contenedores y orquestación',
        'Estrategia multi-cloud'
      ],
      benefits: [
        'Escalabilidad automática',
        'Reducción de costos IT',
        'Agilidad empresarial',
        'Innovación acelerada'
      ],
      image: '/assets/videos/01Redesyconectividad.png'
    },
    {
      id: 'ciberseguridad',
      title: 'Ciberseguridad Avanzada',
      icon: Shield,
      description: 'Protege tu empresa con soluciones de seguridad de última generación.',
      features: [
        'Zero Trust Architecture',
        'SIEM y SOC como servicio',
        'Endpoint Detection & Response',
        'Análisis de vulnerabilidades',
        'Simulación de ataques',
        'Cumplimiento normativo'
      ],
      benefits: [
        'Protección integral 24/7',
        'Detección de amenazas avanzadas',
        'Respuesta automática',
        'Cumplimiento regulatorio'
      ],
      image: '/assets/videos/01Redesyconectividad.png'
    },
    {
      id: 'movilidad',
      title: 'Movilidad Empresarial',
      icon: Smartphone,
      description: 'Soluciones móviles que conectan a tu equipo desde cualquier lugar.',
      features: [
        'Aplicaciones móviles nativas',
        'MDM y gestión de dispositivos',
        'Plataformas de colaboración',
        'Seguridad móvil avanzada',
        'Integración con sistemas ERP',
        'Trabajo remoto optimizado'
      ],
      benefits: [
        'Productividad sin fronteras',
        'Colaboración en tiempo real',
        'Reducción de costos',
        'Flexibilidad laboral'
      ],
      image: '/assets/videos/01Redesyconectividad.png'
    }
  ]

  const currentSolution = solutions.find(s => s.id === activeTab) || solutions[0]

  const stats = [
    { number: '98%', label: 'Tasa de éxito', icon: Award },
    { number: '24/7', label: 'Soporte técnico', icon: Clock },
    { number: '500+', label: 'Proyectos entregados', icon: Users },
    { number: '15+', label: 'Años de experiencia', icon: TrendingUp }
  ]

  const industries = [
    {
      name: 'Manufactura',
      description: 'Automatización y optimización de procesos industriales',
      icon: '🏭'
    },
    {
      name: 'Servicios Financieros',
      description: 'Soluciones fintech y transformación bancaria',
      icon: '🏦'
    },
    {
      name: 'Salud',
      description: 'Tecnología médica y sistemas hospitalarios',
      icon: '🏥'
    },
    {
      name: 'Retail & E-commerce',
      description: 'Experiencias digitales y omnicanalidad',
      icon: '🛍️'
    },
    {
      name: 'Educación',
      description: 'Plataformas educativas y learning management',
      icon: '🎓'
    },
    {
      name: 'Gobierno',
      description: 'Modernización de servicios públicos',
      icon: '🏛️'
    }
  ]

  const testimonials = [
    {
      quote: "La implementación de IoT ha revolucionado nuestros procesos de manufactura. Hemos reducido costos en un 30% y aumentado la eficiencia operacional significativamente.",
      author: "María González",
      position: "CTO",
      company: "IndustriasTech S.A.",
      avatar: "/api/placeholder/60/60"
    },
    {
      quote: "Su expertise en Big Data nos permitió identificar oportunidades de negocio que no habíamos considerado. Los insights obtenidos han sido invaluables para nuestra estrategia.",
      author: "Carlos Rodríguez",
      position: "Director de Innovación",
      company: "RetailPlus Corp",
      avatar: "/api/placeholder/60/60"
    },
    {
      quote: "La transformación digital que lideraron cambió completamente nuestra forma de trabajar. Ahora somos más ágiles y competitivos en el mercado.",
      author: "Ana Martínez",
      position: "CEO",
      company: "FinanceForward",
      avatar: "/api/placeholder/60/60"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50">


      {/* Hero Section */}
      <PageHero
        title="Soluciones Especializadas"
        subtitle="Innovación tecnológica a medida de tu industria"
        description="Desarrollamos soluciones tecnológicas avanzadas y personalizadas que transforman tu negocio. Desde IoT hasta Big Data, creamos el futuro digital de tu empresa."
      />

      {/* Stats Section - Cyberpunk Dashboard */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/20 to-purple-900/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="grid grid-cols-12 h-full">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="border-r border-slate-700/50"></div>
              ))}
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-slate-800/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-slate-600">
              <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
              <span className="text-slate-300 text-sm font-medium">SYSTEM METRICS ONLINE</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-6 font-mono tracking-wider">
              &gt; PERFORMANCE.analytics()
            </h2>
            <div className="w-32 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-slate-800/60 backdrop-blur-sm border border-slate-600/50 rounded-xl p-6 hover:bg-slate-700/60 hover:border-cyan-500/50 transition-all duration-500 hover:transform hover:scale-105">
                  <div className="flex items-center justify-between mb-4">
                    <stat.icon className="h-6 w-6 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  </div>
                  <div className="text-3xl font-bold text-white mb-2 font-mono group-hover:text-cyan-400 transition-colors duration-300">{stat.number}</div>
                  <div className="text-slate-400 text-sm font-medium uppercase tracking-wider group-hover:text-slate-300 transition-colors duration-300">{stat.label}</div>
                  <div className="mt-3 h-1 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full w-3/4 animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Portfolio Section - Luxury Gallery */}
      <section className="py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50/30 via-white to-indigo-50/30"></div>
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(45deg, rgba(139, 92, 246, 0.1) 25%, transparent 25%), linear-gradient(-45deg, rgba(139, 92, 246, 0.1) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(139, 92, 246, 0.1) 75%), linear-gradient(-45deg, transparent 75%, rgba(139, 92, 246, 0.1) 75%)`,
            backgroundSize: '60px 60px',
            backgroundPosition: '0 0, 0 30px, 30px -30px, -30px 0px'
          }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block mb-6">
              <div className="relative">
                <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-700 rounded-full mx-auto shadow-lg">
                  <Lightbulb className="h-10 w-10 text-white animate-pulse" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-400 rounded-full animate-bounce"></div>
              </div>
            </div>
            <h2 className="text-6xl font-bold bg-gradient-to-r from-slate-800 via-purple-700 to-indigo-700 bg-clip-text text-transparent mb-8 tracking-tight">
              INNOVATION
              <br />
              <span className="text-4xl font-light">Portfolio</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Cada solución está meticulosamente diseñada para transformar industrias específicas 
              con tecnología de vanguardia y visión empresarial
            </p>
          </div>

          {/* Solution Navigation - Premium Pills */}
          <div className="flex flex-wrap justify-center mb-20 gap-3">
            {solutions.map((solution) => (
              <button
                key={solution.id}
                onClick={() => setActiveTab(solution.id)}
                className={`group px-8 py-4 rounded-full font-semibold transition-all duration-500 text-sm relative overflow-hidden ${
                  activeTab === solution.id
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-sm hover:shadow-md'
                }`}
              >
                <span className="relative z-10 flex items-center">
                  <solution.icon className="h-4 w-4 mr-2" />
                  {solution.title}
                </span>
                {activeTab === solution.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-indigo-400 opacity-20 animate-pulse"></div>
                )}
              </button>
            ))}
          </div>

          {/* Featured Solution Card - Premium Layout */}
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100/50 backdrop-blur-sm">
              <div className="grid lg:grid-cols-5 gap-0">
                {/* Visual Section */}
                <div className="lg:col-span-2 bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 p-16 flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-black/30"></div>
                  <div className="absolute inset-0 opacity-20">
                    <div className="w-full h-full bg-gradient-to-tr from-purple-400/30 to-indigo-400/30 rounded-full scale-150 blur-3xl"></div>
                  </div>
                  <div className="relative z-10 text-center">
                    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-10 mb-8 border border-white/20">
                      <currentSolution.icon className="h-20 w-20 text-white mx-auto animate-float" />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">{currentSolution.title}</h3>
                    <p className="text-purple-100 leading-relaxed">{currentSolution.description}</p>
                  </div>
                </div>

                {/* Content Section */}
                <div className="lg:col-span-3 p-16">
                  <div className="grid md:grid-cols-2 gap-12 h-full">
                    {/* Features */}
                    <div>
                      <h4 className="text-xl font-bold text-slate-800 mb-8 flex items-center">
                        <div className="w-1.5 h-8 bg-gradient-to-b from-purple-600 to-indigo-600 rounded-full mr-4"></div>
                        Características
                      </h4>
                      <div className="space-y-4">
                        {currentSolution.features.slice(0, 4).map((feature, index) => (
                          <div key={index} className="flex items-start group">
                            <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center mr-4 mt-0.5 group-hover:bg-emerald-200 transition-colors">
                              <CheckCircle className="h-3 w-3 text-emerald-600" />
                            </div>
                            <span className="text-slate-600 leading-relaxed group-hover:text-slate-800 transition-colors">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Benefits */}
                    <div>
                      <h4 className="text-xl font-bold text-slate-800 mb-8 flex items-center">
                        <div className="w-1.5 h-8 bg-gradient-to-b from-indigo-600 to-purple-600 rounded-full mr-4"></div>
                        Beneficios
                      </h4>
                      <div className="space-y-4">
                        {currentSolution.benefits.map((benefit, index) => (
                          <div key={index} className="flex items-start group">
                            <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center mr-4 mt-0.5 group-hover:bg-purple-200 transition-colors">
                              <Star className="h-3 w-3 text-purple-600" />
                            </div>
                            <span className="text-slate-600 leading-relaxed group-hover:text-slate-800 transition-colors">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* CTA Button */}
                  <div className="mt-12 pt-8 border-t border-gray-100">
                    <button className="group bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                      <span className="flex items-center">
                        Explorar Solución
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

      {/* Industries Section - Executive Timeline */}
      <section className="py-28 bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(99, 102, 241, 0.1) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)`,
          }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-200/50 rounded-full text-sm font-semibold mb-8">
              <Database className="h-5 w-5 mr-3 text-indigo-600" />
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                SECTORES DE IMPACTO
              </span>
            </div>
            <h2 className="text-5xl font-bold bg-gradient-to-r from-slate-800 via-indigo-700 to-slate-800 bg-clip-text text-transparent mb-8 tracking-tight">
              INDUSTRIAS
              <br />
              <span className="text-3xl font-light">que Transformamos</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Décadas de experiencia sectorial especializada, creando valor sostenible 
              en cada industria que atendemos
            </p>
          </div>

          <div className="relative max-w-6xl mx-auto">
            {/* Sophisticated Timeline */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-indigo-300 via-purple-400 to-indigo-500 hidden lg:block opacity-40"></div>
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 w-4 h-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full hidden lg:block shadow-lg"></div>
            <div className="absolute left-1/2 transform -translate-x-1/2 bottom-0 w-4 h-4 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full hidden lg:block shadow-lg"></div>
            
            <div className="space-y-16">
              {industries.map((industry, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex-col`}>
                  {/* Timeline Node */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white border-4 border-indigo-300 rounded-full shadow-lg z-10 hidden lg:flex items-center justify-center">
                    <div className="w-3 h-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full animate-pulse"></div>
                  </div>

                  {/* Content Card - Executive Style */}
                  <div className={`lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-16' : 'lg:pl-16'} w-full`}>
                    <div className="group relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-3xl transform rotate-1 group-hover:rotate-2 transition-transform duration-500"></div>
                      <div className="relative bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100/50 backdrop-blur-sm group-hover:border-indigo-200/50">
                        <div className="flex items-start mb-6">
                          <div className="text-4xl mr-6 p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl group-hover:scale-110 transition-transform duration-300 border border-indigo-100/50">
                            {industry.icon}
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-slate-800 group-hover:text-indigo-700 transition-colors duration-300 mb-3">
                              {industry.name}
                            </h3>
                            <p className="text-slate-600 leading-relaxed">{industry.description}</p>
                          </div>
                        </div>
                        
                        <div className="border-t border-gradient-to-r from-transparent via-gray-200 to-transparent pt-6 mt-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-indigo-600 font-semibold group-hover:text-indigo-700 transition-colors">
                              <span className="text-sm uppercase tracking-wider">Explorar casos</span>
                              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </div>
                            <div className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                              <span className="text-xs text-slate-500 font-medium">ACTIVO</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Visual Element - Floating Stats */}
                  <div className={`lg:w-5/12 ${index % 2 === 0 ? 'lg:pl-16' : 'lg:pr-16'} w-full mt-8 lg:mt-0`}>
                    <div className="flex items-center justify-center h-64 relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-100/30 to-purple-100/30 rounded-full opacity-60"></div>
                      <div className="relative z-10 text-center">
                        <div className="text-6xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                          {Math.floor(Math.random() * 50) + 20}+
                        </div>
                        <div className="text-slate-600 font-semibold uppercase tracking-wider text-sm">
                          Proyectos Exitosos
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section - Editorial Magazine Style */}
      <section className="py-28 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/5 via-transparent to-indigo-900/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-100 to-indigo-100 border border-purple-200/50 rounded-full text-sm font-semibold mb-8">
              <Users className="h-5 w-5 mr-3 text-purple-600" />
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                HISTORIAS DE ÉXITO
              </span>
            </div>
            <h2 className="text-5xl font-bold bg-gradient-to-r from-slate-800 via-purple-700 to-slate-800 bg-clip-text text-transparent mb-8 tracking-tight">
              TESTIMONIOS
              <br />
              <span className="text-3xl font-light">que Hablan por Sí Solos</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              Cada proyecto es una historia de transformación digital exitosa, 
              contada por nuestros clientes satisfechos
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="group relative">
                {/* Editorial Style Card */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-3xl transform rotate-1 group-hover:rotate-2 transition-transform duration-500 opacity-60"></div>
                <div className="relative bg-white rounded-3xl p-12 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100/50 backdrop-blur-sm">
                  {/* Quote Mark */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white text-2xl font-bold">"</span>
                  </div>
                  
                  {/* Quote Content */}
                  <div className="pt-6">
                    <blockquote className="text-slate-700 text-lg leading-relaxed mb-8 italic">
                      {testimonial.quote}
                    </blockquote>
                    
                    {/* Author Section */}
                    <div className="flex items-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center mr-4 border-2 border-purple-200/50">
                        <span className="text-purple-600 font-bold text-lg">
                          {testimonial.author.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="font-bold text-slate-800 text-lg">{testimonial.author}</div>
                        <div className="text-purple-600 font-semibold text-sm">{testimonial.position}</div>
                        <div className="text-slate-500 text-sm">{testimonial.company}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Futuristic Orb Design */}
      <section className="py-28 bg-gradient-to-br from-purple-700 via-indigo-700 to-purple-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/50 to-indigo-900/50"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-2xl animate-pulse"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-5xl font-bold text-white mb-8 tracking-tight">
            ¿Listo para la
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Transformación Digital?
            </span>
          </h2>
          <p className="text-xl text-purple-100 mb-12 leading-relaxed max-w-3xl mx-auto">
            Únete a las empresas líderes que ya están transformando sus industrias 
            con nuestras soluciones especializadas de última generación
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group bg-white text-purple-700 px-10 py-5 rounded-xl font-bold text-lg hover:bg-purple-50 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl">
              <span className="flex items-center">
                Iniciar Proyecto
                <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="group border-2 border-white/30 text-white px-10 py-5 rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
              <span className="flex items-center">
                Agendar Consulta
                <Clock className="h-5 w-5 ml-3 group-hover:rotate-12 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SolucionesEspecializadasPage
