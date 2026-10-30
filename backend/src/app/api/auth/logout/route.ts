import { TOKEN_COOKIE_NAME } from "@/lib/auth";
import { ok } from "@/lib/response";

export async function POST() {
  const response = ok({ message: "Logout berhasil" });
  response.cookies.delete(TOKEN_COOKIE_NAME);
  return response;
}
