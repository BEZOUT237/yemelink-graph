import { notFound } from "next/navigation";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TrustBadge } from "@/components/business/TrustBadge";
import { getBusinessBySlug } from "@/lib/queries/business";
import { formatCurrency } from "@/lib/utils";

export default async function BusinessProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const business = await getBusinessBySlug(slug);
  if (!business) notFound();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-12">
        {/* ── Identity header ─────────────────────────────── */}
        <div className="flex flex-col gap-6 border-b border-ink-border pb-8 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-5">
            {business.logoUrl && (
              <Image
                src={business.logoUrl}
                alt={`${business.displayName} logo`}
                width={64}
                height={64}
                className="rounded-md border border-ink-border"
              />
            )}
            <div>
              <h1 className="font-display text-3xl text-paper">{business.displayName}</h1>
              <p className="mt-1 text-sm text-paper-muted">
                {business.city?.name ? `${business.city.name}, ` : ""}
                {business.country.name} · {business.industry?.name ?? "Uncategorized"}
              </p>
            </div>
          </div>

          {business.verification && (
            <TrustBadge level={business.verification.level} score={business.trustScore} />
          )}
        </div>

        {/* ── AI summary + description ────────────────────── */}
        <section className="mt-10 grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            {business.aiSummary && (
              <div className="mb-6 rounded-md border border-azure-400/20 bg-azure-400/5 p-4">
                <p className="eyebrow mb-2 text-azure-400">AI summary</p>
                <p className="text-sm text-paper-muted">{business.aiSummary}</p>
              </div>
            )}
            <p className="leading-relaxed text-paper-muted">{business.description}</p>

            {business.founders.length > 0 && (
              <div className="mt-10">
                <p className="eyebrow mb-4">Founders</p>
                <div className="flex flex-wrap gap-4">
                  {business.founders.map(({ founder, role }) => (
                    <div key={founder.id} className="rounded-md border border-ink-border px-4 py-3">
                      <p className="text-sm text-paper">{founder.fullName}</p>
                      <p className="text-xs text-paper-muted">{role}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {business.fundingRounds.length > 0 && (
              <div className="mt-10">
                <p className="eyebrow mb-4">Funding</p>
                <div className="space-y-3">
                  {business.fundingRounds.map((round) => (
                    <div
                      key={round.id}
                      className="flex items-center justify-between border-b border-ink-border py-3 text-sm"
                    >
                      <span className="text-paper">{round.roundType.replaceAll("_", " ")}</span>
                      <span className="stat-figure text-paper-muted">
                        {round.amountUsd ? formatCurrency(round.amountUsd) : "Undisclosed"}
                      </span>
                      <span className="text-paper-faint">
                        {round.investors.map((i) => i.investor.name).join(", ")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── Sidebar: contact + verification ─────────────── */}
          <aside className="space-y-6">
            <div className="rounded-md border border-ink-border p-5">
              <p className="eyebrow mb-3">Verification</p>
              <VerificationChecklist verification={business.verification} />
            </div>

            {business.website && (
              <div className="rounded-md border border-ink-border p-5">
                <p className="eyebrow mb-3">Website</p>
                <a
                  href={business.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-azure-400 hover:underline"
                >
                  {business.website}
                </a>
              </div>
            )}
          </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}

function VerificationChecklist({
  verification,
}: {
  verification: NonNullable<Awaited<ReturnType<typeof getBusinessBySlug>>>["verification"];
}) {
  if (!verification) return <p className="text-sm text-paper-faint">Not yet verified.</p>;

  const items: Array<[string, boolean]> = [
    ["Identity", verification.identityVerified],
    ["Registration documents", verification.documentVerified],
    ["Website", verification.websiteVerified],
    ["Email", verification.emailVerified],
    ["Phone", verification.phoneVerified],
    ["Government registry", verification.governmentVerified],
  ];

  return (
    <ul className="space-y-2">
      {items.map(([label, done]) => (
        <li key={label} className="flex items-center justify-between text-sm">
          <span className="text-paper-muted">{label}</span>
          <span className={done ? "text-signal-verified" : "text-paper-faint"}>
            {done ? "Verified" : "—"}
          </span>
        </li>
      ))}
    </ul>
  );
}
