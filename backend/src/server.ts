import { config } from "dotenv";
import { MongoMemoryReplSet } from "mongodb-memory-server";

config();

async function bootstrap() {
  // Use in-memory MongoDB only for local dev when no DATABASE_URL is provided
  if (!process.env.DATABASE_URL) {
    const replSet = await MongoMemoryReplSet.create({
      replSet: { count: 1, name: "rs0" }
    });
    const uri = replSet.getUri();
    const dbUri = uri.replace("/?", "/tasknest?");
    process.env.DATABASE_URL = dbUri;
    console.log(`In-memory MongoDB: ${dbUri}`);
  }

  const { app } = await import("./app");
  const { env } = await import("./lib/env");

  app.listen(Number(env.PORT), () => {
    console.log(`TaskNest API running on port ${env.PORT}`);
  });
}

bootstrap();
