'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

interface Heading {
  id: string
  text: string
  level: number
}

export function Toc() {
  const pathname = usePathname()
  const [headings, setHeadings] = useState<Heading[]>([])
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const main = document.querySelector('main')
    if (!main) return

    const h2s = main.querySelectorAll('h2, h3')
    const items: Heading[] = Array.from(h2s).map((h, i) => {
      const id = h.id || `section-${i}`
      if (!h.id) h.id = id
      return {
        id,
        text: h.textContent || '',
        level: h.tagName === 'H3' ? 3 : 2,
      }
    })

    setHeadings(items)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-80px 0px -60% 0px' }
    )

    h2s.forEach((h) => observer.observe(h))
    return () => observer.disconnect()
  }, [pathname])

  if (headings.length === 0) return null

  return (
    <aside className="fixed top-16 right-0 bottom-0 w-[240px] border-l border-[#262626] overflow-y-auto p-6 hidden xl:block bg-[#0a0a0a]">
      <div className="text-xs font-semibold uppercase tracking-wider text-[#737373] mb-3 flex items-center gap-1.5">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        On this page
      </div>
      <ul className="space-y-1">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className={`block px-2 py-1 rounded-md transition-colors ${
                activeId === h.id
                  ? 'text-[#fbbf24] font-medium'
                  : 'text-[#a3a3a3] hover:text-[#fafafa]'
              } ${h.level === 3 ? 'pl-4 text-xs' : 'text-[13px]'}`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}
