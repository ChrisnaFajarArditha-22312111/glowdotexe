import { NextRequest } from "next/server";
import { z } from "zod";
import { getAdminFromRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { fail, handleZodError, ok } from "@/lib/response";

const updateProductSchema = z.object({
  name: z.string().min(2).optional(),
  category: z
    .enum(["cleanser", "toner", "serum", "moisturizer", "sunscreen"])
    .optional(),
  skinType: z
    .enum(["oily", "dry", "combination", "sensitive", "all"])
    .optional(),
  concern: z
    .enum(["acne", "dullness", "aging", "barrier", "hydration"])
    .optional(),
  price: z.coerce.number().int().positive().optional(),
  description: z.string().min(5).optional(),
  ingredients: z.string().min(3).optional(),
  imageUrl: z.string().url().optional(),
  isActive: z.boolean().optional(),
});

type RouteContext = { params: Promise<{ id: string }> };

async function findProductByIdOrSlug(idOrSlug: string) {
  const numericId = Number(idOrSlug);
  if (!Number.isNaN(numericId) && Number.isInteger(numericId)) {
    return prisma.product.findUnique({ where: { id: numericId } });
  }
  return prisma.product.findUnique({ where: { slug: idOrSlug } });
}

export async function GET(_req: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const product = await findProductByIdOrSlug(id);
  if (!product) {
    return fail("Produk tidak ditemukan", 404);
  }
  return ok(product);
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return fail("Unauthorized", 401);
  }

  const { id } = await context.params;
  const product = await findProductByIdOrSlug(id);
  if (!product) {
    return fail("Produk tidak ditemukan", 404);
  }

  try {
    const body = await req.json();
    const parsed = updateProductSchema.safeParse(body);
    if (!parsed.success) {
      return handleZodError(parsed.error);
    }

    const updated = await prisma.product.update({
      where: { id: product.id },
      data: parsed.data,
    });

    return ok(updated);
  } catch {
    return fail("Gagal memperbarui produk", 500);
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return fail("Unauthorized", 401);
  }

  const { id } = await context.params;
  const product = await findProductByIdOrSlug(id);
  if (!product) {
    return fail("Produk tidak ditemukan", 404);
  }

  await prisma.product.delete({ where: { id: product.id } });
  return ok({ message: "Produk berhasil dihapus", id: product.id });
}
