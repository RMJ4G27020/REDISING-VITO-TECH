import React, { useState, useEffect } from 'react'
import { 
  Calendar, 
  User, 
  Clock, 
  ArrowRight,
  TrendingUp,
  Star,
  Eye,
  BookOpen,
  Video,
  FileText,
  Search
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { Link, useNavigate } from 'react-router-dom'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  author: string
  date: string
  readTime: string
  category: string
  image: string
  featured: boolean
  views: number
  tags: string[]
}

const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()

  // Manejar navegación con hash al cargar la página
  useEffect(() => {
    const hash = window.location.hash.substring(1)
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash)
        if (element) {
          const headerOffset = 80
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

  const breadcrumbs: any[] = []
  const categories = [
    { 
      id: 'all', 
      name: 'Todas las Categorías', 
      count: 24, 
      route: '/blog',
      description: 'Explora todo nuestro contenido',
      icon: BookOpen,
      color: 'from-gray-500 to-gray-600',
      bgColor: 'bg-gray-50'
    },
    { 
      id: 'novedades', 
      name: 'Novedades y Tendencias', 
      count: 8, 
      route: '/blog/novedades',
      description: 'Las últimas innovaciones en tecnología empresarial',
      icon: TrendingUp,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50'
    },
    { 
      id: 'noticias', 
      name: 'Noticias Corporativas', 
      count: 6, 
      route: '/blog/noticias',
      description: 'Actualizaciones y comunicados oficiales',
      icon: FileText,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50'
    },
    { 
      id: 'casos-exito', 
      name: 'Casos de Éxito', 
      count: 4, 
      route: '/blog/casos-exito',
      description: 'Historias reales de transformación empresarial',
      icon: Star,
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    { 
      id: 'guias', 
      name: 'Guías Técnicas', 
      count: 4, 
      route: '/blog/guias',
      description: 'Tutoriales y documentación especializada',
      icon: BookOpen,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50'
    },
    { 
      id: 'eventos', 
      name: 'Eventos y Webinars', 
      count: 2,      route: '/blog/eventos',
      description: 'Capacitación y eventos virtuales',
      icon: Video,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50'
    }
  ]

  const handleCategoryClick = (category: any) => {
    // Navigating to category
    navigate(category.route)
  }

  const featuredPosts: BlogPost[] = [
    {
      id: '1',
      title: 'El Futuro de la Identificación Automática: Tendencias 2025',
      excerpt: 'Descubre las últimas innovaciones en tecnología RFID y códigos de barras que están transformando las operaciones empresariales.',
      author: 'Carlos Mendoza',
      date: '2025-06-20',
      readTime: '5 min',
      category: 'novedades',
      image: '/api/placeholder/400/250',
      featured: true,
      views: 1250,
      tags: ['RFID', 'Innovación', 'Tendencias']
    },
    {
      id: '2', 
      title: 'Caso de Éxito: Optimización de Almacén en Grupo Industrial',
      excerpt: 'Cómo implementamos una solución completa de movilidad que incrementó la eficiencia del almacén en un 40%.',
      author: 'Ana García',
      date: '2025-06-18',
      readTime: '7 min',
      category: 'casos-exito',
      image: '/api/placeholder/400/250',
      featured: true,
      views: 890,
      tags: ['Caso de éxito', 'Almacén', 'Movilidad']
    },
    {
      id: '3',
      title: 'Webinar: Mejores Prácticas en Impresión Industrial',
      excerpt: 'Únete a nuestro próximo webinar donde compartiremos técnicas avanzadas para optimizar tus procesos de impresión.',
      author: 'Miguel Torres',
      date: '2025-06-15',
      readTime: '3 min',
      category: 'eventos',
      image: '/api/placeholder/400/250',
      featured: false,
      views: 567,
      tags: ['Webinar', 'Impresión', 'Capacitación']
    }
  ]

  const recentPosts: BlogPost[] = [
    {
      id: '4',
      title: 'Guía Completa: Configuración de Terminales MC9300',
      excerpt: 'Paso a paso para configurar correctamente los terminales móviles MC9300 en tu entorno empresarial.',
      author: 'Roberto Silva',
      date: '2025-06-12',
      readTime: '10 min',
      category: 'guias',
      image: '/api/placeholder/300/200',
      featured: false,
      views: 1890,
      tags: ['Tutorial', 'MC9300', 'Configuración']
    },
    {
      id: '5',
      title: 'VITO Technologies Expande sus Operaciones',
      excerpt: 'Anunciamos la apertura de nuestra nueva oficina en Guadalajara para brindar mejor servicio.',
      author: 'Dirección General',
      date: '2025-06-10',
      readTime: '2 min',
      category: 'noticias',
      image: '/api/placeholder/300/200',
      featured: false,
      views: 445,
      tags: ['Empresa', 'Expansión', 'Guadalajara']
    },
    {
      id: '6',
      title: 'Nuevas Certificaciones en Seguridad Zebra',
      excerpt: 'Nuestro equipo técnico obtiene las últimas certificaciones en soluciones de seguridad empresarial.',
      author: 'Equipo Técnico',
      date: '2025-06-08',
      readTime: '4 min',
      category: 'noticias',
      image: '/api/placeholder/300/200',
      featured: false,
      views: 723,
      tags: ['Certificaciones', 'Zebra', 'Seguridad']
    }
  ]

  const allPosts = [...featuredPosts, ...recentPosts]
  
  const filteredPosts = allPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'novedades': return <TrendingUp className="w-4 h-4" />
      case 'noticias': return <FileText className="w-4 h-4" />
      case 'casos-exito': return <Star className="w-4 h-4" />
      case 'guias': return <BookOpen className="w-4 h-4" />
      case 'eventos': return <Video className="w-4 h-4" />
      default: return <FileText className="w-4 h-4" />
    }
  }

  const getCategoryName = (category: string) => {
    const cat = categories.find(c => c.id === category)
    return cat ? cat.name : category
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}      <PageHero
        title="Blog &"
        subtitle="Actualidad"
        description="Mantente al día con las últimas novedades, tendencias tecnológicas y casos de éxito en el mundo de la identificación automática."
        breadcrumbs={breadcrumbs}
      />

      {/* Search and Filter */}
      <section className="py-8 bg-gray-50">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar artículos, noticias, guías..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="lg:w-80">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} ({cat.count})
                  </option>
                ))}
              </select>
            </div>
          </div>        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 md:py-24">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              Categorías de Contenido
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explora nuestro contenido organizado por temas para encontrar exactamente lo que necesitas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.filter(cat => cat.id !== 'all').map((category) => {
              const IconComponent = category.icon
              return (
                <div
                  key={category.id}
                  className={`${category.bgColor} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 cursor-pointer group border border-gray-100 relative overflow-hidden`}
                  onClick={() => handleCategoryClick(category)}
                >
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-indigo-600 transition-colors">
                    {category.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Post Count */}
                  <div className="mb-6">
                    <span className="text-indigo-600 font-bold text-lg">{category.count}</span>
                    <span className="text-gray-600 ml-1">artículos disponibles</span>
                  </div>

                  {/* CTA */}
                  <div className="flex items-center justify-between">
                    <span className="text-indigo-600 font-semibold">Ver artículos</span>
                    <ArrowRight className="w-5 h-5 text-indigo-600 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {selectedCategory === 'all' && (
        <section className="py-16">
          <div className="container-custom max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
                Artículos Destacados
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Los contenidos más relevantes y populares de nuestra comunidad.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {featuredPosts.slice(0, 2).map(post => (
                <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                  <div className="relative">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4 flex items-center space-x-2">
                      <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                        {getCategoryIcon(post.category)}
                        <span className="ml-1">{getCategoryName(post.category)}</span>
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <User className="w-4 h-4 mr-1" />
                      <span className="mr-4">{post.author}</span>
                      <Calendar className="w-4 h-4 mr-1" />
                      <span className="mr-4">{new Date(post.date).toLocaleDateString()}</span>
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{post.readTime}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Eye className="w-4 h-4 mr-1" />
                          {post.views}
                        </span>
                      </div>
                      <Link 
                        to={`/blog/${post.id}`}
                        className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center group"
                      >
                        Leer más 
                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent Posts Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">
              {selectedCategory === 'all' ? 'Artículos Recientes' : `${getCategoryName(selectedCategory)}`}
            </h2>
            <span className="text-gray-600">{filteredPosts.length} artículos</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map(post => (
              <article key={post.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 group">
                <div className="relative">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-black/70 text-white px-2 py-1 rounded text-xs font-semibold flex items-center">
                      {getCategoryIcon(post.category)}
                      <span className="ml-1">{getCategoryName(post.category)}</span>
                    </span>
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="flex items-center text-xs text-gray-500 mb-2">
                    <span className="mr-3">{post.author}</span>
                    <span className="mr-3">{new Date(post.date).toLocaleDateString()}</span>
                    <span>{post.readTime}</span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{post.excerpt}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-xs text-gray-500">
                      <Eye className="w-3 h-3 mr-1" />
                      {post.views}
                    </span>
                    <Link 
                      to={`/blog/${post.id}`}
                      className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm"
                    >
                      Leer →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-indigo-600 text-white py-16">
        <div className="container-custom max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            ¿Quieres mantenerte actualizado?
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Suscríbete a nuestro newsletter y recibe las últimas novedades y tendencias directamente en tu correo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Tu correo electrónico"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
              Suscribirme
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BlogPage
