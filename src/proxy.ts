import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const acceptsMarkdown = (request.headers.get("accept") ?? "")
    .split(",")
    .some((item) => {
      const [type, ...parameters] = item.trim().toLowerCase().split(";");
      return type === "text/markdown" && !parameters.some((parameter) => /^q\s*=\s*0(?:\.0*)?$/.test(parameter.trim()));
    });

  const response = acceptsMarkdown
    ? NextResponse.rewrite(new URL("/home.md", request.url))
    : NextResponse.next();
  response.headers.set("Vary", "Accept");
  // The homepage has two representations. Shared caches must not mix them.
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = { matcher: "/" };
