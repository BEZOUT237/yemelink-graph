import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { prisma } from "@/lib/prisma";
import { TrustBadge } from "@/components/business/TrustBadge";
import Link from "next/link";

const FILTER_GROUPS = [
  { label: "Country", key: "country" },
  { label: "Industry", key: "industry" },
  { label: "Verification", key: "verification" },
  { label: "Employees", key: "employeeRange" },
];

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q ?? "";

  const results = query
    ? await prisma.business.findMany({
        where: {
          deletedAt: null,
          OR: [
            { displayName: { contains: query, mode: "insensitive" } },
            { legalName: { contains: query, mode: "insensitive" } },
          ],
        },
        include: { country: true, industry: true, verification: true },
        take: 20,
      })
    : [];

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <form className="mb-10">
          <input
            name="q"
            defaultValue={query}
            placeholder="Search companies, founders, industries…"
            className="w-full rounded-md border border-ink-border bg-ink-raised px-5 py-4 text-lg text-paper placeholder:text-paper-faint focus:border-gold-400"
          />
        </form>

        <div className="grid gap-10 md:grid-cols-[220px_1fr]">
          <aside className="space-y-8">
            {FILTER_GROUPS.map((group) => (
              <div key={group.key}>
                <p className="eyebrow mb-3">{group.label}</p>
                <p className="text-sm text-paper-faint">Filter options load from live data</p>
              </div>
            ))}
          </aside>

          <div>
            {query && results.length === 0 && (
              <p className="text-paper-muted">No businesses match &ldquo;{query}&rdquo; yet.</p>
            )}
            {!query && (
              <p className="text-paper-muted">Search the graph to get started.</p>
            )}

            <ul className="divide-y divide-ink-border">
              {results.map((b) => (
                <li key={b.id} className="py-5">
                  <Link href={`/business/${b.slug}`} className="flex items-center justify-between">
                    <div>
                      <p className="text-paper">{b.displayName}</p>
                      <p className="text-sm text-paper-muted">
                        {b.country.name} · {b.industry?.name ?? "Uncategorized"}
                      </p>
                    </div>
                    {b.verification && (
                      <TrustBadge level={b.verification.level} score={b.trustScore} />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
