# NetTools Cloud

Free Windows app library built with Next.js, TypeScript, and Tailwind CSS.
The site uses a dark navy palette with blue accents. Conversion Calculator,
NetView, NetEye, IronClad Vault, NetP2P Chat, and the complete bundle are free
to download without an account or checkout.

## Development

Use Node.js 22 and npm:

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run start
```

## Project files

- src/app: pages, metadata, and server routes.
- src/components: navigation, app cards, galleries, and download buttons.
- src/lib/products.ts: app catalog, zero prices, screenshots, and manuals.
- src/lib/downloads.ts: installer filenames and package metadata.
- public: logos, screenshots, and manuals.
- protected/installers: original installers and bundle, streamed by server routes.

Free downloads use `/downloads/free/{productId}` and support GET, HEAD, and
byte range requests. `/api/download?product_id=...` redirects to the free route.
Microsoft Store URLs retain their versioned package paths.

## Public agent access

The homepage negotiates HTML and Markdown using the client's `Accept` preferences.
A wildcard by itself selects HTML. Both representations advertise `/home.md`
and `/llms.txt` through a `Link` response header and use `Cache-Control: no-store`.
With the app running locally, run `node --test tests/homepage-formats.test.mjs`
to check the HTTP responses. Set `NETTOOLS_TEST_ORIGIN` to check another deployment.

`/.well-known/mcp/server-card.json` describes the public read-only MCP server
at `/mcp` (Streamable HTTP POST, protocol `2025-11-25`). It exposes
`list_public_apps`, `read_public_app`, a homepage Markdown resource, and the
card as a resource. Browser agents with WebMCP support can also use the
read-only `list_nettools_apps` and `read_nettools_app` tools. These interfaces
return only public catalog content. WebMCP and Server Cards are experimental;
ordinary browsers simply ignore the browser tool registration.

`/pricing` lists every app and the bundle at $0 USD in server-rendered HTML.
Product pages and the homepage include corresponding Offer structured data.
Do not add unverified business phone numbers, postal addresses, or `sameAs`
profiles to the Organization schema.

Cart and checkout result pages redirect to the app library. POST /api/checkout
returns HTTP 410 and cannot create a payment session. The legacy Stripe webhook
and fulfillment modules remain for historical payment events; they are not part
of the free download flow. Existing payment environment values stay in Hostinger
and must never be copied into source or deployment archives.

See HOSTINGER_DEPLOY.md for production build and deployment instructions.
The original recovered deployment backup and manifest are in the parent folder.
