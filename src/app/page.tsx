import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { RootLayout } from '@/components/RootLayout'
import { closedApps } from '@/lib/legal-links'

const title = 'Feeling Mindful Labs'
const description =
  'The Feeling Mindful Labs apps are closed. Former users can still get support, or ask for a copy or deletion of their data.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, images: ['/og.png'], type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

export default function Home() {
  return (
    <RootLayout>
      <div className="home wrap">
        <section>
          <h1>Our apps are closed</h1>
          <p className="lead">
            Thank you for using them. You can still get help, or ask for a copy
            or deletion of your data.
          </p>
          <div className="actions">
            <Link href="/support" className="btn btn--primary">
              Get support
            </Link>
            <Link href="/data-deletion" className="btn">
              Delete my data
            </Link>
          </div>
        </section>
        <ul role="list" className="closed-apps" aria-label="Closed apps">
          {closedApps.map((app) => (
            <li key={app.slug}>
              <Image src={app.icon} alt="" width={40} height={40} />
              <h2>{app.name}</h2>
              <div className="closed-app-links">
                {app.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-link"
                    aria-label={`${app.name}: ${link.label}`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </RootLayout>
  )
}
