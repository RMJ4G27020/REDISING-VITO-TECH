import React, { useState, useEffect } from 'react'
import { Building2, Megaphone, Award, Users, TrendingUp, Calendar, Clock, ChevronRight, ExternalLink, FileText, Image, Download, BookOpen, Globe, Search } from 'lucide-react'
import PageHero from '../components/PageHero'

const NoticiasPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('todas')
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  // Simulación de carga
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1800)
    return () => clearTimeout(timer)
  }, [])

  const newsCategories = [
    { id: 'todas', label: 'Todas', icon: Globe, count: 24 },
    { id: 'empresa', label: 'Empresa', icon: Building2, count: 8 },
    { id: 'logros', label: 'Logros', icon: Award, count: 6 },
    { id: 'equipo', label: 'Equipo', icon: Users, count: 5 },
    { id: 'productos', label: 'Productos', icon: TrendingUp, count: 5 }
  ]

  const corporateNews = [
    {
      id: 1,
      title: 'VITO Technologies Expande Operaciones con Nueva Sede Regional',
      excerpt: 'La compañía inaugura oficinas en tres nuevas ciudades como parte de su estrategia de crecimiento nacional, fortaleciendo la presencia en mercados clave.',
      content: 'Nuestra expansión refleja el compromiso con brindar servicios de calidad más cerca de nuestros clientes...',
      category: 'empresa',
      date: '2025-06-25',
      author: 'Departamento de Comunicaciones',
      readTime: '4 min',
      featured: true,
      image: '/assets/videos/01Redesyconectividad.png',
      tags: ['Expansión', 'Crecimiento', 'Infraestructura'],
      type: 'announcement',
      status: 'published'
    },
    {
      id: 2,
      title: 'Certificación ISO 27001: Compromiso con la Excelencia en Ciberseguridad',
      excerpt: 'VITO Technologies obtiene la prestigiosa certificación internacional, reforzando su liderazgo en seguridad de la información.',
      content: 'Esta certificación valida nuestros procesos de gestión de seguridad de la información...',
      category: 'logros',
      date: '2025-06-22',
      author: 'Equipo de Calidad',
      readTime: '3 min',
      featured: true,
      image: '/assets/videos/01Redesyconectividad.png',
      tags: ['Certificación', 'Ciberseguridad', 'ISO'],
      type: 'achievement',
      status: 'published'
    },
    {
      id: 3,
      title: 'Nuevo Director de Innovación se Incorpora al Equipo Ejecutivo',
      excerpt: 'La Dra. Carmen Silva lidera la nueva división de I+D+i, fortaleciendo el desarrollo de soluciones tecnológicas avanzadas.',
      content: 'Con más de 15 años de experiencia en investigación tecnológica...',
      category: 'equipo',
      date: '2025-06-20',
      author: 'Recursos Humanos',
      readTime: '2 min',
      featured: false,
      image: '/assets/videos/01Redesyconectividad.png',
      tags: ['Equipo', 'Liderazgo', 'Innovación'],
      type: 'team',
      status: 'published'
    },
    {
      id: 4,
      title: 'Lanzamiento de VITO CloudSecure: Plataforma de Ciberseguridad Integral',
      excerpt: 'Nueva solución empresarial combina IA y machine learning para protección avanzada contra amenazas cibernéticas.',
      content: 'VITO CloudSecure representa una evolución en la protección empresarial...',
      category: 'productos',
      date: '2025-06-18',
      author: 'Equipo de Producto',
      readTime: '6 min',
      featured: false,
      image: '/assets/videos/01Redesyconectividad.png',
      tags: ['Producto', 'Ciberseguridad', 'IA'],
      type: 'product',
      status: 'published'
    },
    {
      id: 5,
      title: 'Alianza Estratégica con Universidad Tecnológica para Programa de Becas',
      excerpt: 'VITO Technologies firma convenio para becas de investigación en tecnologías emergentes, fortaleciendo el talento joven.',
      content: 'Esta alianza permitirá a estudiantes destacados desarrollar proyectos innovadores...',
      category: 'empresa',
      date: '2025-06-15',
      author: 'Responsabilidad Social',
      readTime: '3 min',
      featured: false,
      image: '/assets/videos/01Redesyconectividad.png',
      tags: ['Educación', 'Becas', 'Alianzas'],
      type: 'partnership',
      status: 'published'
    },
    {
      id: 6,
      title: 'VITO Technologies Reconocida como "Empresa del Año" en Sector Tecnológico',
      excerpt: 'La compañía recibe prestigioso galardón de la Cámara de Comercio por su contribución a la transformación digital.',
      content: 'Este reconocimiento valida nuestro compromiso con la excelencia...',
      category: 'logros',
      date: '2025-06-12',
      author: 'Comunicaciones Corporativas',
      readTime: '4 min',
      featured: false,
      image: '/assets/videos/01Redesyconectividad.png',
      tags: ['Premio', 'Reconocimiento', 'Excelencia'],
      type: 'award',
      status: 'published'
    }
  ]

  const pressReleases = [
    {
      title: 'VITO Technologies Anuncia Resultados del Q2 2025',
      date: '2025-06-30',
      type: 'Comunicado de Prensa',
      downloadUrl: '#'
    },
    {
      title: 'Expansión Internacional: Nuevas Operaciones en LATAM',
      date: '2025-06-25',
      type: 'Nota de Prensa',
      downloadUrl: '#'
    },
    {
      title: 'Inversión en I+D: $5M para Desarrollo de IA',
      date: '2025-06-20',
      type: 'Anuncio Corporativo',
      downloadUrl: '#'
    }
  ]

  const mediaKit = [
    {
      name: 'Logo VITO (Paquete Completo)',
      type: 'ZIP',
      size: '2.3 MB',
      description: 'Logos en diferentes formatos y resoluciones'
    },
    {
      name: 'Imágenes Corporativas 2025',
      type: 'ZIP',
      size: '15.7 MB', 
      description: 'Fotografías oficiales y recursos visuales'
    },
    {
      name: 'Fact Sheet Corporativo',
      type: 'PDF',
      size: '580 KB',
      description: 'Información general de la empresa'
    }
  ]

  const filteredNews = corporateNews.filter(news => {
    const matchesCategory = activeCategory === 'todas' || news.category === activeCategory
    const matchesSearch = news.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         news.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         news.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600 mx-auto mb-8"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-transparent rounded-full animate-ping border-t-purple-400 mx-auto mt-2 ml-2"></div>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Cargando Noticias</h2>
          <p className="text-slate-600">Preparando las últimas actualizaciones corporativas...</p>
          <div className="mt-6 flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <PageHero
        title="Noticias Corporativas"
        subtitle="Últimas actualizaciones y comunicados oficiales"
        description="Mantente informado sobre los desarrollos más importantes de VITO Technologies: logros, expansiones, nuevos productos y actualizaciones del equipo."
      />

      {/* Development Banner */}
      <section className="py-6 development-banner bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30">
              <Megaphone className="h-5 w-5 text-white mr-3 animate-pulse" />
              <span className="text-white font-semibold text-lg">NOTICIAS CORPORATIVAS EN DESARROLLO</span>
              <div className="ml-3 flex space-x-1">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
            <p className="text-white/90 mt-4 text-lg">
              Sistema de gestión de contenido y comunicados en implementación
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white/60 backdrop-blur-sm sticky top-0 z-40 border-b border-purple-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar noticias..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {newsCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`group px-6 py-3 rounded-full font-semibold transition-all duration-500 text-sm relative overflow-hidden ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-sm hover:shadow-md'
                }`}
              >
                <span className="relative z-10 flex items-center">
                  <category.icon className="h-4 w-4 mr-2" />
                  {category.label}
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                    activeCategory === category.id ? 'bg-white/20' : 'bg-gray-100'
                  }`}>
                    {category.count}
                  </span>
                </span>
                {activeCategory === category.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-20 animate-pulse"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured News Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-blue-700 to-purple-700 bg-clip-text text-transparent mb-6">
              Noticias Destacadas
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Las actualizaciones más importantes de nuestra organización
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {filteredNews.filter(news => news.featured).map((news, index) => (
              <div key={news.id} className="corporate-news-card group relative animate-content-reveal" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100/50 backdrop-blur-sm group-hover:border-blue-200/50">
                  {/* Image Header */}
                  <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-600 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-black/30"></div>
                    <div className="absolute top-4 left-4 flex items-center space-x-2">
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold animate-pulse">
                        DESTACADO
                      </span>
                      <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold border border-white/20">
                        {news.category.toUpperCase()}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Building2 className="h-16 w-16 text-white/60" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center text-slate-500 text-sm">
                        <Calendar className="h-4 w-4 mr-2" />
                        {new Date(news.date).toLocaleDateString('es-ES', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </div>
                      <div className="flex items-center text-slate-500 text-sm">
                        <Clock className="h-4 w-4 mr-1" />
                        {news.readTime}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-blue-700 transition-colors line-clamp-2">
                      {news.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed mb-6 line-clamp-3">{news.excerpt}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {news.tags.map((tag, tagIndex) => (
                        <span key={tagIndex} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="text-sm text-slate-500">
                        Por: {news.author}
                      </div>
                      <button className="group/btn bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                        <span className="flex items-center">
                          Leer Más
                          <ChevronRight className="h-4 w-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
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

      {/* Regular News Grid */}
      <section className="py-16 bg-gradient-to-br from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-slate-800 mb-12 text-center">
            Todas las Noticias
          </h3>

          <div className="grid lg:grid-cols-3 gap-8">
            {filteredNews.filter(news => !news.featured).map((news, index) => (
              <div key={news.id} className="corporate-news-card group relative animate-content-reveal" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden border border-gray-100/50 backdrop-blur-sm">
                  {/* Mini Header */}
                  <div className="h-32 bg-gradient-to-br from-slate-600 to-slate-700 relative">
                    <div className="absolute top-3 left-3">
                      <span className="bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded text-xs font-semibold">
                        {news.category.toUpperCase()}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Building2 className="h-8 w-8 text-white/60" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center text-slate-500 text-sm mb-3">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(news.date).toLocaleDateString('es-ES', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                      <span className="mx-2">•</span>
                      <Clock className="h-3 w-3 mr-1" />
                      {news.readTime}
                    </div>

                    <h4 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-blue-700 transition-colors line-clamp-2">
                      {news.title}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">{news.excerpt}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {news.tags.slice(0, 2).map((tag, tagIndex) => (
                        <span key={tagIndex} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button className="w-full bg-gradient-to-r from-slate-600 to-slate-700 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm">
                      <span className="flex items-center justify-center">
                        Leer Noticia
                        <ExternalLink className="h-3 w-3 ml-1" />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Releases Section */}
      <section className="py-16 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-6">
              Comunicados de Prensa
            </h3>
            <p className="text-slate-300 max-w-2xl mx-auto">
              Documentos oficiales y comunicados corporativos para medios de comunicación
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {pressReleases.map((release, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <FileText className="h-8 w-8 text-blue-400" />
                  <span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded text-xs font-semibold">
                    {release.type}
                  </span>
                </div>
                <h4 className="text-white font-bold mb-3 line-clamp-2">{release.title}</h4>
                <div className="flex items-center text-slate-300 text-sm mb-4">
                  <Calendar className="h-4 w-4 mr-2" />
                  {new Date(release.date).toLocaleDateString('es-ES')}
                </div>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition-colors duration-300">
                  <span className="flex items-center justify-center">
                    <Download className="h-4 w-4 mr-2" />
                    Descargar PDF
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Kit Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-800 mb-6">
              Kit de Medios
            </h3>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Recursos visuales y documentos corporativos para periodistas y medios de comunicación
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {mediaKit.map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                      {item.type === 'ZIP' ? <FileText className="h-6 w-6 text-blue-600" /> : 
                       item.type === 'PDF' ? <BookOpen className="h-6 w-6 text-red-600" /> :
                       <Image className="h-6 w-6 text-green-600" />}
                    </div>
                    <div>
                      <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs font-semibold">
                        {item.type}
                      </span>
                      <div className="text-xs text-slate-500 mt-1">{item.size}</div>
                    </div>
                  </div>
                </div>
                <h4 className="font-bold text-slate-800 mb-2">{item.name}</h4>
                <p className="text-slate-600 text-sm mb-4">{item.description}</p>
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
                  <span className="flex items-center justify-center">
                    <Download className="h-4 w-4 mr-2" />
                    Descargar
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Press Section */}
      <section className="py-16 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold text-white mb-6">
            Contacto de Prensa
          </h3>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            ¿Eres periodista o representante de medios? Contacta con nuestro equipo 
            de comunicaciones para obtener información adicional o programar entrevistas.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <Megaphone className="h-8 w-8 text-white mx-auto mb-4" />
              <h4 className="text-white font-bold mb-2">Departamento de Comunicaciones</h4>
              <p className="text-blue-100 text-sm mb-4">prensa@vitotechnologies.com</p>
              <p className="text-blue-200 text-xs">Respuesta en 24 horas</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <Users className="h-8 w-8 text-white mx-auto mb-4" />
              <h4 className="text-white font-bold mb-2">Relaciones Públicas</h4>
              <p className="text-blue-100 text-sm mb-4">media@vitotechnologies.com</p>
              <p className="text-blue-200 text-xs">Entrevistas y eventos</p>
            </div>
          </div>

          <button className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-xl">
            <span className="flex items-center">
              Contactar Ahora
              <ChevronRight className="h-5 w-5 ml-2" />
            </span>
          </button>
        </div>
      </section>
    </div>
  )
}

export default NoticiasPage
