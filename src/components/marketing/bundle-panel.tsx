import { bundleInstaller } from "@/lib/downloads";
import Link from "next/link";
import { DownloadButton } from "@/components/products/download-button";
import { ProductArt } from "@/components/products/product-art";
import { getBundleProduct, getIndividualProducts } from "@/lib/products";

export function BundlePanel() {
  const bundle = getBundleProduct();
  return <section className="border-y border-white/10 bg-[#0b1626]">
    <div className="site-shell grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-20">
      <div><p className="eyebrow">THE COMPLETE TOOLKIT</p><h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Five apps. One free download.</h2><p className="mt-5 max-w-xl text-base leading-7 text-slate-400">Get the whole NetTools collection in one ZIP. Keep the tools you need ready for your next network check, file transfer or quick calculation.</p>
        <div className="mt-6 flex flex-wrap gap-2">{getIndividualProducts().map(product=><Link className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:border-blue-300/40 hover:text-white" href={`/products/${product.slug}`} key={product.id}>{product.name}</Link>)}</div>
        <div className="mt-8"><DownloadButton productId={bundle.id} label="Download the free bundle" size="lg" /></div><p className="mt-4 text-sm text-slate-400">Windows 10 & 11 · ZIP · {bundleInstaller.sizeLabel} · <a className="underline" href="/Windows-SHA256SUMS.txt">Windows SHA-256 checksums</a></p>
      </div><ProductArt product={bundle} className="rounded-2xl border border-blue-300/20" mode="detail" />
    </div>
  </section>;
}
