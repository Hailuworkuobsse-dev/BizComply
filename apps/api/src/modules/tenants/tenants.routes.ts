import { Router } from "express";
import type { PrismaClient } from "@prisma/client";
import { requireAuthenticatedUser } from "../../shared/auth.js";

export function tenantsRouter(prisma: PrismaClient) {
  const router = Router();
  router.use(requireAuthenticatedUser(prisma));
  router.get("/tenants", async (req, res, next) => {
    try {
      const memberships = await prisma.tenantMembership.findMany({
        where: { userId: req.auth!.userId, tenant: { status: "ACTIVE" } },
        orderBy: { tenant: { name: "asc" } },
        select: { id: true, role: true, createdAt: true, tenant: { select: { id: true, name: true, slug: true, status: true } } },
      });
      res.json({ data: memberships.map(m => ({ membershipId: m.id, role: m.role, joinedAt: m.createdAt, tenant: m.tenant })) , meta: { requestId: req.requestId } });
    } catch (error) { next(error); }
  });
  return router;
}
