import { NextRequest } from "next/server";
import { z } from "zod";
import { getAdminFromRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { fail, handleZodError, ok } from "@/lib/response";

const createProductSchema = z.object({
  name: z.string().min(2, "Nama produk minimal 2 karakter"),
  slug: z.string().min(2).optional(),
  category: z.enum(["cleanser", "toner", "serum", "moisturizer", "sunscreen"]),
  skinType: z.enum(["oily", "dry", "combination", "sensitive", "all"]),
  concern: z.enum(["acne", "dullness", "aging", "barrier", "hydration"]),
  price: z.coerce.number().int().positive("Harga harus lebih dari 0"),
  description: z.string().min(5, "Deskripsi minimal 5 karakter"),
  ingredients: z.string().min(3, "Kandungan minimal 3 karakter"),
  imageUrl: z.string().url("imageUrl harus berupa URL valid"),
  isActive: z.boolean().optional().default(true),
});

function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const skinType = searchParams.get("skinType");
  const concern = searchParams.get("concern");
  const q = searchParams.get("q");
  const includeInactive = searchParams.get("includeInactive") === "true";

  const where: Record<string, unknown> = {};
  if (!includeInactive) {
    where.isActive = true;
  }
  if (category) {
    where.category = category;
  }
  if (skinType) {
    where.OR = [{ skinType }, { skinType: "all" }];
  }
  if (concern) {
    where.concern = concern;
  }
  if (q) {
    where.AND = [
      {
        OR: [
          { name: { contains: q } },
          { description: { contains: q } },
          { ingredients: { contains: q } },
        ],
      },
    ];
  }

  const products = await prisma.product.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return ok(products);
}

export async function POST(req: NextRequest) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return fail("Unauthorized", 401);
  }

  try {
    const body = await req.json();
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) {
      return handleZodError(parsed.error);
    }

    const baseSlug = toSlug(parsed.data.slug || parsed.data.name);
    const existing = await prisma.product.findUnique({
      where: { slug: baseSlug },
    });
    if (existing && parsed.data.slug) {
      return fail("Slug produk sudah digunakan", 409);
    }
    const finalSlug = existing ? `${baseSlug}-${Date.now()}` : baseSlug;

    const created = await prisma.product.create({
      data: {
        ...parsed.data,
        slug: finalSlug,
      },
    });

    return ok(created, 201, "Produk berhasil dibuat");
  } catch {
    return fail("Gagal membuat produk", 500);
  }
}
