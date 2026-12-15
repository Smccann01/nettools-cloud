import { readReport } from "../../../portfolio-counts";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export function GET(request: Request) {
  return readReport(request);
}
