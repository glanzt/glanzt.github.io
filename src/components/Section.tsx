import type { ReactNode } from 'react'

interface SectionProps {
  title: string
  children: ReactNode
  className?: string
}

export function Section({ title, children, className = '' }: SectionProps) {
  return (
    <section className={`mb-16 section-padding ${className}`}>
      <h2 className="text-xl font-normal mb-6">{title}</h2>
      {children}
    </section>
  )
}
