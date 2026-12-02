import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";
import { getDownloadFileName, getDownloadMimeType, getInstallerPath } from "@/lib/downloads";
import { isProductId } from "@/lib/pricing";

export const runtime = "nodejs";

type FreeDownloadRouteProps = {
  params: Promise<{
    productId: string;
  }>;
};

export async function GET(
  request: Request,
  context: FreeDownloadRouteProps,
) {
  return serveDownload(request, context, false);
}

export async function HEAD(
  request: Request,
  context: FreeDownloadRouteProps,
) {
  return serveDownload(request, context, true);
}

async function serveDownload(
  request: Request,
  { params }: FreeDownloadRouteProps,
  headOnly: boolean,
) {
  const { productId } = await params;

  if (!isProductId(productId)) {
    return NextResponse.json({ error: "Download not found." }, { status: 404 });
  }

  const filePath = getInstallerPath(productId);
  const fileName = getDownloadFileName(productId);
  if (!filePath || !fileName) return NextResponse.json({ error: "Download not found." }, { status: 404 });
  try {
    const file = await stat(filePath);
    if (!file.isFile()) throw new Error("Installer unavailable");
    const headers = new Headers({
      "Content-Disposition": `attachment; filename="${fileName}"`,
      "Content-Type": getDownloadMimeType(fileName),
      "Content-Length": String(file.size),
      "Cache-Control": "public, max-age=3600",
      "Accept-Ranges": "bytes",
      "X-Content-Type-Options": "nosniff",
    });
    if (headOnly) return new Response(null, { headers });
    let start = 0;
    let end = file.size - 1;
    const range = request.headers.get("range");
    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (match && (match[1] || match[2])) {
        if (!match[1]) {
          const suffix = Number(match[2]);
          start = suffix > 0 ? Math.max(0, file.size - suffix) : file.size;
        } else {
          start = Number(match[1]);
          end = match[2] ? Math.min(Number(match[2]), end) : end;
        }
      } else start = file.size;
      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= file.size || start > end) {
        return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${file.size}`, "Cache-Control": "no-store" } });
      }
      headers.set("Content-Range", `bytes ${start}-${end}/${file.size}`);
      headers.set("Content-Length", String(end - start + 1));
    }
    const body = Readable.toWeb(createReadStream(filePath, { start, end })) as ReadableStream<Uint8Array>;
    return new Response(body, { status: range ? 206 : 200, headers });
  } catch {
    return NextResponse.json({ error: "This download is temporarily unavailable. Please try again shortly." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
