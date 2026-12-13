import { bundleInstaller } from "@/lib/downloads";
import Link from "next/link";
import { DownloadButton } from "@/components/products/download-button";
import { ProductArt } from "@/components/products/product-art";
import { ProductCard } from "@/components/products/product-card";
import { BundlePanel } from "@/components/marketing/bundle-panel";
import { FaqPreview } from "@/components/marketing/faq-preview";
import { buttonClassName } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { getBundleProduct, getIndividualProducts } from "@/lib/products";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Free Windows Network Tools & Utilities",
  description: "Download five free Windows apps for network diagnostics, traffic visibility, secure storage, encrypted chat and unit conversion. No account or payment required.",
  path: "/",
});

export const dynamic = "force-dynamic";

export default function Home() {
  const bundle = getBundleProduct();
  const apps = getIndividualProducts();
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", "@id": absoluteUrl("/#webpage"), name: "Free Windows Network Tools & Utilities", url: absoluteUrl("/"), description: siteConfig.description, isPartOf: { "@id": absoluteUrl("/#website") }, mainEntity: { "@type": "ItemList", itemListElement: apps.map((app, index) => ({ "@type": "ListItem", position: index + 1, name: app.name, url: absoluteUrl(`/products/${app.slug}`) })) } }} />
    <JsonLd data={apps.map((app) => ({ "@context": "https://schema.org", "@type": "SoftwareApplication", "@id": absoluteUrl(`/products/${app.slug}#software`), name: app.name, url: absoluteUrl(`/products/${app.slug}`), applicationCategory: "UtilitiesApplication", operatingSystem: "Windows 10, Windows 11", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0.00", priceCurrency: siteConfig.currency, url: absoluteUrl(`/products/${app.slug}`) } }))} />
    <section className="home-hero relative overflow-hidden border-b border-white/10">
      <div className="site-shell relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-400/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-blue-200"><span className="h-1.5 w-1.5 rounded-full bg-blue-400" /> EVERY APP. NOW FREE.</div>
          <h1 className="mt-7 max-w-2xl text-5xl font-semibold leading-[1.06] tracking-[-0.045em] text-white sm:text-6xl xl:text-7xl">Free Windows tools.<br /><span className="text-blue-300">Zero price tag.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">Capture network traffic, check ping and traceroute, protect files, chat directly, and convert units. Five free apps for Windows 10 and 11, ready to run locally.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <DownloadButton productId={bundle.id} label="Download all five apps" size="lg" />
            <Link href="#apps" className={buttonClassName({ variant: "secondary", size: "lg" })}>Find your tool <span aria-hidden="true">↗</span></Link>
          </div>
          <p className="mt-5 text-sm text-slate-400">Windows 10 & 11 · Free bundle ZIP · {bundleInstaller.sizeLabel} · <Link className="text-blue-300 underline underline-offset-4" href="/pricing">See all free prices</Link></p>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-slate-300">
            {["No account", "No checkout", "Runs locally"].map(label=><span key={label} className="flex items-center gap-2"><span aria-hidden="true" className="text-blue-300">✓</span>{label}</span>)}
          </div>
        </div>
        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-blue-300/20 bg-[#101b2b] shadow-[0_30px_100px_rgba(0,0,0,0.4)]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4"><div className="flex items-center gap-1.5" aria-hidden="true"><span className="h-2 w-2 rounded-full bg-slate-500" /><span className="h-2 w-2 rounded-full bg-slate-500" /><span className="h-2 w-2 rounded-full bg-slate-500" /></div><span className="font-mono text-xs text-slate-400">YOUR DESKTOP TOOLKIT</span><span className="text-xs font-medium text-blue-300">5 apps</span></div>
            <ProductArt className="rounded-none border-0" product={bundle} priority mode="detail" />
            <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 py-5 text-center">{[["5", "Useful apps"], ["$0", "To download"], ["100%", "On your desktop"]].map(([value,label])=><div key={label}><p className="text-xl font-semibold text-white">{value}</p><p className="mt-1 text-xs text-slate-400">{label}</p></div>)}</div>
          </div>
          <p className="mt-5 text-center text-xs text-slate-400">Real app screenshots. Explore each tool below.</p>
        </div>
      </div>
    </section>
    <section id="apps" className="site-shell scroll-mt-32 py-16 lg:py-24">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow">THE APP LIBRARY</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">A small toolkit. A lot of possibilities.</h2><p className="mt-4 max-w-2xl text-base leading-7 text-slate-400">Pick the app you need. Download it. Get to work.</p></div><Link href="/products" className={buttonClassName({ variant: "secondary" })}>Explore all apps <span aria-hidden="true">→</span></Link></div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{apps.map(product=><ProductCard product={product} key={product.id} />)}</div>
    </section>
    <BundlePanel />
    <section className="site-shell grid gap-8 py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:py-24">
      <div><p className="eyebrow">BUILT TO STAY LOCAL</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Your tools.<br />Your machine.</h2><p className="mt-5 text-base leading-7 text-slate-400">Practical software that fits into the way you already work. Explore the wider NetTools ecosystem for more network and security tools.</p><Link href="/ecosystem" className={buttonClassName({variant:"secondary",className:"mt-7"})}>Meet the ecosystem <span aria-hidden="true">→</span></Link></div>
      <div className="grid gap-4 sm:grid-cols-2">{[
        ["01", "Free to download", "Every app and the full bundle are available at no charge."],
        ["02", "Straight to the installer", "No signup forms or payment screens between you and your tools."],
        ["03", "Made for Windows", "Desktop utilities for Windows 10 and Windows 11."],
        ["04", "Help when you need it", "Product manuals and a direct support contact on every app page."],
      ].map(([number,title,body])=><article className="surface-card p-6" key={number}><p className="font-mono text-xs text-blue-400">{number}</p><h3 className="mt-4 font-semibold text-white">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{body}</p></article>)}</div>
    </section>
    <FaqPreview />
  </>;
}
