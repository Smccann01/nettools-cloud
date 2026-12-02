import { createMcpHandler, McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

import { getProductBySlug } from "@/lib/products";
import { mcpServerCard } from "@/lib/mcp-server-card";
import { appMarkdown, homeMarkdown, publicAppSummary, publicApps } from "@/lib/public-markdown";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function makeServer() {
  const server = new McpServer({
    name: mcpServerCard.name,
    title: mcpServerCard.title,
    version: mcpServerCard.version,
  });

  server.registerTool(
    "list_public_apps",
    {
      title: "List public NetTools apps",
      description: "List free public Windows apps and the bundle with price and product URLs.",
      inputSchema: z.object({}),
      annotations: { readOnlyHint: true },
    },
    async () => ({
      content: [{ type: "text", text: JSON.stringify(publicApps.map(publicAppSummary)) }],
    }),
  );

  server.registerTool(
    "read_public_app",
    {
      title: "Read a NetTools app",
      description: "Read the public details for one app or bundle by slug.",
      inputSchema: z.object({ slug: z.string().min(1).max(100) }),
      annotations: { readOnlyHint: true },
    },
    async ({ slug }) => {
      const product = getProductBySlug(slug);
      return product
        ? { content: [{ type: "text", text: appMarkdown(product) }] }
        : { isError: true, content: [{ type: "text", text: "Unknown public app" }] };
    },
  );

  server.registerResource(
    "homepage",
    absoluteUrl("/home.md"),
    { title: "NetTools Cloud homepage in Markdown", mimeType: "text/markdown" },
    async (uri) => ({
      contents: [{ uri: uri.href, mimeType: "text/markdown", text: homeMarkdown() }],
    }),
  );

  server.registerResource(
    "server-card",
    "mcp://server-card.json",
    { title: "NetTools Cloud MCP server card", mimeType: "application/json" },
    async (uri) => ({
      contents: [{ uri: uri.href, mimeType: "application/json", text: JSON.stringify(mcpServerCard) }],
    }),
  );

  return server;
}

const handler = createMcpHandler(makeServer, {
  legacy: "stateless",
  maxRequestBodySize: 16 * 1024,
  maxSubscriptions: 0,
});

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    const localOrigin = new URL(request.url).origin;
    const publicOrigin = new URL(siteConfig.url).origin;
    if (origin !== localOrigin && origin !== publicOrigin) {
      return new Response("Origin not allowed", { status: 403 });
    }
  }

  const response = await handler.fetch(request);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Content-Type-Options", "nosniff");
  return response;
}

export function GET() {
  return new Response("Use POST for MCP", { status: 405, headers: { Allow: "POST" } });
}
