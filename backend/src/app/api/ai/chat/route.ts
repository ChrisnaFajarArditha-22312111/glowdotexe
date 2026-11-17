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

      if (geminiRes.ok) {
        const geminiData = await geminiRes.json();
        const reply =
          geminiData?.candidates?.[0]?.content?.parts?.[0]?.text ||
          "Maaf, saya belum bisa memproses pertanyaan tersebut.";
        return ok({ reply, source: "gemini" });
      }
    }

    const lower = userMessage.toLowerCase();
    const matched = products
      .filter(
        (p) =>
          lower.includes(p.skinType) ||
          lower.includes(p.concern) ||
          lower.includes(p.category) ||
          p.ingredients
            .toLowerCase()
            .split(",")
            .some((ing) => lower.includes(ing.trim().split(" ")[0]))
      )
      .slice(0, 3);

    const suggestionText =
      matched.length > 0
        ? `Berdasarkan pertanyaan kamu, kamu bisa mempertimbangkan produk Glowify berikut:\n${matched
            .map(
              (p) =>
                `• ${p.name} (Rp${p.price.toLocaleString("id-ID")}) — kandungan utama: ${p.ingredients}`
            )
            .join("\n")}`
        : `Untuk perawatan dasar harian, gunakan urutan sederhana: Cleanser → Toner/Serum sesuai kebutuhan → Moisturizer → Sunscreen di pagi hari. Kamu juga bisa mencoba fitur Skin Quiz untuk rekomendasi yang lebih spesifik.`;

    return ok({
      reply: `Halo! Saya Glow AI. ${suggestionText}`,
      source: "fallback",
      suggestedProducts: matched,
    });
  } catch {
    return fail("Gagal memproses konsultasi Glow AI", 500);
  }
}
