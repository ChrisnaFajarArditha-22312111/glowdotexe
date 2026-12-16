import Link from "next/link";

type TopbarProps = {
  isMenuOpen: boolean;
  onMenuClick: () => void;
};

export function Topbar({ isMenuOpen, onMenuClick }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-surface px-4">
      <button
        type="button"
        onClick={onMenuClick}
        aria-label={isMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
        aria-expanded={isMenuOpen}
        aria-controls="app-sidebar"
        className="inline-flex size-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground lg:hidden"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
        >
          {isMenuOpen ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      <Link
        href="/"
        className="text-base font-semibold tracking-wide text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        GLOWIFY CMS
      </Link>
    </header>
  );
}
