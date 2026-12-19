## Stack
Next.js 15 + React 19 + Tailwind CSS v4 + TypeScript

## Build
- Dev: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`

## Architecture
- Closing page for Feeling Mindful Labs, plus the legal and support pages its former app users need. Read `PRODUCT.md` before changing copy
- Homepage: `src/app/page.tsx`; each app's legal links: `src/lib/legal-links.ts`
- Design tokens: `src/styles/console/tokens.css`
- Redirects for closed app, service and contact pages: `next.config.mjs`
- Privacy: shared `PrivacyPolicy` component, per-app data passed as props

## Closed apps
- GoodParts, Becoming One, Simple Rituals, CutEngine and CardioEngine are closed
- Their privacy, terms and health-data pages, `/support` and `/data-deletion` must stay live
- `src/lib/apps.ts` is the app list for those two pages and the support API

## Legal
- NEVER reference Shanks Awareness Training — legal restriction, completely removed
- Privacy policies use shared component with app-specific props

## Deployment
- Push to main auto-deploys to Vercel (feelingmindful.com)
- Vercel org: feeling-mindful
- DNS managed in Vercel (migrated from Route53)

## Code Conventions
- Use `const` not `let`
- Escape entities in JSX (`&apos;` not `'`)
- Run `npm run build` before committing — build must pass
