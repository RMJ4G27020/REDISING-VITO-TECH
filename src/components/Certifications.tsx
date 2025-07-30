import React, { useState } from 'react'
import { Shield, Award, CheckCircle } from 'lucide-react'

const Certifications: React.FC = () => {
  const [imageErrors, setImageErrors] = useState<{[key: string]: boolean}>({})

  const handleImageError = (partnerName: string) => {
    setImageErrors(prev => ({ ...prev, [partnerName]: true }))
  }


  const partners = [
    {
      name: 'Zebra Technologies',
      logo: '/images/partner/Zebra Technologies logo.png',
      fallbackLogo: 'https://via.placeholder.com/200x80/ffffff/003366?text=ZEBRA',
      status: 'Partner Certificado',
      description: 'Partner autorizado para impresión industrial y soluciones móviles'
    },
    {
      name: 'Honeywell',
      logo: '/images/partner/Honeywell logo.png',
      fallbackLogo: 'https://via.placeholder.com/200x80/ffffff/E60012?text=HONEYWELL',
      status: 'Distribuidor Autorizado',
      description: 'Distribuidor oficial de lectores de códigos de barras y escáneres'
    },
    {
      name: 'Microsoft',
      logo: '/images/partner/Microsoft logo.png',
      fallbackLogo: 'https://via.placeholder.com/200x80/ffffff/00BCF2?text=MICROSOFT',
      status: 'Silver Partner',
      description: 'Partner certificado en soluciones empresariales y cloud'
    },
    {
      name: 'Seagull Scientific',
      logo: '/images/partner/Seagull Scientific logo.jpg',
      fallbackLogo: 'https://via.placeholder.com/200x80/ffffff/1E5AA8?text=SEAGULL',
      status: 'Reseller Autorizado',
      description: 'Distribuidor oficial de software BarTender'
    }
  ]

  const certifications = [
    {
      icon: Shield,
      title: 'ISO 9001:2015',
      description: 'Certificación en Gestión de Calidad',
      issued: 'Vigente hasta 2025'
    },
    {
      icon: Award,
      title: 'Zebra Channel Partner',
      description: 'Partner Certificado Zebra Technologies',
      issued: 'Renovado anualmente'
    },
    {
      icon: CheckCircle,
      title: 'Honeywell Certified',
      description: 'Distribuidor Autorizado Honeywell',
      issued: 'Certificación vigente'
    }
  ]

  const securityBadges = [
    {
      name: 'SSL Secured',
      description: 'Certificado SSL 256-bit',
      icon: '🔒'
    },
    {
      name: 'Comercio Seguro',
      description: 'Sitio verificado',
      icon: '✅'
    },
    {
      name: 'Pagos Seguros',
      description: 'PCI DSS Compliant',
      icon: '💳'
    }
  ]

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gray-50 min-h-screen flex items-center">
      <div className="container-custom max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-8 md:mb-12 lg:mb-16 animate-fade-in">
          <span className="text-vito-blue font-semibold text-base md:text-lg">Confianza y Calidad</span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black text-gray-900 mt-2 mb-4 md:mb-6 leading-tight">
            Certificaciones y
            <span className="gradient-text block mt-2">
              alianzas estratégicas
            </span>
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Respaldados por las certificaciones más rigurosas y alianzas con los líderes 
            tecnológicos mundiales para garantizar soluciones de la más alta calidad.
          </p>
        </div>

        {/* Partners Section */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-12">Nuestros Partners Tecnológicos</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 card-hover animate-slide-up border border-gray-100"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-center">
                  <div className="h-20 flex items-center justify-center mb-4">
                    <img
                      src={imageErrors[partner.name] ? partner.fallbackLogo : partner.logo}
                      alt={`${partner.name} logo`}
                      className="max-h-16 w-auto object-contain filter hover:brightness-110 transition-all duration-300"
                      loading="lazy"
                      onError={() => handleImageError(partner.name)}
                    />
                  </div>
                  <div className="mb-3">
                    <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                      {partner.status}
                    </span>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{partner.name}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {partner.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-12">Certificaciones de Calidad</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {certifications.map((cert, index) => {
              const IconComponent = cert.icon
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 card-hover animate-slide-up border border-gray-100"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-vito-blue to-vito-dark-blue rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="font-bold text-gray-900 text-lg mb-2">{cert.title}</h4>
                    <p className="text-gray-600 mb-3">{cert.description}</p>
                    <p className="text-vito-blue text-sm font-medium">{cert.issued}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Security Badges */}
        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
          <h3 className="text-xl font-bold text-center text-gray-900 mb-8">Seguridad y Confianza</h3>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {securityBadges.map((badge, index) => (
              <div
                key={index}
                className="flex items-center bg-gray-50 px-4 py-3 rounded-lg border"
              >
                <span className="text-2xl mr-3">{badge.icon}</span>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{badge.name}</h4>
                  <p className="text-gray-600 text-xs">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-6">
            <p className="text-gray-600 text-sm">
              Todos nuestros procesos están respaldados por los más altos estándares de seguridad 
              y certificaciones internacionales para garantizar la confianza de nuestros clientes.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certifications