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

const OG_IMAGE_URL = 'https://ravirajjavvadi.vercel.app/og-solar.jpg'

export const metadata: Metadata = {
  title: {
    default: 'Javvadi Ravi Raj — Founder & CTO of KEVRYN TECHNOLOGIES',
    template: '%s | Javvadi Ravi Raj',
  },
  description:
    'Founder & CTO of KEVRYN TECHNOLOGIES. AI Automation Engineer, Agentic AI Developer, and Full Stack Engineer building intelligent software products and services.',
  keywords: [
    'Javvadi Ravi Raj',
    'KEVRYN TECHNOLOGIES',
    'Founder and CTO',
    'AI Automation Engineer',
    'Agentic AI Developer',
    'Full Stack Developer',
    'Next.js Developer',
    'Hyderabad Developer',
    'Portfolio',
  ],
  authors: [{ name: 'Javvadi Ravi Raj', url: 'https://ravirajjavvadi.vercel.app' }],
  creator: 'Javvadi Ravi Raj',
  metadataBase: new URL('https://ravirajjavvadi.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://ravirajjavvadi.vercel.app',
    title: 'Javvadi Ravi Raj — Founder & CTO of KEVRYN TECHNOLOGIES',
    description:
      "I don't just write code — I engineer intelligent solutions that define the future.",
    siteName: 'Javvadi Ravi Raj',
    images: [
      {
        url: OG_IMAGE_URL,
        secureUrl: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'Javvadi Ravi Raj — Founder & CTO of KEVRYN TECHNOLOGIES',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Javvadi Ravi Raj — Founder & CTO of KEVRYN TECHNOLOGIES',
    description:
      "I don't just write code — I engineer intelligent solutions that define the future.",
    creator: '@ravirajjavvadi',
    images: [OG_IMAGE_URL],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#050505',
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
