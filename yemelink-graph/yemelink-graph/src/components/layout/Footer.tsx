import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-ink-border/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <span className="font-display text-lg font-medium text-paper">
            YEMELINK <span className="text-gold-400">Graph</span>
          </span>
          <p className="mt-3 max-w-sm text-sm text-paper-muted">
            The identity, discovery, and intelligence platform for every business
            operating in Africa — mapping the continent&apos;s economy, one verified
            relationship at a time.
          </p>
        </div>

        <div>
          <p className="eyebrow mb-3">Platform</p>
          <ul className="space-y-2 text-sm text-paper-muted">
            <li><Link href="/search" className="hover:text-paper">Search</Link></li>
            <li><Link href="/map" className="hover:text-paper">Interactive map</Link></li>
            <li><Link href="/monitor" className="hover:text-paper">Live monitor</Link></li>
            <li><Link href="/developers" className="hover:text-paper">API &amp; developers</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-3">Contact</p>
          <ul className="space-y-2 text-sm text-paper-muted">
            <li><a href="mailto:yemelink@gmail.com" className="hover:text-paper">yemelink@gmail.com</a></li>
            <li><a href="tel:+905057404314" className="hover:text-paper">+90 505 740 43 14</a></li>
            <li><a href="https://linktr.ee/yemelink" target="_blank" rel="noopener noreferrer" className="hover:text-paper">linktr.ee/yemelink</a></li>
            <li><a href="https://yemelink.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-paper">yemelink.vercel.app</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-border/60 py-6">
        <p className="mx-auto max-w-7xl px-6 text-xs text-paper-faint">
          © {new Date().getFullYear()} YEMELINK. Building the trusted business graph of Africa.
        </p>
      </div>
    </footer>
  );
}
