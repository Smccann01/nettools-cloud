import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ error: "All NetTools Cloud apps are now free. Download them directly from the app library.", downloadsUrl: "/products" }, { status: 410 });
}
