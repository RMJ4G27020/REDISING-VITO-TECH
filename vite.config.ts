import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './', // Importante para cPanel - rutas relativas
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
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
        },
        // Nombres más simples para cPanel
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js'
      }
    },
    // Optimize build performance
    target: 'es2015',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.logs in production
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info', 'console.debug']
      },
      format: {
        comments: false
      },
      mangle: {
        keep_fnames: false
      }
    },
    // Configuración específica para cPanel
    sourcemap: false, // No generar sourcemaps para producción
    reportCompressedSize: false,
    chunkSizeWarningLimit: 1000,
    assetsInlineLimit: 4096, // Inline assets smaller than 4KB
    cssCodeSplit: true // Split CSS for better caching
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
    __PROD__: JSON.stringify(process.env.NODE_ENV === 'production')
  },
  // Optimize dependencies
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'lucide-react'],
    exclude: ['@vite/client', '@vite/env']
  },
  // Configure public directory
  publicDir: 'public',
  // Add CSS preprocessing options if needed
  css: {
    modules: {
      localsConvention: 'camelCase'
    }
  }
})
