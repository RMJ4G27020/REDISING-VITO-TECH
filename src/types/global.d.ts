// Global type declarations

declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'set',
      targetId: string,
      config?: {
        page_title?: string
        page_location?: string
        page_path?: string
        [key: string]: any
      }
    ) => void
  }
}

export {}
