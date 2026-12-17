import { getApiBaseUrl } from "@/lib/env";
import { getAuthToken } from "@/lib/auth-cookie";

type ApiRequestOptions = RequestInit & {
  authenticated?: boolean;
};

interface ApiResponse<T> {
  success: boolean;
  metadata?: {
    message?: string;
    status?: number;
  };
  status?: number;
  data: T;
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { authenticated = false, headers, ...requestOptions } = options;
  const requestHeaders = new Headers(headers);

  if (requestOptions.body && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  if (authenticated) {
    const token = await getAuthToken();

    if (token) {
      requestHeaders.set("Authorization", `Bearer ${token}`);
    }
  }

  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...requestOptions,
    headers: requestHeaders,
    cache: "no-store",
  });

  let result: unknown;

  try {
    result = await response.json();
  } catch {
    throw new Error("Server mengirim respons yang tidak valid.");
  }

  if (
    typeof result !== "object" ||
    result === null ||
    !("success" in result) ||
    typeof result.success !== "boolean"
  ) {
    throw new Error("Format respons server tidak valid.");
  }

  const apiResponse = result as ApiResponse<T>;

  if (!response.ok || !apiResponse.success) {
    throw new Error(
      apiResponse.metadata?.message ?? "Permintaan ke server gagal.",
    );
  }

  return apiResponse.data;
}
