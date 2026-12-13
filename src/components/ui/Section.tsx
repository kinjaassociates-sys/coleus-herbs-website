import { ReactNode } from 'react'

interface SectionProps {
  children: ReactNode
  className?: string
  background?: 'white' | 'gray' | 'primary' | 'nature'
  container?: boolean
}

export function Section({ children, className = '', background = 'white', container = true }: SectionProps) {
  const bgClasses = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    primary: 'bg-primary-600 text-white',
    nature: 'bg-nature-50',
  }

  return (
    <section className={`py-16 md:py-20 lg:py-24 ${bgClasses[background]} ${className}`}>
      {container ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
      ) : (
        children
      )}
    </section>
  )
}
