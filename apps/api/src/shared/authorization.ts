import type { NextFunction, Request, Response } from "express";
import type { PrismaClient, TenantRole } from "@prisma/client";

const tenantPermissions: Record<TenantRole, string[]> = {
  OWNER: ["tenant.read", "tenant.update", "tenant.members.read", "tenant.members.invite", "tenant.members.manage", "business.read", "business.create", "business.update"],
  ADMIN: ["tenant.read", "tenant.update", "tenant.members.read", "tenant.members.invite", "tenant.members.manage", "business.read", "business.create", "business.update"],
  MEMBER: ["tenant.read", "business.read"],
  CONSULTANT: ["tenant.read"],
  REVIEWER: ["tenant.read", "business.read"],
};

export function hasTenantPermission(role: TenantRole, permission: string): boolean {
  return tenantPermissions[role].includes(permission);
}

export function hasBusinessPermission(role: TenantRole, permission: "business.read" | "business.update"): boolean {
  if (permission === "business.read") return true;
  return role === "OWNER" || role === "ADMIN";
}

export function requireTenantPermission(prisma: PrismaClient, permission: string) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const rawTenantId = req.params.tenantId;
    const tenantId = Array.isArray(rawTenantId) ? rawTenantId[0] : rawTenantId;
    if (!req.auth || !tenantId) {
      res.status(401).json({ error: { code: "UNAUTHENTICATED", message: "Authentication is required." }, requestId: req.requestId });
      return;
    }
    try {
      const membership = await prisma.tenantMembership.findFirst({
        where: { tenantId, userId: req.auth.userId, tenant: { status: "ACTIVE" } },
        select: { role: true },
      });
      if (!membership || !hasTenantPermission(membership.role, permission)) {
        res.status(404).json({ error: { code: "NOT_FOUND", message: "The requested resource was not found." }, requestId: req.requestId });
        return;
      }
      next();
    } catch (error) { next(error); }
  };
}

export function requireBusinessGrant(prisma: PrismaClient, permission: "business.read" | "business.update") {
  return async (req: Request, res: Response, next: NextFunction) => {
    const rawBusinessId = req.params.businessId;
    const businessId = Array.isArray(rawBusinessId) ? rawBusinessId[0] : rawBusinessId;
    if (!req.auth || !businessId) {
      res.status(401).json({ error: { code: "UNAUTHENTICATED", message: "Authentication is required." }, requestId: req.requestId });
      return;
    }
    try {
      const grant = await prisma.businessMember.findFirst({
        where: {
          businessId,
          userId: req.auth.userId,
          grantStatus: "ACTIVE",
          OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
          business: { tenant: { status: "ACTIVE" } },
        },
        select: { role: true },
      });
      if (!grant || !hasBusinessPermission(grant.role, permission)) {
        res.status(404).json({ error: { code: "NOT_FOUND", message: "The requested resource was not found." }, requestId: req.requestId });
        return;
      }
      next();
    } catch (error) { next(error); }
  };
}
