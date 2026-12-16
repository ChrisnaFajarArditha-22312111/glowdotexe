export function getApiBaseUrl(): string {
  const value = process.env.API_BASE_URL;

  if (!value) {
    throw new Error(
      "API_BASE_URL belum diatur. Salin .env.example ke .env.local lalu isi nilainya.",
    );
  }

  return value;
}
