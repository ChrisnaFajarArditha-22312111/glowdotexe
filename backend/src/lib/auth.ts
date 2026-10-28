import { SignJWT, jwtVerify } from "jose";
import { NextRequest } from "next/server";

export const TOKEN_COOKIE_NAME = "glowify_token";

export interface AdminPayload {
  sub: string;
  email: string;
  name: string;
}

function getSecretKey() {
  const secret =
    process.env.JWT_SECRET || "glowify-dev-secret-change-in-production";
  return new TextEncoder().encode(secret);
}

export async function signAdminToken(payload: AdminPayload): Promise<string> {
  return new SignJWT({ email: payload.email, name: payload.name })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecretKey());
}

export async function verifyAdminToken(
  token: string
): Promise<AdminPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    if (!payload.sub || typeof payload.email !== "string") {
      return null;
    }
    return {
      sub: payload.sub,
      email: payload.email,
      name: typeof payload.name === "string" ? payload.name : "Admin",
    };
  } catch {
    return null;
  }
}

export async function getAdminFromRequest(
  req: NextRequest
): Promise<AdminPayload | null> {
  const authHeader = req.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.slice(7).trim();
    if (token) return verifyAdminToken(token);
  }

  const cookieToken = req.cookies.get(TOKEN_COOKIE_NAME)?.value;
  if (cookieToken) {
    return verifyAdminToken(cookieToken);
  }

  return null;
}
