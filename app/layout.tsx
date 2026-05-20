import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geistSans = Geist({ 
  subsets: ['latin'],
  variable: '--font-geist-sans'
})

const geistMono = Geist_Mono({ 
  subsets: ['latin'],
  variable: '--font-geist-mono'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://relatioapp.netlify.app/'),
  title: 'RELATIO - Simulador de Decisiones de Pareja',
  description: 'Toma decisiones cotidianas en una relación y descubre cómo evoluciona. Un simulador humorístico, viral y totalmente compartible. ¿Sobrevivirá tu relación?',
  keywords: ['simulador', 'pareja', 'relación', 'juego', 'decisiones', 'humor', 'viral'],
  authors: [{ name: 'RELATIO' }],
  creator: 'RELATIO',
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https.//relatioapp.netlify.app',
    siteName: 'RELATIO',
    title: 'RELATIO - Simulador de Decisiones de Pareja',
    description: 'Toma decisiones cotidianas en una relación y descubre cómo evoluciona. Un simulador humorístico, viral y totalmente compartible.',
    images: [
      {
        url: 'https.//relatioapp.netlify.app/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'RELATIO - Simulador de Decisiones de Pareja'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RELATIO - Simulador de Decisiones de Pareja',
    description: 'Toma decisiones cotidianas en una relación y descubre cómo evoluciona. ¿Sobrevivirá tu relación?',
    images: ['https.//relatioapp.netlify.app/og-image.jpg'],
    creator: '@relatio'
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' }
    ],
    apple: '/apple-icon.png'
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#1a1625' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1625' }
  ]
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="bg-background">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
