# Hostinger Deployment

Deploy this Next.js server app to the existing Node.js website at nettools.cloud.
The server streams free installers; a static export cannot serve these routes.

Use Node.js 22, npm, build script `build`, and output directory `.next`.
The build script uses Webpack because the Hostinger build environment could not
start Turbopack CSS workers. The app uses patched Next.js 16.4.6.
Deploy from a private Git repository with access scoped to the Hostinger Git
integration. The installers are over 250 MB in total and must remain available
to the server download routes. Do not place a source archive in the website
document root: uploaded archives are publicly reachable before and after a
build. Keep environment files and credentials out of the repository.

```bash
npm ci
npm run lint
npm run build
npm run start
```

The site uses NEXT_PUBLIC_SITE_URL (default https://nettools.cloud) and
NEXT_PUBLIC_SUPPORT_EMAIL (default Admin@nettools.cloud). Preserve the existing
Hostinger environment during deployment. Stripe credentials are unnecessary for
new downloads; the legacy webhook remains for historical payment events.

All five apps and the bundle cost zero. Download links use
`/downloads/free/{productId}` without authentication or payment. The old checkout
API returns HTTP 410, and old cart/success/cancel pages redirect to `/products`.
The legacy `/api/download?product_id=...` route redirects to the free installer.
Microsoft Store package URLs remain available.

Before deploying, keep ../hostinger-original.zip, ../recovery-manifest.json, and
../hostinger-file-list.json intact. Build and test locally, then start one
Hostinger Node.js build from the reviewed private Git commit. Poll its status
and logs. Preserve the existing Hostinger environment variables.
After completion, verify pages, all six free downloads, manuals, old redirects,
and desktop/mobile rendering at https://nettools.cloud.
