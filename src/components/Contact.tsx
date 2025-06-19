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

const Contact: React.FC = () => {
  console.log('Contact component rendering')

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
      detail: '+52 (55) 5555-5555',
      action: 'tel:+525555555555',
      description: 'Llámanos de Lun-Vie 9:00-18:00'
    },
    {
      icon: Mail,
      title: 'Correo Electrónico',
      detail: 'info@vitotechnologies.com',
      action: 'mailto:info@vitotechnologies.com',
      description: 'Respuesta en menos de 2 horas'
    },
    {
      icon: MapPin,
      title: 'Oficinas',
      detail: 'Ciudad de México, México',
      action: 'https://maps.google.com',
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
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    console.log(`Form field ${name} updated:`, value)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    console.log('Form submitted with data:', formData)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      console.log('Form submission completed')
      
      // Reset form after 3 seconds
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
      }, 3000)
    }, 2000)
  }

  const handleWhatsApp = () => {
    console.log('WhatsApp clicked')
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
        </div>

        {/* Map Section */}
        <div className="mt-16 animate-fade-in">
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100">
            <div className="bg-gray-200 h-64 md:h-96 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MapPin className="w-16 h-16 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Mapa Interactivo</h3>
                <p className="text-sm">Aquí se integrará Google Maps con la ubicación de Vito Technologies</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact