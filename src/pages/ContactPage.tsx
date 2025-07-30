import React, { useState } from 'react'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { useSecurity } from '../hooks/useSecurity'
import { API_ENDPOINTS, apiRequest } from '../config/api'

// 📞 PÁGINA DE CONTACTO PRINCIPAL
// Formulario seguro con validaciones completas y protecciones anti-spam
const ContactPage: React.FC = () => {
  // 🔒 HOOK DE SEGURIDAD - Importa todas las funciones de protección
  const { 
    sanitizeInput,           // 🧼 Limpia inputs del usuario
    validateEmail,           // 📧 Valida formato de email
    validatePhone,           // 📱 Valida formato de teléfono
    detectMaliciousContent,  // 🕵️ Detecta contenido malicioso
    rateLimiter             // ⏱️ Controla frecuencia de envíos
  } = useSecurity()
  
  // 📝 ESTADO DEL FORMULARIO
  // Almacena todos los datos del formulario de contacto
  const [formData, setFormData] = useState({
    name: '',        // 👤 Nombre completo
    email: '',       // 📧 Correo electrónico
    phone: '',       // 📱 Número de teléfono
    company: '',     // 🏢 Empresa (opcional)
    subject: '',     // 📋 Asunto del mensaje
    message: ''      // 💬 Mensaje detallado
  })

  // 🎛️ ESTADOS DE CONTROL DEL FORMULARIO
  const [isSubmitting, setIsSubmitting] = useState(false)  // ⏳ Indica si se está enviando
  const [isSubmitted, setIsSubmitted] = useState(false)    // ✅ Indica si se envió exitosamente

  // 🍞 MIGAS DE PAN PARA NAVEGACIÓN
  const breadcrumbs = [
    { label: 'Contacto', active: true }
  ]

  // 📞 INFORMACIÓN DE CONTACTO DE LA EMPRESA
  const contactInfo = [
    {
      icon: Phone,                                    // 📱 Icono de teléfono
      title: 'Teléfono',                            // 🏷️ Título descriptivo
      detail: '+52 (811) 741-3496',                 // 📞 Número principal
      action: 'tel:+5218117413496'                  // 🔗 Link para llamar directamente
    },
    {
      icon: Mail,                                    // 📧 Icono de email
      title: 'Email',                               // 🏷️ Título descriptivo
      detail: 'contacto@vitotechnologies.com',          // 📧 Email principal
      action: 'mailto:contacto@vitotechnologies.com'    // 🔗 Link para abrir cliente de email
    },
    {
      icon: MapPin,                                  // 📍 Icono de ubicación
      title: 'Ubicación',                           // 🏷️ Título descriptivo
      detail: 'El Carmen, Nuevo León',              // 📍 Dirección física
      action: 'https://maps.google.com/?q=El+Carmen,+Nuevo+León+66583' // 🗺️ Link a Google Maps
    }
  ]

  // ⏰ HORARIOS DE ATENCIÓN AL CLIENTE
  const businessHours = [
    { day: 'Lun - Vie', hours: '9:00 - 18:00' },   // 📅 Horario entre semana
    { day: 'Sábados', hours: '9:00 - 14:00' },     // 📅 Horario sábado
    { day: 'Domingos', hours: 'Cerrado' }          // 📅 Cerrado domingos
  ]

  // 📝 MANEJO DE CAMBIOS EN LOS INPUTS DEL FORMULARIO
  // Sanitiza automáticamente cada input para prevenir ataques XSS
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    
    // 🧼 Sanitiza el input en tiempo real para seguridad
    const sanitizedValue = sanitizeInput(value)
    
    // 💾 Actualiza el estado del formulario con el valor limpio
    setFormData(prev => ({ ...prev, [name]: sanitizedValue }))
  }

  // 📤 MANEJO DEL ENVÍO DEL FORMULARIO
  // Incluye todas las validaciones de seguridad y protecciones anti-spam
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // ⏱️ VERIFICACIÓN DE RATE LIMITING
    // Previene spam limitando la frecuencia de envíos
    if (!rateLimiter.canAttempt('contact-page-form')) {
      alert('Has enviado muchos mensajes recientemente. Por favor, espera un momento antes de intentar de nuevo.')
      return
    }
    
    // Sanitizar todos los inputs
    const sanitizedData = {
      name: sanitizeInput(formData.name),
      email: sanitizeInput(formData.email),
      phone: sanitizeInput(formData.phone),
      company: sanitizeInput(formData.company),
      subject: sanitizeInput(formData.subject),
      message: sanitizeInput(formData.message)
    }
    
    // Validaciones de seguridad
    if (!validateEmail(sanitizedData.email)) {
      alert('Por favor, ingresa un correo electrónico válido.')
      return
    }
    
    if (!validatePhone(sanitizedData.phone)) {
      alert('Por favor, ingresa un número de teléfono válido.')
      return
    }
    
    // Detectar contenido malicioso
    const fieldsToCheck = Object.values(sanitizedData)
    if (fieldsToCheck.some(field => detectMaliciousContent(field))) {
      alert('Se detectó contenido no válido. Por favor, revisa los datos ingresados.')
      return
    }
    
    setIsSubmitting(true)

    try {
      // 🌐 ENVÍO REAL AL BACKEND usando la configuración centralizada
      const result = await apiRequest(API_ENDPOINTS.CONTACT, {
        method: 'POST',
        body: JSON.stringify({
          name: sanitizedData.name,
          email: sanitizedData.email,
          phone: sanitizedData.phone,
          company: sanitizedData.company,
          subject: sanitizedData.subject,
          message: sanitizedData.message,
          source: 'contact-form'
        })
      })
      
      if (result.success) {
        setIsSubmitting(false)
        setIsSubmitted(true)
        
        // Reset form after 5 seconds
        setTimeout(() => {
          setIsSubmitted(false)
          setFormData({
            name: '',
            email: '',
            phone: '',
            company: '',
            subject: '',
            message: ''
          })
        }, 5000)
        
        // Mostrar mensaje de éxito con referencia
        console.log('✅ Formulario enviado exitosamente:', result.data?.reference)
      } else {
        throw new Error(result.error || 'Error al enviar el formulario')
      }
    } catch (error) {
      setIsSubmitting(false)
      console.error('❌ Error al enviar formulario:', error)
      alert('Ha ocurrido un error al enviar el formulario. Por favor, intenta de nuevo o contacta directamente por teléfono.')
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Simplified */}
      <PageHero
        title="Contacta con"
        subtitle="Nosotros"
        description="Completa el formulario y te responderemos en menos de 2 horas."
        breadcrumbs={breadcrumbs}
        backgroundGradient="from-blue-500 via-indigo-500 to-purple-500"
      />

      {/* Main Contact Section - Form First */}
      <section className="py-16">
        <div className="container-custom max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Form - Prominent Position */}
            <div className="lg:col-span-2 order-1">
              <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Solicita tu cotización
                  </h2>
                  <p className="text-gray-600">
                    Completa los datos y recibe una propuesta personalizada para tu empresa.
                  </p>
                </div>

                {isSubmitted ? (
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-green-700 mb-2">
                      ¡Solicitud enviada!
                    </h3>
                    <p className="text-green-600">
                      Te contactaremos en menos de 2 horas hábiles.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                          Nombre completo *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Tu nombre completo"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email empresarial *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="tu@empresa.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                          Teléfono *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="+52 (xxx) xxx-xxxx"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                          Empresa *
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          placeholder="Nombre de tu empresa"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        ¿Qué necesitas? *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      >
                        <option value="">Selecciona una opción</option>
                        <option value="cotizacion">Cotización de equipos</option>
                        <option value="soporte">Soporte técnico</option>
                        <option value="consultoria">Consultoría IT</option>
                        <option value="general">Información general</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Describe tu proyecto *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-vertical"
                        placeholder="Cuéntanos qué necesita tu empresa..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Enviar solicitud
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Contact Info - Simplified Sidebar */}
            <div className="lg:col-span-1 order-2">
              <div className="space-y-6">
                {/* Quick Contact */}
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Contacto directo
                  </h3>
                  <div className="space-y-4">
                    {contactInfo.map((info, index) => {
                      const IconComponent = info.icon
                      return (
                        <a
                          key={index}
                          href={info.action}
                          target={info.action.startsWith('http') ? '_blank' : undefined}
                          rel={info.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-colors"
                        >
                          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <IconComponent className="w-4 h-4 text-blue-600" />
                          </div>
                          <div>
                            <div className="text-sm font-medium">{info.title}</div>
                            <div className="text-sm text-gray-600">{info.detail}</div>
                          </div>
                        </a>
                      )
                    })}
                  </div>
                </div>

                {/* Hours */}
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Horarios
                  </h3>
                  <div className="space-y-2">
                    {businessHours.map((schedule, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-gray-600">{schedule.day}</span>
                        <span className="font-medium text-gray-900">{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trust Indicators */}
                <div className="bg-blue-50 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    ¿Por qué elegirnos?
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Respuesta en 2 horas</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">15+ años de experiencia</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Soporte técnico 24/7</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">Cotización gratuita</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
