import Link from "next/link";
import Image from "next/image";
import { DownloadButton } from "@/components/products/download-button";
import { siteConfig } from "@/lib/site";

export function Header() {
  return <header className="sticky top-0 z-50 border-b border-white/10 bg-[#08111f]/95 backdrop-blur-xl">
    <div className="site-shell flex min-h-20 items-center justify-between gap-6">
      <Link className="flex min-w-0 items-center gap-3" href="/" aria-label="NetTools Cloud home"><span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-blue-400/30"><Image alt={siteConfig.logo.alt} src={siteConfig.logo.src} fill priority sizes="40px" /></span><span><span className="block text-base font-semibold tracking-tight text-white">NetTools<span className="font-normal text-slate-400"> Cloud</span></span><span className="block text-xs text-slate-400">Free tools. Local power.</span></span></Link>
      <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">{siteConfig.navItems.map(item=><Link className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white" href={item.href} key={item.href}>{item.label}</Link>)}</nav>
      <DownloadButton productId="nettools-bundle" label="Get all apps" size="sm" className="shrink-0 max-sm:hidden" />
    </div>
    <nav aria-label="Mobile navigation" className="flex gap-1 overflow-x-auto border-t border-white/5 px-4 py-2 lg:hidden">{siteConfig.navItems.map(item=><Link className="shrink-0 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white" href={item.href} key={item.href}>{item.label}</Link>)}</nav>
  </header>;
}
