import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Produk"
        description="Kelola daftar produk skincare GLOWIFY."
      />

      <EmptyState
        title="Belum ada data produk"
        description="Data produk akan ditampilkan di sini setelah fitur pengelolaan produk tersedia."
      />
    </div>
  );
}
