import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { fail, handleZodError, ok } from "@/lib/response";

const chatSchema = z.object({
  message: z.string().min(2, "Pertanyaan minimal 2 karakter"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = chatSchema.safeParse(body);
    if (!parsed.success) {
      return handleZodError(parsed.error);
    }

    const userMessage = parsed.data.message;
    const products = await prisma.product.findMany({
      where: { isActive: true },
