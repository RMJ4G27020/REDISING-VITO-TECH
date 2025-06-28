import React, { useState, useEffect } from 'react'
import { Trophy, Target, TrendingUp, Users, Building, Zap, ArrowRight, BarChart3, Calendar, Clock, Star, Award, Briefcase, Globe } from 'lucide-react'
import PageHero from '../components/PageHero'

const CasosExitoPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('todos')
  const [isLoading, setIsLoading] = useState(true)

  // Simulación de carga
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2200)
    return () => clearTimeout(timer)
  }, [])

  const industryFilters = [
    { id: 'todos', label: 'Todos los Sectores', icon: Globe, count: 12 },
    { id: 'manufactura', label: 'Manufactura', icon: Building, count: 4 },
    { id: 'servicios', label: 'Servicios Financieros', icon: Briefcase, count: 3 },
    { id: 'retail', label: 'Retail', icon: Users, count: 2 },
    { id: 'salud', label: 'Salud', icon: Target, count: 2 },
    { id: 'gobierno', label: 'Gobierno', icon: Award, count: 1 }
  ]

  const successCases = [
    {
      id: 1,
      title: 'Transformación Digital Completa en Grupo Industrial APEX',
      client: 'Grupo Industrial APEX',
      industry: 'manufactura',
      challenge: 'Modernización de procesos legacy y optimización de la cadena de suministro',
      solution: 'Implementación de ERP integrado, IoT para monitoreo de maquinaria y dashboard analytics en tiempo real',
      results: {
        efficiency: '+45%',
        costs: '-30%',
        downtime: '-60%',
        revenue: '+$2.3M'
      },
      duration: '8 meses',
      teamSize: '12 especialistas',
      technologies: ['SAP S/4HANA', 'IoT Sensors', 'Power BI', 'Azure Cloud'],
      testimonial: 'VITO Technologies transformó completamente nuestra operación. La integración fue perfecta y los resultados superaron nuestras expectativas.',
      clientRole: 'Director de Operaciones',
      clientName: 'Carlos Mendoza',
      featured: true,
      image: '/assets/videos/01Redesyconectividad.png',
      status: 'completed',
      startDate: '2024-08-01',
      endDate: '2025-04-01'
    },
    {
      id: 2,
      title: 'Migración a Cloud y Modernización de Infraestructura Bancaria',
      client: 'Banco Nacional del Progreso',
      industry: 'servicios',
      challenge: 'Infraestructura obsoleta, problemas de escalabilidad y compliance regulatorio',
      solution: 'Migración completa a AWS, implementación de microservicios y fortalecimiento de ciberseguridad',
      results: {
        performance: '+70%',
        security: '+95%',
        compliance: '100%',
        costs: '-25%'
      },
      duration: '12 meses',
      teamSize: '15 especialistas',
      technologies: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'Jenkins'],
      testimonial: 'La migración fue impecable. Ahora tenemos una infraestructura moderna, segura y altamente escalable.',
      clientRole: 'CTO',
      clientName: 'Ana Patricia Ruiz',
      featured: true,
      image: '/assets/videos/01Redesyconectividad.png',
      status: 'completed',
      startDate: '2024-06-01',
      endDate: '2025-06-01'
    },
    {
      id: 3,
      title: 'Plataforma E-commerce Omnicanal para Retail Premium',
      client: 'Fashion Forward S.A.',
      industry: 'retail',
      challenge: 'Unificación de canales de venta online y offline, gestión de inventario en tiempo real',
      solution: 'Desarrollo de plataforma e-commerce custom con integración POS y sistema de inventario unificado',
      results: {
        sales: '+85%',
        inventory: '+40%',
        customer: '+65%',
        conversion: '+55%'
      },
      duration: '6 meses',
      teamSize: '10 desarrolladores',
      technologies: ['React', 'Node.js', 'MongoDB', 'Shopify Plus', 'Stripe'],
      testimonial: 'Nuestra presencia digital se transformó completamente. Las ventas online crecieron exponencialmente.',
      clientRole: 'Gerente General',
      clientName: 'Roberto Silva',
      featured: false,
      image: '/assets/videos/01Redesyconectividad.png',
      status: 'completed',
      startDate: '2024-10-01',
      endDate: '2025-04-01'
    },
    {
      id: 4,
      title: 'Sistema de Gestión Hospitalaria Integral',
      client: 'Hospital San Rafael',
      industry: 'salud',
      challenge: 'Digitalización de historias clínicas, optimización de citas y gestión de recursos médicos',
      solution: 'HIS (Hospital Information System) personalizado con módulos de gestión clínica y administrativa',
      results: {
        efficiency: '+60%',
        waiting: '-50%',
        errors: '-80%',
        satisfaction: '+75%'
      },
      duration: '10 meses',
      teamSize: '8 especialistas',
      technologies: ['Java Spring', 'PostgreSQL', 'Angular', 'HL7 FHIR'],
      testimonial: 'El sistema revolucionó nuestra atención médica. Ahora todo es más eficiente y seguro.',
      clientRole: 'Director Médico',
      clientName: 'Dr. María González',
      featured: false,
      image: '/assets/videos/01Redesyconectividad.png',
      status: 'completed',
      startDate: '2024-07-01',
      endDate: '2025-05-01'
    },
    {
      id: 5,
      title: 'Automatización de Procesos en Planta de Producción',
      client: 'Alimentos del Valle',
      industry: 'manufactura',
      challenge: 'Procesos manuales ineficientes, control de calidad inconsistente, desperdicio de materiales',
      solution: 'Implementación de sistemas MES, automatización con PLCs y visión artificial para control de calidad',
      results: {
        productivity: '+55%',
        waste: '-40%',
        quality: '+90%',
        savings: '$1.8M'
      },
      duration: '9 meses',
      teamSize: '14 ingenieros',
      technologies: ['Siemens TIA Portal', 'SCADA', 'Computer Vision', 'OPC UA'],
      testimonial: 'La automatización transformó nuestra planta. Ahora somos líderes en eficiencia del sector.',
      clientRole: 'Gerente de Producción',
      clientName: 'Ing. Luis Herrera',
      featured: false,
      image: '/assets/videos/01Redesyconectividad.png',
      status: 'completed',
      startDate: '2024-05-01',
      endDate: '2025-02-01'
    },
    {
      id: 6,
      title: 'Modernización de Servicios Ciudadanos Digitales',
      client: 'Municipalidad Central',
      industry: 'gobierno',
      challenge: 'Trámites burocráticos lentos, falta de transparencia, servicios presenciales únicamente',
      solution: 'Portal ciudadano digital, sistema de gestión documental y firma electrónica',
      results: {
        digitalization: '95%',
        time: '-70%',
        satisfaction: '+80%',
        transparency: '+100%'
      },
      duration: '7 meses',
      teamSize: '9 especialistas',
      technologies: ['Vue.js', 'Laravel', 'MySQL', 'Digital Signature', 'Blockchain'],
      testimonial: 'Los ciudadanos ahora pueden realizar todos sus trámites en línea de forma rápida y transparente.',
      clientRole: 'Secretario de Modernización',
      clientName: 'Lic. Carmen Morales',
      featured: false,
      image: '/assets/videos/01Redesyconectividad.png',
      status: 'completed',
      startDate: '2024-09-01',
      endDate: '2025-04-01'
    }
  ]

  const impactStats = [
    {
      metric: '+127%',
      label: 'Incremento Promedio en Eficiencia',
      icon: TrendingUp,
      color: 'text-emerald-600'
    },
    {
      metric: '$18.5M',
      label: 'Ahorros Generados para Clientes',
      icon: BarChart3,
      color: 'text-blue-600'
    },
    {
      metric: '98%',
      label: 'Tasa de Satisfacción del Cliente',
      icon: Star,
      color: 'text-yellow-600'
    },
    {
      metric: '156',
      label: 'Proyectos Exitosos Completados',
      icon: Trophy,
      color: 'text-purple-600'
    }
  ]

  const filteredCases = successCases.filter(caseItem => 
    activeFilter === 'todos' || caseItem.industry === activeFilter
  )

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-emerald-200 rounded-full animate-spin border-t-emerald-600 mx-auto mb-8"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-transparent rounded-full animate-ping border-t-blue-400 mx-auto mt-2 ml-2"></div>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Cargando Casos de Éxito</h2>
          <p className="text-slate-600">Preparando historias de transformación empresarial...</p>
          <div className="mt-6 flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-blue-50">
      {/* Hero Section */}
      <PageHero
        title="Casos de Éxito"
        subtitle="Historias reales de transformación empresarial"
        description="Descubre cómo hemos ayudado a empresas líderes a superar sus desafíos tecnológicos más complejos, generando resultados medibles y transformaciones duraderas."
      />

      {/* Development Banner */}
      <section className="py-6 development-banner bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30">
              <Trophy className="h-5 w-5 text-white mr-3 animate-pulse" />
              <span className="text-white font-semibold text-lg">CASOS DE ÉXITO EN DESARROLLO</span>
              <div className="ml-3 flex space-x-1">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
            <p className="text-white/90 mt-4 text-lg">
              Portafolio interactivo y testimonios en video próximamente
            </p>
          </div>
        </div>
      </section>

      {/* Impact Stats Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-emerald-700 to-blue-700 bg-clip-text text-transparent mb-6">
              Impacto Demostrado
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Resultados cuantificables que hablan por sí solos
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <div key={index} className="success-stats-card text-center group animate-content-reveal" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100/50 backdrop-blur-sm group-hover:border-emerald-200/50">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-emerald-100 to-blue-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                  <div className="text-4xl font-bold text-slate-800 mb-3 group-hover:text-emerald-700 transition-colors animate-stats-counter">
                    {stat.metric}
                  </div>
                  <div className="text-slate-600 font-medium leading-tight">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white/60 backdrop-blur-sm sticky top-0 z-40 border-b border-emerald-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {industryFilters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`group px-6 py-3 rounded-full font-semibold transition-all duration-500 text-sm relative overflow-hidden ${
                  activeFilter === filter.id
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-sm hover:shadow-md'
                }`}
              >
                <span className="relative z-10 flex items-center">
                  <filter.icon className="h-4 w-4 mr-2" />
                  {filter.label}
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                    activeFilter === filter.id ? 'bg-white/20' : 'bg-gray-100'
                  }`}>
                    {filter.count}
                  </span>
                </span>
                {activeFilter === filter.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 opacity-20 animate-pulse"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cases Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-emerald-700 to-blue-700 bg-clip-text text-transparent mb-6">
              Casos Destacados
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Transformaciones empresariales que marcaron la diferencia
            </p>
          </div>

          <div className="space-y-12">
            {filteredCases.filter(caseItem => caseItem.featured).map((caseItem, index) => (
              <div key={caseItem.id} className="success-case-card group relative animate-content-reveal" style={{ animationDelay: `${index * 0.3}s` }}>
                <div className="bg-white rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden border border-gray-100/50 backdrop-blur-sm">
                  <div className="grid lg:grid-cols-5 gap-0">
                    {/* Visual Section */}
                    <div className="lg:col-span-2 bg-gradient-to-br from-emerald-600 via-teal-600 to-blue-600 p-12 flex flex-col justify-center relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-black/30"></div>
                      <div className="absolute top-4 left-4">
                        <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                          DESTACADO
                        </span>
                      </div>
                      <div className="relative z-10">
                        <div className="text-white/80 text-sm font-semibold mb-2 uppercase tracking-wider">
                          {caseItem.industry.replace('manufactura', 'Manufactura').replace('servicios', 'Servicios Financieros').replace('retail', 'Retail').replace('salud', 'Salud').replace('gobierno', 'Gobierno')}
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-6 leading-tight">
                          {caseItem.client}
                        </h3>
                        <div className="space-y-4 mb-8">
                          <div className="flex items-center text-white/90">
                            <Calendar className="h-5 w-5 mr-3" />
                            <span className="text-sm">{caseItem.duration}</span>
                          </div>
                          <div className="flex items-center text-white/90">
                            <Users className="h-5 w-5 mr-3" />
                            <span className="text-sm">{caseItem.teamSize}</span>
                          </div>
                        </div>
                        
                        {/* Results Grid */}
                        <div className="grid grid-cols-2 gap-4">
                          {Object.entries(caseItem.results).map(([key, value], resultIndex) => (
                            <div key={resultIndex} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                              <div className="text-2xl font-bold text-white mb-1">{value}</div>
                              <div className="text-white/80 text-xs uppercase tracking-wider">
                                {key === 'efficiency' ? 'Eficiencia' :
                                 key === 'costs' ? 'Reducción Costos' :
                                 key === 'downtime' ? 'Tiempo Inactivo' :
                                 key === 'revenue' ? 'Ingresos Adicionales' :
                                 key === 'performance' ? 'Rendimiento' :
                                 key === 'security' ? 'Seguridad' :
                                 key === 'compliance' ? 'Cumplimiento' :
                                 key}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="lg:col-span-3 p-12">
                      <h4 className="text-2xl font-bold text-slate-800 mb-6 group-hover:text-emerald-700 transition-colors">
                        {caseItem.title}
                      </h4>

                      {/* Challenge & Solution */}
                      <div className="space-y-6 mb-8">
                        <div>
                          <h5 className="text-lg font-bold text-slate-700 mb-3 flex items-center">
                            <Target className="h-5 w-5 mr-2 text-red-500" />
                            Desafío
                          </h5>
                          <p className="text-slate-600 leading-relaxed">{caseItem.challenge}</p>
                        </div>
                        <div>
                          <h5 className="text-lg font-bold text-slate-700 mb-3 flex items-center">
                            <Zap className="h-5 w-5 mr-2 text-emerald-500" />
                            Solución
                          </h5>
                          <p className="text-slate-600 leading-relaxed">{caseItem.solution}</p>
                        </div>
                      </div>

                      {/* Technologies */}
                      <div className="mb-8">
                        <h5 className="text-lg font-bold text-slate-700 mb-4">Tecnologías Implementadas</h5>
                        <div className="flex flex-wrap gap-2">
                          {caseItem.technologies.map((tech, techIndex) => (
                            <span key={techIndex} className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Testimonial */}
                      <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100 mb-6">
                        <div className="flex items-start mb-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-blue-100 rounded-full flex items-center justify-center mr-4">
                            <Star className="h-6 w-6 text-emerald-600" />
                          </div>
                          <div>
                            <blockquote className="text-slate-700 italic text-lg leading-relaxed mb-3">
                              "{caseItem.testimonial}"
                            </blockquote>
                            <div className="text-sm">
                              <div className="font-bold text-slate-800">{caseItem.clientName}</div>
                              <div className="text-slate-600">{caseItem.clientRole}</div>
                              <div className="text-slate-500">{caseItem.client}</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* CTA */}
                      <button className="group/btn bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-4 rounded-xl font-bold hover:shadow-lg transition-all duration-300 hover:scale-105">
                        <span className="flex items-center">
                          Ver Caso Completo
                          <ArrowRight className="h-5 w-5 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regular Cases Grid */}
      <section className="py-20 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-slate-800 mb-12 text-center">
            Más Casos de Éxito
          </h3>

          <div className="grid lg:grid-cols-2 gap-8">
            {filteredCases.filter(caseItem => !caseItem.featured).map((caseItem, index) => (
              <div key={caseItem.id} className="success-case-card group relative animate-content-reveal" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100/50">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-slate-600 to-slate-700 p-6 relative">
                    <div className="absolute top-3 right-3">
                      <span className="bg-white/20 text-white px-2 py-1 rounded text-xs font-semibold">
                        {caseItem.industry.toUpperCase()}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2 pr-16">{caseItem.client}</h4>
                    <div className="flex items-center text-white/80 text-sm">
                      <Clock className="h-4 w-4 mr-2" />
                      {caseItem.duration}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h5 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-emerald-700 transition-colors line-clamp-2">
                      {caseItem.title}
                    </h5>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">{caseItem.challenge}</p>

                    {/* Quick Results */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {Object.entries(caseItem.results).slice(0, 2).map(([key, value], resultIndex) => (
                        <div key={resultIndex} className="bg-emerald-50 rounded-lg p-3 text-center">
                          <div className="text-lg font-bold text-emerald-700">{value}</div>
                          <div className="text-xs text-emerald-600 uppercase">
                            {key === 'efficiency' ? 'Eficiencia' :
                             key === 'costs' ? 'Costos' :
                             key === 'sales' ? 'Ventas' :
                             key === 'productivity' ? 'Productividad' :
                             key}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {caseItem.technologies.slice(0, 3).map((tech, techIndex) => (
                        <span key={techIndex} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          {tech}
                        </span>
                      ))}
                      {caseItem.technologies.length > 3 && (
                        <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          +{caseItem.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    <button className="w-full bg-gradient-to-r from-slate-600 to-slate-700 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                      <span className="flex items-center justify-center">
                        Ver Detalles
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-600 via-teal-600 to-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/50 to-blue-900/50"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            ¿Listo para ser nuestro
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Próximo Caso de Éxito?
            </span>
          </h2>
          <p className="text-xl text-emerald-100 mb-12 leading-relaxed max-w-3xl mx-auto">
            Únete a las empresas líderes que han transformado sus operaciones con nuestras soluciones. 
            Tu historia de éxito podría ser la siguiente.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group bg-white text-emerald-700 px-10 py-5 rounded-xl font-bold text-lg hover:bg-emerald-50 transition-all duration-300 hover:scale-105 shadow-2xl">
              <span className="flex items-center">
                Iniciar Mi Proyecto
                <ArrowRight className="h-5 w-5 ml-3 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="group border-2 border-white/30 text-white px-10 py-5 rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
              <span className="flex items-center">
                Descargar Portfolio
                <Trophy className="h-5 w-5 ml-3 group-hover:rotate-12 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CasosExitoPage
