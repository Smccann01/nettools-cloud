import type { MetadataRoute } from "next";

import { products } from "@/lib/products";
import { absoluteUrl, siteConfig } from "@/lib/site";

const staticRoutes = [
  "",
  "/products",
  "/pricing",
  "/ecosystem",
  "/about",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/license",
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Update only when page content or structured data changes, not on every build.
  const lastModified = new Date("2026-10-07T00:00:00Z");
  const updated = new Date("2026-12-02T00:00:00Z");

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.url}${route || "/"}`,
      lastModified: route === "" || route === "/pricing" ? updated : lastModified,
    })),
    ...products.map((product) => ({
      url: `${siteConfig.url}/products/${product.slug}`,
      lastModified,
      images: product.screenshots.map((image) => absoluteUrl(image.src)),
    })),
  ];
}
