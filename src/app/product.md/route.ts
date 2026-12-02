import { getProductBySlug } from "@/lib/products";
import { appMarkdown } from "@/lib/public-markdown";

export function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  const product = getProductBySlug(slug);
  if (!product) return new Response("Unknown public app", { status: 404 });

  return new Response(appMarkdown(product), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
