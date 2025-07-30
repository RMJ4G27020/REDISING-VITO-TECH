import React, { useEffect } from 'react'
import { MapPin, Navigation, Phone, Mail, Clock } from 'lucide-react'

const InteractiveMap: React.FC = () => {


  useEffect(() => {
    // Ocultar el indicador de carga cuando el iframe se cargue
    const handleIframeLoad = () => {
      const loadingElement = document.getElementById('map-loading')
      if (loadingElement) {
        loadingElement.style.opacity = '0'
        setTimeout(() => {
          loadingElement.style.display = 'none'
        }, 300)
      }
    }

    const iframe = document.querySelector('.map-iframe')
    if (iframe) {
      iframe.addEventListener('load', handleIframeLoad)
      return () => iframe.removeEventListener('load', handleIframeLoad)
    }
  }, [])

  return (
    <section id="ubicacion" className="section-padding bg-gray-50">
      <div className="container-custom max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-vito-blue font-semibold text-lg">Ubicación</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mt-2 mb-6 leading-tight">
            Visítanos en
            <span className="gradient-text block mt-2">
              nuestras oficinas
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Nos encontramos en El Carmen, Nuevo León. Agenda tu visita y conoce nuestras 
            instalaciones, equipos y soluciones tecnológicas en persona.
          </p>
        </div>

        {/* Map and Info Grid */}
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Address Card */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-gradient-to-br from-vito-blue to-vito-dark-blue rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Dirección</h3>
                  <p className="text-gray-700 mb-1">El Carmen, Nuevo León</p>
                  <p className="text-gray-700 mb-3">C.P 66583, Buena Vista</p>
                  <a 
                    href="https://maps.google.com/?q=El+Carmen,+Nuevo+León+66583"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-vito-blue hover:text-blue-700 font-semibold text-sm flex items-center"
                  >
                    Ver en Google Maps
                    <Navigation className="w-4 h-4 ml-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">Información de contacto</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-vito-blue mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900">Teléfono</p>
                    <a href="tel:+5218117413496" className="text-vito-blue hover:underline">
                      +52 (811) 741-3496
                    </a>
                  </div>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-vito-blue mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <a href="mailto:contacto@vitotechnologies.com" className="text-vito-blue hover:underline">
                      contacto@vitotechnologies.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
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

          {/* Interactive Map */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100">
              
              {/* Map Header */}
              <div className="bg-gradient-to-r from-vito-blue to-blue-600 text-white p-4">
                <h3 className="font-bold text-lg mb-2">Mapa Interactivo</h3>
                <p className="text-blue-100 text-sm">
                  Explora nuestra ubicación y planifica tu visita
                </p>
              </div>

              {/* Map Container */}
              <div className="relative">
                <div className="h-96 overflow-hidden">
                  <iframe
                    className="map-iframe w-full h-full"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115151.56165531877!2d-100.40908472656248!3d25.678598600000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8662bf0e93a9fc41%3A0x30d6c2f36b5fcd5e!2sEl%20Carmen%2C%20N.L.%2C%20Mexico!5e0!3m2!1sen!2smx!4v1703123456789!5m2!1sen!2smx"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación de VITO Technologies"
                    style={{ border: 0 }}
                  />
                </div>
                
                {/* Map Controls */}
                <div className="absolute top-4 right-4 space-y-2">
                  <div className="bg-white rounded-lg shadow-lg p-2 space-y-1">
                    <button
                      onClick={() => {
                        window.open('https://www.google.com/maps/place/El+Carmen,+N.L.,+Mexico', '_blank');
                      }}
                      className="block w-full text-xs bg-blue-600 text-white px-3 py-1.5 rounded hover:bg-blue-700 transition-colors text-center cursor-pointer"
                    >
                      🧭 Cómo llegar
                    </button>
                    <button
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
                      className="block w-full text-xs bg-orange-600 text-white px-3 py-1.5 rounded hover:bg-orange-700 transition-colors text-center cursor-pointer"
                    >
                      📱 Desde mi ubicación
                    </button>
                    <button
                      onClick={() => {
                        const iframe = document.querySelector('.map-iframe') as HTMLIFrameElement;
                        if (iframe) {
                          iframe.src = iframe.src; // Reload iframe to center on location
                        }
                      }}
                      className="block w-full text-xs bg-purple-600 text-white px-3 py-1.5 rounded hover:bg-purple-700 transition-colors text-center cursor-pointer"
                    >
                      🎯 Centrar ubicación
                    </button>
                  </div>
                </div>
                
                {/* Loading Indicator */}
                <div className="absolute inset-0 bg-gray-200 flex items-center justify-center opacity-100 transition-opacity duration-300" id="map-loading">
                  <div className="text-center text-gray-500">
                    <div className="w-8 h-8 border-4 border-vito-blue border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                    <p className="text-sm">Cargando mapa interactivo...</p>
                  </div>
                </div>
              </div>
              
              {/* Map Footer */}
              <div className="bg-gray-50 p-4 border-t border-gray-200">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0 text-sm text-gray-600">
                  <div>
                    <strong className="text-gray-900">Horarios:</strong> Lunes a Viernes 9:00 AM - 6:00 PM
                  </div>
                  <div>
                    <strong className="text-gray-900">Tel:</strong> 
                    <a href="tel:+5218117413496" className="text-vito-blue hover:underline ml-1">
                      +52 (811) 741-3496
                    </a>
                  </div>
                  <div>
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
      </div>
    </section>
  )
}

export default InteractiveMap
