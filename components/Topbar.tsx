import Link from 'next/link'

export function Topbar() {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 border-b border-[#262626] bg-[#0a0a0a]/80 backdrop-blur-xl z-50 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-[#fafafa]">
          AMM 101
        </Link>
      </div>
      <nav className="hidden md:flex items-center gap-6">
        <Link href="/setup" className="text-sm font-medium text-[#a3a3a3] hover:text-[#fafafa] transition-colors">
          Setup
        </Link>
        <Link href="/erc20" className="text-sm font-medium text-[#a3a3a3] hover:text-[#fafafa] transition-colors">
          ERC20
        </Link>
        <Link href="/amm" className="text-sm font-medium text-[#a3a3a3] hover:text-[#fafafa] transition-colors">
          AMM
        </Link>
        <Link href="/deployment" className="text-sm font-medium text-[#a3a3a3] hover:text-[#fafafa] transition-colors">
          Deploy
        </Link>
      </nav>
    </header>
  )
}
