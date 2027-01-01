import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { env } from "./config/env.js";
import { createApp } from "./app.js";

const prisma = new PrismaClient();
const app = createApp(prisma);
const server = app.listen(env.PORT, () => {
  process.stdout.write(`BizComply API listening on port ${env.PORT}\n`);
});

async function shutdown() {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
