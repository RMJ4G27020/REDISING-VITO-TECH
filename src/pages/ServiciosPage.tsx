import React, { useEffect } from 'react'
import { 
  Wrench, 
  Network, 
  Settings, 
  Truck,
  ArrowRight,
  Clock,
  CheckCircle,
  Star,
  Users,
  Phone,
  Mail
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { Link } from 'react-router-dom'

const ServiciosPage: React.FC = () => {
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
    { label: 'Servicios', active: true }
  ]

  const serviceCategories = [
    {
      id: 'soporte',
      icon: Wrench,
      title: 'Soporte & Mantenimiento',
      description: 'Servicios integrales de soporte técnico, mantenimiento preventivo y correctivo para garantizar la continuidad operativa.',
      services: ['Soporte Técnico 24/7', 'Mantenimiento Preventivo', 'Reparaciones Especializadas', 'Pólizas de Soporte', 'Diagnóstico Remoto'],
      features: ['Respuesta en 4 horas', 'Técnicos certificados', 'Garantía extendida', 'Soporte remoto'],
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      route: '/servicios/soporte'
    },
    {
      id: 'infraestructura',
      icon: Network,
      title: 'Infraestructura IT',
      description: 'Diseño, implementación y gestión de infraestructura tecnológica robusta para empresas en crecimiento.',
      services: ['Cableado Estructurado', 'Redes Empresariales', 'Configuración de Servidores', 'Seguridad de Red', 'Monitoreo 24/7'],
      features: ['Certificación internacional', 'Garantía de por vida', 'Diseño personalizado', 'Escalabilidad'],
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      route: '/servicios/infraestructura'
    },
    {
      id: 'especializadas',
      icon: Settings,
      title: 'Soluciones Especializadas',
      description: 'Desarrollo e implementación de soluciones tecnológicas a medida para necesidades empresariales específicas.',
      services: ['Control de Acceso', 'Sistemas de Energía Solar', 'Maquila Especializada', 'Software a Medida', 'Integración de Sistemas'],
      features: ['Desarrollo personalizado', 'Integración completa', 'Capacitación incluida', 'Soporte continuo'],
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      route: '/servicios/especializadas'
    },
    {
      id: 'elevacion',
      icon: Truck,
      title: 'Plataformas de Elevación',
      description: 'Renta y venta de plataformas de elevación para trabajos en altura, mantenimiento industrial y construcción.',
      services: ['Plataformas Telescópicas', 'Plataformas Tijera', 'Plataformas Articuladas', 'Mantenimiento de Plataformas', 'Capacitación de Operadores'],
      features: ['Equipos certificados', 'Operadores capacitados', 'Mantenimiento incluido', 'Disponibilidad inmediata'],
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      route: '/servicios/elevacion'
    }
  ]

  const stats = [
    { number: '500+', label: 'Proyectos Completados', icon: CheckCircle },
    { number: '24/7', label: 'Soporte Disponible', icon: Clock },
    { number: '98%', label: 'Satisfacción Cliente', icon: Star },
    { number: '50+', label: 'Técnicos Certificados', icon: Users }
  ]

  const handleServiceClick = (_service: any) => {
    // Navigating to service
    // Aquí se implementará la navegación con React Router
  }
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <PageHero
        title="Nuestros"
        subtitle="Servicios"
        description="Servicios profesionales especializados para maximizar el rendimiento y la confiabilidad de tu infraestructura tecnológica."
        breadcrumbs={breadcrumbs}
      />

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-vito-blue rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl md:text-4xl font-black text-gray-900 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-semibold">
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              Categorías de Servicios
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Servicios especializados diseñados para garantizar el máximo rendimiento de tu tecnología.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {serviceCategories.map((service) => {
              const IconComponent = service.icon
              return (
                <div
                  key={service.id}
                  className={`${service.bgColor} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 cursor-pointer group border border-gray-100`}
                  onClick={() => handleServiceClick(service)}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <ArrowRight className="w-6 h-6 text-gray-400 group-hover:text-vito-blue group-hover:translate-x-1 transition-all" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-vito-blue transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Services List */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Servicios incluidos:</h4>
                    <ul className="space-y-2">
                      {service.services.slice(0, 3).map((serviceItem, serviceIndex) => (
                        <li key={serviceIndex} className="flex items-center text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-3" />
                          {serviceItem}
                        </li>
                      ))}
                      {service.services.length > 3 && (
                        <li className="text-vito-blue font-semibold">
                          +{service.services.length - 3} servicios más...
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Features */}
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <span
                          key={featureIndex}
                          className="bg-white text-gray-700 px-3 py-1 rounded-full text-sm font-medium border"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-900 text-white py-16 md:py-24">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-6">
              ¿Por qué elegir nuestros servicios?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Más de 11 años de experiencia respaldando el crecimiento tecnológico de empresas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-vito-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <Star className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Experiencia Comprobada</h3>
              <p className="text-gray-300">
                Más de una década implementando soluciones tecnológicas exitosas.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-vito-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Equipo Especializado</h3>
              <p className="text-gray-300">
                Técnicos certificados con experiencia en las últimas tecnologías.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-vito-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4">Garantía de Calidad</h3>
              <p className="text-gray-300">
                Comprometidos con la excelencia en cada proyecto que realizamos.
              </p>
            </div>
          </div>
        </div>
      </section>      {/* CTA Section */}
      <section className="bg-vito-light py-16">
        <div className="container-custom max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">
            ¿Listo para optimizar tu infraestructura?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Contáctanos para una consulta gratuita y descubre cómo podemos ayudarte a alcanzar tus objetivos tecnológicos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/#contacto"
              className="btn-primary text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 inline-flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" />
              Consulta Gratuita
            </Link>
            <Link 
              to="/nosotros#casos-exito"
              className="btn-secondary border-2 border-vito-blue text-vito-blue px-8 py-4 rounded-lg font-semibold hover:bg-vito-blue hover:text-white transition-all duration-300 inline-flex items-center justify-center"
            >
              <Star className="w-5 h-5 mr-2" />
              Ver Casos de Éxito
            </Link>
          </div>
          
          {/* Contact Information */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-3 text-gray-700">
              <Phone className="w-5 h-5 text-vito-blue" />
              <span className="font-medium">+52 (81) 1234-5678</span>
            </div>
            <div className="flex items-center justify-center space-x-3 text-gray-700">
              <Mail className="w-5 h-5 text-vito-blue" />
              <span className="font-medium">servicios@vitotechnologies.com</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServiciosPage
