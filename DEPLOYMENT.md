# Deploying bogryashov.dev

Use Node 22.16+ for the test runner. Run these checks before release.

```sh
npm ci
npm test
npm run lint
npm run build
```

## Vercel and email

1. Import the repository with the Next.js preset. Set bogryashov.dev as the primary HTTPS domain and redirect www to it.
2. Configure RESEND_API_KEY, RESEND_FROM_EMAIL and RESEND_TO_EMAIL as server secrets. Verify the sending domain in Resend. Use a separate test inbox for preview deployments.
3. Expose Vercel system variables at build time and runtime. Check VERCEL=1, VERCEL_ENV and runtime OIDC availability. Redeploy after changes. See [BotID setup](https://vercel.com/docs/botid/get-started).
4. Add a shared firewall limit for POST /api/contact. Start with 10 requests per IP per 10 minutes and monitor false positives.

## Form protection

The route checks the origin, validates the body and silently discards honeypot submissions. Vercel deployments also require a positive BotID Basic verdict. A failed verification service returns 503. Outside Vercel the BotID check is skipped. Configure equivalent protection before hosting elsewhere.

In-memory limits reset on cold starts and apply separately to each instance. Each 10-minute window allows 10 requests per trusted Vercel IP (40 shared if unavailable), 3 submissions per sender and 20 submissions overall. Use a shared store for a strict global email quota.

## Release checks

- [ ] On preview, verify noindex and send a message through the browser. Confirm receipt and reply address. Check BotID events and verify a direct submission without a browser challenge is rejected.
- [ ] On production, test the form once. Check that the CV downloads and has an X-Robots-Tag of noindex.
- [ ] Check /robots.txt and /sitemap.xml, canonical URLs, social previews and a missing case returning 404.
- [ ] Verify the domain in Google Search Console, submit https://bogryashov.dev/sitemap.xml and inspect the home page and a case study.

## Analytics

Enable Web Analytics and Speed Insights in the Vercel project before publishing.
Both components render only when VERCEL_ENV is production. Verify page views and
check plan support for custom events. The site tracks CV download clicks, contact
link clicks and successful form responses. No form fields are sent as event data.
A download click does not confirm that the file was saved.
