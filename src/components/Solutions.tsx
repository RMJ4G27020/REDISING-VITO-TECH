import React from 'react'
import { 
  QrCode, 
  Smartphone, 
  Printer, 
  Truck,
  ArrowRight,
  Network,
  Settings
} from 'lucide-react'
import { useSecurity } from '../hooks/useSecurity'

const Solutions: React.FC = () => {
  const { safeNavigate } = useSecurity()

  const solutions = [
    {
      icon: Printer,
      title: 'Impresoras',
      description: 'Impresoras de escritorio, oficina, punto de venta, industriales y portátiles para todas las necesidades empresariales.',
      features: ['De Escritorio', 'De Oficina', 'Punto de Venta', 'Industriales', 'Portátiles'],
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: QrCode,
      title: 'Escáneres',
      description: 'Escáneres de montaje fijo, uso general e industriales para identificación automática y captura de datos.',
      features: ['Montaje Fijo', 'Uso General', 'Industriales', 'RFID'],
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Settings,
      title: 'Consumibles',
      description: 'Etiquetas, ribbon, tarjetas PVC, tóner y tinta para mantener sus equipos funcionando óptimamente.',
      features: ['Etiquetas', 'Ribbon', 'Tarjetas PVC', 'Tóner y Tinta'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Smartphone,
      title: 'Terminales',
      description: 'Terminales de almacén, uso general, industriales, RFID y tablets para movilidad empresarial.',
      features: ['De Almacén', 'Uso General', 'Industriales', 'RFID', 'Tablets'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Settings,
      title: 'Cómputo',
      description: 'Accesorios, computadoras de escritorio, laptops y equipos gaming para todas las necesidades informáticas.',
      features: ['Accesorios', 'Escritorio', 'Laptops', 'Gaming'],
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: Settings,
      title: 'Seguridad',
      description: 'Alarmas, CCTV, protección perimetral y video porteros para seguridad integral de instalaciones.',
      features: ['Alarmas', 'CCTV', 'Protección Perimetral', 'Video Porteros'],
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Network,
      title: 'Redes y Comunicación',
      description: 'Accesorios de red, equipos WLAN, radio comunicación y servidores para conectividad empresarial.',
      features: ['Accesorios de Red', 'WLAN/Inalámbrico', 'Radio Comunicación', 'Servidores'],
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      icon: Settings,
      title: 'Protección y Energía',
      description: 'Baterías, fuentes de poder, lámparas de emergencia y sistemas UPS para continuidad operativa.',
      features: ['Baterías', 'Fuentes de Poder', 'Lámparas de Emergencia', 'PDU/UPS/Respaldos'],
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      icon: Settings,
      title: 'Soporte y Mantenimiento',
      description: 'Instalación, mantenimiento, soporte técnico especializado y pólizas de soporte para equipos.',
      features: ['Instalación', 'Mantenimiento', 'Soporte Técnico', 'Pólizas'],
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: Network,
      title: 'Infraestructura IT',
      description: 'Cableado estructurado, cableado de red y networking para infraestructura tecnológica robusta.',
      features: ['Cableado Estructurado', 'Cableado de Red', 'Networking'],
      color: 'from-blue-600 to-blue-700'
    },
    {
      icon: Settings,
      title: 'Soluciones Especializadas',
      description: 'Control de acceso, energía solar, maquila y software a medida para necesidades específicas.',
      features: ['Control de Acceso', 'Energía Solar', 'Maquila', 'Software a Medida'],
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: Truck,
      title: 'Plataformas de Elevación',
      description: 'Plataformas telescópicas, tijera y articuladas para trabajos en altura y mantenimiento industrial.',
      features: ['Telescópica', 'Tijera', 'Articuladas'],
      color: 'from-orange-600 to-orange-700'
    }
  ]

  const handleViewMore = (solutionTitle: string) => {
    // Map solution titles to routes
    const solutionRoutes: { [key: string]: string } = {
      'Impresoras': '/productos/impresion',
      'Escáneres': '/productos/impresion',
      'Consumibles': '/productos/impresion',
      'Terminales': '/productos/movilidad',
      'Cómputo': '/productos/computo',
      'Seguridad': '/productos/seguridad',
      'Redes y Comunicación': '/productos/redes',
      'Protección y Energía': '/productos/energia',
      'Soporte y Mantenimiento': '/servicios/soporte',
      'Infraestructura IT': '/servicios/infraestructura',
      'Soluciones Especializadas': '/servicios/especializadas',
      'Plataformas de Elevación': '/servicios/elevacion'
    }
    
    const route = solutionRoutes[solutionTitle] || '/productos'
    safeNavigate(route)
  }

  const handleConsultancy = () => {
    safeNavigate('/contacto')
  }

  const handleSuccessCases = () => {
    safeNavigate('/blog/casos-exito')
  }

  return (
    <section id="soluciones" className="section-padding bg-vito-gray">
      <div className="container-custom max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-vito-blue font-semibold text-lg">Nuestras Especialidades</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mt-2 mb-6 leading-tight">
            Soluciones tecnológicas 
            <span className="gradient-text block mt-2">
              que transforman empresas
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ofrecemos soluciones integrales especializadas en cada área de tecnología empresarial, 
            respaldadas por las marcas líderes del mercado y nuestro servicio técnico especializado.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => {
            const IconComponent = solution.icon
            return (
              <div 
                key={index}
                className="card-hover bg-white rounded-xl p-8 shadow-lg border border-gray-100 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-r ${solution.color} rounded-xl flex items-center justify-center mb-6`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-4">{solution.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{solution.description}</p>

                {/* Features */}
                <div className="mb-6">
                  <ul className="space-y-2">
                    {solution.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-vito-blue rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <button
                  onClick={() => handleViewMore(solution.title)}
                  className="text-vito-blue font-semibold flex items-center hover:text-vito-dark-blue transition-colors group"
                >
                  Ver más
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              ¿Necesitas una solución personalizada?
            </h3>
            <p className="text-gray-600 mb-6">
              Nuestro equipo de expertos puede diseñar una solución específica para las necesidades de tu empresa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={handleConsultancy}
                className="btn-primary text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
              >
                Solicitar consultoría
              </button>
              <button 
                onClick={handleSuccessCases}
                className="border-2 border-vito-blue text-vito-blue px-8 py-3 rounded-lg font-semibold hover:bg-vito-blue hover:text-white transition-all duration-300"
              >
                Ver casos de éxito
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Solutions