import React, { useMemo, useCallback, memo } from 'react'
import { motion } from 'framer-motion'
import { Zap, Shield, Battery, AlertTriangle, TrendingUp, CheckCircle, Server, Home, Building, Factory } from 'lucide-react'
import PageHero from '../components/PageHero'
// import AnimatedMetricCard from '../components/AnimatedMetricCard' // Comentado - no existe en esta versión
// import ServiceCard from '../components/ServiceCard' // Comentado - no existe en esta versión

const ProteccionEnergiaPage: React.FC = memo(() => {
  const metrics = useMemo(() => [
    { icon: Zap, value: 99, target: 100, label: 'Uptime Garantizado', unit: '%', color: 'yellow' as const },
    { icon: Shield, value: 500, target: 500, label: 'Equipos Protegidos', color: 'blue' as const },
    { icon: Battery, value: 15, target: 15, label: 'Autonomía Mínima', unit: 'min', color: 'green' as const },
    { icon: CheckCircle, value: 24, target: 24, label: 'Monitoreo Continuo', unit: 'h', color: 'purple' as const }
  ], [])

  const protectionSolutions = useMemo(() => [
    {
      icon: Battery,
      title: 'UPS - Sistemas de Alimentación Ininterrumpida',
      description: 'Protección completa contra cortes de energía y fluctuaciones de voltaje para equipos críticos.',
      features: ['Respaldo de Energía', 'Regulación de Voltaje', 'Filtrado de Ruido', 'Monitoreo Remoto'],
      applications: ['Servidores', 'Estaciones de Trabajo', 'Equipos Médicos', 'Sistemas de Seguridad']
    },
    {
      icon: Shield,
      title: 'Protectores de Sobretensión',
      description: 'Dispositivos especializados para proteger equipos sensibles contra picos de voltaje.',
      features: ['Supresión de Picos', 'Múltiples Salidas', 'Indicadores LED', 'Garantía de Equipos'],
      applications: ['Equipos de Oficina', 'Electrónicos', 'Telecomunicaciones', 'Automatización']
    },
    {
      icon: Zap,
      title: 'Reguladores de Voltaje',
      description: 'Estabilización del suministro eléctrico para garantizar el funcionamiento óptimo de equipos.',
      features: ['Estabilización AVR', 'Corrección de Factor', 'Protección Térmica', 'Display Digital'],
      applications: ['Equipos Industriales', 'Laboratorios', 'Centros de Datos', 'Equipos Médicos']
    },
    {
      icon: AlertTriangle,
      title: 'Sistemas de Respaldo de Emergencia',
      description: 'Soluciones completas de energía de respaldo para operaciones críticas y continuidad del negocio.',
      features: ['Generadores', 'Transfer Switch', 'Monitoreo 24/7', 'Mantenimiento Preventivo'],
      applications: ['Hospitales', 'Data Centers', 'Industrias', 'Edificios Corporativos']
    }
  ], [])

  const applicationSectors = useMemo(() => [
    {
      icon: Server,
      title: 'Centros de Datos',
      description: 'Protección integral para infraestructura crítica',
      features: ['Alta Disponibilidad', 'Redundancia N+1', 'Monitoreo SNMP']
    },
    {
      icon: Building,
      title: 'Edificios Corporativos',
      description: 'Soluciones escalables para oficinas modernas',
      features: ['Eficiencia Energética', 'Gestión Centralizada', 'Reportes Detallados']
    },
    {
      icon: Factory,
      title: 'Sector Industrial',
      description: 'Protección robusta para entornos industriales',
      features: ['Resistencia Industrial', 'Protección IP', 'Comunicación Industrial']
    },
    {
      icon: Home,
      title: 'Aplicaciones Residenciales',
      description: 'Protección confiable para el hogar',
      features: ['Instalación Simple', 'Operación Silenciosa', 'Diseño Compacto']
    }
  ], [])

  const containerVariants = useMemo(() => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, duration: 0.6 }
    }
  }), [])

  const itemVariants = useMemo(() => ({
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  }), [])

  const handleWhatsAppContact = useCallback(() => {
    const message = encodeURIComponent('Hola! Me interesa obtener información sobre soluciones de protección y energía. ¿Podrían ayudarme?')
    window.open(`https://wa.me/+5211234567890?text=${message}`, '_blank')
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <PageHero
        title="Protección y Energía"
        subtitle="Sistemas avanzados de protección eléctrica y energía de respaldo para garantizar la continuidad operacional de tu empresa"
      />

      {/* Métricas */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {metrics.map((metric, index) => (
              <motion.div key={index} variants={itemVariants}>
                {/* <AnimatedMetricCard
                  icon={metric.icon}
                  value={metric.value}
                  target={metric.target}
                  label={metric.label}
                  unit={metric.unit}
                  color={metric.color}
                /> */}
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{metric.value}{metric.unit || ''}</div>
                  <div className="text-gray-600">{metric.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Soluciones de Protección */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Soluciones de Protección Eléctrica
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tecnología avanzada para proteger tus equipos críticos y garantizar la continuidad operacional
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
          >
            {protectionSolutions.map((solution, index) => (
              <motion.div key={index} variants={itemVariants}>
                {/* <ServiceCard
                  icon={solution.icon}
                  title={solution.title}
                  description={solution.description}
                  features={solution.features}
                  applications={solution.applications}
                /> */}
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold mb-2">{solution.title}</h3>
                  <p className="text-gray-600 mb-4">{solution.description}</p>
                  <ul className="space-y-2">
                    {solution.features.slice(0, 3).map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Sectores de Aplicación */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Sectores de Aplicación
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Soluciones adaptadas a las necesidades específicas de cada sector
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {applicationSectors.map((sector, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full mb-6">
                  <sector.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{sector.title}</h3>
                <p className="text-gray-600 mb-6">{sector.description}</p>
                <div className="space-y-2">
                  {sector.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center justify-center text-sm text-gray-500">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      {feature}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Beneficios Clave */}
      <section className="py-20 bg-gradient-to-r from-yellow-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué Elegir Nuestras Soluciones?
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, staggerChildren: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-100 text-yellow-600 rounded-full mb-6">
                <TrendingUp className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Eficiencia Energética</h3>
              <p className="text-gray-600">
                Optimización del consumo energético y reducción de costos operativos hasta un 30%
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 text-blue-600 rounded-full mb-6">
                <Shield className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Protección Total</h3>
              <p className="text-gray-600">
                Cobertura integral contra todas las anomalías eléctricas y garantía de equipos protegidos
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-6">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Soporte 24/7</h3>
              <p className="text-gray-600">
                Monitoreo continuo y soporte técnico especializado las 24 horas del día
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-600 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Protege tu Inversión Tecnológica
            </h2>
            <p className="text-xl text-yellow-100 mb-8 max-w-2xl mx-auto">
              Descubre cómo nuestras soluciones de protección eléctrica pueden salvaguardar tus equipos críticos y garantizar la continuidad de tu negocio
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleWhatsAppContact}
              className="inline-flex items-center px-8 py-4 bg-white text-yellow-600 font-semibold rounded-full hover:bg-yellow-50 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span className="mr-2">💬</span>
              Solicitar Evaluación Gratuita
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
})

ProteccionEnergiaPage.displayName = 'ProteccionEnergiaPage'

export default ProteccionEnergiaPage
