import Link from "next/link";
import { DownloadButton } from "@/components/products/download-button";
import { ProductArt } from "@/components/products/product-art";
import { type Product } from "@/lib/products";
import { bundleInstaller, getInstallerFile } from "@/lib/downloads";

export function ProductCard({ product }: { product: Product }) {
  const installer = getInstallerFile(product.id);
  return <article className="surface-card group flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:border-blue-300/35">
    <Link className="block border-b border-white/10 bg-[#0b1422] p-3" href={`/products/${product.slug}`} aria-label={`View ${product.name}`}><ProductArt className="rounded-lg" product={product} /></Link>
    <div className="flex flex-1 flex-col p-6">
      <div className="flex items-center justify-between gap-3"><span className="text-xs font-medium uppercase tracking-widest text-blue-300">{product.categoryLabel}</span><span className="rounded-full bg-blue-400/10 px-2.5 py-1 text-xs font-semibold text-blue-200">Free</span></div>
      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white"><Link href={`/products/${product.slug}`}>{product.name}</Link></h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">{product.shortDescription}</p>
      <p className="mt-6 text-xs text-slate-400">Windows x64 · {installer ? `MSI · ${installer.sizeLabel}` : `ZIP · ${bundleInstaller.sizeLabel}`}</p>
      <div className="mt-4 flex flex-wrap items-center gap-4"><DownloadButton productId={product.id} className="flex-1" /><Link className="text-sm font-medium text-slate-300 transition hover:text-white" href={`/products/${product.slug}`}>Details <span aria-hidden="true">↗</span></Link></div>
    </div>
  </article>;
}
