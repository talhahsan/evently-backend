import { app } from "./app.js";
import { setupAcl } from "./config/setup_acl.config.js";
import { env } from "./config/env.config.js";
import { connectMongo, disconnectMongo } from "./config/mongo.config.js";
import { prisma } from "./config/prisma.config.js";
import redis from "./config/redis.config.js";

async function bootstrap() {
  await prisma.$connect();
  await connectMongo();
  await redis.ping();
  setupAcl();

  const server = app.listen(env.PORT, () => {
    console.log(`Evently API running on port ${env.PORT}`);
  });

  const shutdown = async (signal: NodeJS.Signals) => {
    console.log(`Received ${signal}, shutting down gracefully`);

    server.close(async () => {
      await Promise.allSettled([
        prisma.$disconnect(),
        redis.quit(),
        disconnectMongo()
      ]);

      process.exit(0);
    });
  };

  process.once("SIGINT", () => {
    void shutdown("SIGINT");
  });

  process.once("SIGTERM", () => {
    void shutdown("SIGTERM");
  });
}

void bootstrap();
