"use server";

import { redirect } from "next/navigation";
import { setAuthToken } from "@/lib/auth-cookie";
import { apiRequest } from "@/lib/api";

interface LoginResponse {
  token: string;
  admin: {
    id: number;
    email: string;
    name: string;
  };
}

export interface LoginState {
  error: string | null;
}

export async function loginAction(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = formData.get("email");
  const password = formData.get("password");

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return { error: "Email dan password wajib diisi." };
  }

  let result: LoginResponse;

  try {
    result = await apiRequest<LoginResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: email.trim(),
        password,
      }),
    });
  } catch (error) {
    return {
      error:
        error instanceof Error
          ? error.message
          : "Login gagal. Silakan coba lagi.",
    };
  }

  if (!result.token) {
    return { error: "Server tidak memberikan token autentikasi." };
  }

  await setAuthToken(result.token);

  redirect("/");
}
