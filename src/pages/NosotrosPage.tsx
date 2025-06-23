import React from 'react'
import { 
  Building2, 
  Target, 
  Users, 
  Award, 
  Star,
  Globe,
  Shield,
  Zap,
  Heart,
  TrendingUp
} from 'lucide-react'

const NosotrosPage: React.FC = () => {
  const historyMilestones = [
    {
      year: '2013',
      title: 'Fundación de VITO Technologies',
      description: 'Iniciamos operaciones con el objetivo de transformar empresas a través de la tecnología.'
    },
    {
      year: '2015',
      title: 'Expansión de Servicios',
      description: 'Ampliamos nuestro portafolio incluyendo soluciones de identificación automática y movilidad empresarial.'
    },
    {
      year: '2018',
      title: 'Alianzas Estratégicas',
      description: 'Establecimos partnerships con las principales marcas tecnológicas a nivel mundial.'
    },
    {
      year: '2020',
      title: 'Transformación Digital',
      description: 'Lideramos la adopción de soluciones digitales durante la pandemia.'
    },
    {
      year: '2023',
      title: 'Innovación Continua',
      description: 'Más de 500 empresas confían en nuestras soluciones tecnológicas.'
    }
  ]

  const values = [
    {
      icon: Shield,
      title: 'Confiabilidad',
      description: 'Ofrecemos soluciones robustas y confiables que nuestros clientes pueden depender.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Zap,
      title: 'Innovación',
      description: 'Mantenemos la vanguardia tecnológica para ofrecer las mejores soluciones del mercado.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Heart,
      title: 'Compromiso',
      description: 'Nos comprometemos con el éxito de nuestros clientes y su crecimiento empresarial.',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: TrendingUp,
      title: 'Excelencia',
      description: 'Buscamos la excelencia en cada proyecto y en cada interacción con nuestros clientes.',
      color: 'from-green-500 to-green-600'
    }
  ]

  const partners = [
    {
      name: 'Zebra Technologies',
      description: 'Líder mundial en soluciones de identificación automática',
      logo: '/assets/partners/zebra.png' // placeholder
    },
    {
      name: 'Honeywell',
      description: 'Tecnología industrial y soluciones de automatización',
      logo: '/assets/partners/honeywell.png' // placeholder
    },
    {
      name: 'Datalogic',
      description: 'Soluciones de captura de datos y automatización industrial',
      logo: '/assets/partners/datalogic.png' // placeholder
    },
    {
      name: 'Impinj',
      description: 'Plataforma de conectividad RFID líder en el mercado',
      logo: '/assets/partners/impinj.png' // placeholder
    }
  ]

  const successCases = [
    {
      company: 'Grupo Industrial Saltillo',
      industry: 'Manufactura Automotriz',
      challenge: 'Optimización de procesos de producción y trazabilidad',
      solution: 'Implementación de sistema RFID para seguimiento de componentes',
      results: ['40% reducción en tiempo de búsqueda', '25% mejora en eficiencia', '99.9% precisión en inventarios'],
      icon: Building2
    },
    {
      company: 'Liverpool',
      industry: 'Retail',
      challenge: 'Gestión de inventarios en múltiples sucursales',
      solution: 'Sistema integrado de códigos de barras y terminales móviles',
      results: ['60% reducción en tiempo de inventario', '35% mejora en precisión', '50% menos errores manuales'],
      icon: Users
    },
    {
      company: 'CEMEX',
      industry: 'Construcción',
      challenge: 'Control de activos y equipos en múltiples obras',
      solution: 'Plataforma de rastreo con tecnología GPS y RFID',
      results: ['30% reducción en pérdida de equipos', '45% mejora en utilización', '20% ahorro en costos operativos'],
      icon: Globe
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-vito-blue to-vito-dark-blue text-white py-20">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Acerca de VITO Technologies</h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Más de 11 años transformando empresas con tecnología de vanguardia. 
              Somos líderes en soluciones de identificación automática, movilidad empresarial y tecnología industrial.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl font-bold">500+</div>
                <div className="text-sm opacity-90">Empresas Atendidas</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl font-bold">11+</div>
                <div className="text-sm opacity-90">Años de Experiencia</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl font-bold">25+</div>
                <div className="text-sm opacity-90">Alianzas Estratégicas</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Historia de VITO Technologies */}
      <section id="historia" className="py-16">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Historia de VITO Technologies</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nuestro viaje desde una startup visionaria hasta convertirnos en líderes del sector tecnológico empresarial.
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-vito-blue"></div>
            
            {historyMilestones.map((milestone, index) => (
              <div key={index} className={`flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                  <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div className="text-2xl font-bold text-vito-blue mb-2">{milestone.year}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
                
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-vito-blue rounded-full border-4 border-white shadow-lg"></div>
                
                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Misión, Visión y Valores */}
      <section id="mision-vision" className="py-16 bg-white">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Misión, Visión y Valores</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Misión */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8">
              <div className="flex items-center mb-6">
                <Target className="w-8 h-8 text-vito-blue mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">Nuestra Misión</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Transformar la operación de las empresas a través de soluciones tecnológicas innovadoras, 
                proporcionando herramientas de identificación automática, movilidad empresarial y tecnología 
                industrial que optimicen sus procesos y potencien su crecimiento.
              </p>
            </div>

            {/* Visión */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-8">
              <div className="flex items-center mb-6">
                <Globe className="w-8 h-8 text-orange-600 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">Nuestra Visión</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Ser la empresa líder en México en soluciones tecnológicas empresariales, reconocida por 
                nuestra innovación, calidad de servicio y capacidad de transformar digitalmente a las 
                organizaciones hacia un futuro más eficiente y competitivo.
              </p>
            </div>
          </div>

          {/* Valores */}
          <div>
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">Nuestros Valores</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => {
                const IconComponent = value.icon
                return (
                  <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow group">
                    <div className={`w-12 h-12 bg-gradient-to-r ${value.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h4>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Alianzas Estratégicas */}
      <section id="alianzas" className="py-16">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Alianzas Estratégicas</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trabajamos con las marcas tecnológicas más reconocidas del mundo para ofrecer 
              las mejores soluciones a nuestros clientes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partners.map((partner, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow text-center group">
                <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                  <Award className="w-10 h-10 text-vito-blue" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{partner.name}</h3>
                <p className="text-gray-600 text-sm">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Casos de Éxito */}
      <section id="casos-exito" className="py-16 bg-white">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Casos de Éxito</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Historias reales de transformación digital que demuestran el impacto de nuestras soluciones 
              en empresas líderes de diferentes industrias.
            </p>
          </div>

          <div className="space-y-8">
            {successCases.map((case_item, index) => {
              const IconComponent = case_item.icon
              return (
                <div key={index} className="bg-gradient-to-r from-gray-50 to-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                    <div className="lg:w-1/3">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-vito-blue rounded-lg flex items-center justify-center mr-4">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{case_item.company}</h3>
                          <p className="text-vito-blue font-medium">{case_item.industry}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="lg:w-2/3">
                      <div className="grid md:grid-cols-3 gap-6">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Desafío</h4>
                          <p className="text-gray-600 text-sm">{case_item.challenge}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Solución</h4>
                          <p className="text-gray-600 text-sm">{case_item.solution}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Resultados</h4>
                          <ul className="text-gray-600 text-sm space-y-1">
                            {case_item.results.map((result, resultIndex) => (
                              <li key={resultIndex} className="flex items-center">
                                <Star className="w-3 h-3 text-green-500 mr-2 flex-shrink-0" />
                                {result}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-br from-vito-blue to-vito-dark-blue text-white">
        <div className="container-custom max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">¿Listo para Transformar tu Empresa?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Únete a las más de 500 empresas que han confiado en VITO Technologies para su transformación digital.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#contacto" 
              className="bg-white text-vito-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Solicitar Consultoría
            </a>
            <a 
              href="/productos" 
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-vito-blue transition-colors"
            >
              Ver Nuestros Productos
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default NosotrosPage
