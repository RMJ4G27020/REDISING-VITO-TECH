import React from 'react'
import { 
  Wrench, 
  Clock, 
  Phone, 
  Mail,
  CheckCircle,
  Users,
  Award,
  Shield,
  ArrowRight,
  Headphones,
  Settings,
  Calendar
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { Link } from 'react-router-dom'

const SoportePage: React.FC = () => {
  const breadcrumbs = [
    { label: 'Servicios', href: '/servicios' },
    { label: 'Soporte & Mantenimiento', active: true }
  ]

  const supportServices = [
    {
      icon: Headphones,
      title: 'Soporte Técnico 24/7',
      description: 'Asistencia técnica especializada disponible las 24 horas',
      features: ['Soporte telefónico', 'Asistencia remota', 'Chat en vivo', 'Ticket system'],
      price: 'Desde $2,500/mes'
    },    {
      icon: Settings,
      title: 'Mantenimiento Preventivo',
      description: 'Programa de mantenimiento para optimizar el rendimiento',
      features: ['Inspecciones regulares', 'Limpieza especializada', 'Calibración', 'Reportes detallados'],
      price: 'Desde $1,800/visita'
    },
    {
      icon: Wrench,
      title: 'Reparaciones Especializadas',
      description: 'Diagnóstico y reparación de equipos por técnicos certificados',
      features: ['Diagnóstico gratuito', 'Repuestos originales', 'Garantía de reparación', 'Servicio express'],
      price: 'Cotización personalizada'
    },
    {
      icon: Shield,
      title: 'Pólizas de Soporte',
      description: 'Cobertura completa con planes flexibles',
      features: ['Cobertura total', 'Repuestos incluidos', 'Visitas ilimitadas', 'Prioridad máxima'],
      price: 'Desde $5,000/año'
    }
  ]

  const benefits = [
    {
      icon: Clock,
      title: 'Respuesta Rápida',
      description: 'Tiempo de respuesta garantizado en menos de 4 horas'
    },
    {
      icon: Users,
      title: 'Técnicos Certificados',
      description: 'Personal especializado y certificado por fabricantes'
    },
    {
      icon: Award,
      title: 'Garantía Extendida',
      description: 'Cobertura adicional en todos nuestros servicios'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <PageHero
        title="Soporte &"
        subtitle="Mantenimiento"
        description="Servicios especializados de soporte técnico y mantenimiento para garantizar la continuidad operativa de tus equipos."
        breadcrumbs={breadcrumbs}
        backgroundGradient="from-blue-600 to-indigo-700"
      />

      {/* Benefits Section */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              Nuestros Servicios de Soporte
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Soluciones completas de soporte técnico adaptadas a las necesidades de tu empresa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {supportServices.map((service, index) => {
              const IconComponent = service.icon
              return (
                <div key={index} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                      <p className="text-gray-600 mb-4">{service.description}</p>
                      
                      <ul className="space-y-2 mb-4">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-blue-600">{service.price}</span>
                        <Link 
                          to="/#contacto"
                          className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center"
                        >
                          Solicitar <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container-custom max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            ¿Necesitas soporte inmediato?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Nuestro equipo de soporte está disponible para ayudarte cuando lo necesites.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto mb-8">
            <div className="bg-white/10 rounded-lg p-6">
              <Phone className="w-8 h-8 mx-auto mb-3" />
              <h3 className="font-bold mb-2">Llamada Inmediata</h3>
              <p className="text-blue-100 mb-3">+52 (811) 741-3496</p>
              <p className="text-sm text-blue-200">Disponible 24/7</p>
            </div>
            <div className="bg-white/10 rounded-lg p-6">
              <Mail className="w-8 h-8 mx-auto mb-3" />
              <h3 className="font-bold mb-2">Email de Soporte</h3>
              <p className="text-blue-100 mb-3">soporte@vitotechnologies.com</p>
              <p className="text-sm text-blue-200">Respuesta en 2 horas</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/#contacto"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 inline-flex items-center justify-center"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Agendar Visita
            </Link>
            <Link 
              to="/servicios"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Ver Otros Servicios
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SoportePage
