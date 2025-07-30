import { useCallback, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * 🔒 HOOK DE SEGURIDAD WEB
 * Proporciona utilidades para proteger contra vulnerabilidades web comunes
 * Incluye: XSS, CSRF, SQL Injection, Rate Limiting, Navegación Segura
 */
export const useSecurity = () => {
  const navigate = useNavigate()
  
  // 🛡️ GENERACIÓN DE TOKEN CSRF
  // Crea tokens únicos para proteger contra ataques Cross-Site Request Forgery
  const generateCSRFToken = useCallback(() => {
    const array = new Uint8Array(32)                    // 📦 Array de 32 bytes aleatorios
    crypto.getRandomValues(array)                       // 🎲 Genera valores criptográficamente seguros
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('') // 🔢 Convierte a hexadecimal
  }, [])

  // 🧼 SANITIZACIÓN HTML CONTRA XSS
  // Limpia input del usuario para prevenir Cross-Site Scripting
  const sanitizeHTML = useCallback((input: string): string => {
    if (!input) return ''
    
    // 🏗️ Crea elemento temporal para escapar contenido
    const element = document.createElement('div')
    element.textContent = input
    return element.innerHTML
      .replace(/&/g, '&amp;')      // 🔄 Escapa ampersands
      .replace(/</g, '&lt;')       // 🔄 Escapa menor que
      .replace(/>/g, '&gt;')       // 🔄 Escapa mayor que
      .replace(/"/g, '&quot;')     // 🔄 Escapa comillas dobles
      .replace(/'/g, '&#x27;')     // 🔄 Escapa comillas simples
      .replace(/\//g, '&#x2F;')    // 🔄 Escapa barras inclinadas
  }, [])

  // 📧 VALIDACIÓN DE EMAIL
  // Verifica formato válido de dirección de correo electrónico
  const validateEmail = useCallback((email: string): boolean => {
    // 📏 Regex RFC 5322 compliant para validación de email
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/
    return emailRegex.test(email)
  }, [])

  // 📱 VALIDACIÓN DE TELÉFONO
  // Verifica formato válido de número telefónico internacional
  const validatePhone = useCallback((phone: string): boolean => {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/                    // 📏 Regex para formato internacional
    const cleanPhone = phone.replace(/[\s\-\(\)\.]/g, '')          // 🧹 Limpia espacios y caracteres especiales
    return phoneRegex.test(cleanPhone) && cleanPhone.length >= 10 && cleanPhone.length <= 15 // ✅ Valida longitud
  }, [])

  // 🛡️ PROTECCIÓN CONTRA SQL INJECTION
  // Sanitiza inputs de formularios para prevenir inyección SQL
  const sanitizeInput = useCallback((input: string): string => {
    if (!input) return ''
    
    // 🧹 Remueve caracteres y patrones potencialmente peligrosos
    return input
      .replace(/[<>'"%;()&+]/g, '') // 🚫 Remueve caracteres peligrosos
      .replace(/(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|ALTER|CREATE|EXEC)\b)/gi, '') // 🚫 Remueve palabras clave SQL
      .replace(/(-{2,}|\/\*|\*\/)/g, '') // Remove SQL comments
      .trim()
      .substring(0, 1000) // Limit length
  }, [])

  // Validate URL to prevent open redirects
  const validateURL = useCallback((url: string): boolean => {
    try {
      // Allow internal routes (starts with /)
      if (url.startsWith('/')) {
        // Basic validation for internal routes
        return /^\/[a-zA-Z0-9\/\-_]*$/.test(url)
      }
      
      // For external URLs, validate fully
      const urlObj = new URL(url)
      const allowedProtocols = ['http:', 'https:', 'mailto:', 'tel:']
      const allowedDomains = [
        'vitotechnologies.com',
        'www.vitotechnologies.com',
        'localhost',
        '127.0.0.1'
      ]
      
      if (!allowedProtocols.includes(urlObj.protocol)) {
        return false
      }
      
      // For http/https, check domain
      if (urlObj.protocol === 'http:' || urlObj.protocol === 'https:') {
        return allowedDomains.some(domain => 
          urlObj.hostname === domain || urlObj.hostname.endsWith('.' + domain)
        )
      }
      
      return true
    } catch {
      return false
    }
  }, [])

  // Rate limiting for form submissions
  const rateLimiter = useMemo(() => {
    const attempts = new Map<string, number[]>()
    
    return {
      canAttempt: (key: string, maxAttempts: number = 5, windowMs: number = 300000): boolean => {
        const now = Date.now()
        const keyAttempts = attempts.get(key) || []
        
        // Remove old attempts outside the window
        const recentAttempts = keyAttempts.filter(time => now - time < windowMs)
        
        if (recentAttempts.length >= maxAttempts) {
          return false
        }
        
        recentAttempts.push(now)
        attempts.set(key, recentAttempts)
        return true
      },
      
      getRemainingTime: (key: string, windowMs: number = 300000): number => {
        const keyAttempts = attempts.get(key) || []
        if (keyAttempts.length === 0) return 0
        
        const oldestAttempt = Math.min(...keyAttempts)
        const remaining = windowMs - (Date.now() - oldestAttempt)
        return Math.max(0, remaining)
      }
    }
  }, [])

  // Detect potential malicious content
  const detectMaliciousContent = useCallback((content: string): boolean => {
    const maliciousPatterns = [
      /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
      /javascript:/gi,
      /vbscript:/gi,
      /onload\s*=/gi,
      /onerror\s*=/gi,
      /onclick\s*=/gi,
      /onmouseover\s*=/gi,
      /onfocus\s*=/gi,
      /onblur\s*=/gi,
      /eval\s*\(/gi,
      /expression\s*\(/gi,
      /url\s*\(/gi,
      /import\s*\(/gi
    ]
    
    return maliciousPatterns.some(pattern => pattern.test(content))
  }, [])

  // Set CSRF token on mount
  useEffect(() => {
    const csrfToken = generateCSRFToken()
    const metaTag = document.getElementById('csrf-token') as HTMLMetaElement
    if (metaTag) {
      metaTag.content = csrfToken
    }
    
    // Store in session storage for API calls
    sessionStorage.setItem('csrf-token', csrfToken)
  }, [generateCSRFToken])

  // Security event monitoring
  useEffect(() => {
    const securityEventHandler = (event: Event) => {
      console.warn('Security event detected:', event.type)
      // In production, send to security monitoring service
    }

    // Monitor for potential security events
    window.addEventListener('error', securityEventHandler)
    window.addEventListener('unhandledrejection', securityEventHandler)
    
    // Monitor for suspicious DOM modifications
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              const element = node as Element
              if (element.tagName === 'SCRIPT') {
                console.warn('Unexpected script element added to DOM')
              }
            }
          })
        }
      })
    })

    observer.observe(document.body, {
      childList: true,
      subtree: true
    })

    return () => {
      window.removeEventListener('error', securityEventHandler)
      window.removeEventListener('unhandledrejection', securityEventHandler)
      observer.disconnect()
    }
  }, [])

  // Secure navigation
  const safeNavigate = useCallback((url: string) => {
    if (!validateURL(url)) {
      console.warn('Blocked potentially malicious navigation:', url)
      return false
    }
    
    // Use React Router for internal navigation
    if (url.startsWith('/')) {
      navigate(url)
    } else {
      // External URLs open in new tab
      window.open(url, '_blank', 'noopener,noreferrer')
    }
    
    return true
  }, [validateURL, navigate])

  return {
    sanitizeHTML,
    sanitizeInput,
    validateEmail,
    validatePhone,
    validateURL,
    detectMaliciousContent,
    rateLimiter,
    generateCSRFToken,
    safeNavigate
  }
}

/**
 * Secure form validation hook
 */
export const useSecureForm = () => {
  const { sanitizeInput, validateEmail, validatePhone, rateLimiter } = useSecurity()

  const validateForm = useCallback((formData: Record<string, any>) => {
    const errors: Record<string, string> = {}
    
    // Rate limiting check
    const clientId = sessionStorage.getItem('client-id') || 'anonymous'
    if (!rateLimiter.canAttempt(`form-${clientId}`)) {
      const remainingTime = Math.ceil(rateLimiter.getRemainingTime(`form-${clientId}`) / 1000)
      errors.general = `Demasiados intentos. Intenta de nuevo en ${remainingTime} segundos.`
      return { isValid: false, errors, sanitizedData: {} }
    }

    const sanitizedData: Record<string, any> = {}

    // Validate and sanitize each field
    Object.keys(formData).forEach(key => {
      const value = formData[key]
      
      if (typeof value === 'string') {
        sanitizedData[key] = sanitizeInput(value)
        
        // Field-specific validations
        if (key.includes('email') && value) {
          if (!validateEmail(value)) {
            errors[key] = 'Formato de email inválido'
          }
        }
        
        if (key.includes('phone') && value) {
          if (!validatePhone(value)) {
            errors[key] = 'Formato de teléfono inválido'
          }
        }
        
        // Length validations
        if (value.length > 1000) {
          errors[key] = 'Texto demasiado largo'
        }
      } else {
        sanitizedData[key] = value
      }
    })

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
      sanitizedData
    }
  }, [sanitizeInput, validateEmail, validatePhone, rateLimiter])

  return { validateForm }
}

/**
 * Secure navigation hook to prevent XSS through URL manipulation
 */
export const useSecureNavigation = () => {
  const { validateURL } = useSecurity()

  const secureNavigate = useCallback((url: string) => {
    if (!validateURL(url)) {
      console.warn('Blocked potentially malicious navigation:', url)
      return false
    }
    
    // Use proper navigation method
    if (url.startsWith('/')) {
      window.location.href = url
    } else {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
    
    return true
  }, [validateURL])

  return { secureNavigate }
}
