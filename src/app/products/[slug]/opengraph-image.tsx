import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";

import { getProductBySlug, products } from "@/lib/products";
import { siteConfig } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Free Windows app from NetTools Cloud";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 64, background: "#08111f", color: "#f8fafc", borderBottom: "12px solid #60a5fa" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28 }}>
        <span style={{ color: "#60a5fa", fontWeight: 700 }}>{siteConfig.name}</span>
        <span style={{ color: "#cbd5e1" }}>Windows 10 &amp; 11</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>{product.name}</div>
        <div style={{ fontSize: 32, color: "#cbd5e1", lineHeight: 1.4, marginTop: 24 }}>{product.shortDescription}</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28 }}>
        <span style={{ color: "#93c5fd", fontWeight: 700 }}>Free download</span>
        <span style={{ color: "#94a3b8" }}>nettools.cloud</span>
      </div>
    </div>,
    size,
  );
}
