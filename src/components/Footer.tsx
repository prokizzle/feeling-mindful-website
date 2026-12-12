import Link from 'next/link'

const legalLinks = [
  { title: 'App support', href: '/support' },
  { title: 'Delete my data', href: '/data-deletion' },
  { title: 'Privacy', href: '/privacy' },
  { title: 'Terms', href: '/terms' },
  {
    title: 'GoodParts consumer health privacy',
    href: 'https://goodparts.ai/consumer-health-privacy',
  },
  {
    title: 'Becoming One consumer health privacy',
    href: '/apps/becoming-one/consumer-health-privacy',
  },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <nav aria-label="Footer">
          <ul role="list" className="footer-links">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="footer-legal">
          © {new Date().getFullYear()} Feeling Mindful Labs LLC
        </p>
      </div>
    </footer>
  )
}
