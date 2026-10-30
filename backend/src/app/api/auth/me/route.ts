import { NextRequest } from "next/server";
import { getAdminFromRequest } from "@/lib/auth";
import { fail, ok } from "@/lib/response";

export async function GET(req: NextRequest) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return fail("Unauthorized", 401);
  }

  return ok({
    id: Number(admin.sub),
    email: admin.email,
    name: admin.name,
  });
}
