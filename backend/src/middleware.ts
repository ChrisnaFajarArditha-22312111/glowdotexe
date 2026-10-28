import { NextRequest, NextResponse } from "next/server";

function getAllowedOrigin(requestOrigin: string | null): string | null {
  if (!requestOrigin) return null;
  const raw =
    process.env.CORS_ORIGIN || "http://localhost:3000,http://localhost:3001";
  const allowed = raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (allowed.includes("*")) return requestOrigin;
  return allowed.includes(requestOrigin) ? requestOrigin : null;
}

export function middleware(req: NextRequest) {
  const origin = req.headers.get("origin");
  const allowedOrigin = getAllowedOrigin(origin);

  if (req.method === "OPTIONS") {
    const preflight = new NextResponse(null, { status: 204 });
    if (allowedOrigin) {
      preflight.headers.set("Access-Control-Allow-Origin", allowedOrigin);
      preflight.headers.set("Access-Control-Allow-Credentials", "true");
      preflight.headers.set(
        "Access-Control-Allow-Methods",
        "GET,POST,PATCH,DELETE,OPTIONS"
