import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  async headers() {
    return [
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value: '</home.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"; type="text/plain"',
          },
        ],
      },
    ];
  },
  outputFileTracingIncludes: {
    "/downloads/free/*": ["./protected/installers/**/*"],
    "/downloads/microsoft-store/*": ["./protected/installers/**/*"],
  },
};

export default nextConfig;
