import React, { useState, useEffect } from 'react'
import { BookOpen, Search, Code, Database, Shield, Cloud, Settings, Calendar, Clock, ChevronRight, Target, Award, TrendingUp, Globe } from 'lucide-react'
import PageHero from '../components/PageHero'

const GuiasTecnicasPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('todas')
  const [activeLevel, setActiveLevel] = useState('todos')
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  // Simulación de carga
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const categories = [
    { id: 'todas', label: 'Todas las Categorías', icon: Globe, count: 50 },
    { id: 'infraestructura', label: 'Infraestructura IT', icon: Database, count: 15 },
    { id: 'ciberseguridad', label: 'Ciberseguridad', icon: Shield, count: 12 },
    { id: 'desarrollo', label: 'Desarrollo', icon: Code, count: 11 },
    { id: 'cloud', label: 'Cloud Computing', icon: Cloud, count: 8 },
    { id: 'redes', label: 'Redes', icon: Settings, count: 4 }
  ]

  const levels = [
    { id: 'todos', label: 'Todos los Niveles', count: 50 },
    { id: 'principiante', label: 'Principiante', count: 18 },
    { id: 'intermedio', label: 'Intermedio', count: 22 },
    { id: 'avanzado', label: 'Avanzado', count: 10 }
  ]

  const featuredGuides = [
    {
      id: 1,
      title: 'Guía Completa de Migración a la Nube',
      subtitle: 'Estrategia de Transformación Digital Empresarial',
      description: 'Metodología paso a paso para migrar cargas de trabajo empresariales a AWS y Azure de forma segura y eficiente. Incluye análisis de costos, planificación de recursos, estrategias de migración y mejores prácticas para garantizar una transición exitosa.',
      category: 'cloud',
      level: 'intermedio',
      duration: '45 min',
      updated: '2025-06-20',
      downloads: 2847,
      rating: 4.9,
      featured: true,
      type: 'guide',
      format: 'PDF + Video',
      chapters: 8,
      tags: ['AWS', 'Azure', 'Migración', 'Estrategia', 'Costos', 'Planificación'],
      author: 'Equipo Cloud Solutions',
      image: '/assets/videos/01Redesyconectividad.png'
    },
    {
      id: 2,
      title: 'Implementación de Zero Trust Security',
      subtitle: 'Arquitectura de Seguridad de Nueva Generación',
      description: 'Framework completo para implementar arquitectura Zero Trust en organizaciones empresariales. Cubre desde la evaluación inicial hasta la implementación completa, incluyendo políticas de acceso, monitoreo continuo y respuesta a incidentes.',
      category: 'ciberseguridad',
      level: 'avanzado',
      duration: '60 min',
      updated: '2025-06-18',
      downloads: 1924,
      rating: 4.8,
      featured: true,
      type: 'whitepaper',
      format: 'PDF',
      chapters: 12,
      tags: ['Zero Trust', 'Seguridad', 'Arquitectura', 'Compliance', 'IAM', 'Monitoreo'],
      author: 'Centro de Ciberseguridad',
      image: '/assets/videos/01Redesyconectividad.png'
    }
  ]

  const technicalGuides = [
    {
      id: 3,
      title: 'Configuración Avanzada de Firewall Next-Gen',
      subtitle: 'Protección de Perímetro Empresarial Moderna',
      description: 'Guía completa para implementar y configurar firewalls de próxima generación. Incluye configuración de políticas, inspección profunda de paquetes, prevención de intrusiones y análisis de amenazas avanzadas.',
      category: 'ciberseguridad',
      level: 'avanzado',
      duration: '35 min',
      updated: '2025-06-15',
      downloads: 1543,
      rating: 4.7,
      featured: false,
      type: 'tutorial',
      format: 'Video + Lab',
      chapters: 5,
      tags: ['Firewall', 'Seguridad de Red', 'Configuración', 'IPS', 'DPI'],
      author: 'Especialistas en Seguridad'
    },
    {
      id: 5,
      title: 'DevOps con Docker y Kubernetes',
      subtitle: 'Containerización y Orquestación Moderna',
      description: 'Guía completa para implementar prácticas DevOps usando Docker y Kubernetes. Incluye containerización de aplicaciones, orquestación, CI/CD pipelines, monitoreo y escalamiento automático.',
      category: 'desarrollo',
      level: 'intermedio',
      duration: '55 min',
      updated: '2025-06-10',
      downloads: 3274,
      rating: 4.9,
      featured: false,
      type: 'course',
      format: 'Video Series',
      chapters: 10,
      tags: ['Docker', 'Kubernetes', 'DevOps', 'Containers', 'CI/CD', 'Microservicios'],
      author: 'Equipo DevOps'
    }
  ]

  const quickStart = [
    {
      title: 'Configuración de Laboratorio Virtual',
      description: 'Crea un entorno de pruebas seguro para experimentar con nuevas tecnologías sin afectar sistemas productivos',
      duration: '15 min',
      icon: Settings,
      difficulty: 'Fácil',
      topics: ['VMware', 'VirtualBox', 'Networking', 'Seguridad']
    },
    {
      title: 'Checklist de Seguridad IT Básica',
      description: 'Verificaciones esenciales de ciberseguridad que toda organización debe implementar como base',
      duration: '20 min',
      icon: Shield,
      difficulty: 'Fácil',
      topics: ['Firewalls', 'Antivirus', 'Actualizaciones', 'Políticas']
    },
    {
      title: 'Fundamentos de Monitoreo de Sistemas',
      description: 'Implementa herramientas básicas de monitoreo para mantener visibilidad sobre tu infraestructura',
      duration: '25 min',
      icon: Target,
      difficulty: 'Medio',
      topics: ['SNMP', 'Logs', 'Métricas', 'Alertas']
    },
    {
      title: 'Introducción a la Automatización',
      description: 'Primeros scripts y automatizaciones que te ayudarán a optimizar tareas repetitivas',
      duration: '30 min',
      icon: Code,
      difficulty: 'Medio',
      topics: ['PowerShell', 'Bash', 'Python', 'Tareas programadas']
    }
  ]

  const certifications = [
    {
      name: 'VITO Cloud Architect Professional',
      level: 'Avanzado',
      duration: '3-4 meses',
      modules: 8,
      badge: 'cloud-architect',
      description: 'Certificación integral en arquitectura cloud, migración y optimización de costos',
      skills: ['AWS', 'Azure', 'Arquitectura', 'Migración', 'Costos', 'Seguridad']
    },
    {
      name: 'VITO Security Specialist',
      level: 'Intermedio',
      duration: '2-3 meses',
      modules: 6,
      badge: 'security-specialist',
      description: 'Especialización en ciberseguridad empresarial y respuesta a incidentes',
      skills: ['Zero Trust', 'Incident Response', 'SIEM', 'Compliance', 'Pentesting']
    },
    {
      name: 'VITO DevOps Engineer',
      level: 'Avanzado',
      duration: '4-5 meses',
      modules: 10,
      badge: 'devops-engineer',
      description: 'Certificación completa en prácticas DevOps, CI/CD y automatización',
      skills: ['Docker', 'Kubernetes', 'CI/CD', 'Terraform', 'Monitoring', 'GitOps']
    },
    {
      name: 'VITO Infrastructure Administrator',
      level: 'Intermedio',
      duration: '2-3 meses',
      modules: 7,
      badge: 'infra-admin',
      description: 'Administración avanzada de infraestructura y sistemas empresariales',
      skills: ['Windows Server', 'Linux', 'Virtualization', 'Storage', 'Backup']
    }
  ]

  const filteredGuides = [...featuredGuides, ...technicalGuides].filter(guide => {
    const matchesCategory = activeCategory === 'todas' || guide.category === activeCategory
    const matchesLevel = activeLevel === 'todos' || guide.level === activeLevel
    const matchesSearch = guide.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         guide.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         guide.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesLevel && matchesSearch
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-indigo-200 rounded-full animate-spin border-t-indigo-600 mx-auto mb-8"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-transparent rounded-full animate-ping border-t-purple-400 mx-auto mt-2 ml-2"></div>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Cargando Guías Técnicas</h2>
          <p className="text-slate-600">Preparando recursos técnicos especializados...</p>
          <div className="mt-6 flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <PageHero
        title="Guías Técnicas"
        subtitle="Centro de recursos técnicos especializados"
        description="Accede a documentación técnica, tutoriales, mejores prácticas y guías especializadas creadas por nuestros expertos para potenciar tus habilidades tecnológicas."
      />

      {/* Interactive Learning Platform */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 mb-6">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                <span className="text-white font-medium">Plataforma Activa</span>
              </div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Centro de Aprendizaje
                <br />
                <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                  Técnico Interactivo
                </span>
              </h2>
              <p className="text-white/90 text-lg mb-8 leading-relaxed">
                Accede a más de 500 recursos técnicos especializados, laboratorios virtuales 
                y certificaciones profesionales diseñadas por nuestros expertos en tecnología empresarial.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-2xl font-bold text-white">500+</div>
                  <div className="text-white/80 text-sm">Guías Técnicas</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-2xl font-bold text-white">15+</div>
                  <div className="text-white/80 text-sm">Certificaciones</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-2xl font-bold text-white">24/7</div>
                  <div className="text-white/80 text-sm">Acceso Online</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-2xl font-bold text-white">Labs</div>
                  <div className="text-white/80 text-sm">Virtuales</div>
                </div>
              </div>
            </div>
            
            <div className="lg:pl-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-xl font-bold text-white mb-6">Próximos Lanzamientos</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                    <div>
                      <div className="text-white font-medium">Laboratorio Azure DevOps</div>
                      <div className="text-white/70 text-sm">Entorno de práctica completo</div>
                    </div>
                    <div className="text-green-400 text-sm font-medium">Activo</div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                    <div>
                      <div className="text-white font-medium">Certificación Kubernetes</div>
                      <div className="text-white/70 text-sm">Programa especializado</div>
                    </div>
                    <div className="text-yellow-400 text-sm font-medium">Agosto 2025</div>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                    <div>
                      <div className="text-white font-medium">Workshop AI/ML</div>
                      <div className="text-white/70 text-sm">Inteligencia artificial empresarial</div>
                    </div>
                    <div className="text-blue-400 text-sm font-medium">Sept 2025</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white/80 backdrop-blur-sm border-b border-indigo-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar guías técnicas, tecnologías, certificaciones..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 bg-white shadow-sm"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-6">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`group px-5 py-3 rounded-full font-medium transition-all duration-500 text-sm relative overflow-hidden ${
                    activeCategory === category.id
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg scale-105'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-sm hover:shadow-md'
                  }`}
                >
                  <span className="relative z-10 flex items-center">
                    <category.icon className="h-4 w-4 mr-2" />
                    {category.label}
                    <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                      activeCategory === category.id ? 'bg-white/20' : 'bg-gray-100'
                    }`}>
                      {category.count}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Level Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {levels.map((level) => (
              <button
                key={level.id}
                onClick={() => setActiveLevel(level.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeLevel === level.id
                    ? 'bg-purple-100 text-purple-700 border border-purple-300 shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200'
                }`}
              >
                {level.label} ({level.count})
              </button>
            ))}
          </div>

          {/* Results Summary */}
          <div className="text-center mt-8">
            <p className="text-slate-600">
              Mostrando <span className="font-semibold text-indigo-600">{filteredGuides.length}</span> recursos técnicos
              {searchTerm && <span> para "<span className="font-semibold">{searchTerm}</span>"</span>}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Start Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-slate-800 via-indigo-700 to-purple-700 bg-clip-text text-transparent mb-6">
              Inicio Rápido
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Comienza con estas guías esenciales para establecer las bases técnicas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickStart.map((item, index) => (
              <div key={index} className="technical-guide-card group relative">
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-100/50 backdrop-blur-sm group-hover:border-indigo-200/50">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-indigo-700 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between mb-4 text-sm">
                    <div className="flex items-center text-slate-500">
                      <Clock className="h-3 w-3 mr-1" />
                      {item.duration}
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.difficulty === 'Fácil' ? 'bg-green-100 text-green-700' :
                      item.difficulty === 'Medio' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {item.difficulty}
                    </div>
                  </div>
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {item.topics.slice(0, 2).map((topic, topicIndex) => (
                        <span key={topicIndex} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300 hover:scale-105 text-sm">
                    <span className="flex items-center justify-center">
                      Comenzar Guía
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Labs Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="absolute top-10 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
              <span className="text-white font-medium">Laboratorios Activos</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-6">
              Plataforma de Laboratorios
              <br />
              <span className="bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                Virtuales Interactivos
              </span>
            </h2>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto">
              Practica en entornos reales sin riesgos. Accede a infraestructura cloud, 
              herramientas empresariales y simuladores de red las 24 horas del día.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* AWS Lab */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Cloud className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">AWS Cloud Lab</h3>
              <p className="text-slate-300 mb-6">
                Entorno completo de AWS con EC2, S3, RDS, Lambda y más. 
                Practica arquitecturas cloud sin costos adicionales.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-slate-300 text-sm">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  15+ servicios AWS disponibles
                </div>
                <div className="flex items-center text-slate-300 text-sm">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  Acceso 24/7 por 30 días
                </div>
                <div className="flex items-center text-slate-300 text-sm">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  Guías paso a paso incluidas
                </div>
              </div>
              <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all duration-300">
                Acceder al Lab
              </button>
            </div>

            {/* Cybersecurity Lab */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-pink-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Cybersecurity Lab</h3>
              <p className="text-slate-300 mb-6">
                Simula ataques y defensas en un entorno controlado. 
                Aprende técnicas de hacking ético y respuesta a incidentes.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-slate-300 text-sm">
                  <div className="w-2 h-2 bg-red-400 rounded-full mr-2"></div>
                  Kali Linux preconfigurado
                </div>
                <div className="flex items-center text-slate-300 text-sm">
                  <div className="w-2 h-2 bg-red-400 rounded-full mr-2"></div>
                  Máquinas vulnerables para práctica
                </div>
                <div className="flex items-center text-slate-300 text-sm">
                  <div className="w-2 h-2 bg-red-400 rounded-full mr-2"></div>
                  Escenarios de respuesta a incidentes
                </div>
              </div>
              <button className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all duration-300">
                Iniciar Lab
              </button>
            </div>

            {/* DevOps Lab */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Code className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">DevOps Lab</h3>
              <p className="text-slate-300 mb-6">
                Pipeline completo CI/CD con Docker, Kubernetes, Jenkins y GitOps. 
                Implementa desde desarrollo hasta producción.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-slate-300 text-sm">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                  Cluster Kubernetes incluido
                </div>
                <div className="flex items-center text-slate-300 text-sm">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                  Jenkins + GitLab preconfigurados
                </div>
                <div className="flex items-center text-slate-300 text-sm">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                  Monitoreo con Prometheus/Grafana
                </div>
              </div>
              <button className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all duration-300">
                Configurar Pipeline
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mt-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">50+</div>
              <div className="text-slate-300">Labs Disponibles</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <div className="text-slate-300">Disponibilidad</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">1000+</div>
              <div className="text-slate-300">Estudiantes Activos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">Zero</div>
              <div className="text-slate-300">Costos Adicionales</div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-white mb-6">
              Certificaciones Técnicas Oficiales
            </h2>
            <p className="text-slate-300 text-xl max-w-4xl mx-auto">
              Valida tus conocimientos con nuestras certificaciones oficiales reconocidas en la industria. 
              Programas estructurados que te convertirán en un experto certificado.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Award className="h-10 w-10 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{cert.name}</h3>
                <p className="text-slate-300 text-sm mb-4">{cert.description}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-center text-slate-300 text-sm">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Nivel {cert.level}
                  </div>
                  <div className="flex items-center justify-center text-slate-300 text-sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    Duración: {cert.duration}
                  </div>
                  <div className="flex items-center justify-center text-slate-300 text-sm">
                    <BookOpen className="h-4 w-4 mr-2" />
                    {cert.modules} módulos especializados
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <h4 className="text-white text-sm font-semibold mb-3">Habilidades clave:</h4>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {cert.skills.slice(0, 3).map((skill, skillIndex) => (
                      <span key={skillIndex} className="bg-white/20 text-white px-2 py-1 rounded text-xs">
                        {skill}
                      </span>
                    ))}
                    {cert.skills.length > 3 && (
                      <span className="bg-white/20 text-white px-2 py-1 rounded text-xs">
                        +{cert.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <button className="w-full bg-white text-slate-800 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors duration-300 group-hover:scale-105">
                  Comenzar Certificación
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/50 to-purple-900/50"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-5xl font-bold text-white mb-8">
            ¿Necesitas Capacitación
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              Técnica Personalizada?
            </span>
          </h2>
          <p className="text-xl text-indigo-100 mb-16 leading-relaxed max-w-4xl mx-auto">
            Nuestros expertos pueden crear contenido técnico específico para tu organización 
            y diseñar programas de capacitación adaptados a tus necesidades exactas. 
            Desde workshops presenciales hasta plataformas de e-learning personalizadas.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <button className="group bg-white text-indigo-700 px-12 py-6 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-all duration-300 hover:scale-105 shadow-2xl">
              <span className="flex items-center">
                Solicitar Capacitación Personalizada
                <ChevronRight className="h-5 w-5 ml-3 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="group border-2 border-white/30 text-white px-12 py-6 rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
              <span className="flex items-center">
                Ver Catálogo Completo
                <BookOpen className="h-5 w-5 ml-3 group-hover:rotate-12 transition-transform" />
              </span>
            </button>
          </div>
          
          {/* Additional Info */}
          <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <div className="text-indigo-200">Guías Técnicas Disponibles</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-white mb-2">50+</div>
              <div className="text-indigo-200">Expertos Certificados</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <div className="text-indigo-200">Soporte Técnico</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default GuiasTecnicasPage
