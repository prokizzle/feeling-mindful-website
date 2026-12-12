import { type Metadata, type Viewport } from 'next'
import localFont from 'next/font/local'

import '@/styles/tailwind.css'

const hostGrotesk = localFont({
  src: [
    { path: '../fonts/Host-Grotesk-400.woff2', weight: '400' },
    { path: '../fonts/Host-Grotesk-500.woff2', weight: '500' },
  ],
  variable: '--font-host-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://feelingmindful.com'),
  title: { template: '%s - Feeling Mindful Labs', default: 'Feeling Mindful Labs' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = { themeColor: '#0f1214' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    // "dark" is fixed: the site has one theme, and the kept legal and support
    // pages pick their dark utilities from this class.
    <html
      lang="en"
      className={`dark ${hostGrotesk.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
