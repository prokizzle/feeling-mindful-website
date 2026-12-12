import { existsSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

import { closedApps } from './legal-links'

describe('closedApps', () => {
  it('links every app to a privacy policy', () => {
    for (const app of closedApps) {
      expect(
        app.links.map((link) => link.label),
        app.name,
      ).toContain('Privacy')
    }
  })

  it('points every local link at a page that exists', () => {
    const local = closedApps
      .flatMap((app) => app.links)
      .filter((link) => link.href.startsWith('/'))
    expect(local.length).toBeGreaterThan(0)
    for (const { href } of local) {
      expect(existsSync(path.join('src/app', href, 'page.tsx')), href).toBe(
        true,
      )
    }
  })
})
