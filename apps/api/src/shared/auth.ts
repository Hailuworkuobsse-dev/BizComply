import type { NextFunction, Request, Response } from "express";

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

/**
 * Authentication integration boundary.
 * The production session verifier must populate req.auth before this middleware.
 * This module deliberately does not trust headers, query parameters or request bodies
 * as proof of identity.
 */
export function requireAuthenticatedUser(req: Request, res: Response, next: NextFunction) {
  if (!req.auth?.userId || !req.auth.sessionId) {
    res.status(401).json({
      error: { code: "UNAUTHENTICATED", message: "Authentication is required." },
      requestId: req.requestId,
    });
    return;
  }
  next();
}
