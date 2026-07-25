import { prisma } from "@/lib/prisma";

export async function getBusinessBySlug(slug: string) {
  return prisma.business.findUnique({
    where: { slug, deletedAt: null },
    include: {
      country: true,
      city: true,
      industry: true,
      subindustry: true,
      category: true,
      tags: { include: { tag: true } },
      verification: true,
      founders: { include: { founder: true } },
      products: true,
      services: true,
      branches: true,
      media: true,
      certifications: { include: { certification: true } },
      fundingRounds: { include: { investors: { include: { investor: true } } } },
      suppliersOf: { include: { toBusiness: true } },
      clientsOf: { include: { fromBusiness: true } },
      news: { orderBy: { publishedAt: "desc" }, take: 5 },
      reviews: { orderBy: { createdAt: "desc" }, take: 10 },
      socialAccounts: true,
    },
  });
}

export type BusinessProfile = NonNullable<Awaited<ReturnType<typeof getBusinessBySlug>>>;
