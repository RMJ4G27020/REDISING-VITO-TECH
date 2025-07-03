import React, { useState, useMemo, useCallback, memo } from 'react'
import { motion } from 'framer-motion'
import { 
  Scan,
  Monitor,
  Smartphone,
  Building2,
  Check,
  ArrowRight,
  Star,
  Award,
  Users,
  Settings,
  Zap,
  MessageCircle
} from 'lucide-react'
import PageHero from '../components/PageHero'
// import AnimatedMetricCard from '../components/AnimatedMetricCard' // Comentado - no existe en esta versión

const EscaneresPage: React.FC = memo(() => {
  const [activeCategory, setActiveCategory] = useState('general')

  const metrics = useMemo(() => [
    { icon: Scan, value: 150, target: 150, label: 'Modelos Disponibles', color: 'blue' as const },
    { icon: Star, value: 98, target: 100, label: 'Precisión de Escaneo', unit: '%', color: 'green' as const },
    { icon: Award, value: 20, target: 20, label: 'Años de Experiencia', color: 'yellow' as const },
    { icon: Building2, value: 800, target: 800, label: 'Clientes Satisfechos', color: 'purple' as const }
  ], [])

  const scannerCategories = useMemo(() => [
    {
      id: 'montaje-fijo',
      icon: Monitor,
      title: 'De Montaje Fijo',
      description: 'Escáneres integrados para puntos de venta y aplicaciones automatizadas con montaje permanente.',
      features: ['Lectura omnidireccional', 'Instalación permanente', 'Alta velocidad', 'Resistencia industrial'],
      applications: ['Puntos de venta', 'Líneas de producción', 'Control de acceso', 'Automatización'],
      color: 'blue'
    },
    {
      id: 'uso-general',
      icon: Smartphone,
      title: 'De Uso General',
      description: 'Escáneres versátiles para aplicaciones comerciales y de oficina con gran flexibilidad de uso.',
      features: ['Portabilidad', 'Múltiples interfaces', 'Fácil configuración', 'Lectura 1D y 2D'],
      applications: ['Retail', 'Inventarios', 'Bibliotecas', 'Oficinas'],
      color: 'green'
    },
    {
      id: 'industriales',
      icon: Building2,
      title: 'Industriales',
      description: 'Escáneres robustos diseñados para entornos industriales extremos con máxima durabilidad.',
      features: ['Resistencia IP65/67', 'Rango extendido', 'Temperatura extrema', 'Resistencia a caídas'],
      applications: ['Almacenes', 'Manufactura', 'Logística', 'Minería'],
      color: 'orange'
    }
  ], [])

  const specifications = useMemo(() => ({
    'montaje-fijo': [
      { label: 'Tipo de Montaje', value: 'Fijo integrado' },
      { label: 'Ángulo de Lectura', value: '360° omnidireccional' },
      { label: 'Velocidad', value: 'Hasta 1,500 escaneos/seg' },
      { label: 'Resistencia', value: 'IP54 estándar' }
    ],
    'uso-general': [
      { label: 'Ergonomía', value: 'Diseño liviano' },
      { label: 'Conectividad', value: 'USB, Bluetooth, Wi-Fi' },
      { label: 'Velocidad', value: 'Hasta 550 escaneos/seg' },
      { label: 'Compatibilidad', value: 'Códigos 1D/2D/PDF417' }
    ],
    'industriales': [
      { label: 'Resistencia', value: 'IP65/67' },
      { label: 'Caídas', value: 'Hasta 3m sobre concreto' },
      { label: 'Temperatura', value: '-30°C a +60°C' },
      { label: 'Rango', value: 'Hasta 15 metros' }
    ]
  }), [])

  const benefits = useMemo(() => [
    {
      icon: Zap,
      title: 'Alta Velocidad',
      description: 'Escaneo rápido y preciso para maximizar la productividad.'
    },
    {
      icon: Settings,
      title: 'Fácil Configuración',
      description: 'Setup intuitivo con software de configuración avanzado.'
    },
    {
      icon: Award,
      title: 'Calidad Premium',
      description: 'Productos de marcas líderes con garantía extendida.'
    },
    {
      icon: Users,
      title: 'Soporte Especializado',
      description: 'Asistencia técnica 24/7 con expertos certificados.'
    }
  ], [])

  const handleWhatsAppContact = useCallback(() => {
    const category = scannerCategories.find(cat => cat.id === activeCategory)?.title || 'escáneres'
    const message = encodeURIComponent(`Hola, me interesa conocer más sobre ${category} de VITO TECH`)
    window.open(`https://wa.me/59898765432?text=${message}`, '_blank')
  }, [activeCategory, scannerCategories])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <PageHero
        title="Escáneres Profesionales"
        subtitle="Tecnología de escaneo avanzada para cada aplicación empresarial"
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
              Líderes en Tecnología de Escaneo
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Soluciones de escaneo para cada industria, desde aplicaciones básicas hasta entornos industriales extremos.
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
              Categorías de Escáneres
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Encuentra el escáner perfecto para tu aplicación específica.
            </p>
          </motion.div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {scannerCategories.map((category) => (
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
          {scannerCategories.map((category) => (
            activeCategory === category.id && (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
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
                    {specifications[category.id as keyof typeof specifications].map((spec, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200">
                        <span className="text-gray-600">{spec.label}</span>
                        <span className="font-semibold text-gray-900">{spec.value}</span>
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
              ¿Por qué elegir nuestros escáneres?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ofrecemos más que equipos: proporcionamos soluciones completas con valor agregado.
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
              ¿Necesitas asesoría para elegir el escáner ideal?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Nuestros expertos te ayudarán a encontrar la solución de escaneo perfecta para tu negocio.
            </p>
            <motion.button
              onClick={handleWhatsAppContact}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-4 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors duration-300 shadow-lg"
            >
              <span className="mr-2">💬</span>
              Consultar por WhatsApp
              <ArrowRight className="w-5 h-5 ml-2" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
})

EscaneresPage.displayName = 'EscaneresPage'

export default EscaneresPage