import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/shared/Providers'
import { CommandPalette } from '@/components/shared/CommandPalette'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-grotesk',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Javvadi Ravi Raj — AI-Powered Full Stack Developer',
    template: '%s | Javvadi Ravi Raj',
  },
  description: 'Full Stack Developer, AI Enthusiast, and Founder of JR Tech Solutions. Transforming Ideas into Intelligent Digital Solutions.',
  keywords: [
    'Javvadi Ravi Raj',
    'Full Stack Developer',
    'AI Developer',
    'Next.js Developer',
    'React Developer',
    'JR Tech Solutions',
    'Hyderabad Developer',
    'Portfolio',
  ],
  authors: [{ name: 'Javvadi Ravi Raj', url: 'https://ravirajjavvadi.vercel.app' }],
  creator: 'Javvadi Ravi Raj',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://ravirajjavvadi.vercel.app',
    title: 'Javvadi Ravi Raj — AI-Powered Full Stack Developer',
    description: 'Transforming Ideas into Intelligent Digital Solutions.',
    siteName: 'Javvadi Ravi Raj Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Javvadi Ravi Raj — AI-Powered Full Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Javvadi Ravi Raj — AI-Powered Full Stack Developer',
    description: 'Transforming Ideas into Intelligent Digital Solutions.',
    creator: '@ravirajjavvadi',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  metadataBase: new URL('https://ravirajjavvadi.vercel.app'),
}

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-inter antialiased`}>
        <Providers>
          <CommandPalette />
          {children}
        </Providers>
      </body>
    </html>
  )
}
