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
