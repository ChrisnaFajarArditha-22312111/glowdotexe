import { NextRequest } from "next/server";
import { z } from "zod";
import { getAdminFromRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { fail, handleZodError, ok } from "@/lib/response";

const createPartnerSchema = z.object({
  businessName: z.string().min(2, "Nama usaha minimal 2 karakter"),
  partnerType: z.enum(["klinik", "toko", "reseller"]),
  contactName: z.string().min(2, "Nama kontak minimal 2 karakter"),
