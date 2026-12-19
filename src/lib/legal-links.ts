import { apps } from '@/lib/apps'

export interface LegalLink {
  label: string
  href: string
}

/** Each closed app's legal pages. Former users still need them. */
const linksBySlug: Readonly<Record<string, readonly LegalLink[]>> = {
  'good-parts': [
    { label: 'Privacy', href: 'https://goodparts.ai/privacy' },
    { label: 'Terms', href: 'https://goodparts.ai/terms' },
    {
      label: 'Health data',
      href: 'https://goodparts.ai/consumer-health-privacy',
    },
  ],
  'becoming-one': [
    { label: 'Privacy', href: '/apps/becoming-one/privacy' },
    {
      label: 'Health data',
      href: '/apps/becoming-one/consumer-health-privacy',
    },
  ],
  'simple-rituals': [
    { label: 'Privacy', href: '/apps/simple-rituals/privacy' },
    { label: 'Terms', href: '/apps/simple-rituals/terms' },
  ],
  cutengine: [{ label: 'Privacy', href: '/apps/cutengine/privacy' }],
  cardioengine: [{ label: 'Privacy', href: '/apps/cardioengine/privacy' }],
}

export const closedApps = apps.map((app) => ({
  ...app,
  links: linksBySlug[app.slug] ?? [],
}))
