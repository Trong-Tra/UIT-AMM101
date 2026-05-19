'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavItem {
  href: string
  label: string
  children?: { href: string; label: string }[]
}

const navItems: NavItem[] = [
  {
    href: '/',
    label: 'Introduction',
    children: [
      { href: '/#what-we-build', label: "What We'll Build" },
    ],
  },
  {
    href: '/setup',
    label: 'Environment Setup',
    children: [
      { href: '/setup#remix', label: 'Remix IDE' },
      { href: '/setup#foundry', label: 'Foundry' },
    ],
  },
  {
    href: '/erc20',
    label: 'Build an ERC20',
    children: [
      { href: '/erc20#remix', label: 'Remix ERC20' },
      { href: '/erc20#foundry', label: 'Foundry ERC20' },
    ],
  },
  {
    href: '/amm',
    label: 'Build an AMM',
    children: [
      { href: '/amm#remix', label: 'Remix AMM' },
      { href: '/amm#foundry', label: 'Foundry AMM' },
    ],
  },
  {
    href: '/deployment',
    label: 'Deployment',
  },
]

export function Sidebar() {
  const pathname = usePathname()

  function isPageActive(href: string): boolean {
    if (href === '/') return pathname === '/'
    const path = href.split('#')[0]
    return pathname === path
  }

  return (
    <aside className="fixed top-16 left-0 bottom-0 w-[280px] border-r border-[#262626] overflow-y-auto p-6 hidden lg:block bg-[#0a0a0a]">
      {navItems.map((item) => {
        const pageActive = isPageActive(item.href)
        return (
          <div key={item.href} className="mb-5">
            <Link
              href={item.href}
              className={`block px-2 py-1.5 rounded-md text-sm font-medium transition-colors mb-1 ${
                pageActive
                  ? 'text-[#fbbf24]'
                  : 'text-[#a3a3a3] hover:text-[#fafafa]'
              }`}
            >
              {item.label}
            </Link>
            {item.children && (
              <ul className="pl-3 border-l border-[#262626] ml-2 space-y-0.5">
                {item.children.map((child) => (
                  <li key={child.href}>
                    <Link
                      href={child.href}
                      className={`block px-2 py-1 rounded-md text-sm transition-colors ${
                        pageActive
                          ? 'text-[#a3a3a3] hover:text-[#fafafa]'
                          : 'text-[#525252] hover:text-[#a3a3a3]'
                      }`}
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      })}
    </aside>
  )
}
