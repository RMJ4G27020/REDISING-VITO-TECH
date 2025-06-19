import React, { useState, useEffect } from 'react'
import { MessageCircle, X } from 'lucide-react'

const WhatsAppFloat: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [showTooltip, setShowTooltip] = useState(true)

  useEffect(() => {
    // Show the button after 3 seconds
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 3000)

    // Hide tooltip after 10 seconds
    const tooltipTimer = setTimeout(() => {
      setShowTooltip(false)
    }, 10000)

    return () => {
      clearTimeout(timer)
      clearTimeout(tooltipTimer)
    }
  }, [])

  const handleWhatsAppClick = () => {
    console.log('WhatsApp float button clicked')
    const message = encodeURIComponent(
      'Hola, me interesa conocer más sobre las soluciones de Vito Technologies. ¿Podrían brindarme más información?'
    )
    window.open(`https://wa.me/5218361117670?text=${message}`, '_blank')
    
    // Track WhatsApp click
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'whatsapp_click', {
        event_category: 'engagement',
        event_label: 'floating_button'
      })
    }
  }

  const dismissTooltip = () => {
    setShowTooltip(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in">
      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-full right-0 mb-3 animate-slide-up">
          <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-4 max-w-xs relative">
            <button
              onClick={dismissTooltip}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="pr-6">
              <h4 className="font-bold text-gray-900 text-sm mb-1">
                ¡Hola! 👋
              </h4>
              <p className="text-gray-600 text-xs">
                ¿Tienes alguna pregunta sobre nuestras soluciones? 
                Estamos aquí para ayudarte.
              </p>
            </div>
            {/* Arrow */}
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-white"></div>
          </div>
        </div>
      )}

      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        className="group bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-glow"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
        
        {/* Ripple effect */}
        <div className="absolute inset-0 rounded-full border-2 border-green-300 animate-ping opacity-75"></div>
      </button>
    </div>
  )
}

export default WhatsAppFloat