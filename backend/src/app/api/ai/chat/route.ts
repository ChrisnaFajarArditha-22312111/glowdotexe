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
      select: {
        id: true,
        name: true,
        category: true,
        skinType: true,
        concern: true,
        ingredients: true,
        price: true,
      },
    });

    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (apiKey) {
      const productContext = products
        .map(
          (p) =>
            `- ${p.name} (${p.category}, kulit: ${p.skinType}, fokus: ${p.concern}, kandungan: ${p.ingredients}, harga: Rp${p.price})`
        )
        .join("\n");

      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `Kamu adalah Glow AI, asisten konsultasi skincare untuk website Glowify. Jawab dalam bahasa Indonesia yang ramah, ringkas, dan praktis. Jika relevan, rekomendasikan produk Glowify berikut:\n${productContext}\n\nPertanyaan pengguna: ${userMessage}`,
                  },
                ],
              },
            ],
          }),
        }
      );

