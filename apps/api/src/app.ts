import express from "express";
import helmet from "helmet";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
import { env } from "./config/env.js";
import { requestId } from "./shared/request-id.js";
import { ClassificationsRepository } from "./modules/classifications/classifications.repository.js";
import { ClassificationsService } from "./modules/classifications/classifications.service.js";
import { classificationsRouter } from "./modules/classifications/classifications.routes.js";
import { authRouter } from "./modules/auth/auth.routes.js";
import { tenantsRouter } from "./modules/tenants/tenants.routes.js";

export function createApp(prisma: PrismaClient) {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);
  app.use(requestId);
  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN, credentials: true, methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"], allowedHeaders: ["Content-Type", "X-CSRF-Token", "X-Request-Id"] }));
  app.use(express.json({ limit: "256kb" }));

  app.get("/health/live", (_req, res) => res.json({ status: "ok" }));
  app.get("/health/ready", async (_req, res) => {
    try { await prisma.$queryRaw`SELECT 1`; res.json({ status: "ready" }); }
    catch { res.status(503).json({ status: "not_ready" }); }
  });

  app.use("/api/v1", authRouter(prisma));
  app.use("/api/v1", tenantsRouter(prisma));

  const repository = new ClassificationsRepository(prisma);
  const service = new ClassificationsService(repository);
  app.use("/api/v1", classificationsRouter(service, prisma));

  app.use((_req, res) => res.status(404).json({ error: { code: "NOT_FOUND", message: "Route not found." } }));
  app.use((error: unknown, req: express.Request, res: express.Response, _next: express.NextFunction) => {
    if (error instanceof Error && error.name === "ZodError") {
      res.status(400).json({ error: { code: "VALIDATION_ERROR", message: "Request validation failed." }, requestId: req.requestId });
      return;
    }
    res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred." }, requestId: req.requestId });
  });
  return app;
}
