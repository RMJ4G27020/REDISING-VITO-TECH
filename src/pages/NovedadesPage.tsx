import React, { useState, useEffect } from 'react'
import { Newspaper, TrendingUp, Zap, Clock, Calendar, Eye, Heart, Lightbulb, Rocket, Globe, ChevronRight, ArrowRight } from 'lucide-react'
import PageHero from '../components/PageHero'

const NovedadesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('tendencias')
  const [isLoading, setIsLoading] = useState(true)

  // Simulación de carga en desarrollo
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const trendingTopics = [
    {
      id: 'ai',
      title: 'Inteligencia Artificial Empresarial',
      subtitle: 'El futuro de la automatización inteligente',
      description: 'Descubre cómo la IA está transformando los procesos empresariales y creando nuevas oportunidades de negocio.',
      icon: Lightbulb,
      color: 'from-purple-600 to-indigo-600',
      stats: { views: '12.5K', likes: '856', trend: '+28%' },
      category: 'Tecnología',
      readTime: '8 min'
    },
    {
      id: 'cloud',
      title: 'Cloud Computing Híbrido',
      subtitle: 'La nueva era de la infraestructura',
      description: 'Explora las ventajas de las arquitecturas híbridas y multi-cloud para empresas modernas.',
      icon: Globe,
      color: 'from-blue-600 to-cyan-600',
      stats: { views: '9.8K', likes: '642', trend: '+19%' },
      category: 'Infraestructura',
      readTime: '6 min'
    },
    {
      id: 'sustainability',
      title: 'Tecnología Verde Sostenible',
      subtitle: 'Innovación con propósito ambiental',
      description: 'Las últimas tendencias en tecnología sustentable y cómo implementarlas en tu organización.',
      icon: Rocket,
      color: 'from-emerald-600 to-green-600',
      stats: { views: '15.2K', likes: '1.2K', trend: '+35%' },
      category: 'Sostenibilidad',
      readTime: '10 min'
    }
  ]

  const recentNews = [
    {
      title: 'VITO Technologies Implementa Nueva Solución IoT en Sector Manufacturero',
      excerpt: 'Proyecto piloto reduce costos operativos en 40% y mejora eficiencia productiva...',
      date: '2025-06-20',
      category: 'Casos de Éxito',
      image: '/assets/videos/01Redesyconectividad.png',
      readTime: '5 min',
      featured: true
    },
    {
      title: 'Certificación ISO 27001: Nuevo Estándar de Ciberseguridad',
      excerpt: 'VITO obtiene certificación internacional reforzando compromiso con la seguridad...',
      date: '2025-06-18',
      category: 'Certificaciones',
      image: '/assets/videos/01Redesyconectividad.png',
      readTime: '3 min',
      featured: false
    },
    {
      title: 'Webinar Gratuito: Transformación Digital en PYMEs',
      excerpt: 'Únete a nuestro próximo webinar y aprende estrategias prácticas de digitalización...',
      date: '2025-06-25',
      category: 'Eventos',
      image: '/assets/videos/01Redesyconectividad.png',
      readTime: '4 min',
      featured: false
    }
  ]

  const upcomingEvents = [
    {
      title: 'Tech Summit 2025',
      date: '2025-07-15',
      location: 'Centro de Convenciones',
      type: 'Conferencia',
      status: 'Próximamente'
    },
    {
      title: 'Workshop: Ciberseguridad Avanzada',
      date: '2025-07-08',
      location: 'Virtual',
      type: 'Taller',
      status: 'Registro Abierto'
    },
    {
      title: 'Lanzamiento Producto AI-Powered',
      date: '2025-08-01',
      location: 'VITO HQ',
      type: 'Lanzamiento',
      status: 'Save the Date'
    }
  ]

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600 mx-auto mb-8"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-transparent rounded-full animate-ping border-t-blue-400 mx-auto mt-2 ml-2"></div>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Cargando Novedades</h2>
          <p className="text-slate-600">Preparando el contenido más reciente...</p>
          <div className="mt-6 flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <PageHero
        title="Novedades y Tendencias"
        subtitle="Mantente al día con las últimas innovaciones tecnológicas"
        description="Explora las tendencias emergentes, noticias destacadas y eventos que están dando forma al futuro de la tecnología empresarial."
      />

      {/* Development Banner */}
      <section className="py-6 development-banner bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30">
              <Zap className="h-5 w-5 text-white mr-3 animate-pulse" />
              <span className="text-white font-semibold text-lg">SECCIÓN EN DESARROLLO ACTIVO</span>
              <div className="ml-3 flex space-x-1">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
            <p className="text-white/90 mt-4 text-lg">
              Contenido dinámico y recursos exclusivos próximamente disponibles
            </p>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="py-8 bg-white/50 backdrop-blur-sm sticky top-0 z-40 border-b border-blue-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { id: 'tendencias', label: 'Tendencias', icon: TrendingUp },
              { id: 'noticias', label: 'Noticias', icon: Newspaper },
              { id: 'eventos', label: 'Eventos', icon: Calendar }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`group px-8 py-4 rounded-full font-semibold transition-all duration-500 text-sm relative overflow-hidden ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-sm hover:shadow-md'
                }`}
              >
                <span className="relative z-10 flex items-center">
                  <tab.icon className="h-4 w-4 mr-2" />
                  {tab.label}
                </span>
                {activeTab === tab.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 opacity-20 animate-pulse"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      {activeTab === 'tendencias' && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-blue-700 to-indigo-700 bg-clip-text text-transparent mb-6">
                Tendencias Tecnológicas
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Descubre las innovaciones que están redefiniendo el panorama tecnológico empresarial
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {trendingTopics.map((topic) => (
                <div key={topic.id} className="trending-card group relative animate-content-reveal">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl transform rotate-1 group-hover:rotate-2 transition-transform duration-500 opacity-60"></div>
                  <div className="relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100/50 backdrop-blur-sm group-hover:border-blue-200/50">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${topic.color} flex items-center justify-center trending-icon group-hover:scale-110 transition-transform duration-300`}>
                        <topic.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-slate-500">{topic.category}</div>
                        <div className="text-xs text-slate-400">{topic.readTime}</div>
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-700 transition-colors">
                      {topic.title}
                    </h3>
                    <p className="text-blue-600 font-semibold mb-4">{topic.subtitle}</p>
                    <p className="text-slate-600 leading-relaxed mb-6">{topic.description}</p>

                    {/* Stats */}
                    <div className="flex items-center justify-between mb-6 pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-4 text-sm text-slate-500">
                        <div className="flex items-center">
                          <Eye className="h-4 w-4 mr-1" />
                          {topic.stats.views}
                        </div>
                        <div className="flex items-center">
                          <Heart className="h-4 w-4 mr-1" />
                          {topic.stats.likes}
                        </div>
                      </div>
                      <div className="flex items-center text-emerald-600 font-semibold text-sm animate-trend-indicator">
                        <TrendingUp className="h-4 w-4 mr-1" />
                        {topic.stats.trend}
                      </div>
                    </div>

                    {/* CTA */}
                    <button className="group/btn w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                      <span className="flex items-center justify-center">
                        Leer Más
                        <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'noticias' && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-blue-700 to-indigo-700 bg-clip-text text-transparent mb-6">
                Últimas Noticias
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Mantente informado sobre los desarrollos más recientes de VITO Technologies
              </p>
            </div>

            <div className="space-y-8">
              {recentNews.map((news, index) => (
                <div key={index} className={`event-card group relative animate-news-entrance ${news.featured ? 'lg:col-span-2' : ''}`} style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100/50 backdrop-blur-sm">
                    <div className="grid lg:grid-cols-3 gap-0">
                      {/* Image */}
                      <div className="lg:col-span-1 relative overflow-hidden">
                        <div className="h-64 lg:h-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center relative">
                          <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-black/30"></div>
                          <Newspaper className="h-16 w-16 text-white/80 relative z-10" />
                        </div>
                        {news.featured && (
                          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                            Destacado
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="lg:col-span-2 p-8">
                        <div className="flex items-center justify-between mb-4">
                          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                            {news.category}
                          </span>
                          <div className="flex items-center text-slate-500 text-sm">
                            <Clock className="h-4 w-4 mr-1" />
                            {news.readTime}
                          </div>
                        </div>

                        <h3 className="text-2xl font-bold text-slate-800 mb-4 group-hover:text-blue-700 transition-colors">
                          {news.title}
                        </h3>
                        <p className="text-slate-600 leading-relaxed mb-6">{news.excerpt}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-slate-500 text-sm">
                            <Calendar className="h-4 w-4 mr-2" />
                            {new Date(news.date).toLocaleDateString('es-ES', { 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </div>
                          <button className="group/btn bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                            <span className="flex items-center">
                              Leer Más
                              <ChevronRight className="h-4 w-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'eventos' && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-blue-700 to-indigo-700 bg-clip-text text-transparent mb-6">
                Próximos Eventos
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Únete a nuestros eventos, webinars y lanzamientos exclusivos
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="event-card group relative animate-content-reveal" style={{ animationDelay: `${index * 0.3}s` }}>
                  <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100/50 backdrop-blur-sm group-hover:border-blue-200/50">
                    <div className="grid lg:grid-cols-4 gap-6 items-center">
                      {/* Date */}
                      <div className="text-center lg:text-left">
                        <div className="inline-block bg-gradient-to-br from-blue-600 to-indigo-600 text-white p-4 rounded-2xl">
                          <Calendar className="h-8 w-8 mx-auto mb-2" />
                          <div className="text-sm font-semibold">
                            {new Date(event.date).toLocaleDateString('es-ES', { 
                              month: 'short',
                              day: 'numeric'
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="lg:col-span-2">
                        <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-700 transition-colors">
                          {event.title}
                        </h3>
                        <div className="flex items-center text-slate-600 mb-2">
                          <Globe className="h-4 w-4 mr-2" />
                          {event.location}
                        </div>
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                          {event.type}
                        </span>
                      </div>

                      {/* Status & CTA */}
                      <div className="text-center lg:text-right">
                        <div className="mb-4">
                          <span className={`event-status px-4 py-2 rounded-full text-sm font-semibold ${
                            event.status === 'Registro Abierto' 
                              ? 'bg-emerald-100 text-emerald-700'
                              : event.status === 'Próximamente'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-slate-100 text-slate-700'
                          }`}>
                            {event.status}
                          </span>
                        </div>
                        <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                          Ver Detalles
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter Subscription */}
      <section className="py-20 bg-gradient-to-br from-blue-700 via-indigo-700 to-purple-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/50 to-purple-900/50"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Mantente Conectado
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Suscríbete a nuestro newsletter y recibe las últimas novedades, 
            tendencias tecnológicas y eventos exclusivos directamente en tu email
          </p>
          
          <div className="max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-6 py-4 rounded-xl border-0 focus:ring-4 focus:ring-white/20 text-slate-800 placeholder-slate-500 focus:animate-email-focus"
              />
              <button className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-xl animate-newsletter-pulse">
                Suscribirse
              </button>
            </div>
            <p className="text-blue-200 text-sm mt-4">
              Sin spam. Puedes cancelar en cualquier momento.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default NovedadesPage
