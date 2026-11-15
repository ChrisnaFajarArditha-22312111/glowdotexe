import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { fail, handleZodError, ok } from "@/lib/response";

const quizSchema = z.object({
  skinType: z.enum(["oily", "dry", "combination", "sensitive"]),
  concern: z.enum(["acne", "dullness", "aging", "barrier", "hydration"]),
});

const ROUTINE_TIPS: Record<
  string,
  { summary: string; morning: string[]; night: string[] }
> = {
  oily: {
    summary:
      "Kulit berminyak membutuhkan pembersihan lembut tanpa membuat kering, hidrasi ringan bebas minyak, dan perlindungan sunscreen.",
    morning: [
      "Cuci muka dengan cleanser kontrol minyak (BHA/gentle wash)",
      "Gunakan serum ringan (Niacinamide)",
      "Aplikasikan pelembap oil-free/gel",
      "Tutup dengan sunscreen SPF 50 tanpa whitecast",
    ],
    night: [
      "Bersihkan wajah menyeluruh",
      "Gunakan toner penenang",
      "Aplikasikan serum fokus jerawat/pori",
      "Kunci dengan pelembap gel ringan",
    ],
  },
  dry: {
    summary:
      "Kulit kering membutuhkan hidrasi berlapis dan kandungan pengunci kelembapan seperti Ceramide dan Hyaluronic Acid.",
    morning: [
      "Cuci muka dengan gentle cleanser tanpa SLS",
      "Gunakan toner hidrasi",
      "Aplikasikan serum pelembap/peptide",
      "Kunci dengan ceramide moisturizer lalu sunscreen",
    ],
    night: [
      "Bersihkan wajah dengan lembut",
      "Layer toner hidrasi",
      "Gunakan serum anti-aging atau barrier",
      "Gunakan moisturizer kaya ceramide",
    ],
  },
  combination: {
    summary:
      "Kulit kombinasi membutuhkan keseimbangan antara kontrol sebum di area T-zone dan hidrasi di area pipi.",
    morning: [
      "Gunakan gentle cleanser",
      "Aplikasikan serum Niacinamide untuk meratakan minyak & mencerahkan",
      "Pakai moisturizer tekstur gel-cream",
      "Akhiri dengan sunscreen ringan",
    ],
    night: [
      "Bersihkan wajah secara menyeluruh",
      "Gunakan toner penenang",
      "Aplikasikan serum sesuai keluhan utama",
      "Gunakan pelembap secukupnya",
    ],
  },
  sensitive: {
    summary:
      "Kulit sensitif perlu fokus memperkuat skin barrier dengan bahan penenang seperti Centella Asiatica dan Panthenol.",
    morning: [
      "Cuci muka dengan amino gentle cleanser",
      "Gunakan cica calming toner",
      "Oleskan pelembap barrier/ceramide",
      "Lindungi dengan sunscreen",
    ],
    night: [
      "Bersihkan wajah dengan lembut tanpa gosokan keras",
      "Gunakan toner penenang",
      "Aplikasikan moisturizer untuk pemulihan barrier",
    ],
  },
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = quizSchema.safeParse(body);
    if (!parsed.success) {
      return handleZodError(parsed.error);
    }

    const { skinType, concern } = parsed.data;

    const allProducts = await prisma.product.findMany({
      where: { isActive: true },
    });

    const scored = allProducts
      .map((product) => {
        let score = 0;
        if (product.skinType === skinType) score += 2;
        else if (product.skinType === "all") score += 1;
        if (product.concern === concern) score += 2;
        return { product, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((item) => item.product);

    const routine = ROUTINE_TIPS[skinType];

    return ok({
      skinType,
      concern,
      routine,
      recommendedProducts: scored,
    });
  } catch {
    return fail("Gagal memproses rekomendasi Skin Quiz", 500);
  }
}
