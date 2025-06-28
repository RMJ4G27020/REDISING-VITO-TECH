import React, { useState, useEffect } from 'react'
import { Calendar, Clock, Users, Video, Globe, MapPin, Star, Play, Download, Bell, CheckCircle, Construction } from 'lucide-react'
import PageHero from '../components/PageHero'

const EventosWebinarsPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('proximos')

  // Simulación de carga
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const upcomingEvents = [
    {
      id: 1,
      title: 'Transformación Digital en la Era Post-Pandemia',
      subtitle: 'Estrategias y Tecnologías Emergentes',
      type: 'webinar',
      date: '2025-07-15',
      time: '10:00 AM',
      duration: '90 min',
      speaker: 'Dr. Carlos Mendoza',
      position: 'Director de Innovación Digital',
      company: 'VITO Technologies',
      attendees: 245,
      maxAttendees: 500,
      location: 'Online',
      tags: ['Transformación Digital', 'Cloud', 'IA', 'Estrategia'],
      description: 'Exploraremos las tendencias tecnológicas que están definiendo el futuro empresarial y cómo implementar estrategias de transformación digital efectivas.',
      image: '/assets/videos/01Redesyconectividad.png',
      status: 'disponible'
    },
    {
      id: 2,
      title: 'Ciberseguridad Avanzada para Empresas',
      subtitle: 'Protección Integral en el Mundo Digital',
      type: 'evento',
      date: '2025-07-22',
      time: '2:00 PM',
      duration: '3 horas',
      speaker: 'Ing. María José Torres',
      position: 'Especialista en Ciberseguridad',
      company: 'Centro de Seguridad Digital',
      attendees: 89,
      maxAttendees: 150,
      location: 'Auditorio VITO - Ciudad de Panamá',
      tags: ['Ciberseguridad', 'Zero Trust', 'Compliance', 'Riesgos'],
      description: 'Taller práctico sobre implementación de marcos de ciberseguridad modernos y estrategias de protección empresarial.',
      image: '/assets/videos/01Redesyconectividad.png',
      status: 'disponible'
    }
  ]

  const pastEvents = [
    {
      id: 3,
      title: 'Inteligencia Artificial en el Sector Empresarial',
      subtitle: 'Casos de Uso y Implementación Práctica',
      type: 'webinar',
      date: '2025-06-10',
      speaker: 'Dr. Roberto Silva',
      attendees: 412,
      recording: true,
      tags: ['IA', 'Machine Learning', 'Automatización'],
      rating: 4.8
    },
    {
      id: 4,
      title: 'Cloud Computing: Estrategias de Migración',
      subtitle: 'Mejores Prácticas y Casos de Éxito',
      type: 'evento',
      date: '2025-05-28',
      speaker: 'Equipo Cloud Solutions',
      attendees: 156,
      recording: true,
      tags: ['Cloud', 'AWS', 'Azure', 'Migración'],
      rating: 4.7
    }
  ]

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="eventos-webinars-spinner mx-auto mb-6"></div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Cargando Eventos y Webinars</h2>
          <p className="text-slate-600">Preparando la mejor experiencia de aprendizaje...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <PageHero
        title="Eventos y Webinars"
        subtitle="Conecta, Aprende y Crece con Expertos"
        description="Participa en nuestros eventos exclusivos y webinars especializados donde compartimos conocimiento, tendencias tecnológicas y mejores prácticas del sector."
      />

      {/* Development Notice Banner */}
      <section className="py-12 bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-6">
              <Construction className="h-8 w-8 text-amber-600" />
            </div>
            <h2 className="text-3xl font-bold text-amber-900 mb-4">
              Plataforma en Desarrollo
            </h2>
            <p className="text-lg text-amber-800 mb-8 max-w-3xl mx-auto">
              Estamos trabajando en una experiencia completa de eventos y webinars. 
              Pronto podrás registrarte, participar en vivo y acceder a grabaciones de forma integrada.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-amber-200">
                <div className="flex items-center justify-center w-12 h-12 bg-amber-100 rounded-lg mb-4">
                  <Calendar className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="text-lg font-semibold text-amber-900 mb-2">Calendario Integrado</h3>
                <p className="text-amber-700 text-sm">
                  Sistema de calendario con recordatorios automáticos y sincronización con Google Calendar
                </p>
              </div>
              
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-amber-200">
                <div className="flex items-center justify-center w-12 h-12 bg-amber-100 rounded-lg mb-4">
                  <Video className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="text-lg font-semibold text-amber-900 mb-2">Streaming en Vivo</h3>
                <p className="text-amber-700 text-sm">
                  Plataforma de transmisión en vivo con chat interactivo y Q&A en tiempo real
                </p>
              </div>
              
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-amber-200">
                <div className="flex items-center justify-center w-12 h-12 bg-amber-100 rounded-lg mb-4">
                  <Download className="h-6 w-6 text-amber-600" />
                </div>
                <h3 className="text-lg font-semibold text-amber-900 mb-2">Biblioteca Digital</h3>
                <p className="text-amber-700 text-sm">
                  Acceso a grabaciones, materiales complementarios y certificados de participación
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Temporary Events Preview */}
      <section className="py-16" id="eventos">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Vista Previa de Eventos
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Mientras desarrollamos la plataforma completa, aquí tienes un adelanto de los eventos que tenemos planificados
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-xl p-1 shadow-lg border border-slate-200">
              <button
                onClick={() => setActiveTab('proximos')}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === 'proximos'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-800'
                }`}
              >
                Próximos Eventos
              </button>
              <button
                onClick={() => setActiveTab('pasados')}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === 'pasados'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-800'
                }`}
              >
                Eventos Pasados
              </button>
            </div>
          </div>

          {/* Events Content */}
          {activeTab === 'proximos' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-500 eventos-webinars-card">
                  <div className="relative">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        event.type === 'webinar' 
                          ? 'bg-purple-100 text-purple-700' 
                          : 'bg-indigo-100 text-indigo-700'
                      }`}>
                        {event.type === 'webinar' ? 'Webinar' : 'Evento Presencial'}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                        Disponible
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{event.title}</h3>
                    <p className="text-indigo-600 font-medium mb-4">{event.subtitle}</p>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-slate-600">
                        <Calendar className="h-4 w-4 mr-3" />
                        <span>{new Date(event.date).toLocaleDateString('es-ES', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}</span>
                      </div>
                      <div className="flex items-center text-slate-600">
                        <Clock className="h-4 w-4 mr-3" />
                        <span>{event.time} ({event.duration})</span>
                      </div>
                      <div className="flex items-center text-slate-600">
                        <MapPin className="h-4 w-4 mr-3" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center text-slate-600">
                        <Users className="h-4 w-4 mr-3" />
                        <span>{event.attendees}/{event.maxAttendees} participantes</span>
                      </div>
                    </div>

                    <div className="border-t border-slate-200 pt-4 mb-6">
                      <div className="flex items-center mb-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
                          <span className="text-white font-semibold text-sm">
                            {event.speaker.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{event.speaker}</p>
                          <p className="text-sm text-slate-600">{event.position}</p>
                        </div>
                      </div>
                    </div>

                    <p className="text-slate-600 mb-6">{event.description}</p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {event.tags.map((tag, index) => (
                        <span key={index} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button 
                      className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled
                    >
                      <Bell className="h-4 w-4 mr-2" />
                      Registro Próximamente
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'pasados' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {pastEvents.map((event) => (
                <div key={event.id} className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-500">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        event.type === 'webinar' 
                          ? 'bg-purple-100 text-purple-700' 
                          : 'bg-indigo-100 text-indigo-700'
                      }`}>
                        {event.type === 'webinar' ? 'Webinar' : 'Evento'}
                      </span>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 mr-1" />
                        <span className="text-sm font-medium">{event.rating}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{event.title}</h3>
                    <p className="text-indigo-600 font-medium mb-4">{event.subtitle}</p>
                    
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center text-slate-600">
                        <Calendar className="h-4 w-4 mr-3" />
                        <span>{new Date(event.date).toLocaleDateString('es-ES')}</span>
                      </div>
                      <div className="flex items-center text-slate-600">
                        <Users className="h-4 w-4 mr-3" />
                        <span>{event.attendees} participantes</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {event.tags.map((tag, index) => (
                        <span key={index} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button 
                      className="w-full bg-slate-100 text-slate-600 py-3 rounded-lg font-semibold hover:bg-slate-200 transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Grabación Próximamente
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
            <Bell className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Mantente Informado
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Sé el primero en conocer sobre nuevos eventos, webinars y el lanzamiento de nuestra plataforma completa
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Tu correo electrónico"
                className="flex-1 px-6 py-4 rounded-lg border-0 focus:ring-4 focus:ring-white/20 transition-all duration-300"
                disabled
              />
              <button 
                className="px-8 py-4 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled
              >
                Notificarme
              </button>
            </div>
            <p className="text-indigo-200 text-sm mt-4">
              * Funcionalidad disponible próximamente
            </p>
          </div>
        </div>
      </section>

      {/* Coming Soon Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Funcionalidades en Desarrollo
            </h2>
            <p className="text-lg text-slate-600">
              Estamos construyendo la plataforma más completa para eventos y webinars especializados
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-6">
                <Users className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Networking Inteligente</h3>
              <p className="text-slate-600">
                Conecta con otros participantes basado en intereses y expertise común
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6">
                <CheckCircle className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Certificaciones</h3>
              <p className="text-slate-600">
                Obtén certificados verificables por tu participación en eventos especializados
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
                <Globe className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Eventos Globales</h3>
              <p className="text-slate-600">
                Participa en eventos internacionales con traducción simultánea
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default EventosWebinarsPage
