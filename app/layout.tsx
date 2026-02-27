import type { Metadata, Viewport } from 'next'
import { Cinzel, Crimson_Pro } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cinzel = Cinzel({ 
  subsets: ['latin'],
  variable: '--font-cinzel'
})

const crimsonPro = Crimson_Pro({ 
  subsets: ['latin'],
  variable: '--font-crimson-pro'
})

export const metadata: Metadata = {
  title: 'Carta - Le jeu de cartes marocain',
  description: 'Carta: Le jeu de cartes marocain. Rejoignez une communauté mondiale de joueurs et créez vos propres rooms.',
  openGraph: {
    title: 'Carta',
    description: 'Le jeu de cartes marocain',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1a2e',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${cinzel.variable} ${crimsonPro.variable}`}>
      <body className="font-crimson-pro antialiased text-cream">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
