import { NextResponse } from "next/server";
import { isProductId } from "@/lib/pricing";

export const runtime = "nodejs";

export function GET(request: Request) {
  const productId = new URL(request.url).searchParams.get("product_id");
  if (!productId || !isProductId(productId)) return NextResponse.json({ error: "Download not found." }, { status: 404 });
  return NextResponse.redirect(new URL(`/downloads/free/${productId}`, request.url));
}
