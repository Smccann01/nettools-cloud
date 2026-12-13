import Negotiator from "negotiator";
import { NextResponse, type NextRequest } from "next/server";

const html = "text/html; charset=utf-8";
const markdown = "text/markdown; charset=utf-8";

export function proxy(request: NextRequest) {
  const accept = request.headers.get("accept") ?? "*/*";
  const preferred = new Negotiator({ headers: { accept } }).mediaType([html, markdown]);
  const response = preferred === markdown
    ? NextResponse.rewrite(new URL("/home.md", request.url))
    : NextResponse.next();
  response.headers.set("Vary", "Accept");
  // The homepage has two representations. Shared caches must not mix them.
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = { matcher: "/" };
