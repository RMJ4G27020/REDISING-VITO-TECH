import React, { useState, useEffect } from 'react'
import { 
  FileText, 
  Download, 
  Search, 
  Video,
  HelpCircle,
  Filter,
  Star,
  Eye,
  Phone,
  Mail
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { Link } from 'react-router-dom'

const RecursosPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('todos')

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

  const breadcrumbs = [
    { label: 'Recursos', active: true }
  ]

  const categories = [
    { id: 'todos', name: 'Todos los Recursos' },
    { id: 'manuales', name: 'Manuales Técnicos' },
    { id: 'guias', name: 'Guías de Instalación' },
    { id: 'videos', name: 'Videos Tutoriales' },
    { id: 'software', name: 'Software y Drivers' },
    { id: 'especificaciones', name: 'Especificaciones' }
  ]

  const resources = [
    {
      id: 1,
      title: 'Manual Técnico - Impresoras Zebra ZT400 Series',
      description: 'Guía completa de instalación, configuración y mantenimiento para la serie ZT400.',
      category: 'manuales',
      type: 'PDF',
      size: '2.4 MB',
      downloads: 1247,
      rating: 4.8,
      featured: true,
      image: '/api/placeholder/300/200'
    },
    {
      id: 2,
      title: 'Guía de Instalación - Sistema RFID',
      description: 'Paso a paso para la implementación de sistemas RFID en almacenes.',
      category: 'guias',
      type: 'PDF',
      size: '1.8 MB',
      downloads: 892,
      rating: 4.9,
      featured: true,
      image: '/api/placeholder/300/200'
    },
    {
      id: 3,
      title: 'Video Tutorial - Configuración de Terminales MC9300',
      description: 'Tutorial en video para configurar terminales móviles MC9300.',
      category: 'videos',
      type: 'MP4',
      size: '45 MB',
      downloads: 654,
      rating: 4.7,
      featured: false,
      image: '/api/placeholder/300/200'
    },
    {
      id: 4,
      title: 'Driver Pack - Escáneres Symbol',
      description: 'Pack completo de drivers para escáneres Symbol DS series.',
      category: 'software',
      type: 'ZIP',
      size: '125 MB',
      downloads: 2105,
      rating: 4.6,
      featured: true,
      image: '/api/placeholder/300/200'
    },
    {
      id: 5,
      title: 'Especificaciones Técnicas - Tablets ET5X',
      description: 'Documento detallado con especificaciones técnicas de tablets ET5X.',
      category: 'especificaciones',
      type: 'PDF',
      size: '890 KB',
      downloads: 445,
      rating: 4.5,
      featured: false,
      image: '/api/placeholder/300/200'
    },
    {
      id: 6,
      title: 'Manual de Mantenimiento - Impresoras Industriales',
      description: 'Procedimientos de mantenimiento preventivo y correctivo.',
      category: 'manuales',
      type: 'PDF',
      size: '3.2 MB',
      downloads: 756,
      rating: 4.8,
      featured: false,
      image: '/api/placeholder/300/200'
    }
  ]

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'todos' || resource.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const featuredResources = resources.filter(resource => resource.featured)

  const handleDownload = (_resourceId: number) => {
    // Download resource
    // Aquí se implementaría la lógica de descarga
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'PDF':
        return <FileText className="w-5 h-5" />
      case 'MP4':
        return <Video className="w-5 h-5" />
      case 'ZIP':
        return <Download className="w-5 h-5" />
      default:
        return <FileText className="w-5 h-5" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'PDF':
        return 'bg-red-100 text-red-700'
      case 'MP4':
        return 'bg-purple-100 text-purple-700'
      case 'ZIP':
        return 'bg-blue-100 text-blue-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <PageHero
        title="Centro de"
        subtitle="Recursos"
        description="Documentación técnica, guías, manuales y recursos especializados para optimizar el uso de nuestras soluciones tecnológicas."
        breadcrumbs={breadcrumbs}      />

      {/* Search and Filter Section */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar documentos, manuales, guías..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg text-lg focus:ring-2 focus:ring-vito-blue focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-4">
              <Filter className="text-gray-500 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vito-blue focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Resources */}
      {selectedCategory === 'todos' && (
        <section className="py-16">
          <div className="container-custom max-w-7xl mx-auto px-4">
            <div className="flex items-center mb-12">
              <Star className="w-8 h-8 text-yellow-500 mr-3" />
              <h2 className="text-3xl md:text-4xl font-black text-gray-900">
                Recursos Destacados
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredResources.map((resource) => (
                <div
                  key={resource.id}
                  className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
                >
                  <div className="h-48 bg-gradient-to-br from-vito-blue to-blue-600 flex items-center justify-center">
                    <div className="text-white text-center">
                      {getTypeIcon(resource.type)}
                      <div className="mt-2 font-semibold">{resource.type}</div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center ${getTypeColor(resource.type)}`}>
                        {getTypeIcon(resource.type)}
                        <span className="ml-2">{resource.type}</span>
                      </span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Eye className="w-4 h-4 mr-1" />
                        {resource.downloads}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                      {resource.title}
                    </h3>

                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {resource.description}
                    </p>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 mr-1" />
                        <span className="text-sm font-semibold text-gray-700">
                          {resource.rating}
                        </span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {resource.size}
                      </span>
                    </div>

                    <button
                      onClick={() => handleDownload(resource.id)}
                      className="w-full btn-primary text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center"
                    >
                      <Download className="w-5 h-5 mr-2" />
                      Descargar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Resources */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-12">
            {selectedCategory === 'todos' ? 'Todos los Recursos' : categories.find(c => c.id === selectedCategory)?.name}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredResources.map((resource) => (
              <div
                key={resource.id}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-lg ${getTypeColor(resource.type)}`}>
                      {getTypeIcon(resource.type)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {resource.title}
                      </h3>
                      <p className="text-gray-600">
                        {resource.description}
                      </p>
                    </div>
                  </div>
                  {resource.featured && (
                    <Star className="w-5 h-5 text-yellow-500" />
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{resource.size}</span>
                    <span>•</span>
                    <div className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {resource.downloads} descargas
                    </div>
                    <span>•</span>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 mr-1 text-yellow-500" />
                      {resource.rating}
                    </div>
                  </div>

                  <button
                    onClick={() => handleDownload(resource.id)}
                    className="btn-primary text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Descargar
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-16">
              <HelpCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No se encontraron recursos
              </h3>
              <p className="text-gray-600">
                Intenta con otros términos de búsqueda o cambia la categoría.
              </p>
            </div>
          )}
        </div>
      </section>      {/* Help Section */}
      <section className="py-16 bg-vito-blue text-white">
        <div className="container-custom max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            ¿Necesitas ayuda adicional?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Nuestro equipo de soporte está disponible para ayudarte con cualquier consulta técnica.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/#contacto"
              className="bg-white text-vito-blue px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 inline-flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              Contactar Soporte
            </Link>
            <Link 
              to="/#contacto"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-vito-blue transition-all duration-300 inline-flex items-center justify-center"
            >
              <Mail className="w-5 h-5 mr-2" />
              Solicitar Documento
            </Link>
          </div>
          
          {/* FAQ Section */}
          <div className="mt-16 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-8">Preguntas Frecuentes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="bg-white/10 p-6 rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center">
                  <HelpCircle className="w-5 h-5 mr-2" />
                  ¿Cómo descargo los manuales?
                </h4>
                <p className="text-blue-100 text-sm">
                  Simplemente haz clic en el botón de descarga junto al documento que necesites. Los archivos se descargarán directamente a tu dispositivo.
                </p>
              </div>
              <div className="bg-white/10 p-6 rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center">
                  <HelpCircle className="w-5 h-5 mr-2" />
                  ¿Necesito registro para acceder?
                </h4>
                <p className="text-blue-100 text-sm">
                  La mayoría de recursos están disponibles sin registro. Para documentos especializados puede requerirse autenticación.
                </p>
              </div>
              <div className="bg-white/10 p-6 rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center">
                  <HelpCircle className="w-5 h-5 mr-2" />
                  ¿Con qué frecuencia se actualizan?
                </h4>
                <p className="text-blue-100 text-sm">
                  Nuestros recursos se actualizan constantemente. Las versiones más recientes siempre están disponibles en esta sección.
                </p>
              </div>
              <div className="bg-white/10 p-6 rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center">
                  <HelpCircle className="w-5 h-5 mr-2" />
                  ¿Puedo solicitar documentos específicos?
                </h4>
                <p className="text-blue-100 text-sm">
                  Sí, contáctanos si necesitas documentación específica que no esté disponible en nuestro catálogo actual.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default RecursosPage
