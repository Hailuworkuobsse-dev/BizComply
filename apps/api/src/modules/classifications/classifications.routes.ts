import { Router } from "express";
import type { Request, Response, NextFunction } from "express";
import type { ClassificationsService } from "./classifications.service.js";
import { entryIdSchema, releaseIdSchema, searchEntriesSchema } from "./classifications.schemas.js";
import { requireAuthenticatedUser } from "../../shared/auth.js";
import type { PrismaClient } from "@prisma/client";

export function classificationsRouter(service: ClassificationsService, prisma: PrismaClient) {
  const router = Router();
  router.use(requireAuthenticatedUser(prisma));

  router.get("/classification-systems", async (_req, res, next) => {
    try { res.json({ data: await service.listSystems() }); } catch (error) { next(error); }
  });

  router.get("/classification-systems/:systemId/releases", async (req, res, next) => {
    try {
      const id = entryIdSchema.parse(req.params.systemId);
      res.json({ data: await service.listReleases(id) });
    } catch (error) { next(error); }
  });

  router.get("/classification-releases/:releaseId/entries", async (req, res, next) => {
    try {
      const releaseId = releaseIdSchema.parse(req.params.releaseId);
      const query = searchEntriesSchema.parse(req.query);
      const result = await service.searchEntries(releaseId, {
        ...query, leafOnly: query.leafOnly === "true",
      });
      res.json({ data: result.items, meta: { page: query.page, pageSize: query.pageSize, total: result.total } });
    } catch (error) { next(error); }
  });

  router.get("/classification-entries/:entryId", async (req, res, next) => {
    try {
      const entry = await service.getEntry(entryIdSchema.parse(req.params.entryId));
      if (!entry) { res.status(404).json({ error: { code: "CLASSIFICATION_ENTRY_NOT_FOUND", message: "Published classification entry was not found." } }); return; }
      res.json({ data: entry });
    } catch (error) { next(error); }
  });

  router.get("/classification-entries/:entryId/mappings", async (req, res, next) => {
    try {
      const mappings = await service.listMappings(entryIdSchema.parse(req.params.entryId));
      res.json({ data: mappings });
    } catch (error) { next(error); }
  });

  return router;
}
