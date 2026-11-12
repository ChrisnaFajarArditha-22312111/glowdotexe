import { NextRequest } from "next/server";
import { z } from "zod";
import { getAdminFromRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { fail, handleZodError, ok } from "@/lib/response";

const updatePartnerSchema = z.object({
  status: z.enum(["pending", "approved", "rejected"]),
  notes: z.string().optional(),
