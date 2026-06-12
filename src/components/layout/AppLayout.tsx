import type { ReactNode } from 'react'
import { BottomNav, TopNav } from './AppNav'
import { Footer } from './Footer'

interface AppLayoutProps {
  children: ReactNode
  footerFixed?: boolean
}

export function AppLayout({ children, footerFixed = false }: AppLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col relative">
      <TopNav />
      {children}
      <BottomNav />
      <Footer fixed={footerFixed} />
    </div>
  )
}
