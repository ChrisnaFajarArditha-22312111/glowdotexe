import { NextRequest } from "next/server";
import { z } from "zod";
import { getAdminFromRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { fail, handleZodError, ok } from "@/lib/response";

const createPartnerSchema = z.object({
  businessName: z.string().min(2, "Nama usaha minimal 2 karakter"),
  partnerType: z.enum(["klinik", "toko", "reseller"]),
  contactName: z.string().min(2, "Nama kontak minimal 2 karakter"),
  phone: z.string().min(8, "Nomor telepon minimal 8 digit"),
  email: z.string().email("Format email tidak valid"),
  address: z.string().min(5, "Alamat minimal 5 karakter"),
  notes: z.string().optional(),
});

export async function GET(req: NextRequest) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return fail("Unauthorized", 401);
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");

  const partners = await prisma.partnerApplication.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" },
  });

  return ok(partners);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = createPartnerSchema.safeParse(body);
    if (!parsed.success) {
      return handleZodError(parsed.error);
    }

    const created = await prisma.partnerApplication.create({
      data: {
        ...parsed.data,
        status: "pending",
      },
    });

    return ok(created, 201);
  } catch {
    return fail("Gagal mengirim pengajuan mitra", 500);
  }
}
