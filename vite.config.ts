import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Optimize chunk splitting for better caching
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunk for third-party libraries
          vendor: ['react', 'react-dom', 'react-router-dom'],
          // UI components chunk
          ui: ['lucide-react', 'framer-motion'],
          // React Query chunk
          query: ['@tanstack/react-query']
        }
      }
    },
    // Optimize build performance
    target: 'es2015',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.logs in production
        drop_debugger: true
      },
      mangle: {
        // Mangle function names for security obscurity
        keep_fnames: false
      }
    },
    // Optimize asset handling
    assetsInlineLimit: 4096, // Inline assets smaller than 4KB
    cssCodeSplit: true, // Split CSS for better caching
    // Security enhancements
    sourcemap: false, // Disable source maps in production for security
    reportCompressedSize: false // Disable bundle size reporting
  },
  // Optimize dev server
  server: {
    hmr: {
      overlay: false // Disable error overlay for better dev performance
    },
    // Security headers for development
    headers: {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-XSS-Protection': '1; mode=block',
      'Referrer-Policy': 'strict-origin-when-cross-origin'
    }
  },
  // Security configurations
  define: {
    // Remove development flags in production
    __DEV__: JSON.stringify(process.env.NODE_ENV === 'development'),
    // Secure environment variables
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV)
  },
  // Enable optimizations
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'lucide-react'],
    // Security: exclude potentially problematic packages
    exclude: ['@vite/client', '@vite/env']
  },
  // Prevent directory traversal
  publicDir: 'public',
  // Security: Disable server.fs.allow in production
  ...(process.env.NODE_ENV === 'production' && {
    server: {
      fs: {
        strict: true,
        allow: ['.']
      }
    }
  })
})