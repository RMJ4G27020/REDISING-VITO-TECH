import React from 'react'
import { Calendar, Clock, ArrowRight, User, Tag } from 'lucide-react'
import { useSecurity } from '../hooks/useSecurity'

const Blog: React.FC = () => {
  const { safeNavigate } = useSecurity()

  const blogPosts = [
    {
      id: 1,
      title: 'Novedades 2025: Innovaciones en Tecnología de Identificación Automática',
      excerpt: 'Descubre las últimas novedades y tendencias en RFID, códigos de barras y sistemas de identificación que están transformando las industrias.',
      author: 'Ing. Carlos Mendoza',
      date: '15 Dic 2024',
      readTime: '7 min',
      category: 'Novedades y Tendencias',
      image: '/api/placeholder/400/250',
      featured: true
    },
    {
      id: 2,
      title: 'Vito Technologies Celebra 11 Años de Excelencia Tecnológica',
      excerpt: 'Nuestras noticias corporativas: celebramos más de una década brindando soluciones tecnológicas integrales a empresas líderes.',
      author: 'Dirección General',
      date: '10 Dic 2024',
      readTime: '4 min',
      category: 'Noticias Corporativas',
      image: '/api/placeholder/400/250',
      featured: true
    },
    {
      id: 3,
      title: 'Tendencias 2025: El Futuro de la Infraestructura de Redes Empresariales',
      excerpt: 'Explora las últimas tendencias en conectividad empresarial, Wi-Fi 6E, y cómo preparar tu infraestructura para el futuro digital.',
      author: 'Dr. Roberto Silva',
      date: '5 Dic 2024',
      readTime: '8 min',
      category: 'Novedades y Tendencias',
      image: '/api/placeholder/400/250',
      featured: false
    },
    {
      id: 4,
      title: 'Nuevas Alianzas Estratégicas: Expandiendo Nuestro Portafolio',
      excerpt: 'Anunciamos nuevas alianzas corporativas que amplían nuestras capacidades en seguridad, energía solar y soluciones especializadas.',
      author: 'Área Comercial',
      date: '1 Dic 2024',
      readTime: '5 min',
      category: 'Noticias Corporativas',
      image: '/api/placeholder/400/250',
      featured: false
    },
    {
      id: 5,
      title: 'Guía Completa: Cómo Elegir la Impresora Industrial Correcta',
      excerpt: 'Todo lo que necesitas saber para seleccionar impresoras de escritorio, oficina, punto de venta o industriales según tus necesidades.',
      author: 'María Elena Torres',
      date: '25 Nov 2024',
      readTime: '10 min',
      category: 'Novedades y Tendencias',
      image: '/api/placeholder/400/250',
      featured: false
    },
    {
      id: 6,
      title: 'Implementación Exitosa: Caso de Éxito en Manufactura Mexicana',
      excerpt: 'Conoce cómo nuestras soluciones RFID transformaron los procesos de inventario de una empresa manufacturera líder.',
      author: 'Ing. Patricia Ruiz',
      date: '20 Nov 2024',
      readTime: '6 min',
      category: 'Noticias Corporativas',
      image: '/api/placeholder/400/250',
      featured: false
    }
  ]

  const categories = [
    'Novedades y Tendencias',
    'Noticias Corporativas',
    'Casos de Éxito',
    'Tecnología Industrial',
    'Soluciones Empresariales',
    'Innovación'
  ]

  const handleReadPost = (_postId: number) => {
    // Navigate to specific blog post or blog page
    // For now, navigate to blog page as individual posts might not be implemented
    safeNavigate('/blog')
  }

  const handleViewAllPosts = () => {
    // Navigate to blog page
    safeNavigate('/blog')
  }

  const handleCategoryFilter = (category: string) => {
    // Navigate to blog page with category filter
    const categoryRoutes: { [key: string]: string } = {
      'Novedades y Tendencias': '/blog/novedades',
      'Noticias Corporativas': '/blog/noticias', 
      'Casos de Éxito': '/blog/casos-exito',
      'Tecnología Industrial': '/blog/guias',
      'Soluciones Empresariales': '/blog/guias',
      'Innovación': '/blog/novedades'
    }
    
    const route = categoryRoutes[category] || '/blog'
    safeNavigate(route)
  }

  return (
    <section id="blog" className="py-12 md:py-16 lg:py-20 bg-white min-h-screen">
      <div className="container-custom max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-8 md:mb-12 lg:mb-16 animate-fade-in">
          <span className="text-vito-blue font-semibold text-base md:text-lg">Contenido de Valor</span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black text-gray-900 mt-2 mb-4 md:mb-6 leading-tight">
            Últimas noticias y
            <span className="gradient-text block mt-2">
              actualizaciones tecnológicas
            </span>
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Mantente al día con las últimas tendencias en tecnología empresarial, 
            casos de éxito y guías especializadas de nuestros expertos.
          </p>
        </div>

        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in">
          <button className="bg-vito-blue text-white px-6 py-2 rounded-full font-semibold transition-all duration-300">
            Todos
          </button>
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => handleCategoryFilter(category)}
              className="bg-gray-100 text-gray-700 px-6 py-2 rounded-full font-semibold hover:bg-vito-blue hover:text-white transition-all duration-300"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {blogPosts.filter(post => post.featured).map((post) => (
          <div key={post.id} className="card-hover bg-vito-gray rounded-2xl overflow-hidden mb-12 animate-slide-up">
            <div className="grid lg:grid-cols-2 gap-0">
              
              {/* Image */}
              <div className="bg-gradient-to-br from-vito-blue to-vito-dark-blue h-64 lg:h-auto flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Tag className="w-10 h-10" />
                  </div>
                  <p className="text-sm">Imagen del artículo</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="mb-4">
                  <span className="bg-vito-blue text-white text-sm font-bold px-3 py-1 rounded-full">
                    Artículo Destacado
                  </span>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-4 leading-tight">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  {post.excerpt}
                </p>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    {post.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    {post.date}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    {post.readTime} de lectura
                  </div>
                  <span className="bg-blue-100 text-vito-blue px-3 py-1 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                </div>

                <button
                  onClick={() => handleReadPost(post.id)}
                  className="btn-primary text-white px-6 py-3 rounded-lg font-semibold flex items-center hover:shadow-lg transition-all duration-300 group w-fit"
                >
                  Leer artículo completo
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Regular Posts Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {blogPosts.filter(post => !post.featured).map((post, index) => (
            <div 
              key={post.id}
              className="card-hover bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="bg-gradient-to-br from-gray-200 to-gray-300 h-48 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <Tag className="w-12 h-12 mx-auto mb-2" />
                  <p className="text-sm">Imagen del artículo</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-blue-100 text-vito-blue px-3 py-1 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-4 h-4 mr-1" />
                    {post.readTime}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                  {post.title}
                </h3>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    {post.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    {post.date}
                  </div>
                </div>

                <button
                  onClick={() => handleReadPost(post.id)}
                  className="text-vito-blue font-semibold flex items-center hover:text-vito-dark-blue transition-colors group"
                >
                  Leer más
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center animate-fade-in">
          <button
            onClick={handleViewAllPosts}
            className="border-2 border-vito-blue text-vito-blue px-8 py-4 rounded-lg font-semibold hover:bg-vito-blue hover:text-white transition-all duration-300"
          >
            Ver todos los artículos
          </button>
        </div>


      </div>
    </section>
  )
}

export default Blog