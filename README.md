# feelingmindful.com

The closing page of Feeling Mindful Labs, plus the legal and support pages for
its closed apps. Next.js, React and Tailwind CSS.

```bash
npm install
npm run dev
```

See `PRODUCT.md` for content rules and `DESIGN.md` for the design system.
Pushing to `main` deploys to production.

The original layout came from [Tailwind Plus](https://tailwindcss.com/plus/license),
a commercial template.

## Support portal

Customer requests submitted at `/support` are created in the dedicated Linear
Support team. The selected app is included in each issue. The recommended setup
is a Linear OAuth app with client credentials enabled and the `read`,
`issues:create`, and `comments:create` scopes. Copy `.env.example` to
`.env.local`, add the OAuth credentials, and set the Support team UUID.

For a single-workspace setup, `LINEAR_API_KEY` can be used instead.

### Email threads

The support relay uses Resend for customer email and Linear comments as the
agent inbox. Configure the Resend variables in `.env.example`, then add these
signed webhooks:

- Resend `email.received` → `/api/webhooks/resend`
- Linear `Comment` → `/api/webhooks/linear`

In Linear, start a comment with `/reply` to send it to the customer. All other
comments stay private. Customer email replies are added to the issue
automatically.
