import React, { useState } from 'react'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  MessageSquare,
  ArrowRight,
  CheckCircle
} from 'lucide-react'
import { useSecurity } from '../hooks/useSecurity'
import { API_ENDPOINTS } from '../config/api'

const Contact: React.FC = () => {
  const { 
    sanitizeInput, 
    validateEmail, 
    validatePhone, 
    detectMaliciousContent,
    rateLimiter 
  } = useSecurity()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const contactInfo = [
    {
      icon: Phone,
      title: 'Teléfono',
      detail: '+52 (811) 741-3496',
      action: 'tel:+5218117413496',
      description: 'Llámanos de Lun-Vie 9:00-18:00'
    },
    {
      icon: Mail,
      title: 'Correo Electrónico',
      detail: 'contacto@vitotechnologies.com',
      action: 'mailto:contacto@vitotechnologies.com',
      description: 'Respuesta en menos de 2 horas'
    },
    {
      icon: MapPin,
      title: 'Oficinas',
      detail: 'El Carmen, Nuevo León C.P 66583, Buena Vista',
      action: 'https://maps.google.com/?q=El+Carmen,+Nuevo+León+66583',
      description: 'Visítanos con cita previa'
    },
    {
      icon: MessageSquare,
      title: 'WhatsApp',
      detail: '+52 (55) 1234-5678',
      action: 'https://wa.me/525512345678',
      description: 'Atención inmediata vía WhatsApp'
    }
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    
    // Sanitizar input en tiempo real
    const sanitizedValue = sanitizeInput(value)
    
    setFormData(prev => ({
      ...prev,
      [name]: sanitizedValue
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Rate limiting check
    if (!rateLimiter.canAttempt('contact-form')) {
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
    
    // Validaciones básicas
    if (!sanitizedData.name.trim() || !sanitizedData.email.trim() || !sanitizedData.message.trim()) {
      alert('Por favor, completa todos los campos obligatorios (Nombre, Email y Mensaje).')
      return
    }
    
    // Validaciones de seguridad
    if (!validateEmail(sanitizedData.email)) {
      alert('Por favor, ingresa un correo electrónico válido.')
      return
    }
    
    if (sanitizedData.phone && !validatePhone(sanitizedData.phone)) {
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
      // Enviar datos al backend
      const response = await fetch(API_ENDPOINTS.CONTACT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...sanitizedData,
          source: 'contact-form'
        })
      })

      const result = await response.json()

      if (result.success) {
        setIsSubmitting(false)
        setIsSubmitted(true)
        
        // Mostrar mensaje de éxito personalizado
        setTimeout(() => {
          alert(`✅ ${result.message}\n\nReferencia: ${result.data?.reference || 'N/A'}\nTiempo estimado de respuesta: ${result.data?.estimatedResponse || '2-4 horas'}`)
        }, 500)
        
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
      } else {
        throw new Error(result.error || 'Error desconocido')
      }
    } catch (error) {
      setIsSubmitting(false)
      console.error('Error al enviar formulario:', error)
      
      // Mostrar error más específico
      if (error instanceof Error) {
        if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
          alert('❌ Error de conexión: No se pudo conectar con el servidor. Verifica que el backend esté funcionando.')
        } else {
          alert(`❌ Error al enviar el formulario: ${error.message}`)
        }
      } else {
        alert('❌ Ha ocurrido un error inesperado al enviar el formulario. Por favor, intenta de nuevo.')
      }
    }
  }

  const handleWhatsApp = () => {
    // WhatsApp clicked
    window.open('https://wa.me/525512345678?text=Hola, me interesa conocer más sobre las soluciones de Vito Technologies', '_blank')
  }

  return (
    <section id="contacto" className="section-padding bg-vito-gray">
      <div className="container-custom max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-vito-blue font-semibold text-lg">Contáctanos</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mt-2 mb-6 leading-tight">
            Hablemos sobre tu
            <span className="gradient-text block mt-2">
              próximo proyecto
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Nuestro equipo de expertos está listo para ayudarte a encontrar la solución 
            tecnológica perfecta para tu empresa. Contacta con nosotros hoy mismo.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            
            {/* Contact Methods */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon
                return (
                  <a
                    key={index}
                    href={info.action}
                    target={info.action.startsWith('http') ? '_blank' : undefined}
                    className="card-hover block bg-white p-6 rounded-xl border border-gray-100 transition-all duration-300 group animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-gradient-to-br from-vito-blue to-vito-dark-blue rounded-lg flex items-center justify-center mr-4">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-1 group-hover:text-vito-blue transition-colors">
                          {info.title}
                        </h3>
                        <p className="text-vito-blue font-semibold mb-1">{info.detail}</p>
                        <p className="text-gray-600 text-sm">{info.description}</p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-vito-blue group-hover:translate-x-1 transition-all" />
                    </div>
                  </a>
                )
              })}
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-green-600 text-white p-6 rounded-xl animate-fade-in">
              <div className="text-center">
                <MessageSquare className="w-12 h-12 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">¿Necesitas ayuda inmediata?</h3>
                <p className="text-green-100 mb-4 text-sm">
                  Chatea con nosotros vía WhatsApp para obtener respuesta inmediata
                </p>
                <button
                  onClick={handleWhatsApp}
                  className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-all duration-300 w-full"
                >
                  Chatear ahora
                </button>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 animate-fade-in">
              <div className="flex items-center mb-4">
                <Clock className="w-6 h-6 text-vito-blue mr-3" />
                <h3 className="font-bold text-gray-900">Horarios de Atención</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Lunes - Viernes:</span>
                  <span className="font-semibold text-gray-900">9:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sábados:</span>
                  <span className="font-semibold text-gray-900">9:00 - 14:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Domingos:</span>
                  <span className="font-semibold text-gray-900">Cerrado</span>
                </div>
                <div className="pt-2 border-t border-gray-200 mt-3">
                  <span className="text-green-600 font-semibold text-xs">
                    ✓ Soporte técnico de emergencia 24/7 disponible
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-gray-100 animate-slide-up">
              
              {isSubmitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">¡Mensaje enviado exitosamente!</h3>
                  <p className="text-gray-600 mb-6">
                    Gracias por contactarnos. Nuestro equipo se pondrá en contacto contigo en las próximas 2 horas.
                  </p>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-green-800 text-sm">
                      <strong>¿Necesitas una respuesta más rápida?</strong><br />
                      Llámanos al +52 (55) 5555-5555 o escríbenos por WhatsApp
                    </p>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="mb-8">
                    <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-4">
                      Solicita información
                    </h3>
                    <p className="text-gray-600">
                      Completa el formulario y nuestro equipo se pondrá en contacto contigo para 
                      entender tus necesidades y ofrecerte la mejor solución.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                          Nombre completo *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vito-blue focus:border-transparent transition-all duration-300"
                          placeholder="Tu nombre completo"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                          Correo electrónico *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vito-blue focus:border-transparent transition-all duration-300"
                          placeholder="tu@correo.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                          Teléfono *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vito-blue focus:border-transparent transition-all duration-300"
                          placeholder="+52 (55) 1234-5678"
                        />
                      </div>
                      <div>
                        <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                          Empresa
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vito-blue focus:border-transparent transition-all duration-300"
                          placeholder="Nombre de tu empresa"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                        Asunto *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vito-blue focus:border-transparent transition-all duration-300"
                      >
                        <option value="">Selecciona un asunto</option>
                        <option value="cotizacion">Solicitar cotización</option>
                        <option value="consultoria">Consultoría técnica</option>
                        <option value="soporte">Soporte técnico</option>
                        <option value="partnership">Alianzas comerciales</option>
                        <option value="otros">Otros</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                        Mensaje *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vito-blue focus:border-transparent transition-all duration-300 resize-vertical"
                        placeholder="Cuéntanos sobre tu proyecto o necesidades específicas..."
                      />
                    </div>

                    <div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full btn-primary text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed group"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3" />
                            Enviando...
                          </>
                        ) : (
                          <>
                            Solicitar información
                            <Send className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </button>
                    </div>

                    <div className="text-center">
                      <p className="text-gray-500 text-sm">
                        Al enviar este formulario, aceptas nuestras{' '}
                        <a href="#privacy" className="text-vito-blue hover:underline">
                          Políticas de Privacidad
                        </a>
                        {' '}y{' '}
                        <a href="#terms" className="text-vito-blue hover:underline">
                          Términos de Servicio
                        </a>
                      </p>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>        {/* Map Section - Google Maps Interactivo Funcional */}
        <div className="mt-16 animate-fade-in">
          <div className="map-container bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100">
            {/* Header del mapa */}
            <div className="map-header text-white p-6">
              <div className="flex items-center justify-center space-x-3">
                <MapPin className="w-6 h-6 location-pin" />
                <h3 className="text-xl font-bold">Nuestra Ubicación</h3>
              </div>
              <p className="text-center text-blue-100 mt-2">
                El Carmen, Nuevo León C.P 66583, Buena Vista
              </p>
            </div>
              {/* Google Maps Embebido Funcional - Versión Simple y Confiable */}
            <div className="relative h-64 md:h-96 bg-gray-100">
              {/* Mapa embebido funcional */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57471.05!2d-100.3293!3d25.6924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zRWwgQ2FybWVuLCBOdWV2byBMZcOzbiwgTcOpeGljbw!5e0!3m2!1ses!2smx!4v1640995200000!5m2!1ses!2smx"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0)' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de VITO Technologies en El Carmen, Nuevo León"
                className="map-iframe w-full h-full"
                onLoad={() => {
                  const loadingDiv = document.getElementById('map-loading');
                  if (loadingDiv) {
                    loadingDiv.style.opacity = '0';
                    setTimeout(() => {
                      loadingDiv.style.display = 'none';
                    }, 300);
                  }
                }}
              ></iframe>
              
              {/* Fallback: Mapa estático con enlace directo si el embed falla */}
              <div 
                className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200 hidden"
                id="map-fallback"
              >
                <div className="flex items-center justify-center h-full">
                  <div className="text-center p-8">
                    <MapPin className="w-16 h-16 text-vito-blue mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">VITO Technologies</h3>
                    <p className="text-gray-600 mb-4">
                      El Carmen, Nuevo León<br />
                      C.P 66583, Buena Vista
                    </p>
                    <button
                      onClick={() => window.open('https://maps.google.com/maps?q=El+Carmen,+Nuevo+Le%C3%B3n,+M%C3%A9xico', '_blank')}
                      className="bg-vito-blue text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                    >
                      🗺️ Abrir en Google Maps
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Overlay con información y botones funcionales */}
              <div className="map-overlay absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg max-w-xs">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-vito-blue rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">VITO Technologies</h4>
                    <p className="text-xs text-gray-600 mt-1">
                      El Carmen, Nuevo León<br />
                      C.P 66583, Buena Vista
                    </p>                    <div className="flex flex-col space-y-2 mt-3">
                      <button
                        onClick={() => window.open('https://maps.google.com/maps?q=El+Carmen,+Nuevo+Le%C3%B3n,+M%C3%A9xico&hl=es', '_blank')}
                        className="map-button text-xs bg-vito-blue text-white px-3 py-1.5 rounded hover:bg-blue-700 transition-colors text-center cursor-pointer"
                      >
                        📍 Ver en Google Maps
                      </button>
                      <button
                        onClick={() => window.open('https://www.google.com/maps/dir//El+Carmen,+Nuevo+Le%C3%B3n,+M%C3%A9xico', '_blank')}
                        className="map-button text-xs bg-green-600 text-white px-3 py-1.5 rounded hover:bg-green-700 transition-colors text-center cursor-pointer"
                      >
                        🧭 Cómo llegar
                      </button>                      <button
                        onClick={() => {
                          if (navigator.geolocation) {
                            navigator.geolocation.getCurrentPosition((position) => {
                              const lat = position.coords.latitude;
                              const lng = position.coords.longitude;
                              window.open(`https://www.google.com/maps/dir/${lat},${lng}/El+Carmen,+Nuevo+Le%C3%B3n,+M%C3%A9xico`, '_blank');
                            });
                          } else {
                            window.open('https://www.google.com/maps/dir//El+Carmen,+Nuevo+Le%C3%B3n,+M%C3%A9xico', '_blank');
                          }
                        }}
                        className="map-button text-xs bg-orange-600 text-white px-3 py-1.5 rounded hover:bg-orange-700 transition-colors text-center cursor-pointer"
                      >
                        📱 Desde mi ubicación
                      </button>
                      <button
                        onClick={() => {
                          const iframe = document.querySelector('.map-iframe') as HTMLIFrameElement;
                          if (iframe) {
                            iframe.src = iframe.src; // Recargar iframe para centrar en ubicación
                          }
                        }}
                        className="map-button text-xs bg-purple-600 text-white px-3 py-1.5 rounded hover:bg-purple-700 transition-colors text-center cursor-pointer"
                      >
                        🎯 Centrar ubicación
                      </button>
                      <button
                        onClick={() => {
                          // Recargar el iframe para volver a la ubicación original
                          const iframe = document.querySelector('.map-iframe') as HTMLIFrameElement;
                          if (iframe) {
                            const originalSrc = iframe.src;
                            iframe.src = '';
                            setTimeout(() => {
                              iframe.src = originalSrc;
                            }, 100);
                          }
                        }}
                        className="map-button text-xs bg-purple-600 text-white px-3 py-1.5 rounded hover:bg-purple-700 transition-colors text-center cursor-pointer"
                      >
                        🎯 Volver a ubicación
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Indicador de carga */}
              <div className="absolute inset-0 bg-gray-200 flex items-center justify-center opacity-100 transition-opacity duration-300" id="map-loading">
                <div className="text-center text-gray-500">
                  <div className="w-8 h-8 border-4 border-vito-blue border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                  <p className="text-sm">Cargando mapa interactivo...</p>
                </div>
              </div>
            </div>
            
            {/* Información adicional debajo del mapa */}
            <div className="bg-gray-50 p-4 border-t border-gray-200">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
                <div className="text-sm text-gray-600">
                  <strong className="text-gray-900">Horarios:</strong> Lunes a Viernes 9:00 AM - 6:00 PM
                </div>
                <div className="text-sm text-gray-600">
                  <strong className="text-gray-900">Tel:</strong> 
                  <a href="tel:+5218117413496" className="text-vito-blue hover:underline ml-1">
                    +52 (811) 741-3496
                  </a>
                </div>
                <div className="text-sm text-gray-600">
                  <strong className="text-gray-900">Email:</strong> 
                  <a href="mailto:contacto@vitotechnologies.com" className="text-vito-blue hover:underline ml-1">
                    contacto@vitotechnologies.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact