import type { ReactNode } from 'react'
import { MousePointer2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface HighlightProps {
  children: ReactNode
  /** Seconds after page load before the cursor appears. */
  delay: number
  /** Leave the cursor resting beside the box instead of letting it move on. */
  keepCursor?: boolean
}

/** On page load, a cursor drags a selection box across the text, once. */
export function Highlight({ children, delay, keepCursor = false }: HighlightProps) {
  const timing = { animationDelay: `${delay}s` }

  return (
    <span className="relative inline-block -ml-1 px-1 whitespace-normal text-portfolio-text">
      {children}
      <span aria-hidden className="pointer-events-none">
        <span
          style={timing}
          className="select-box absolute left-0 top-0 w-full h-full rounded-[3px] border border-portfolio-highlight/60 bg-portfolio-highlight/10"
        />
        <MousePointer2
          size={14}
          style={timing}
          className={cn(
            'select-cursor absolute -ml-0.5 -mt-0.5 fill-current text-portfolio-highlight',
            keepCursor
              ? 'left-[calc(100%+4px)] top-[calc(100%-15px)]'
              : 'left-full top-full opacity-0 -translate-x-2 translate-y-6',
          )}
        />
      </span>
    </span>
  )
}
