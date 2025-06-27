import { useState, useEffect, useRef, useCallback } from 'react'

interface UseIntersectionObserverOptions {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

/**
 * Custom hook for intersection observer - optimized for performance
 */
export const useIntersectionObserver = (
  options: UseIntersectionObserverOptions = {}
) => {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [hasIntersected, setHasIntersected] = useState(false)
  const targetRef = useRef<HTMLElement>(null)
  const observerRef = useRef<IntersectionObserver | null>(null)

  const { threshold = 0.1, rootMargin = '50px', triggerOnce = true } = options

  const observe = useCallback(() => {
    if (!targetRef.current || observerRef.current) return

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        const isInView = entry.isIntersecting
        setIsIntersecting(isInView)
        
        if (isInView && triggerOnce) {
          setHasIntersected(true)
          observerRef.current?.disconnect()
        }
      },
      { threshold, rootMargin }
    )

    observerRef.current.observe(targetRef.current)
  }, [threshold, rootMargin, triggerOnce])

  const unobserve = useCallback(() => {
    if (observerRef.current) {
      observerRef.current.disconnect()
      observerRef.current = null
    }
  }, [])

  useEffect(() => {
    observe()
    return unobserve
  }, [observe, unobserve])

  return {
    targetRef,
    isIntersecting,
    hasIntersected,
    observe,
    unobserve
  }
}

/**
 * Custom hook for lazy loading images
 */
export const useLazyImage = (src: string, options: UseIntersectionObserverOptions = {}) => {
  const [imageSrc, setImageSrc] = useState<string>('')
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  
  const { targetRef, isIntersecting, hasIntersected } = useIntersectionObserver(options)

  useEffect(() => {
    if (isIntersecting || hasIntersected) {
      setIsLoading(true)
      setHasError(false)
      
      const img = new Image()
      img.onload = () => {
        setImageSrc(src)
        setIsLoading(false)
      }
      img.onerror = () => {
        setHasError(true)
        setIsLoading(false)
      }
      img.src = src
    }
  }, [src, isIntersecting, hasIntersected])

  return {
    targetRef,
    imageSrc,
    isLoading,
    hasError,
    shouldLoad: isIntersecting || hasIntersected
  }
}

/**
 * Custom hook for preloading critical resources
 */
export const usePreload = (resources: string[], type: 'image' | 'style' | 'script' = 'image') => {
  const [loadedResources, setLoadedResources] = useState<Set<string>>(new Set())
  const [isLoading, setIsLoading] = useState(false)

  const preloadResource = useCallback(async (src: string) => {
    return new Promise<void>((resolve, reject) => {
      if (type === 'image') {
        const img = new Image()
        img.onload = () => resolve()
        img.onerror = reject
        img.src = src
      } else if (type === 'style') {
        const link = document.createElement('link')
        link.rel = 'preload'
        link.as = 'style'
        link.href = src
        link.onload = () => resolve()
        link.onerror = reject
        document.head.appendChild(link)
      } else if (type === 'script') {
        const script = document.createElement('script')
        script.src = src
        script.onload = () => resolve()
        script.onerror = reject
        document.head.appendChild(script)
      }
    })
  }, [type])

  const preloadAll = useCallback(async () => {
    setIsLoading(true)
    const promises = resources.map(async (resource) => {
      try {
        await preloadResource(resource)
        setLoadedResources(prev => new Set(prev).add(resource))
      } catch (error) {
        console.warn(`Failed to preload ${resource}:`, error)
      }
    })

    await Promise.allSettled(promises)
    setIsLoading(false)
  }, [resources, preloadResource])

  useEffect(() => {
    if (resources.length > 0) {
      preloadAll()
    }
  }, [preloadAll, resources])

  return {
    loadedResources,
    isLoading,
    preloadAll
  }
}

/**
 * Custom hook for debouncing values (useful for search, resize, etc.)
 */
export const useDebounce = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

/**
 * Custom hook for throttling function calls
 */
export const useThrottle = <T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T => {
  const lastRun = useRef<number>(Date.now())

  return useCallback(((...args: Parameters<T>) => {
    if (Date.now() - lastRun.current >= delay) {
      callback(...args)
      lastRun.current = Date.now()
    }
  }) as T, [callback, delay])
}
