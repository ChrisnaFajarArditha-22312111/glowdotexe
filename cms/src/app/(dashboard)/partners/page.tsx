import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";

export default function PartnersPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Mitra" description="Kelola data mitra GLOWIFY." />

      <EmptyState
        title="Belum ada data mitra"
        description="Data mitra akan ditampilkan di sini setelah fitur pengelolaan mitra tersedia."
      />
    </div>
  );
}
