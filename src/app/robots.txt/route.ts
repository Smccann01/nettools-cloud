import { absoluteUrl, siteConfig } from "@/lib/site";

export function GET() {
  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /cart",
    "Disallow: /checkout/",
    "Disallow: /downloads/free/",
    "Disallow: /downloads/microsoft-store/",
    "Disallow: /mcp",
    "Content-Signal: search=yes, ai-train=no",
    "",
    `Sitemap: ${absoluteUrl("/sitemap.xml")}`,
    `Host: ${siteConfig.url}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
