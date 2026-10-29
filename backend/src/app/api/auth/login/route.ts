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
    );
    if (!valid) {
      return fail("Email atau password salah", 401);
    }

    const token = await signAdminToken({
      sub: String(admin.id),
      email: admin.email,
      name: admin.name,
    });

    const response = ok({
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
      },
    });

    response.cookies.set(TOKEN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return fail("Gagal memproses login", 500);
  }
}
