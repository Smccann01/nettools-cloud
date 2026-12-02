import { absoluteUrl } from "@/lib/site";

export const mcpServerCard = {
  // Server Cards are an experimental MCP extension. The hosted v1 schema URL
  // is defined by the extension but may not be published until graduation.
  $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  name: "cloud.nettools/public",
  title: "NetTools Cloud Public Apps",
  version: "1.0.0",
  description: "Read-only details about NetTools Cloud's public Windows apps and their free pricing.",
  websiteUrl: absoluteUrl("/llms.txt"),
  remotes: [{ type: "streamable-http", url: absoluteUrl("/mcp"), supportedProtocolVersions: ["2025-11-25"] }],
  capabilities: { tools: {}, resources: {} },
} as const;
