'use client'

import { Sidebar } from '@/components/admin/Sidebar'
import { usePathname } from 'next/navigation'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isLoginPage = pathname === '/admin/login'

  if (isLoginPage) {
    return <div className="min-h-screen bg-bg">{children}</div>
  }

  return (
    <div className="min-h-screen bg-bg">
      <Sidebar />
      <main className="lg:ml-64 pt-20 pb-10 px-4 sm:px-6 lg:pt-8 lg:px-8 min-h-screen transition-all">
        {children}
      </main>
    </div>
  )
}
