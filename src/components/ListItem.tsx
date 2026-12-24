import { useId, useState, type ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'

export interface Role {
  title: string
  period: string
  summary: string
}

export interface Job {
  company: string
  icon: string
  href: string
  title: string
  period: string
  roles: Role[]
}

interface LinkItemProps {
  name: ReactNode
  href: string
  description: string
  meta: string
  nested?: boolean
}

interface AchievementItemProps {
  text: string
}

export function WorkItem({ company, icon, href, title, period, roles }: Job) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <li>
      <div className="flex items-baseline gap-2 sm:gap-3 text-body">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="link shrink-0 w-[6.25rem] sm:w-28 whitespace-nowrap"
        >
          <img
            src={icon}
            alt=""
            className="inline-block w-3.5 h-3.5 mr-1.5 sm:w-4 sm:h-4 sm:mr-2 -mt-0.5"
          />
          {company}
        </a>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${company}, ${title}, ${period}`}
          onClick={() => setOpen(!open)}
          className="group flex flex-1 min-w-0 flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 py-2 text-left cursor-pointer"
        >
          <span className="text-portfolio-body group-hover:text-portfolio-text transition-colors">
            {title}
            <ChevronRight
              size={14}
              aria-hidden
              className={`inline-block ml-1.5 -mt-0.5 transition-transform duration-200 motion-reduce:transition-none ${open ? 'rotate-90' : ''}`}
            />
          </span>
          <span className="text-accent shrink-0">{period}</span>
        </button>
      </div>

      <div
        id={panelId}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <ul className="overflow-hidden">
          {roles.map((role) => (
            <li key={role.title} className="flex gap-3 py-2 last:pb-5 text-body sm:pl-6">
              <span className="text-accent shrink-0" aria-hidden>└</span>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:gap-6">
                  <span className="text-portfolio-text">{role.title}</span>
                  <span className="text-accent shrink-0">{role.period}</span>
                </div>
                <p className="mt-1 text-portfolio-body max-w-xl">{role.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export function LinkItem({ name, href, description, meta, nested = false }: LinkItemProps) {
  return (
    <li className={`flex gap-3 py-2 text-body ${nested ? 'sm:pl-6' : ''}`}>
      {nested && <span className="text-accent shrink-0" aria-hidden>└</span>}
      <div className="flex flex-1 min-w-0 flex-col sm:flex-row sm:justify-between sm:gap-6">
        <span className="text-portfolio-body">
          <a href={href} target="_blank" rel="noopener noreferrer" className="link">
            {name}
          </a>
          , {description}
        </span>
        <span className="text-accent shrink-0">{meta}</span>
      </div>
    </li>
  )
}

export function AchievementItem({ text }: AchievementItemProps) {
  return (
    <li className="flex gap-3 py-1.5 text-body">
      <span className="text-accent shrink-0" aria-hidden>→</span>
      <span className="text-portfolio-body">{text}</span>
    </li>
  )
}
