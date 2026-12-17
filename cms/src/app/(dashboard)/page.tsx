import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

const summaryItems = [
  {
    title: "Produk",
    description:
      "Ringkasan data produk belum tersedia karena backend belum terhubung.",
  },
  {
    title: "Kategori",
    description:
      "Ringkasan data kategori belum tersedia karena sumber datanya belum dikonfirmasi.",
  },
  {
    title: "Mitra",
    description:
      "Ringkasan data mitra belum tersedia karena backend belum terhubung.",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Selamat datang di panel pengelolaan GLOWIFY."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {summaryItems.map((item) => (
          <Card key={item.title} padding="lg">
            <div className="space-y-3">
              <h2 className="text-base font-semibold text-foreground">
                {item.title}
              </h2>

              <p className="text-sm font-medium text-muted">Belum tersedia</p>

              <p className="text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          </Card>
        ))}
      </div>

      <Card padding="lg">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">
            Selamat datang di GLOWIFY CMS
          </h2>

          <p className="text-sm leading-relaxed text-muted">
            Kelola produk, kategori, dan mitra GLOWIFY melalui menu navigasi
            yang tersedia.
          </p>
        </div>
      </Card>
    </div>
  );
}
