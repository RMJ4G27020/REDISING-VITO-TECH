import React from 'react'
import { 
  Printer, 
  Smartphone, 
  Monitor, 
  Shield, 
  Network,
  Battery,
  ArrowRight,
  Zap
} from 'lucide-react'

const ProductosPage: React.FC = () => {
  const productCategories = [
    {
      id: 'impresion',
      icon: Printer,
      title: 'Impresión & Identificación',
      description: 'Soluciones completas de impresión, escaneo y consumibles para identificación automática.',
      subcategories: ['Impresoras de Escritorio', 'Impresoras Industriales', 'Escáneres Fijos', 'Escáneres Portátiles', 'Etiquetas y Ribbons'],
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      route: '/productos/impresion'
    },
    {
      id: 'movilidad',
      icon: Smartphone,
      title: 'Movilidad Empresarial',
      description: 'Terminales móviles, tablets y dispositivos RFID para optimizar operaciones empresariales.',
      subcategories: ['Terminales de Almacén', 'Tablets Industriales', 'Dispositivos RFID', 'Lectores Móviles', 'Accesorios'],
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      route: '/productos/movilidad'
    },
    {
      id: 'computo',
      icon: Monitor,
      title: 'Tecnología & Cómputo',
      description: 'Equipos de cómputo, accesorios y soluciones tecnológicas para todas las necesidades.',
      subcategories: ['Computadoras de Escritorio', 'Laptops Empresariales', 'Equipos Gaming', 'Accesorios', 'Periféricos'],
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'bg-indigo-50',
      route: '/productos/computo'
    },
    {
      id: 'seguridad',
      icon: Shield,
      title: 'Seguridad & Vigilancia',
      description: 'Sistemas integrales de seguridad, videovigilancia y control de acceso.',
      subcategories: ['Cámaras CCTV', 'Sistemas de Alarma', 'Control de Acceso', 'Video Porteros', 'Protección Perimetral'],
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      route: '/productos/seguridad'
    },
    {
      id: 'redes',
      icon: Network,
      title: 'Redes & Comunicación',
      description: 'Infraestructura de red, comunicaciones y conectividad empresarial.',
      subcategories: ['Equipos de Red', 'Sistemas WLAN', 'Radio Comunicación', 'Servidores', 'Accesorios de Red'],
      color: 'from-cyan-500 to-cyan-600',
      bgColor: 'bg-cyan-50',
      route: '/productos/redes'
    },
    {
      id: 'energia',
      icon: Battery,
      title: 'Energía & Protección',
      description: 'Sistemas de respaldo energético, UPS y protección para continuidad operativa.',
      subcategories: ['Sistemas UPS', 'Baterías', 'Fuentes de Poder', 'PDU', 'Lámparas de Emergencia'],
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-50',
      route: '/productos/energia'
    }
  ]

  const handleCategoryClick = (category: any) => {
    console.log(`Navegando a categoría: ${category.title}`)
    // Aquí se implementará la navegación con React Router
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-vito-blue to-blue-800 text-white py-16 md:py-24">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              Nuestros <span className="text-vito-light">Productos</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Descubre nuestra amplia gama de soluciones tecnológicas diseñadas para 
              impulsar la eficiencia y productividad de tu empresa.
            </p>
            <div className="mt-8 flex items-center justify-center space-x-4 text-blue-200">
              <Zap className="w-6 h-6" />
              <span className="text-lg font-semibold">+1000 productos disponibles</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 md:py-24">
        <div className="container-custom max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
              Categorías de Productos
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explora nuestras categorías especializadas y encuentra la solución perfecta para tu negocio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productCategories.map((category) => {
              const IconComponent = category.icon
              return (
                <div
                  key={category.id}
                  className={`${category.bgColor} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 cursor-pointer group border border-gray-100`}
                  onClick={() => handleCategoryClick(category)}
                >
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-vito-blue transition-colors">
                    {category.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Subcategories */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Incluye:</h4>
                    <ul className="space-y-2">
                      {category.subcategories.slice(0, 3).map((sub, subIndex) => (
                        <li key={subIndex} className="flex items-center text-gray-600">
                          <div className="w-2 h-2 bg-vito-blue rounded-full mr-3"></div>
                          {sub}
                        </li>
                      ))}
                      {category.subcategories.length > 3 && (
                        <li className="text-vito-blue font-semibold">
                          +{category.subcategories.length - 3} más...
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="flex items-center justify-between">
                    <span className="text-vito-blue font-semibold">Ver productos</span>
                    <ArrowRight className="w-5 h-5 text-vito-blue group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-16">
        <div className="container-custom max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">
            ¿No encuentras lo que buscas?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Nuestro equipo de especialistas puede ayudarte a encontrar la solución perfecta para tus necesidades específicas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
              Contactar Especialista
            </button>
            <button className="btn-secondary border-2 border-vito-blue text-vito-blue px-8 py-4 rounded-lg font-semibold hover:bg-vito-blue hover:text-white transition-all duration-300">
              Solicitar Cotización
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProductosPage
