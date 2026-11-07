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
