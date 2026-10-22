import type { ReactNode } from "react";

export const metadata = {
  title: "Glowify Backend API",
  description: "REST API untuk Frontend dan CMS Glowify",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
