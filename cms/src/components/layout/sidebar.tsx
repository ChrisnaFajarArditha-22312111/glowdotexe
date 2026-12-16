import { SidebarNav } from "./sidebar-nav";

type SidebarProps = {
  isOpen: boolean;
  onNavigate: () => void;
};

export function Sidebar({ isOpen, onNavigate }: SidebarProps) {
  const mobileState = isOpen
    ? "visible translate-x-0"
    : "invisible -translate-x-full";

  return (
    <aside
      id="app-sidebar"
      className={`fixed bottom-0 left-0 top-14 z-20 w-64 overflow-y-auto border-r border-border bg-surface transition-[translate,visibility] duration-200 motion-reduce:transition-none lg:visible lg:translate-x-0 ${mobileState}`}
    >
      <nav aria-label="Navigasi utama" className="p-3">
        <SidebarNav onNavigate={onNavigate} />
      </nav>
    </aside>
  );
}
