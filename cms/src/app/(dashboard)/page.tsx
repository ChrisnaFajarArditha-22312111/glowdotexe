import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Selamat datang di panel pengelolaan GLOWIFY."
      />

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
