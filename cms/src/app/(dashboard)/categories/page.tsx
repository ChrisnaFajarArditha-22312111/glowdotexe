import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function CategoriesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Kategori"
        description="Kelola kategori produk GLOWIFY."
      />

      <EmptyState
        title="Belum ada data kategori"
        description="Halaman kategori akan tersedia setelah sumber data dan fitur pengelolaannya dikonfirmasi."
      />
    </div>
  );
}
