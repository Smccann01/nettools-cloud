import Link from "next/link";
import Image from "next/image";

import { getIndividualProducts } from "@/lib/products";
import { ecosystemLinks, siteConfig } from "@/lib/site";

const legalLinks = [
  { href: "/pricing", label: "Pricing" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/license", label: "License" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060d18]">
      <div className="site-shell grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(420px,1.25fr)]">
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr_0.9fr]">
          <div>
            <Link className="flex items-center gap-3" href="/">
              <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#067ECF]/45 bg-[#0b1118]">
                <Image
                  alt={siteConfig.logo.alt}
                  className="object-cover"
                  fill
                  sizes="40px"
                  src={siteConfig.logo.src}
                />
              </span>
              <span className="font-semibold text-zinc-50">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-6 text-zinc-400">
              Free Windows tools for everyday work. Download once and run locally.
            </p>
            <p className="mt-4 text-sm text-zinc-500">
              Support:{" "}
              <a className="text-zinc-300 hover:text-white" href={`mailto:${siteConfig.supportEmail}`}>
                {siteConfig.supportEmail}
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-zinc-100">Products</h2>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              {getIndividualProducts().map((product) => (
                <li key={product.id}>
                  <Link className="hover:text-white" href={`/products/${product.slug}`}>
                    {product.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link className="hover:text-white" href="/products/nettools-bundle">
                  NetTools Bundle
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-zinc-100">Company</h2>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link className="hover:text-white" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link className="hover:text-white" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-[#8FD4FF]">
            NetTools Ecosystem
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {ecosystemLinks.map((item) => {
              const isCurrentSite = item.href === siteConfig.url;
              const palette = item.palette;

              const content = (
                <span className="flex gap-3" key={item.href}>
                  {item.logo ? (
                    <span
                      className="relative mt-0.5 h-10 w-10 shrink-0 overflow-hidden rounded-md border bg-[#0b1118]"
                      style={{
                        borderColor: palette?.border ?? "rgba(255,255,255,0.1)",
                        boxShadow: palette ? `0 0 28px ${palette.glow}` : undefined,
                      }}
                    >
                      <Image
                        alt={item.logo.alt}
                        className="object-cover"
                        fill
                        sizes="40px"
                        src={item.logo.src}
                      />
                    </span>
                  ) : null}
                  <span>
                    <span
                      className="block text-xs font-semibold uppercase tracking-[0.18em]"
                      style={{ color: palette?.accentText ?? "#d4d4d8" }}
                    >
                      {item.role}
                    </span>
                    <span className="mt-1 block font-semibold text-zinc-100">
                      {item.title}
                    </span>
                    <span className="mt-2 block text-xs leading-5 text-zinc-500">
                      {item.description}
                    </span>
                  </span>
                </span>
              );

              return isCurrentSite ? (
                <Link
                  className="rounded-lg border border-white/10 bg-white/[0.025] px-4 py-3 transition hover:border-white/24 hover:text-white"
                  href="/"
                  key={item.href}
                  style={{
                    borderColor: palette?.border,
                    background: palette
                      ? `linear-gradient(135deg, ${palette.surface}, rgba(255,255,255,0.025))`
                      : undefined,
                  }}
                >
                  {content}
                </Link>
              ) : (
                <a
                  className="rounded-lg border border-white/10 bg-white/[0.025] px-4 py-3 transition hover:border-white/24 hover:text-white"
                  href={item.href}
                  key={item.href}
                  rel="noopener noreferrer"
                  target="_blank"
                  style={{
                    borderColor: palette?.border,
                    background: palette
                      ? `linear-gradient(135deg, ${palette.surface}, rgba(255,255,255,0.025))`
                      : undefined,
                  }}
                >
                  {content}
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5">
        <p className="site-shell text-xs text-zinc-500">
          Copyright {new Date().getFullYear()} NetTools Cloud. Free tools for Windows.
        </p>
      </div>
    </footer>
  );
}
