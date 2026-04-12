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
      <main className="lg:ml-64 p-4 lg:p-8 min-h-screen transition-all">
        {children}
      </main>
    </div>
  )
}
