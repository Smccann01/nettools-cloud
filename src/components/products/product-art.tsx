import Image from "next/image";

import { cn } from "@/components/ui/button";
import { type Product } from "@/lib/products";

type ProductArtProps = {
  className?: string;
  product: Product;
  priority?: boolean;
  mode?: "card" | "detail";
};

export function ProductArt({
  className,
  product,
  priority = false,
  mode = "card",
}: ProductArtProps) {
  const isDetail = mode === "detail";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border border-white/10 bg-[#0a0d12] shadow-[0_18px_70px_rgba(0,0,0,0.28)]",
        isDetail ? "aspect-[16/10]" : "aspect-[16/9]",
        className,
      )}
    >
      {product.image ? (
        <Image
          alt={product.image.alt}
          className={cn(
            "object-cover",
            (product.id === "ironclad-vault" || product.id === "netp2p-chat") &&
              "object-contain p-4",
            isDetail && "object-contain p-3",
          )}
          fill
          priority={priority}
          sizes={
            isDetail
              ? "(min-width: 1024px) 720px, 100vw"
              : "(min-width: 1024px) 30vw, 100vw"
          }
          src={product.image.src}
        />
      ) : (
        <GeneratedProductVisual product={product} />
      )}
    </div>
  );
}

function GeneratedProductVisual({ product }: { product: Product }) {
  if (product.visual === "bundle" && product.screenshots.length > 0) {
    return <BundleScreenshotMosaic product={product} />;
  }

  if (product.visual === "calculator") {
    return (
      <div className="absolute inset-0 grid grid-cols-[1fr_1.1fr] gap-3 p-5">
        <div className="rounded-md border border-white/10 bg-white/[0.035] p-4">
          <div className="h-3 w-20 rounded-sm bg-[#60a5fa]/65" />
          <div className="mt-5 space-y-3">
            {["Length", "Mass", "Volume", "Temp"].map((label) => (
              <div
                className="flex items-center justify-between rounded-md border border-white/8 bg-black/25 px-3 py-2"
                key={label}
              >
                <span className="text-xs text-zinc-400">{label}</span>
                <span className="text-sm font-semibold text-zinc-100">Ready</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-md border border-[#80b8ff]/18 bg-[#80b8ff]/8 p-4">
          <div className="text-xs text-zinc-400">Input</div>
          <div className="mt-2 text-3xl font-semibold text-zinc-50">42.0</div>
          <div className="mt-6 grid grid-cols-2 gap-2 text-xs text-zinc-300">
            {["km", "mi", "ft", "m"].map((unit) => (
              <span
                className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2"
                key={unit}
              >
                {unit}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 p-5">
      <div className="grid h-full grid-cols-2 gap-3">
        {["Conversion", "NetView", "NetEye", "Vault", "P2P"].map((label, index) => (
          <div className="rounded-md border border-white/10 bg-white/[0.04] p-4" key={label}>
            <div className="text-xs font-semibold text-zinc-300">{label}</div>
            <div
              className="mt-4 h-2 rounded-sm bg-[#60a5fa]/60"
              style={{ width: `${72 - index * 9}%` }}
            />
            <div
              className="mt-3 h-2 rounded-sm bg-[#80b8ff]/40"
              style={{ width: `${44 + index * 10}%` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function BundleScreenshotMosaic({ product }: { product: Product }) {
  const labels = ["Conversion", "NetView", "NetEye", "Vault", "P2P"];
  const screenshots = product.screenshots.slice(0, 5);

  return (
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(128,184,255,0.1),transparent_34%),#090c11] p-3">
      <div className="grid h-full grid-cols-6 grid-rows-5 gap-2">
        {screenshots.map((screenshot, index) => (
          <div
            className={cn(
              "relative overflow-hidden rounded-md border border-white/10 bg-black/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]",
              index === 0 && "col-span-3 row-span-3",
              index === 1 && "col-span-3 row-span-3",
              index > 1 && "col-span-2 row-span-2",
            )}
            key={screenshot.src}
          >
            <Image
              alt={screenshot.alt}
              className="object-cover opacity-75 saturate-[0.9]"
              fill
              sizes="(min-width: 1024px) 360px, 50vw"
              src={screenshot.src}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/10 to-black/20" />
            <div className="absolute inset-x-0 bottom-0 px-2.5 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-100">
              {labels[index] ?? `App ${index + 1}`}
            </div>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-white/5" />
    </div>
  );
}
