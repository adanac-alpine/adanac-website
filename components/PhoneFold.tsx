'use client'

import { useId, useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

interface PhoneFoldProps {
  title: string
  icon: ReactNode
  headingClassName: string
  /** Spacing between the header and the body, and inside the body. */
  bodyClassName?: string
  children: ReactNode
}

/**
 * A card whose body opens on tap on phones (<768px) and is always visible from `md` up.
 * The body stays in the HTML when closed, so search engines still read it.
 */
export default function PhoneFold({ title, icon, headingClassName, bodyClassName = '', children }: PhoneFoldProps) {
  const [open, setOpen] = useState(false)
  const bodyId = useId()

  return (
    <div>
      <div className="flex items-center gap-4 md:block">
        <div className="shrink-0">{icon}</div>
        <h3 className={`min-w-0 flex-1 md:mt-5 ${headingClassName}`}>
          <span className="hidden md:inline">{title}</span>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={bodyId}
            onClick={() => setOpen((v) => !v)}
            className="flex min-h-11 w-full items-center justify-between gap-3 rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-glacier md:hidden"
          >
            {title}
            <ChevronDown size={20} aria-hidden className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        </h3>
      </div>
      <div id={bodyId} className={`${open ? 'block' : 'hidden'} md:block ${bodyClassName}`}>
        {children}
      </div>
    </div>
  )
}
