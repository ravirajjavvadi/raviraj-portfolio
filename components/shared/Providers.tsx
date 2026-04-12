'use client'

import { SessionProvider } from 'next-auth/react'
import { Toaster } from 'react-hot-toast'
import { useEffect, useState } from 'react'
import { LenisProvider } from './LenisProvider'

export function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!mounted) return null

  return (
    <SessionProvider>
      <LenisProvider>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#161616',
              color: '#E5E7EB',
              border: '1px solid rgba(0,245,255,0.15)',
              borderRadius: '10px',
            },
            success: { iconTheme: { primary: '#00F5FF', secondary: '#000' } },
            error: { iconTheme: { primary: '#FF2E63', secondary: '#000' } },
          }}
        />
      </LenisProvider>
    </SessionProvider>
  )
}
