import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EcosystemGraph } from "@/components/marketing/EcosystemGraph";

const SIGNALS = [
  { label: "Businesses verified", value: "12,480" },
  { label: "Funding rounds tracked", value: "1,206" },
  { label: "Countries live", value: "54" },
  { label: "Trade routes mapped", value: "3,904" },
];

const GRAPH_CONCEPTS = [
  {
    mark: "Node",
    title: "Every business is an entity",
    body: "Not a listing — a record with founders, employees, products, documents, and a verifiable trust score attached directly to it.",
  },
  {
    mark: "Edge",
    title: "Every relationship is data",
    body: "Suppliers, clients, investors, partners. When two businesses connect, that connection is itself a fact you can query.",
  },
  {
    mark: "Cluster",
    title: "Every industry is a map",
    body: "Zoom out and see how an ecosystem actually holds together — who supplies whom, where capital flows, where trade crosses borders.",
  },
];

export default function LandingPage() {
  return (
    <>
      <Header />

      <main>
        {/* ── HERO ─────────────────────────────────────────────── */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
            <div>
              <p className="eyebrow mb-6">A mapping of the African economic ecosystem</p>
              <h1 className="font-display text-display-lg md:text-display-xl text-paper">
                Africa&apos;s businesses,
                <br />
                <span className="italic text-gold-400">verified</span> and connected.
              </h1>
              <p className="mt-6 max-w-md text-lg text-paper-muted">
                YEMELINK Graph is the identity, discovery, and intelligence layer for
                every business operating in Africa — built as a graph, not a directory.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/search"
                  className="rounded-sm bg-gold-400 px-6 py-3 text-sm font-medium text-ink transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Explore the graph
                </Link>
                <Link
                  href="/claim"
                  className="rounded-sm border border-ink-border px-6 py-3 text-sm font-medium text-paper transition-colors hover:border-paper-muted"
                >
                  Claim your business
                </Link>
              </div>
            </div>

            <div className="relative mx-auto aspect-[400/560] w-full max-w-sm">
              <EcosystemGraph />
            </div>
          </div>
        </section>

        {/* ── LIVE SIGNALS TICKER ─────────────────────────────── */}
        <section className="border-y border-ink-border/60 bg-ink-raised/40">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4">
            {SIGNALS.map((s) => (
              <div key={s.label}>
                <p className="stat-figure text-2xl text-paper md:text-3xl">{s.value}</p>
                <p className="mt-1 text-xs text-paper-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── GRAPH CONCEPTS ──────────────────────────────────── */}
        <section className="mx-auto max-w-7xl px-6 py-24">
          <p className="eyebrow mb-4">Not a directory</p>
          <h2 className="font-display text-display-md max-w-xl text-paper">
            Directories list companies. A graph explains how an economy works.
          </h2>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {GRAPH_CONCEPTS.map((c) => (
              <div key={c.mark} className="border-t border-ink-border pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-azure-400">
                  {c.mark}
                </p>
                <h3 className="mt-3 font-display text-xl text-paper">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper-muted">{c.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── TRUST CTA ───────────────────────────────────────── */}
        <section className="mx-auto max-w-7xl px-6 pb-28">
          <div className="rounded-lg border border-ink-border bg-ink-raised px-8 py-14 text-center shadow-card md:px-16">
            <h2 className="font-display text-display-md text-paper">
              Verified identity, not self-reported claims.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-paper-muted">
              Documents, founders, and registrations are checked, not assumed —
              every business carries a trust score you can see the components of.
            </p>
            <Link
              href="/claim"
              className="mt-8 inline-block rounded-sm bg-gold-400 px-6 py-3 text-sm font-medium text-ink"
            >
              Get your business verified
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
