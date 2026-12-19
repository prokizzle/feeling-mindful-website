import Link from 'next/link'

import { Footer } from '@/components/Footer'

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="wrap header-row">
          <Link href="/" className="wordmark">
            Feeling Mindful Labs
          </Link>
          <nav aria-label="Main">
            <Link href="/support">Support</Link>
          </nav>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  )
}
