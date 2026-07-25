import Link from "next/link";

const NAV = [
  { href: "/search", label: "Search" },
  { href: "/map", label: "Map" },
  { href: "/monitor", label: "Monitor" },
  { href: "/developers", label: "Developers" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-border/60 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-display text-lg font-medium tracking-tight text-paper">
            YEMELINK <span className="text-gold-400">Graph</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-paper-muted transition-colors hover:text-paper"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/sign-in"
            className="hidden text-sm text-paper-muted transition-colors hover:text-paper md:block"
          >
            Sign in
          </Link>
          <Link
            href="/claim"
            className="rounded-sm bg-gold-400 px-4 py-2 text-sm font-medium text-ink transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Claim your business
          </Link>
        </div>
      </div>
    </header>
  );
}
