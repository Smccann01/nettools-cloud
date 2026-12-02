import type { Metadata } from "next";
import Link from "next/link";

import { publicApps } from "@/lib/public-markdown";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { JsonLd } from "@/components/ui/json-ld";

export const metadata: Metadata = {
  title: `Pricing | ${siteConfig.name}`,
  description: "Every NetTools Cloud Windows app and the complete bundle cost $0 USD. Download without an account or checkout.",
  alternates: { canonical: absoluteUrl("/pricing") },
};

export default function PricingPage() {
  return (
    <div className="site-shell py-12 sm:py-16">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "NetTools Cloud pricing",
        url: absoluteUrl("/pricing"),
        isPartOf: { "@id": absoluteUrl("/#website") },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: publicApps.map((app, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "SoftwareApplication",
              name: app.name,
              url: absoluteUrl(`/products/${app.slug}`),
              offers: { "@type": "Offer", price: "0.00", priceCurrency: siteConfig.currency },
            },
          })),
        },
      }} />
      <p className="eyebrow">Transparent pricing</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">Every app is free.</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">Each Windows app and the complete bundle cost $0 USD. No account or checkout is needed to download them.</p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {publicApps.map((app) => (
          <li key={app.id} className="surface-card p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-300">$0 USD</p>
            <h2 className="mt-3 text-xl font-semibold text-white">{app.name}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">{app.shortDescription}</p>
            <Link className="mt-5 inline-block text-sm font-semibold text-blue-300 underline underline-offset-4 hover:text-white" href={`/products/${app.slug}`}>View app and download →</Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-slate-400">See the <Link className="text-blue-300 underline" href="/license">license</Link> and <Link className="text-blue-300 underline" href="/terms">terms</Link> for use conditions.</p>
    </div>
  );
}
