import type { PrismaClient } from "@prisma/client";

export class ClassificationsRepository {
  constructor(private readonly prisma: PrismaClient) {}

  listPublishedSystems() {
    return this.prisma.classificationSystem.findMany({
      where: { releases: { some: { status: "PUBLISHED" } } },
      orderBy: { officialName: "asc" },
      select: { id: true, key: true, officialName: true, authorityName: true, jurisdiction: true, scope: true },
    });
  }

  listPublishedReleases(systemId: string) {
    return this.prisma.classificationRelease.findMany({
      where: { systemId, status: "PUBLISHED" },
      orderBy: [{ effectiveFrom: "desc" }, { publishedAt: "desc" }],
      select: { id: true, systemId: true, sourceVersion: true, importVersion: true, publishedAt: true, effectiveFrom: true, effectiveTo: true },
    });
  }

  async searchEntries(releaseId: string, input: { q?: string; parentId?: string; leafOnly?: boolean; language: string; skip: number; take: number }) {
    const where = {
      releaseId,
      release: { status: "PUBLISHED" as const },
      ...(input.parentId ? { parentId: input.parentId } : {}),
      ...(input.leafOnly ? { selectable: true } : {}),
      ...(input.q ? { OR: [
        { code: { contains: input.q } },
        { labels: { some: { language: input.language, text: { contains: input.q } } } },
      ] } : {}),
    };
    const [items, total] = await this.prisma.$transaction([
      this.prisma.classificationEntry.findMany({
        where, skip: input.skip, take: input.take, orderBy: [{ code: "asc" }],
        select: { id: true, releaseId: true, code: true, parentId: true, level: true, selectable: true,
          definition: true, sourceLocator: true,
          labels: { where: { language: input.language }, select: { language: true, text: true, isReviewed: true } } },
      }),
      this.prisma.classificationEntry.count({ where }),
    ]);
    return { items, total };
  }

  getPublishedEntry(entryId: string) {
    return this.prisma.classificationEntry.findFirst({
      where: { id: entryId, release: { status: "PUBLISHED" } },
      select: { id: true, releaseId: true, code: true, parentId: true, level: true, selectable: true,
        definition: true, sourceLocator: true,
        labels: { select: { language: true, text: true, isReviewed: true } },
        release: { select: { id: true, sourceVersion: true, importVersion: true, system: { select: { key: true, officialName: true, jurisdiction: true } } } } },
    });
  }

  listApprovedMappings(entryId: string) {
    return this.prisma.classificationMapping.findMany({
      where: { approvedAt: { not: null }, OR: [{ sourceEntryId: entryId }, { targetEntryId: entryId }] },
      select: { id: true, sourceEntryId: true, targetEntryId: true, relation: true, rationale: true, evidenceReference: true, approvedAt: true },
    });
  }
}
