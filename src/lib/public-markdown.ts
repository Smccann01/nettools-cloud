import { getBundleProduct, getIndividualProducts, type Product } from "@/lib/products";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const publicApps = [getBundleProduct(), ...getIndividualProducts()];

export function publicAppSummary(product: Product) {
  return {
    slug: product.slug,
    name: product.name,
    summary: product.shortDescription,
    category: product.categoryLabel,
    price: 0,
    currency: siteConfig.currency,
    url: absoluteUrl(`/products/${product.slug}`),
  };
}

export function homeMarkdown() {
  return [
    `# ${siteConfig.name} — free Windows apps`,
    "",
    siteConfig.description,
    "",
    "All five apps and the complete bundle cost $0 USD. Downloads require no account or checkout. The apps run on Windows 10 and Windows 11.",
    "",
    "## Apps",
    "",
    ...publicApps.map((product) => `- [${product.name}](${absoluteUrl(`/products/${product.slug}`)}) — $0 USD. ${product.shortDescription}`),
    "",
    "## Site links",
    "",
    `- [App catalog](${absoluteUrl("/products")})`,
    `- [Pricing](${absoluteUrl("/pricing")})`,
    `- [About](${absoluteUrl("/about")})`,
    `- [FAQ](${absoluteUrl("/faq")})`,
    `- [Contact](${absoluteUrl("/contact")})`,
    `- [Privacy](${absoluteUrl("/privacy")})`,
    `- [Terms](${absoluteUrl("/terms")})`,
    `- [License](${absoluteUrl("/license")})`,
    `- [Email support](mailto:${siteConfig.supportEmail})`,
    "",
    "## Agent access",
    "",
    `- [Agent site guide](${absoluteUrl("/llms.txt")})`,
    `- [MCP server card](${absoluteUrl("/.well-known/mcp/server-card.json")})`,
    "",
  ].join("\n");
}

export function appMarkdown(product: Product) {
  return [
    `# ${product.name}`,
    "",
    product.description,
    "",
    `- Price: $0 ${siteConfig.currency}`,
    `- Category: ${product.categoryLabel}`,
    `- Platform: Windows 10 and Windows 11`,
    `- Product page: ${absoluteUrl(`/products/${product.slug}`)}`,
    `- Manual: ${absoluteUrl(product.manualHref)}`,
    "",
    "## Features",
    "",
    ...product.features.map((feature) => `- ${feature}`),
    "",
    "## Requirements",
    "",
    ...product.requirements.map((requirement) => `- ${requirement}`),
    "",
    `Read the [product page](${absoluteUrl(`/products/${product.slug}`)}) before downloading.`,
    "",
  ].join("\n");
}
