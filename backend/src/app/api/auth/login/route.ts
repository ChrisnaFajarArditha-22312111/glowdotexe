import bcrypt from "bcryptjs";
import { NextRequest } from "next/server";
import { z } from "zod";
import { signAdminToken, TOKEN_COOKIE_NAME } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { fail, handleZodError, ok } from "@/lib/response";

const loginSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(1, "Password wajib diisi"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return handleZodError(parsed.error);
    }

    const admin = await prisma.admin.findUnique({
      where: { email: parsed.data.email },
    });

    if (!admin) {
      return fail("Email atau password salah", 401);
    }

    const valid = await bcrypt.compare(
      parsed.data.password,
      admin.passwordHash
