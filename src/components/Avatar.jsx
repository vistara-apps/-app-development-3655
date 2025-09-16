import React from 'react'
import { User } from 'lucide-react'

const Avatar = ({ src, alt, size = 'default' }) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'w-8 h-8'
      case 'lg':
        return 'w-16 h-16'
      case 'xl':
        return 'w-24 h-24'
      default:
        return 'w-10 h-10'
    }
  }

  return (
    <div className={`${getSizeClasses()} rounded-full overflow-hidden bg-dark-surface-alt flex items-center justify-center`}>
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <User className="w-1/2 h-1/2 text-dark-text-secondary" />
      )}
    </div>
  )
}

export default Avatar