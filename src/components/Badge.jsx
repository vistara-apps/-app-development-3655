import React from 'react'

const Badge = ({ children, variant = 'default' }) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'category':
        return 'bg-primary bg-opacity-20 text-primary border border-primary border-opacity-30'
      case 'live':
        return 'bg-red-500 bg-opacity-20 text-red-400 border border-red-500 border-opacity-30'
      default:
        return 'bg-dark-surface-alt text-dark-text-secondary border border-gray-700'
    }
  }

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getVariantClasses()}`}>
      {children}
    </span>
  )
}

export default Badge