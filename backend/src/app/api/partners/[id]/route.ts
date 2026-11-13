import { NextRequest } from "next/server";
import { z } from "zod";
import { getAdminFromRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { fail, handleZodError, ok } from "@/lib/response";

const updatePartnerSchema = z.object({
  status: z.enum(["pending", "approved", "rejected"]),
  notes: z.string().optional(),
});

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, context: RouteContext) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return fail("Unauthorized", 401);
  }

  const { id } = await context.params;
  const numericId = Number(id);
  if (Number.isNaN(numericId) || !Number.isInteger(numericId)) {
    return fail("ID mitra tidak valid", 400);
  }

  const existing = await prisma.partnerApplication.findUnique({
    where: { id: numericId },
  });
  if (!existing) {
    return fail("Pengajuan mitra tidak ditemukan", 404);
  }

  try {
    const body = await req.json();
    const parsed = updatePartnerSchema.safeParse(body);
    if (!parsed.success) {
      return handleZodError(parsed.error);
    }

    const updated = await prisma.partnerApplication.update({
      where: { id: numericId },
      data: parsed.data,
    });

    return ok(updated);
  } catch {
    return fail("Gagal memperbarui status mitra", 500);
  }
}
