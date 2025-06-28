import React, { memo } from 'react'

interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large'
  color?: string
  className?: string
  fullScreen?: boolean
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = memo(({
  size = 'medium',
  color = 'text-blue-600',
  className = '',
  fullScreen = true
}) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  }

  const containerClasses = fullScreen 
    ? 'min-h-screen flex items-center justify-center bg-gray-50'
    : 'flex justify-center items-center p-4'

  return (
    <div className={`${containerClasses} ${className}`}>
      <div className="text-center">
        <div 
          className={`${sizeClasses[size]} ${color} animate-spin mx-auto mb-4`}
          style={{ willChange: 'transform' }}
        >
          <svg 
            className="w-full h-full" 
            viewBox="0 0 24 24" 
            fill="none"
            role="img"
            aria-label="Loading"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </div>
        {fullScreen && <p className="text-gray-600 text-lg">Cargando...</p>}
      </div>
    </div>
  )
})

export default LoadingSpinner
