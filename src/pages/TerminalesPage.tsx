import React, { useState, useMemo, useCallback, memo } from 'react'
import { motion } from 'framer-motion'
import { 
  Smartphone,
  Package,
  Building2,
  Radio,
  TabletSmartphone,
  Check,
  ArrowRight,
  Star,
  Award,
  Wifi,
  Users,
  Zap,
  Shield,
  MessageCircle
} from 'lucide-react'
import PageHero from '../components/PageHero'
// import AnimatedMetricCard from '../components/AnimatedMetricCard' // Comentado - no existe en esta versión

const TerminalesPage: React.FC = memo(() => {
  const [activeCategory, setActiveCategory] = useState('almacen')

  const metrics = useMemo(() => [
    { icon: Smartphone, value: 120, target: 120, label: 'Modelos Disponibles', color: 'blue' as const },
    { icon: Star, value: 99, target: 100, label: 'Uptime Garantizado', unit: '%', color: 'green' as const },
    { icon: Award, value: 18, target: 18, label: 'Años de Experiencia', color: 'yellow' as const },
    { icon: Building2, value: 500, target: 500, label: 'Empresas Atendidas', color: 'purple' as const }
  ], [])

  const terminalCategories = useMemo(() => [
    {
      id: 'almacen',
      icon: Package,
      title: 'De Almacén',
      description: 'Terminales robustas diseñadas específicamente para operaciones de almacén y logística.',
      features: ['Pantalla resistente', 'Batería de larga duración', 'Escáner integrado', 'Wi-Fi empresarial'],
      products: ['Terminal con pistola', 'Terminal de mano', 'Terminal vehicular', 'Terminal ring scanner'],
      applications: ['Recepción de mercancía', 'Picking y packing', 'Inventarios', 'Shipping'],
      specifications: {
        'Sistema Operativo': 'Android 11/Windows CE',
        'Pantalla': '3.5" - 5.5" táctil resistiva',
        'Escáner': '1D/2D integrado',
        'Conectividad': 'Wi-Fi, Bluetooth, 4G'
      },
      color: 'blue'
    },
    {
      id: 'uso-general',
      icon: Smartphone,
      title: 'De Uso General',
      description: 'Terminales versátiles para aplicaciones comerciales y empresariales diversas.',
      features: ['Diseño ergonómico', 'Múltiples opciones de conectividad', 'Interfaz intuitiva', 'Aplicaciones personalizables'],
      products: ['Terminal básica', 'Terminal táctil', 'Terminal con teclado', 'Terminal compacta'],
      applications: ['Retail', 'Servicios', 'Inventario básico', 'Control de activos'],
      specifications: {
        'Sistema Operativo': 'Android 10+',
        'Pantalla': '4" táctil capacitiva',
        'Memoria': '2-4GB RAM, 16-32GB Storage',
        'Conectividad': 'Wi-Fi, Bluetooth'
      },
      color: 'green'
    },
    {
      id: 'industriales',
      icon: Building2,
      title: 'Industriales',
      description: 'Terminales ultra-resistentes para entornos industriales extremos y condiciones adversas.',
      features: ['Certificación IP67/68', 'Resistencia a caídas', 'Pantalla antirreflejos', 'Temperatura extrema'],
      products: ['Terminal ultra-robusta', 'Terminal intrinsically safe', 'Terminal para minería', 'Terminal para petróleo'],
      applications: ['Manufactura', 'Minería', 'Petróleo y gas', 'Construcción'],
      specifications: {
        'Resistencia': 'IP67/68, MIL-STD-810G',
        'Temperatura': '-20°C a +60°C',
        'Caídas': 'Hasta 2.5m sobre concreto',
        'Certificaciones': 'ATEX, IECEx disponibles'
      },
      color: 'orange'
    },
    {
      id: 'rfid',
      icon: Radio,
      title: 'RFID',
      description: 'Terminales especializadas con capacidades RFID para trazabilidad y gestión de activos.',
      features: ['Lector RFID UHF', 'Lectura masiva', 'Antena direccional', 'Software especializado'],
      products: ['Terminal RFID handheld', 'Terminal RFID fija', 'Terminal NFC', 'Terminal dual RFID/Barcode'],
      applications: ['Gestión de activos', 'Trazabilidad', 'Control de inventario', 'Seguimiento de productos'],
      specifications: {
        'Frecuencia RFID': '865-928 MHz (UHF)',
        'Rango de lectura': 'Hasta 15 metros',
        'Protocolos': 'EPC Gen2, ISO 18000-6C',
        'Velocidad': 'Hasta 1000 tags/segundo'
      },
      color: 'purple'
    },
    {
      id: 'tableta',
      icon: TabletSmartphone,
      title: 'Tableta',
      description: 'Tabletas industriales y comerciales para aplicaciones empresariales avanzadas.',
      features: ['Pantalla grande', 'Android empresarial', 'Accesorios modulares', 'Gestión centralizada'],
      products: ['Tableta robusta 8"', 'Tableta robusta 10"', 'Tableta con teclado', 'Tableta vehicular'],
      applications: ['Campo de servicio', 'Presentaciones', 'Captura de datos', 'Aplicaciones móviles'],
      specifications: {
        'Pantalla': '8" - 12" Full HD',
        'Procesador': 'Octa-core 2.2GHz',
        'RAM': '4-8GB',
        'Batería': '8-12 horas uso continuo'
      },
      color: 'indigo'
    }
  ], [])

  const benefits = useMemo(() => [
    {
      icon: Shield,
      title: 'Máxima Durabilidad',
      description: 'Equipos diseñados para resistir las condiciones más extremas.'
    },
    {
      icon: Wifi,
      title: 'Conectividad Total',
      description: 'Wi-Fi, Bluetooth, 4G/5G para estar siempre conectado.'
    },
    {
      icon: Zap,
      title: 'Alto Rendimiento',
      description: 'Procesadores potentes para aplicaciones exigentes.'
    },
    {
      icon: Users,
      title: 'Soporte Integral',
      description: 'Servicio técnico especializado y capacitación incluida.'
    }
  ], [])

  const handleWhatsAppContact = useCallback(() => {
    const category = terminalCategories.find(cat => cat.id === activeCategory)?.title || 'terminales'
    const message = encodeURIComponent(`Hola, me interesa conocer más sobre terminales ${category} de VITO TECH`)
    window.open(`https://wa.me/59898765432?text=${message}`, '_blank')
  }, [activeCategory, terminalCategories])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <PageHero
        title="Terminales Móviles"
        subtitle="Soluciones de movilidad empresarial para optimizar tus operaciones"
      />

      {/* Metrics Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Líderes en Movilidad Empresarial
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Terminales móviles de última generación para cada industria y aplicación específica.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* <AnimatedMetricCard {...metric} /> */}
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{metric.value}{metric.unit || ''}</div>
                  <div className="text-gray-600">{metric.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Categorías de Terminales
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Encuentra la terminal perfecta para tu aplicación específica.
            </p>
          </motion.div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {terminalCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeCategory === category.id
                    ? `bg-${category.color}-500 text-white shadow-lg`
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>

          {/* Active Category Details */}
          {terminalCategories.map((category) => (
            activeCategory === category.id && (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
              >
                <div>
                  <div className={`flex items-center justify-center w-20 h-20 bg-${category.color}-100 rounded-2xl mb-6`}>
                    <category.icon className={`w-10 h-10 text-${category.color}-600`} />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">{category.title}</h3>
                  <p className="text-lg text-gray-600 mb-6">{category.description}</p>

                  <div className="space-y-3 mb-8">
                    <h4 className="text-xl font-semibold text-gray-900">Características Principales:</h4>
                    {category.features.map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <Check className="w-5 h-5 text-green-500 mr-3" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 mb-8">
                    <h4 className="text-xl font-semibold text-gray-900">Productos Disponibles:</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {category.products.map((product, index) => (
                        <span
                          key={index}
                          className={`px-3 py-2 bg-${category.color}-50 text-${category.color}-700 rounded-lg text-sm font-medium border border-${category.color}-200`}
                        >
                          • {product}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xl font-semibold text-gray-900">Aplicaciones:</h4>
                    <div className="flex flex-wrap gap-2">
                      {category.applications.map((app, index) => (
                        <span
                          key={index}
                          className={`px-3 py-1 bg-${category.color}-100 text-${category.color}-700 rounded-full text-sm font-medium`}
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8">
                  <h4 className="text-xl font-semibold text-gray-900 mb-6">Especificaciones Técnicas</h4>
                  <div className="space-y-4">
                    {Object.entries(category.specifications).map(([key, value], index) => (
                      <div key={index} className="flex justify-between items-start py-2 border-b border-gray-200">
                        <span className="text-gray-600 flex-1 font-medium">{key}</span>
                        <span className="text-gray-900 flex-1 text-right font-semibold">{value}</span>
                      </div>
                    ))}
                  </div>

                  <motion.button
                    onClick={handleWhatsAppContact}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full mt-6 px-6 py-3 bg-${category.color}-500 text-white font-semibold rounded-lg hover:bg-${category.color}-600 transition-colors duration-300 flex items-center justify-center`}
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Consultar Disponibilidad
                  </motion.button>
                </div>
              </motion.div>
            )
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ventajas de Nuestras Terminales
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tecnología de vanguardia respaldada por el mejor servicio y soporte técnico.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              ¿Necesitas una solución de movilidad personalizada?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Nuestros especialistas diseñarán la solución perfecta para optimizar tus operaciones móviles.
            </p>
            <motion.button
              onClick={handleWhatsAppContact}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-4 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors duration-300 shadow-lg"
            >
              <span className="mr-2">💬</span>
              Consultar Especialista
              <ArrowRight className="w-5 h-5 ml-2" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
})

TerminalesPage.displayName = 'TerminalesPage'

export default TerminalesPage