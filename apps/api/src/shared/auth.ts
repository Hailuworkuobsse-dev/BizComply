import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { env, isProduction } from "../config/env.js";

export interface AuthenticatedPrincipal {
  userId: string;
  sessionId: string;
}

declare global {
  namespace Express {
    interface Request {
      auth?: AuthenticatedPrincipal;
    }
  }
}

export function hashSessionToken(token: string): string {
  return createHash("sha256").update(token, "utf8").digest("hex");
}

export function readCookie(header: string | undefined, name: string): string | undefined {
  if (!header) return undefined;
  for (const item of header.split(";")) {
    const index = item.indexOf("=");
    if (index < 0) continue;
    const key = item.slice(0, index).trim();
    if (key !== name) continue;
    try { return decodeURIComponent(item.slice(index + 1).trim()); } catch { return undefined; }
  }
  return undefined;
}

export function setSessionCookie(res: Response, token: string, expiresAt: Date) {
  const parts = [
    `${env.SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Strict",
    `Expires=${expiresAt.toUTCString()}`,
  ];
  if (isProduction) parts.push("Secure");
  res.append("Set-Cookie", parts.join("; "));
}

export function clearSessionCookie(res: Response) {
  const parts = [`${env.SESSION_COOKIE_NAME}=`, "Path=/", "HttpOnly", "SameSite=Strict", "Max-Age=0"];
  if (isProduction) parts.push("Secure");
  res.append("Set-Cookie", parts.join("; "));
}

export function createCsrfToken(): string {
  return randomBytes(32).toString("base64url");
}

export function setCsrfCookie(res: Response, token: string) {
  const parts = [`bizcomply_csrf=${encodeURIComponent(token)}`, "Path=/", "SameSite=Strict"];
  if (isProduction) parts.push("Secure");
  res.append("Set-Cookie", parts.join("; "));
}

export function requireCsrf(req: Request, res: Response, next: NextFunction) {
  const cookie = readCookie(req.headers.cookie, "bizcomply_csrf");
  const header = req.header("x-csrf-token");
  if (!cookie || !header) {
    res.status(403).json({ error: { code: "CSRF_VALIDATION_FAILED", message: "A valid CSRF token is required." }, requestId: req.requestId });
    return;
  }
  const left = Buffer.from(cookie);
  const right = Buffer.from(header);
  if (left.length !== right.length || !timingSafeEqual(left, right)) {
    res.status(403).json({ error: { code: "CSRF_VALIDATION_FAILED", message: "A valid CSRF token is required." }, requestId: req.requestId });
    return;
  }
  next();
}

export function requireAuthenticatedUser(prisma: PrismaClient) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const token = readCookie(req.headers.cookie, env.SESSION_COOKIE_NAME);
    if (!token || token.length < 32 || token.length > 256) {
      res.status(401).json({ error: { code: "UNAUTHENTICATED", message: "Authentication is required." }, requestId: req.requestId });
      return;
    }
    try {
      const session = await prisma.session.findFirst({
        where: { tokenHash: hashSessionToken(token), revokedAt: null, expiresAt: { gt: new Date() }, user: { status: "ACTIVE" } },
        select: { id: true, userId: true },
      });
      if (!session) {
        res.status(401).json({ error: { code: "SESSION_EXPIRED", message: "The session is invalid or has expired." }, requestId: req.requestId });
        return;
      }
      req.auth = { userId: session.userId, sessionId: session.id };
      next();
    } catch (error) { next(error); }
  };
}
