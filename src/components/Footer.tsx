import React, { useState } from 'react'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Linkedin, 
  Youtube, 
  Instagram,
  ArrowRight,
  Shield,
  Award,
  Clock
} from 'lucide-react'
import { useSecurity } from '../hooks/useSecurity'

// TikTok icon component (custom since it's not available in lucide-react)
const TikTokIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
)

const Footer: React.FC = () => {
  // 🔒 HOOK DE SEGURIDAD - Para proteger el formulario de newsletter
  const { sanitizeInput, validateEmail, detectMaliciousContent } = useSecurity()

  // 📧 ESTADO DEL FORMULARIO DE NEWSLETTER
  // Almacena los datos de suscripción con validaciones de seguridad
  const [newsletterData, setNewsletterData] = useState({
    fullName: '',    // 👤 Nombre completo del suscriptor
    email: ''        // 📧 Email para recibir newsletter
  })

  // 🔗 ENLACES RÁPIDOS DE NAVEGACIÓN
  // Links principales del sitio web para fácil acceso
  const quickLinks = [
    { name: 'Inicio', href: '/' },                    // 🏠 Página principal
    { name: 'Nosotros', href: '/nosotros' },          // 🏢 Información de la empresa
    { name: 'Productos', href: '/productos' },        // 📦 Catálogo de productos
    { name: 'Servicios', href: '/servicios' },        // 🛠️ Servicios ofrecidos
    { name: 'Blog & Actualidad', href: '/blog' },     // 📰 Blog y noticias
    { name: 'Recursos', href: '/recursos' },          // 📚 Recursos y documentación
    { name: 'Contacto', href: '/contacto' }           // 📞 Información de contacto
  ]
  const products = [
    { name: 'Impresión & Identificación', href: '/productos/impresion' },
    { name: 'Movilidad Empresarial', href: '/productos/movilidad' },
    { name: 'Tecnología & Cómputo', href: '/productos/computo' },
    { name: 'Seguridad & Vigilancia', href: '/productos/seguridad' },
    { name: 'Redes & Comunicación', href: '/productos/redes' },
    { name: 'Energía & Protección', href: '/productos/energia' }
  ]

  const services = [
    { name: 'Soporte y Mantenimiento', href: '#soporte' },
    { name: 'Infraestructura IT', href: '#infraestructura' },
    { name: 'Soluciones Especializadas', href: '#especializadas' },
    { name: 'Plataformas de Elevación', href: '#plataformas' },
    { name: 'Instalación', href: '#instalacion' },
    { name: 'Pólizas de Soporte', href: '#polizas' }
  ]

  const legalLinks = [
    { name: 'Política de Privacidad', href: '#privacy' },
    { name: 'Términos y Condiciones', href: '#terms' },
    { name: 'Política de Cookies', href: '#cookies' },
    { name: 'Aviso Legal', href: '#legal' }
  ]

  const socialLinks = [    { 
      name: 'Facebook', 
      icon: Facebook, 
      href: 'https://www.facebook.com/VITOTECHNOLOGIES',
      hoverColor: 'hover:bg-blue-600' 
    },{ 
      name: 'LinkedIn', 
      icon: Linkedin, 
      href: 'https://www.linkedin.com/company/vito-technologies/',
      hoverColor: 'hover:bg-blue-700' 
    },    { 
      name: 'YouTube', 
      icon: Youtube, 
      href: 'https://www.youtube.com/@VitoTechMX',
      hoverColor: 'hover:bg-red-600' 
    },{ 
      name: 'Instagram', 
      icon: Instagram, 
      href: 'https://www.instagram.com/vito_technologies?igsh=ZzB2NDF1em9oc2xj',
      hoverColor: 'hover:bg-pink-600' 
    },
    { 
      name: 'TikTok', 
      icon: TikTokIcon, 
      href: 'https://tiktok.com/@vitotechnologies',
      hoverColor: 'hover:bg-black' 
    }
  ]

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validaciones de seguridad
    const sanitizedName = sanitizeInput(newsletterData.fullName)
    const sanitizedEmail = sanitizeInput(newsletterData.email)
    
    // Validar email
    if (!validateEmail(sanitizedEmail)) {
      alert('Por favor, ingresa un correo electrónico válido.')
      return
    }
    
    // Detectar contenido malicioso
    if (detectMaliciousContent(sanitizedName) || detectMaliciousContent(sanitizedEmail)) {
      alert('Se detectó contenido no válido. Por favor, revisa los datos ingresados.')
      return
    }
    
    // Aquí puedes agregar la lógica para enviar los datos al backend
    // Por ejemplo: enviar a una API de newsletter
    
    try {
      // Simulación de envío seguro
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Reset form after successful submission
      setNewsletterData({
        fullName: '',
        email: ''
      })
      
      alert('¡Gracias por suscribirte! Te mantendremos informado.')
    } catch (error) {
      alert('Ha ocurrido un error. Por favor, intenta de nuevo.')
    }
  }

  const handleNewsletterInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    // Sanitizar input en tiempo real
    const sanitizedValue = sanitizeInput(value)
    
    setNewsletterData(prev => ({
      ...prev,
      [name]: sanitizedValue
    }))
  }

  const handleSocialClick = (_platform: string) => {
    // Social link clicked
  }

  return (
    <footer className="bg-gray-900 text-white">
      
      {/* Main Footer Content */}
      <div className="py-12 md:py-16 lg:py-20">
        <div className="container-custom max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
              {/* Company Info */}
            <div className="md:col-span-2 lg:col-span-1">              {/* Logo */}
              <div className="flex items-center mb-6">
                <div>
                  <div className="font-black text-xl">VITO</div>
                  <div className="font-medium text-sm text-vito-blue -mt-1">TECHNOLOGIES</div>
                </div>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                Transformamos empresas con soluciones tecnológicas integrales. 
                Más de 11 años de experiencia respaldando el crecimiento de nuestros clientes.
              </p>

              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-300">
                  <Phone className="w-5 h-5 mr-3 text-vito-blue" />
                  <a href="tel:+5218117413496" className="hover:text-white transition-colors">
                    +52 (811) 741-3496
                  </a>
                </div>
                <div className="flex items-center text-gray-300">
                  <Mail className="w-5 h-5 mr-3 text-vito-blue" />
                  <a href="mailto:contacto@vitotechnologies.com" className="hover:text-white transition-colors">
                    contacto@vitotechnologies.com
                  </a>
                </div>                <div className="flex items-start text-gray-300">
                  <MapPin className="w-5 h-5 mr-3 text-vito-blue mt-1" />
                  <span>El Carmen, Nuevo León C.P 66583, Buena Vista</span>
                </div>
              </div>

              {/* Certifications */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center bg-gray-800 px-3 py-2 rounded">
                  <Award className="w-4 h-4 mr-2 text-vito-blue" />
                  <span className="text-xs font-semibold">Partner Zebra</span>
                </div>
                <div className="flex items-center bg-gray-800 px-3 py-2 rounded">
                  <Shield className="w-4 h-4 mr-2 text-green-400" />
                  <span className="text-xs font-semibold">11+ Años</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-6">Enlaces Rápidos</h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href} 
                      className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center group"
                    >
                      <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>            {/* Products */}
            <div>
              <h3 className="font-bold text-lg mb-6">Productos</h3>
              <ul className="space-y-3">
                {products.map((product, index) => (
                  <li key={index}>
                    <a 
                      href={product.href} 
                      className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center group"
                    >
                      <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {product.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-bold text-lg mb-6">Servicios</h3>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <a 
                      href={service.href} 
                      className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center group"
                    >
                      <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="font-bold text-lg mb-6">Mantente Informado</h3>
              <p className="text-gray-300 mb-4">
                Suscríbete para recibir las últimas noticias y ofertas exclusivas.
              </p>
              
              <form onSubmit={handleNewsletterSubmit} className="mb-6">
                <div className="space-y-3">
                  {/* Nombre completo */}
                  <input
                    type="text"
                    name="fullName"
                    value={newsletterData.fullName}
                    onChange={handleNewsletterInputChange}
                    placeholder="Nombre completo"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-vito-blue focus:border-transparent transition-all duration-300"
                    required
                  />
                  
                  {/* Email */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      name="email"
                      value={newsletterData.email}
                      onChange={handleNewsletterInputChange}
                      placeholder="tu@correo.com"
                      className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-vito-blue focus:border-transparent transition-all duration-300"
                      required
                    />
                    <button
                      type="submit"
                      className="btn-primary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 whitespace-nowrap"
                    >
                      Suscribir
                    </button>
                  </div>
                </div>
              </form>

              {/* Social Links */}
              <div>
                <h4 className="font-semibold mb-4">Síguenos</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => {
                    const IconComponent = social.icon
                    return (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleSocialClick(social.name)}
                        className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center transition-all duration-300 group ${social.hoverColor}`}
                      >
                        <IconComponent className="w-5 h-5 text-gray-300 group-hover:text-white" />
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container-custom max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            
            {/* Copyright */}
            <div className="text-gray-400 text-sm">
              © 2024 Vito Technologies. Todos los derechos reservados.
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center space-x-6">
              {legalLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Business Hours */}
            <div className="flex items-center text-gray-400 text-sm">
              <Clock className="w-4 h-4 mr-2" />
              <span>Lun-Vie 9:00-18:00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/5218361117670?text=Hola, me interesa conocer más sobre las soluciones de Vito Technologies"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-glow group"
        >
          <Phone className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
        </a>
      </div>
    </footer>
  )
}

export default Footer