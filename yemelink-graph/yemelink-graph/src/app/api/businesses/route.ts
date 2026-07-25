import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/businesses?country=NG&industry=fintech&verified=true&page=1
 *
 * This is the first endpoint of the public REST API described in the spec.
 * Auth (API keys + rate limiting) hooks in here once src/lib/auth/apiKey.ts
 * exists — see docs/ARCHITECTURE.md § Public API for the planned shape.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const country = searchParams.get("country");
  const industry = searchParams.get("industry");
  const verifiedOnly = searchParams.get("verified") === "true";
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const pageSize = 25;

  const businesses = await prisma.business.findMany({
    where: {
      deletedAt: null,
      ...(country ? { country: { isoCode2: country.toUpperCase() } } : {}),
      ...(industry ? { industry: { slug: industry } } : {}),
      ...(verifiedOnly ? { verification: { level: { not: "UNVERIFIED" } } } : {}),
    },
    include: { country: true, industry: true, verification: true },
    skip: (page - 1) * pageSize,
    take: pageSize,
    orderBy: { trustScore: "desc" },
  });

  return NextResponse.json({ data: businesses, page, pageSize });
}
