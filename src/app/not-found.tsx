import { type Metadata } from 'next'
import Link from 'next/link'

import { RootLayout } from '@/components/RootLayout'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <RootLayout>
      <section className="not-found wrap">
        <h1>There’s no page here</h1>
        <p className="lead">It may have closed along with the apps.</p>
        <div className="actions">
          <Link href="/" className="btn">
            Go to the homepage
          </Link>
          <Link href="/support" className="btn">
            Get app support
          </Link>
        </div>
      </section>
    </RootLayout>
  )
}
