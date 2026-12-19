/**
 * The closed apps. Former users can still send support and data requests, so
 * /support, /data-deletion and the support API list each one here.
 */
export interface AppInfo {
  name: string
  slug: string
  icon: string
}

export const SUPPORT_URL = '/support'

export const apps: readonly AppInfo[] = [
  {
    name: 'GoodParts',
    slug: 'good-parts',
    icon: '/icons/good-parts-icon.png',
  },
  {
    name: 'Becoming One',
    slug: 'becoming-one',
    icon: '/icons/becoming-one-icon.png',
  },
  {
    name: 'Simple Rituals',
    slug: 'simple-rituals',
    icon: '/icons/simple-rituals-icon.png',
  },
  { name: 'CutEngine', slug: 'cutengine', icon: '/icons/cutengine-icon.png' },
  {
    name: 'CardioEngine',
    slug: 'cardioengine',
    icon: '/icons/cardioengine-icon.png',
  },
]
