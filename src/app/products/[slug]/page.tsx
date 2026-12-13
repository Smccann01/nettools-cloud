import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DownloadButton } from "@/components/products/download-button";
import { ProductArt } from "@/components/products/product-art";
import { ProductCard } from "@/components/products/product-card";
import { ProductScreenshotGallery } from "@/components/products/product-screenshot-gallery";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buttonClassName } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import {
  bundleProductId,
  getProductById,
  getProductBySlug,
  getRelatedProducts,
  lifetimeLicense,
  products,
} from "@/lib/products";
import { pageMetadata } from "@/lib/metadata";
import { getInstallerFile } from "@/lib/downloads";
import { formatPrice } from "@/lib/pricing";
import { absoluteUrl, siteConfig } from "@/lib/site";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return pageMetadata({
      title: "Product Not Found",
      description: "The requested NetTools Cloud product could not be found.",
      path: "/products",
      noIndex: true,
    });
  }

  return pageMetadata({
    title: product.seoTitle,
    description: product.seoDescription,
    path: `/products/${product.slug}`,
    image: `/products/${product.slug}/opengraph-image`,
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product);
  const productUrl = absoluteUrl(`/products/${product.slug}`);
  const productImage = absoluteUrl(`/products/${product.slug}/opengraph-image`);
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${productUrl}#software`,
    name: product.name,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    publisher: { "@id": absoluteUrl("/#organization") },
    applicationCategory: product.id === "netp2p-chat" ? "CommunicationApplication" : product.category === "security" ? "SecurityApplication" : "UtilitiesApplication",
    operatingSystem: "Windows 10, Windows 11",
    softwareVersion: getInstallerFile(product.id)?.packageVersion,
    softwareRequirements: product.requirements.join("; "),
    featureList: product.features,
    screenshot: product.screenshots.map((image) => absoluteUrl(image.src)),
    downloadUrl: absoluteUrl(`/downloads/free/${product.id}`),
    license: absoluteUrl("/license"),
    isAccessibleForFree: true,
    description: product.seoDescription,
    image: productImage,
    url: productUrl,
    offers: {
      "@type": "Offer",
      sku: product.id,
      price: (product.priceCents / 100).toFixed(2),
      priceCurrency: siteConfig.currency,
      availability: "https://schema.org/InStock",
      url: productUrl,
    },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${productUrl}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Apps",
        item: absoluteUrl("/products"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  };
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    "@id": `${productUrl}#webpage`,
    name: product.seoTitle,
    description: product.seoDescription,
    url: productUrl,
    isPartOf: { "@id": absoluteUrl("/#website") },
    mainEntity: { "@id": `${productUrl}#software` },
    breadcrumb: { "@id": `${productUrl}#breadcrumb` },
  };

  return (
    <>
      <JsonLd data={[productSchema, breadcrumbSchema, pageSchema]} />
      <div className="site-shell py-10">
        <Breadcrumbs
          items={[
            { href: "/", label: "Home" },
            { href: "/products", label: "Apps" },
            { label: product.name },
          ]}
        />

        <section className="mt-8 grid gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-center">
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-md border border-white/10 bg-white/[0.035] px-3 py-1.5 text-sm text-zinc-400">
                {product.categoryLabel}
              </span>
              <span className="rounded-md border border-[#60a5fa]/25 bg-[#60a5fa]/10 px-3 py-1.5 text-sm text-[#bfdbfe]">
                {lifetimeLicense}
              </span>
              {product.includedInBundle ? (
                <span className="rounded-md border border-[#80b8ff]/20 bg-[#80b8ff]/8 px-3 py-1.5 text-sm text-[#a7ceff]">
                  Included in bundle
                </span>
              ) : null}
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.08] text-zinc-50">
              {product.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
              {product.description}
            </p>
            <div className="mt-8 flex flex-wrap items-end gap-6">
              <div>
                <p className="text-sm text-zinc-500">Download</p>
                <p className="mt-1 text-4xl font-semibold text-zinc-50">
                  {formatPrice(product.priceCents)}
                </p>
              </div>
              <div className="text-sm leading-6 text-zinc-400">
                <p>No subscriptions.</p>
                <p>No cloud dependency.</p>
                <p>No tracking.</p>
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <DownloadButton productId={product.id} size="lg" />
              <a
                className={buttonClassName({ variant: "ghost", size: "lg" })}
                href={product.manualHref}
              >
                Read manual
              </a>
            </div>
          </div>
          <ProductArt
            className="w-full lg:max-w-[720px] lg:justify-self-end"
            product={product}
            priority
            mode="detail"
          />
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-3">
          <InfoPanel title="Features" items={product.features} />
          <InfoPanel title="Platform and requirements" items={product.requirements} />
          <div className="rounded-lg border border-white/10 bg-white/[0.035] p-6">
            <h2 className="text-lg font-semibold text-zinc-50">
              Installer delivery
            </h2>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              Download the installer directly. No payment or account is required.
              Release: {lifetimeLicense}.
            </p>
            <a
              className={buttonClassName({
                variant: "secondary",
                className: "mt-5 w-full",
              })}
              href={product.manualHref}
            >
              {product.manualLabel}
            </a>
          </div>
        </section>

        {product.id === bundleProductId && (
          <details className="mt-8 rounded-lg border border-white/10 p-5 text-sm text-slate-300">
            <summary className="cursor-pointer font-semibold text-white">Signed installers inside this ZIP</summary>
            <ul className="mt-3 space-y-1">{product.includedProductIds?.map(id => <li key={id}><code>{getInstallerFile(id)?.fileName}</code></li>)}</ul>
            <p className="mt-3">Extract the ZIP, then open an MSI’s Properties and choose Digital Signatures to check the publisher. Each MSI is signed by Steven McCann.</p>
          </details>
        )}
        {product.id === "netview" && (
          <section id="enterprise" className="mt-12 space-y-4 rounded-lg border border-white/10 p-6">
            <h2 className="text-2xl font-semibold text-white">Verify NetView for your organization</h2>
            <p className="text-sm leading-6 text-slate-300">Version 1.0.2 installs the native, publisher-signed <code>bin\NetView.exe</code> and the offline manual. Npcap is a separate prerequisite for capturing traffic. Check the MSI and the installed application in PowerShell.</p>
            <pre className="overflow-x-auto whitespace-pre-wrap break-all text-sm text-slate-200"><code>{`Get-AuthenticodeSignature -LiteralPath '.\\NetView-1.0.2-x64.msi'
Get-AuthenticodeSignature -LiteralPath "$env:ProgramFiles\\NetTools Cloud\\NetView\\bin\\NetView.exe"`}</code></pre>
            <p className="text-sm leading-6 text-slate-300">Both files should report <strong>Valid</strong> and identify Steven McCann. The AppLocker sample matches this publisher, product NetView, original filename NetView.exe and file version 1.0.2.0 or later. NetView 1.0.1 used a signed launcher with an unsigned application inside.</p>
            <p className="text-sm leading-6 text-slate-300">Review the XML with your Windows policy administrator and test the rule alongside your existing executable rules in audit mode. The sample covers the application executable. Installer and driver approval are separate decisions.</p>
            <a className="inline-block text-blue-300 underline" href="/enterprise/netview/1.0.2/NetView-AppLocker.xml" download>Download the tested AppLocker audit sample</a>
          </section>
        )}
        {product.id === bundleProductId && product.includedProductIds ? (
          <section className="mt-16">
            <h2 className="text-2xl font-semibold text-zinc-50">Included apps</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {product.includedProductIds.map((productId) => {
                const included = getProductById(productId);

                if (!included) {
                  return null;
                }

                return (
                  <Link
                    className="rounded-lg border border-white/10 bg-white/[0.035] p-5 hover:border-white/20"
                    href={`/products/${included.slug}`}
                    key={included.id}
                  >
                    <span className="text-sm text-zinc-500">{included.categoryLabel}</span>
                    <span className="mt-2 block font-semibold text-zinc-50">
                      {included.name}
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-zinc-400">
                      {included.shortDescription}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        ) : null}

        <section className="mt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase text-[#60a5fa]">
                Screenshots
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-zinc-50">
                Product interface
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-zinc-500">
              Take a closer look at the app before you download.
            </p>
          </div>
          {product.screenshots.length > 0 ? (
            <ProductScreenshotGallery
              productName={product.name}
              screenshots={product.screenshots}
            />
          ) : (
            <div className="mt-6">
              <ProductArt product={product} mode="detail" />
            </div>
          )}
        </section>

        <section className="mt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase text-[#60a5fa]">
                Related products
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-zinc-50">
                Complete the toolkit.
              </h2>
            </div>
            <Link className={buttonClassName({ variant: "secondary" })} href="/products">
              Back to downloads
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {relatedProducts.map((related) => (
              <ProductCard product={related} key={related.id} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

function InfoPanel({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.035] p-6">
      <h2 className="text-lg font-semibold text-zinc-50">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm leading-6 text-zinc-400">
        {items.map((item) => (
          <li className="flex gap-3" key={item}>
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-[#60a5fa]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
