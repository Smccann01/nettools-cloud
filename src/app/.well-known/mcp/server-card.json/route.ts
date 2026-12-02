import { mcpServerCard } from "@/lib/mcp-server-card";

export function GET() {
  return Response.json(mcpServerCard, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET",
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
