import { ok } from "@/lib/response";

export async function GET() {
  return ok({
    service: "glowify-backend",
    status: "healthy",
    timestamp: new Date().toISOString(),
  });
}
