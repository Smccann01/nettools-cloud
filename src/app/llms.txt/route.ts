import { publicApps } from "@/lib/public-markdown";
import { absoluteUrl, siteConfig } from "@/lib/site";

export function GET() {
  const body = [
    `# ${siteConfig.name}`,
    "",
    "> Free Windows desktop tools for network visibility, diagnostics, secure storage, encrypted chat, and unit conversion.",
    "",
    "Every listed app and the complete bundle are free ($0 USD). No account or checkout is needed to download them.",
    "",
    "## Key pages",
    "",
    `- [Homepage in Markdown](${absoluteUrl("/home.md")})`,
    `- [App catalog](${absoluteUrl("/products")})`,
    `- [Pricing](${absoluteUrl("/pricing")})`,
    `- [About](${absoluteUrl("/about")})`,
    `- [FAQ](${absoluteUrl("/faq")})`,
    `- [Contact](${absoluteUrl("/contact")}) — email [${siteConfig.supportEmail}](mailto:${siteConfig.supportEmail}).`,
    `- [Privacy](${absoluteUrl("/privacy")})`,
    `- [Terms](${absoluteUrl("/terms")})`,
    `- [License](${absoluteUrl("/license")})`,
    "",
    "## Public apps",
    "",
    ...publicApps.map((product) => `- [${product.name}](${absoluteUrl(`/products/${product.slug}`)}): ${product.shortDescription}`),
    "",
    "## Agent interfaces",
    "",
    `- [MCP server card](${absoluteUrl("/.well-known/mcp/server-card.json")})`,
    `- [MCP endpoint](${absoluteUrl("/mcp")}) — public, read-only tools over Streamable HTTP POST`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
