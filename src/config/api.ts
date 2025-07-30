// 🔧 CONFIGURACIÓN DE API
// Centraliza todas las URLs y configuraciones de la API

// 🌐 URLs BASE DE LA API
const isDevelopment = process.env.NODE_ENV === 'development' || window.location.hostname === 'localhost'
const API_BASE_URL = isDevelopment 
  ? 'http://localhost:3001' 
  : '/api' // Para cPanel, la API estará en /api

// 📡 ENDPOINTS DE LA API
export const API_ENDPOINTS = {
  // 📞 Contacto y comunicación
  CONTACT: `${API_BASE_URL}/contact`,
  CONTACT_DEMO: `${API_BASE_URL}/contact/demo`,
  
  // 📰 Newsletter y suscripciones
  NEWSLETTER: `${API_BASE_URL}/newsletter`,
  
  // 💰 Cotizaciones y presupuestos
  QUOTES: `${API_BASE_URL}/quotes`,
  
  // 🛍️ Productos y servicios
  PRODUCTS: `${API_BASE_URL}/products`,
  SERVICES: `${API_BASE_URL}/services`,
  
  // 📝 Blog y contenido
  BLOG: `${API_BASE_URL}/blog`,
  
  // 📊 Analytics y métricas
  ANALYTICS: `${API_BASE_URL}/analytics`,
  
  // 🏥 Salud del servidor
  HEALTH: `${API_BASE_URL}/health`
}

// ⚙️ CONFIGURACIÓN DE FETCH
export const API_CONFIG = {
  headers: {
    'Content-Type': 'application/json',
  },
  // 🔐 Incluir credenciales para CORS
  credentials: 'include' as RequestCredentials,
}

// 🛡️ FUNCIÓN HELPER PARA HACER REQUESTS SEGUROS
export const apiRequest = async (
  endpoint: string, 
  options: RequestInit = {}
): Promise<any> => {
  try {
    const response = await fetch(endpoint, {
      ...API_CONFIG,
      ...options,
      headers: {
        ...API_CONFIG.headers,
        ...options.headers,
      },
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || `HTTP error! status: ${response.status}`)
    }

    return data
  } catch (error) {
    console.error('❌ API Request failed:', error)
    throw error
  }
}
