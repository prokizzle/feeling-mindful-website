import { type MetadataRoute } from 'next'

const BASE_URL = 'https://feelingmindful.com'

// The apps are closed. Their legal pages stay live for former users.
// GoodParts' privacy and terms live on goodparts.ai; the /apps/good-parts copies only redirect
// there, so they are left out too.
const STATIC_ROUTES: { path: string; priority: number }[] = [
  { path: '/', priority: 1.0 },
  { path: '/support', priority: 0.5 },
  { path: '/privacy', priority: 0.3 },
  { path: '/terms', priority: 0.3 },
  { path: '/data-deletion', priority: 0.3 },
  { path: '/apps/becoming-one/privacy', priority: 0.3 },
  { path: '/apps/becoming-one/consumer-health-privacy', priority: 0.3 },
  { path: '/apps/simple-rituals/privacy', priority: 0.3 },
  { path: '/apps/simple-rituals/terms', priority: 0.3 },
  { path: '/apps/cutengine/privacy', priority: 0.3 },
  { path: '/apps/cardioengine/privacy', priority: 0.3 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return STATIC_ROUTES.map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority,
  }))
}
