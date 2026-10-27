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
