import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Topbar } from '@/components/Topbar'
import { Sidebar } from '@/components/Sidebar'
import { Toc } from '@/components/Toc'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export const metadata: Metadata = {
  title: 'AMM 101 - Build an AMM',
  description: 'Learn to build an AMM from scratch with Remix or Foundry',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="bg-[#0a0a0a] text-[#a3a3a3] antialiased font-sans">
        <Topbar />
        <div className="flex pt-16 min-h-screen">
          <Sidebar />
          <main className="lg:ml-[280px] xl:mr-[240px] flex-1 min-w-0 p-6 md:p-12">
            <div className="max-w-[800px] mx-auto">
              {children}
            </div>
          </main>
          <Toc />
        </div>
      </body>
    </html>
  )
}
