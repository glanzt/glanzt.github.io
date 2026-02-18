import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const paddingMap: Record<string, string> = {
  none: '',
  sm: 'p-4',
  md: 'py-4 px-4 sm:py-6 sm:px-8',
  lg: 'py-6 px-6 sm:py-8 sm:px-12',
}

export function Card({
  children,
  className = '',
  hover = false,
  padding = 'lg',
}: CardProps) {
  return (
    <div className={cn(hover ? 'glass-card-hover' : 'glass-card', paddingMap[padding], className)}>
      {children}
    </div>
  )
}
