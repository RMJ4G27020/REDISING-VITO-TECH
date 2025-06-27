import { useCallback, useEffect, useMemo } from 'react'

/**
 * Security utilities hook for protecting against common web vulnerabilities
 */
export const useSecurity = () => {
  // CSRF Token management
  const generateCSRFToken = useCallback(() => {
    const array = new Uint8Array(32)
    crypto.getRandomValues(array)
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('')
  }, [])

  // XSS Protection - Sanitize user input
  const sanitizeHTML = useCallback((input: string): string => {
    if (!input) return ''
    
    // Basic HTML sanitization
    const element = document.createElement('div')
    element.textContent = input
    return element.innerHTML
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;')
  }, [])

  // Validate email format
  const validateEmail = useCallback((email: string): boolean => {
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/
    return emailRegex.test(email)
  }, [])

  // Validate phone number
  const validatePhone = useCallback((phone: string): boolean => {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
    const cleanPhone = phone.replace(/[\s\-\(\)\.]/g, '')
    return phoneRegex.test(cleanPhone) && cleanPhone.length >= 10 && cleanPhone.length <= 15
  }, [])

  // SQL Injection protection for form inputs
  const sanitizeInput = useCallback((input: string): string => {
    if (!input) return ''
    
    // Remove potentially dangerous characters/patterns
    return input
      .replace(/[<>'"%;()&+]/g, '') // Remove dangerous chars
      .replace(/(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|ALTER|CREATE|EXEC)\b)/gi, '') // Remove SQL keywords
      .replace(/(-{2,}|\/\*|\*\/)/g, '') // Remove SQL comments
      .trim()
      .substring(0, 1000) // Limit length
  }, [])

  // Validate URL to prevent open redirects
  const validateURL = useCallback((url: string): boolean => {
    try {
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
    
    // Use proper navigation method
    if (url.startsWith('/')) {
      window.location.href = url
    } else {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
    
    return true
  }, [validateURL])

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
