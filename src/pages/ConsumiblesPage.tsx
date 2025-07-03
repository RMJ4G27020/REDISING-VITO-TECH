import React, { useState, useMemo, useCallback, memo } from 'react'
import { motion } from 'framer-motion'
import { 
  Package,
  FileText,
  Palette,
  CreditCard,
  Check,
  ArrowRight,
  Star,
  Award,
  Truck,
  Users,
  Zap,
  MessageCircle
} from 'lucide-react'
import PageHero from '../components/PageHero'
// import AnimatedMetricCard from '../components/AnimatedMetricCard' // Comentado - no existe en esta versión

const ConsumiblesPage: React.FC = memo(() => {
  const [activeCategory, setActiveCategory] = useState('etiquetas')

  const metrics = useMemo(() => [
    { icon: Package, value: 1000, target: 1000, label: 'Productos Disponibles', color: 'blue' as const },
    { icon: Star, value: 99, target: 100, label: 'Calidad Garantizada', unit: '%', color: 'green' as const },
    { icon: Award, value: 15, target: 15, label: 'Años de Experiencia', color: 'yellow' as const },
    { icon: Truck, value: 48, target: 48, label: 'Entrega Express', unit: 'hrs', color: 'purple' as const }
  ], [])

  const consumableCategories = useMemo(() => [
    {
      id: 'etiquetas',
      icon: FileText,
      title: 'Etiquetas',
      description: 'Amplia variedad de etiquetas adhesivas para impresión térmica directa y transferencia térmica.',
      features: ['Múltiples tamaños', 'Diferentes adhesivos', 'Resistencia térmica', 'Calidad premium'],
      products: ['Etiquetas blancas', 'Etiquetas de color', 'Etiquetas resistentes', 'Etiquetas especiales'],
      applications: ['Códigos de barras', 'Envíos', 'Inventario', 'Identificación'],
      color: 'blue'
    },
    {
      id: 'ribbon',
      icon: Palette,
      title: 'Ribbon',
      description: 'Cintas de transferencia térmica de alta calidad para impresión duradera y nítida.',
      features: ['Máxima durabilidad', 'Colores vibrantes', 'Resistencia química', 'Compatibilidad amplia'],
      products: ['Ribbon cera', 'Ribbon cera-resina', 'Ribbon resina', 'Ribbon de color'],
      applications: ['Etiquetas duraderas', 'Códigos industriales', 'Aplicaciones exteriores', 'Trazabilidad'],
      color: 'green'
    },
    {
      id: 'tarjetas',
      icon: CreditCard,
      title: 'Tarjetas PVC',
      description: 'Tarjetas de PVC de alta calidad para credencialización e identificación profesional.',
      features: ['Calidad fotográfica', 'Durabilidad extrema', 'Múltiples espesores', 'Tecnología avanzada'],
      products: ['Tarjetas blancas', 'Tarjetas de color', 'Tarjetas con chip', 'Tarjetas magnéticas'],
      applications: ['Credenciales', 'Membresías', 'Control de acceso', 'Identificación'],
      color: 'purple'
    },
    {
      id: 'toner-tinta',
      icon: Zap,
      title: 'Tóner y Tinta',
      description: 'Cartuchos de tóner y tinta originales y compatibles para máxima calidad de impresión.',
      features: ['Rendimiento óptimo', 'Colores precisos', 'Mayor duración', 'Calidad certificada'],
      products: ['Tóner original', 'Tóner compatible', 'Tinta original', 'Tinta compatible'],
      applications: ['Impresión láser', 'Impresión inkjet', 'Documentos oficiales', 'Presentaciones'],
      color: 'orange'
    }
  ], [])

  const specifications = useMemo(() => ({
    'etiquetas': [
      { label: 'Materiales', value: 'Papel térmico, Sintético, Poliéster' },
      { label: 'Adhesivos', value: 'Permanente, Removible, Ultra fuerte' },
      { label: 'Tamaños', value: 'Desde 10x10mm hasta 210x297mm' },
      { label: 'Presentación', value: 'Rollos, Hojas, Fan-fold' }
    ],
    'ribbon': [
      { label: 'Tipos', value: 'Cera, Cera-Resina, Resina' },
      { label: 'Anchos', value: 'Desde 30mm hasta 220mm' },
      { label: 'Longitudes', value: 'Desde 74m hasta 600m' },
      { label: 'Calidad', value: 'Grado industrial y comercial' }
    ],
    'tarjetas': [
      { label: 'Material', value: 'PVC de alta calidad' },
      { label: 'Espesor', value: '0.76mm (30 mil) estándar' },
      { label: 'Tamaño', value: 'CR80 (85.6 x 54mm) estándar' },
      { label: 'Tecnologías', value: 'RFID, Chip, Banda magnética' }
    ],
    'toner-tinta': [
      { label: 'Compatibilidad', value: 'HP, Canon, Epson, Brother' },
      { label: 'Tipos', value: 'Original, Compatible, Remanufacturado' },
      { label: 'Rendimiento', value: 'Alto rendimiento certificado' },
      { label: 'Garantía', value: 'Garantía de calidad incluida' }
    ]
  }), [])

  const benefits = useMemo(() => [
    {
      icon: Award,
      title: 'Calidad Certificada',
      description: 'Productos originales y compatibles con certificación de calidad.'
    },
    {
      icon: Truck,
      title: 'Entrega Rápida',
      description: 'Envío express en 24-48 horas a todo el país.'
    },
    {
      icon: Star,
      title: 'Mejor Precio',
      description: 'Precios competitivos con descuentos por volumen.'
    },
    {
      icon: Users,
      title: 'Asesoría Especializada',
      description: 'Expertos para ayudarte a elegir el consumible ideal.'
    }
  ], [])

  const handleWhatsAppContact = useCallback(() => {
    const category = consumableCategories.find(cat => cat.id === activeCategory)?.title || 'consumibles'
    const message = encodeURIComponent(`Hola, me interesa conocer más sobre ${category} de VITO TECH`)
    window.open(`https://wa.me/59898765432?text=${message}`, '_blank')
  }, [activeCategory, consumableCategories])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <PageHero
        title="Consumibles Premium"
        subtitle="Todo lo que necesitas para mantener tus equipos funcionando al máximo rendimiento"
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
              Tu Proveedor de Confianza
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Suministramos consumibles de la más alta calidad para asegurar el rendimiento óptimo de tus equipos.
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
              Categorías de Consumibles
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explora nuestra amplia gama de consumibles para todas tus necesidades de impresión.
            </p>
          </motion.div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {consumableCategories.map((category) => (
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
          {consumableCategories.map((category) => (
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
                    <h4 className="text-xl font-semibold text-gray-900">Características:</h4>
                    {category.features.map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <Check className="w-5 h-5 text-green-500 mr-3" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 mb-8">
                    <h4 className="text-xl font-semibold text-gray-900">Productos Disponibles:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {category.products.map((product, index) => (
                        <span
                          key={index}
                          className={`px-3 py-2 bg-${category.color}-50 text-${category.color}-700 rounded-lg text-sm font-medium border border-${category.color}-200`}
                        >
                          {product}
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
                  <h4 className="text-xl font-semibold text-gray-900 mb-6">Especificaciones</h4>
                  <div className="space-y-4">
                    {specifications[category.id as keyof typeof specifications].map((spec, index) => (
                      <div key={index} className="flex justify-between items-start py-2 border-b border-gray-200">
                        <span className="text-gray-600 flex-1">{spec.label}</span>
                        <span className="font-semibold text-gray-900 flex-1 text-right">{spec.value}</span>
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
                    Solicitar Cotización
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
              Ventajas de Nuestros Consumibles
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Más que productos, ofrecemos soluciones completas para optimizar tu operación.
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
              ¿Necesitas cotización personalizada?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Obtén los mejores precios y descuentos especiales por volumen. Nuestro equipo te asesorará.
            </p>
            <motion.button
              onClick={handleWhatsAppContact}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-8 py-4 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors duration-300 shadow-lg"
            >
              <span className="mr-2">💬</span>
              Solicitar Cotización
              <ArrowRight className="w-5 h-5 ml-2" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
})

ConsumiblesPage.displayName = 'ConsumiblesPage'

export default ConsumiblesPage