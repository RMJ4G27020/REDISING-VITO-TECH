import React from 'react'
import Breadcrumb from './Breadcrumb'

interface BreadcrumbItem {
  label: string
  href?: string
  active?: boolean
}

interface PageHeroProps {
  title: string
  subtitle?: string
  description?: string
  breadcrumbs?: BreadcrumbItem[]
  backgroundGradient?: string
  children?: React.ReactNode
}

const PageHero: React.FC<PageHeroProps> = ({
  title,
  subtitle,
  description,
  breadcrumbs,
  backgroundGradient = 'from-vito-blue to-blue-800',
  children
}) => {
  return (
    <section className={`bg-gradient-to-br ${backgroundGradient} text-white py-16 md:py-24`}>
      <div className="container-custom max-w-7xl mx-auto px-4">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="mb-8">
            <Breadcrumb 
              items={breadcrumbs} 
              className="text-blue-100 opacity-90"
            />
          </div>
        )}
        
        {/* Hero Content */}
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            {subtitle ? (
              <>
                {title} <span className="text-vito-light">{subtitle}</span>
              </>
            ) : (
              title
            )}
          </h1>
          
          {description && (
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-8">
              {description}
            </p>
          )}
          
          {children}
        </div>
      </div>
    </section>
  )
}

export default PageHero
