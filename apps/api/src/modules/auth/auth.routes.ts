import { randomBytes } from "node:crypto";
import { compare } from "bcryptjs";
import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import type { PrismaClient } from "@prisma/client";
import { z } from "zod";
import { env } from "../../config/env.js";
import { clearSessionCookie, createCsrfToken, hashSessionToken, readCookie, requireAuthenticatedUser, requireCsrf, setCsrfCookie, setSessionCookie } from "../../shared/auth.js";
import { loginSchema } from "./auth.schemas.js";

export function authRouter(prisma: PrismaClient) {
  const router = Router();
  const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false, message: { error: { code: "RATE_LIMITED", message: "Too many login attempts. Try again later." } } });

  router.post("/auth/login", loginLimiter, async (req, res, next) => {
    try {
      const input = loginSchema.parse(req.body);
      const user = await prisma.user.findUnique({
        where: { email: input.email },
        select: { id: true, email: true, fullName: true, passwordHash: true, preferredLanguage: true, timezone: true, status: true },
      });
      const passwordMatches = user ? await compare(input.password, user.passwordHash) : false;
      if (!user || !passwordMatches || user.status !== "ACTIVE") {
        res.status(401).json({ error: { code: "INVALID_CREDENTIALS", message: "Email or password is incorrect, or the account is not active." }, requestId: req.requestId });
        return;
      }

      const token = randomBytes(32).toString("base64url");
      const expiresAt = new Date(Date.now() + env.SESSION_TTL_HOURS * 60 * 60 * 1000);
      const session = await prisma.$transaction(async tx => {
        const created = await tx.session.create({
          data: {
            userId: user.id,
            tokenHash: hashSessionToken(token),
            expiresAt,
            ipAddress: req.ip,
            userAgent: req.get("user-agent")?.slice(0, 512),
          },
          select: { id: true, expiresAt: true },
        });
        await tx.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
        return created;
      });
      setSessionCookie(res, token, session.expiresAt);
      const csrf = createCsrfToken();
      setCsrfCookie(res, csrf);
      res.json({ data: {
        user: { id: user.id, email: user.email, fullName: user.fullName, preferredLanguage: user.preferredLanguage, status: user.status },
        session: { expiresAt: session.expiresAt },
        csrfToken: csrf,
      }, meta: { requestId: req.requestId } });
    } catch (error) { next(error); }
  });

  const authenticated = requireAuthenticatedUser(prisma);
  router.get("/auth/me", authenticated, async (req, res, next) => {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.auth!.userId },
        select: {
          id: true, email: true, fullName: true, preferredLanguage: true, timezone: true,
          memberships: { where: { tenant: { status: "ACTIVE" } }, select: { tenantId: true, role: true, tenant: { select: { name: true, status: true } } } },
        },
      });
      if (!user) {
        res.status(401).json({ error: { code: "UNAUTHENTICATED", message: "Authentication is required." } });
        return;
      }
      res.json({ data: {
        user: { id: user.id, email: user.email, fullName: user.fullName, preferredLanguage: user.preferredLanguage, timezone: user.timezone },
        memberships: user.memberships.map(m => ({ tenantId: m.tenantId, tenantName: m.tenant.name, role: m.role, status: m.tenant.status })),
      }, meta: { requestId: req.requestId } });
    } catch (error) { next(error); }
  });

  router.post("/auth/logout", authenticated, requireCsrf, async (req, res, next) => {
    try {
      await prisma.session.updateMany({ where: { id: req.auth!.sessionId, userId: req.auth!.userId, revokedAt: null }, data: { revokedAt: new Date() } });
      clearSessionCookie(res);
      res.append("Set-Cookie", `bizcomply_csrf=; Path=/; SameSite=Strict; Max-Age=0`);
      res.status(204).end();
    } catch (error) { next(error); }
  });

  return router;
}
