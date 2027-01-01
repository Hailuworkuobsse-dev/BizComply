import { ClassificationsRepository } from "./classifications.repository.js";

export class ClassificationsService {
  constructor(private readonly repository: ClassificationsRepository) {}

  listSystems() { return this.repository.listPublishedSystems(); }
  listReleases(systemId: string) { return this.repository.listPublishedReleases(systemId); }
  searchEntries(releaseId: string, input: { q?: string; parentId?: string; leafOnly?: boolean; language: string; page: number; pageSize: number }) {
    return this.repository.searchEntries(releaseId, { ...input, skip: (input.page - 1) * input.pageSize, take: input.pageSize });
  }
  getEntry(entryId: string) { return this.repository.getPublishedEntry(entryId); }
  listMappings(entryId: string) { return this.repository.listApprovedMappings(entryId); }
}
