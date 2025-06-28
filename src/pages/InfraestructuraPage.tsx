import React, { useState } from 'react'
import { Network, Server, Shield, Monitor, Settings, CheckCircle, Star, Users, Zap, Award, Clock } from 'lucide-react'
import PageHero from '../components/PageHero'

const InfraestructuraPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('cableado')

  const services = [
    {
      id: 'cableado',
      title: 'Cableado Estructurado',
      icon: Network,
      description: 'Diseño e instalación de sistemas de cableado estructurado con certificación internacional.',
      features: [
        'Certificación Fluke Networks',
        'Garantía de por vida',
        'Cumplimiento normativo TIA/EIA',
        'Documentación técnica completa',
        'Fibra óptica y cobre',
        'Pruebas de certificación'
      ],
      benefits: [
        'Reducción de tiempo de inactividad',
        'Facilita el mantenimiento',
        'Escalabilidad futura',
        'Mejora en rendimiento de red'
      ],
      image: '/assets/videos/01Redesyconectividad.png'
    },
    {
      id: 'redes',
      title: 'Redes Empresariales',
      icon: Monitor,
      description: 'Implementación de redes empresariales robustas, seguras y escalables.',
      features: [
        'Diseño de topología de red',
        'Configuración de switches y routers',
        'VLANs y segmentación',
        'QoS (Calidad de Servicio)',
        'Redundancia y alta disponibilidad',
        'Monitoreo proactivo'
      ],
      benefits: [
        'Mayor rendimiento de red',
        'Seguridad mejorada',
        'Gestión centralizada',
        'Reducción de costos operativos'
      ],
      image: '/assets/videos/01Redesyconectividad.png'
    },
    {
      id: 'servidores',
      title: 'Configuración de Servidores',
      icon: Server,
      description: 'Instalación, configuración y optimización de servidores para máximo rendimiento.',
      features: [
        'Servidores físicos y virtuales',
        'Configuración de alta disponibilidad',
        'Backup y recuperación',
        'Optimización de rendimiento',
        'Migración de sistemas',
        'Documentación técnica'
      ],
      benefits: [
        'Mayor confiabilidad',
        'Recuperación rápida ante fallos',
        'Optimización de recursos',
        'Costos reducidos'
      ],
      image: '/assets/videos/01Redesyconectividad.png'
    },
    {
      id: 'seguridad',
      title: 'Seguridad de Red',
      icon: Shield,
      description: 'Implementación de soluciones de seguridad perimetral y protección de datos.',
      features: [
        'Firewalls empresariales',
        'Sistemas de detección de intrusos',
        'VPN corporativas',
        'Control de acceso',
        'Auditorías de seguridad',
        'Políticas de seguridad'
      ],
      benefits: [
        'Protección contra amenazas',
        'Cumplimiento normativo',
        'Acceso seguro remoto',
        'Monitoreo en tiempo real'
      ],
      image: '/assets/videos/01Redesyconectividad.png'
    },
    {
      id: 'monitoreo',
      title: 'Monitoreo 24/7',
      icon: Settings,
      description: 'Sistemas de monitoreo proactivo para garantizar disponibilidad continua.',
      features: [
        'Monitoreo de infraestructura',
        'Alertas en tiempo real',
        'Reportes de rendimiento',
        'Análisis predictivo',
        'Dashboard ejecutivo',
        'Soporte técnico 24/7'
      ],
      benefits: [
        'Detección temprana de problemas',
        'Máxima disponibilidad',
        'Mejor planificación',
        'Reducción de incidencias'
      ],
      image: '/assets/videos/01Redesyconectividad.png'
    }
  ]

  const stats = [
    { number: '500+', label: 'Proyectos Completados', icon: Award },
    { number: '99.9%', label: 'Tiempo de Actividad', icon: Zap },
    { number: '24/7', label: 'Soporte Técnico', icon: Clock },
    { number: '150+', label: 'Clientes Satisfechos', icon: Users }
  ]

  const testimonials = [
    {
      name: 'Carlos Mendoza',
      company: 'Grupo Industrial del Norte',
      text: 'La infraestructura implementada por VITO ha sido fundamental para nuestro crecimiento. La estabilidad y rendimiento superaron nuestras expectativas.',
      rating: 5
    },
    {
      name: 'Ana López',
      company: 'Retail Solutions SA',
      text: 'El cableado estructurado y la red empresarial que instalaron han mejorado significativamente nuestra productividad. Excelente servicio.',
      rating: 5
    },
    {
      name: 'Roberto Silva',
      company: 'TechStart México',
      text: 'Profesionales altamente capacitados. La migración de nuestros servidores se realizó sin interrupciones en nuestro negocio.',
      rating: 5
    }
  ]

  const certifications = [
    'Cisco Certified Network Professional (CCNP)',
    'CompTIA Network+',
    'Fluke Networks Certified Contractor',
    'Microsoft Certified Solutions Expert (MCSE)',
    'VMware Certified Professional (VCP)',
    'ITIL Foundation Certified'
  ]

  const currentService = services.find(service => service.id === activeTab) || services[0]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50">
      {/* Hero Section */}
      <PageHero
        title="Infraestructura IT Empresarial"
        subtitle="Tecnología que potencia tu crecimiento"
        description="Soluciones certificadas, escalables y de alto rendimiento. Construimos la base digital que tu empresa necesita para liderar el futuro."
      />

      {/* Stats Section */}
      <section className="py-20 bg-white/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-700 via-purple-600 to-blue-800 bg-clip-text text-transparent mb-6">
              Resultados que Hablan por Sí Solos
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="flex justify-center mb-6 transform group-hover:scale-125 transition-all duration-500 group-hover:rotate-12">
                  <div className="bg-gradient-to-br from-blue-500 via-purple-500 to-blue-600 p-4 rounded-2xl shadow-lg group-hover:shadow-2xl group-hover:shadow-blue-500/50 transition-all duration-500">
                    <stat.icon className="h-8 w-8 text-white group-hover:animate-bounce" />
                  </div>
                </div>
                <div className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300">{stat.number}</div>
                <div className="text-slate-600 font-semibold group-hover:text-blue-600 transition-colors duration-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Tabs Section */}
      <section className="py-24 bg-gradient-to-br from-slate-100 via-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-700 via-purple-600 to-indigo-700 bg-clip-text text-transparent mb-6">
              Servicios Especializados
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto font-medium">
              Tecnología empresarial diseñada para tu éxito
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 mx-auto rounded-full mt-6"></div>
          </div>

          {/* Service Tabs */}
          <div className="flex flex-wrap justify-center mb-16 gap-4">
            {services.map((service, index) => (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`px-8 py-4 rounded-2xl font-bold transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 ${
                  activeTab === service.id
                    ? 'bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white shadow-2xl shadow-blue-500/50 scale-105'
                    : 'bg-white/80 backdrop-blur-sm text-slate-700 hover:bg-white border border-blue-200 hover:border-purple-300 hover:shadow-xl hover:shadow-purple-500/20'
                }`}
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                <div className="flex items-center">
                  <service.icon className={`h-6 w-6 mr-3 transition-all duration-300 ${
                    activeTab === service.id ? 'text-white animate-pulse' : 'text-blue-600 group-hover:text-purple-600'
                  }`} />
                  {service.title}
                </div>
              </button>
            ))}
          </div>

          {/* Active Service Content */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl shadow-blue-500/20 overflow-hidden border border-blue-100 hover:shadow-3xl hover:shadow-purple-500/30 transition-all duration-700">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-10 lg:p-14">
                <div className="flex items-center mb-8">
                  <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-2xl mr-6 shadow-lg">
                    <currentService.icon className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-blue-700 bg-clip-text text-transparent">{currentService.title}</h3>
                </div>
                
                <p className="text-slate-600 mb-10 text-lg leading-relaxed font-medium">
                  {currentService.description}
                </p>

                <div className="mb-10">
                  <h4 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                    <div className="w-2 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full mr-3"></div>
                    Características Principales:
                  </h4>
                  <div className="grid grid-cols-1 gap-4">
                    {currentService.features.map((feature, index) => (
                      <div key={index} className="flex items-center group hover:transform hover:scale-105 transition-all duration-300">
                        <div className="bg-gradient-to-r from-emerald-400 to-emerald-500 p-1 rounded-full mr-4 group-hover:from-emerald-500 group-hover:to-emerald-600 transition-all duration-300">
                          <CheckCircle className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-slate-700 font-medium group-hover:text-blue-700 transition-colors duration-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                    <div className="w-2 h-6 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full mr-3"></div>
                    Beneficios:
                  </h4>
                  <div className="grid grid-cols-1 gap-4">
                    {currentService.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center group hover:transform hover:scale-105 transition-all duration-300">
                        <div className="bg-gradient-to-r from-amber-400 to-orange-500 p-1 rounded-full mr-4 group-hover:from-amber-500 group-hover:to-orange-600 transition-all duration-300">
                          <Star className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-slate-700 font-medium group-hover:text-purple-700 transition-colors duration-300">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 p-10 lg:p-14 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 animate-pulse"></div>
                <div className="relative z-10 w-full h-full min-h-[300px] lg:min-h-[400px] flex items-center justify-center">
                  <img
                    src={currentService.image}
                    alt={currentService.title}
                    className="w-full h-full object-cover object-center rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500"
                    style={{
                      maxHeight: '500px',
                      minHeight: '300px'
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-white/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              Certificaciones Profesionales
            </h2>
            <p className="text-xl text-slate-600 font-medium">
              Respaldados por las certificaciones más reconocidas
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 mx-auto rounded-full mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-white via-blue-50 to-purple-50 rounded-2xl p-8 text-center hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 hover:transform hover:scale-105 hover:-translate-y-2 group border border-blue-100"
                style={{
                  animationDelay: `${index * 150}ms`
                }}
              >
                <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4 rounded-2xl mx-auto mb-6 w-fit group-hover:from-indigo-600 group-hover:via-purple-600 group-hover:to-pink-600 transition-all duration-500 shadow-lg group-hover:shadow-purple-500/50 group-hover:rotate-12">
                  <Award className="h-8 w-8 text-white group-hover:animate-bounce" />
                </div>
                <p className="font-bold text-slate-800 text-sm leading-relaxed group-hover:text-purple-700 transition-colors duration-300">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-blue-700 to-indigo-700 bg-clip-text text-transparent mb-6">
              Lo que Dicen Nuestros Clientes
            </h2>
            <p className="text-xl text-slate-600 font-medium">
              Testimonios reales de empresas que han transformado su infraestructura
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto rounded-full mt-6"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-xl hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-500 hover:transform hover:scale-105 hover:-translate-y-3 group border border-blue-100"
                style={{
                  animationDelay: `${index * 200}ms`
                }}
              >
                <div className="flex items-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <div key={i} className="bg-gradient-to-r from-amber-400 to-orange-500 p-1 rounded-full mr-1 group-hover:animate-pulse">
                      <Star className="h-4 w-4 text-white" />
                    </div>
                  ))}
                </div>
                <p className="text-slate-600 mb-8 italic text-lg leading-relaxed group-hover:text-slate-700 transition-colors duration-300">"{testimonial.text}"</p>
                <div className="border-t border-blue-100 pt-6">
                  <p className="font-bold text-slate-800 text-lg group-hover:text-blue-700 transition-colors duration-300">{testimonial.name}</p>
                  <p className="text-sm text-slate-500 font-medium mt-1">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-700 via-purple-700 to-indigo-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/50 to-purple-900/50"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-5xl font-bold text-white mb-8 animate-fade-in">
            ¿Listo para el 
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent"> Siguiente Nivel</span>?
          </h2>
          <p className="text-2xl text-blue-100 mb-12 max-w-3xl mx-auto font-medium">
            Evaluación gratuita de tu infraestructura actual
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="bg-gradient-to-r from-white to-blue-50 text-blue-700 px-10 py-5 rounded-2xl font-bold hover:from-blue-50 hover:to-white transition-all duration-500 transform hover:scale-110 hover:-translate-y-2 shadow-2xl hover:shadow-white/50 group">
              <span className="group-hover:animate-pulse">🚀 Evaluación Gratuita</span>
            </button>
            <button className="border-3 border-white text-white px-10 py-5 rounded-2xl font-bold hover:bg-white hover:text-blue-700 transition-all duration-500 transform hover:scale-110 hover:-translate-y-2 backdrop-blur-sm bg-white/10 group">
              <span className="group-hover:animate-pulse">✨ Ver Casos de Éxito</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default InfraestructuraPage
