import React from 'react'
import { Quote, Star, ArrowRight, TrendingUp, Users, Clock } from 'lucide-react'

const Testimonials: React.FC = () => {
  console.log('Testimonials component rendering')

  const testimonials = [
    {
      id: 1,
      name: 'María González',
      position: 'Directora de Operaciones',
      company: 'Grupo Industrial del Norte',
      content: 'La implementación de las soluciones RFID de Vito Technologies redujo nuestros tiempos de inventario en un 70%. Su equipo técnico es excepcional.',
      rating: 5,
      avatar: '/api/placeholder/60/60'
    },
    {
      id: 2,
      name: 'Carlos Rodríguez',
      position: 'Gerente de TI',
      company: 'Logística Avanzada SA',
      content: 'Las impresoras Zebra que nos instalaron han funcionado perfectamente durante 3 años. El soporte técnico es inmediato y muy profesional.',
      rating: 5,
      avatar: '/api/placeholder/60/60'
    }
  ]

  const clientLogos = [
    'Empresa A', 'Empresa B', 'Empresa C', 'Empresa D', 'Empresa E', 'Empresa F'
  ]

  const caseStudy = {
    client: 'Manufactura Mexicana S.A.',
    industry: 'Manufactura',
    challenge: 'Necesitaban automatizar su proceso de etiquetado y trazabilidad',
    solution: 'Implementación de sistema RFID + impresoras industriales Zebra',
    results: [
      { metric: '70%', description: 'Reducción en tiempo de inventarios' },
      { metric: '30%', description: 'Aumento en productividad' },
      { metric: '95%', description: 'Precisión en trazabilidad' }
    ]
  }

  const handleViewMoreCases = () => {
    console.log('View more cases clicked')
    // Navigate to cases page
  }

  const handleContactUs = () => {    console.log('Contact us from testimonials clicked')
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="testimonios" className="py-12 md:py-16 lg:py-20 bg-white min-h-screen">
      <div className="container-custom max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-8 md:mb-12 lg:mb-16 animate-fade-in">
          <span className="text-vito-blue font-semibold text-base md:text-lg">Casos de Éxito</span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black text-gray-900 mt-2 mb-4 md:mb-6 leading-tight">
            Clientes satisfechos que
            <span className="gradient-text block mt-2">
              confían en nosotros
            </span>
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Conoce cómo hemos transformado empresas de diferentes industrias con nuestras soluciones tecnológicas.
          </p>
        </div>

        {/* Featured Case Study */}
        <div className="bg-gradient-to-br from-vito-blue to-vito-dark-blue rounded-xl md:rounded-2xl p-6 md:p-8 lg:p-12 text-white mb-8 md:mb-12 lg:mb-16 animate-slide-up">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            
            {/* Case Study Content */}
            <div>
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-4 py-2 inline-block mb-6">
                <span className="text-sm font-semibold">Caso de Éxito Destacado</span>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-black mb-4">{caseStudy.client}</h3>
              <p className="text-blue-100 mb-2">Industria: {caseStudy.industry}</p>
              
              <div className="space-y-4 mb-8">
                <div>
                  <h4 className="font-bold text-lg mb-2">Desafío:</h4>
                  <p className="text-blue-100">{caseStudy.challenge}</p>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Solución:</h4>
                  <p className="text-blue-100">{caseStudy.solution}</p>
                </div>
              </div>

              <button
                onClick={handleViewMoreCases}
                className="bg-white text-vito-blue px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 flex items-center group"
              >
                Descubre más casos
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Results */}
            <div className="grid grid-cols-1 gap-6">
              {caseStudy.results.map((result, index) => (
                <div 
                  key={index}
                  className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-6 text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-3xl md:text-4xl font-black mb-2">{result.metric}</div>
                  <p className="text-blue-100">{result.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id}
              className="card-hover bg-vito-gray p-8 rounded-xl border border-gray-100 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-vito-blue mb-6" />
              
              {/* Content */}
              <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center">
                <div className="w-12 h-12 bg-vito-blue rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.position}</p>
                  <p className="text-vito-blue text-sm font-semibold">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Client Logos */}
        <div className="text-center mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Empresas que confían en nosotros</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center opacity-60">
            {clientLogos.map((logo, index) => (
              <div 
                key={index}
                className="bg-gray-100 rounded-lg h-16 flex items-center justify-center font-semibold text-gray-600 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {logo}
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Summary */}
        <div className="bg-vito-gray rounded-2xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-black text-gray-900 mb-4">
              ¿Por qué elegir Vito Technologies?
            </h3>
            <p className="text-gray-600 text-lg">
              Los beneficios que nuestros clientes valoran más
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-fade-in">
              <div className="w-16 h-16 bg-gradient-to-br from-vito-blue to-vito-dark-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-lg text-gray-900 mb-2">Resultados Medibles</h4>
              <p className="text-gray-600">Mejoras cuantificables en productividad y eficiencia operativa</p>
            </div>

            <div className="text-center animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="w-16 h-16 bg-gradient-to-br from-vito-blue to-vito-dark-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-lg text-gray-900 mb-2">Equipo Especializado</h4>
              <p className="text-gray-600">Técnicos certificados y expertos en cada tecnología que implementamos</p>
            </div>

            <div className="text-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-gradient-to-br from-vito-blue to-vito-dark-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-bold text-lg text-gray-900 mb-2">Soporte Continuo</h4>
              <p className="text-gray-600">Atención técnica especializada 24/7 para garantizar operación continua</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <button
              onClick={handleContactUs}
              className="btn-primary text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition-all duration-300"
            >
              Solicita tu consultoría gratuita
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials