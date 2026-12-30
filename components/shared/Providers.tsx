'use client'

import { SessionProvider } from 'next-auth/react'
import { MotionConfig } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import { LenisProvider } from './LenisProvider'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <MotionConfig reducedMotion="user">
        <LenisProvider>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#111113',
                color: '#F8FAFC',
                border: '1px solid rgba(255,107,0,0.28)',
                borderRadius: '12px',
                fontSize: '13px',
              },
              success: { iconTheme: { primary: '#10B981', secondary: '#050505' } },
              error: { iconTheme: { primary: '#FB7185', secondary: '#050505' } },
            }}
          />
        </LenisProvider>
      </MotionConfig>
    </SessionProvider>
  )
}
