import React from 'react'

interface LogoProps {
  variant?: 'full' | 'icon' | 'text'
  size?: 'sm' | 'md' | 'lg'
  theme?: 'light' | 'dark' | 'color'
  className?: string
  onClick?: () => void
}

const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  size = 'md',
  theme = 'dark',
  className = '',
  onClick
}) => {
  const sizeClasses = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  }

  const themeClasses = {
    light: 'text-white',
    dark: 'text-gray-900',
    color: 'text-vito-blue',
  }

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  }

  // Icono con gradiente
  if (variant === 'icon') {
    return (
      <div 
        className={`${iconSizes[size]} bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/25 cursor-pointer ${className}`}
        onClick={onClick}
      >
        <span className={`font-black ${sizeClasses[size]} text-white`}>V</span>
      </div>
    )
  }

  // Solo texto
  if (variant === 'text') {
    return (
      <div 
        className={`font-black ${sizeClasses[size]} ${themeClasses[theme]} cursor-pointer ${className}`}
        onClick={onClick}
      >
        VITO
      </div>
    )
  }

  // Logo completo (icono + texto)
  return (
    <div className={`flex items-center cursor-pointer ${className}`} onClick={onClick}>
      <div className={`${iconSizes[size]} bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center mr-3 shadow-lg shadow-cyan-500/25`}>
        <span className={`font-black ${sizeClasses[size]} text-white`}>V</span>
      </div>
      <div className={`font-black ${sizeClasses[size]} ${themeClasses[theme]}`}>
        VITO
      </div>
    </div>
  )
}

export default Logo
