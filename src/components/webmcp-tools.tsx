"use client";

import { useEffect } from "react";

type BrowserTool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: { slug?: string }) => Promise<string>;
  annotations: { readOnlyHint: true };
};
type ModelContext = { registerTool: (tool: BrowserTool) => Promise<unknown> | undefined };
type AgentDocument = Document & { modelContext?: ModelContext };
type AgentNavigator = Navigator & { modelContext?: ModelContext };

const registeredNames = new Set<string>();

export function WebMcpTools() {
  useEffect(() => {
    const context = (document as AgentDocument).modelContext || (navigator as AgentNavigator).modelContext;
    if (!context) return;

    const tools: BrowserTool[] = [
      {
        name: "list_nettools_apps",
        description: "Read the public NetTools Cloud Windows app catalog and free prices in Markdown.",
        inputSchema: { type: "object", properties: {}, additionalProperties: false },
        execute: async () => {
          const response = await fetch("/home.md", { headers: { Accept: "text/markdown" } });
          if (!response.ok) throw new Error("NetTools catalog unavailable");
          return response.text();
        },
        annotations: { readOnlyHint: true },
      },
      {
        name: "read_nettools_app",
        description: "Read one public NetTools Cloud app listing, features, requirements, and price by slug.",
        inputSchema: {
          type: "object",
          properties: { slug: { type: "string", description: "App slug from the public catalog" } },
          required: ["slug"],
          additionalProperties: false,
        },
        execute: async ({ slug }) => {
          if (!slug || slug.length > 100 || !/^[a-z0-9-]+$/.test(slug)) throw new Error("Invalid app slug");
          const response = await fetch(`/product.md?slug=${encodeURIComponent(slug)}`, {
            headers: { Accept: "text/markdown" },
          });
          if (!response.ok) throw new Error("Unknown public app");
          return response.text();
        },
        annotations: { readOnlyHint: true },
      },
    ];

    for (const tool of tools) {
      if (registeredNames.has(tool.name)) continue;
      registeredNames.add(tool.name);
      try {
        void Promise.resolve(context.registerTool(tool)).catch(() => registeredNames.delete(tool.name));
      } catch {
        registeredNames.delete(tool.name);
      }
    }
  }, []);

  return null;
}
