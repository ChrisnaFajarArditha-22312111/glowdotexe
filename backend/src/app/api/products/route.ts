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
