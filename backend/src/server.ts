import { MongoMemoryReplSet } from "mongodb-memory-server";

async function bootstrap() {
  const replSet = await MongoMemoryReplSet.create({
    replSet: { count: 1, name: "rs0" }
  });
  const uri = replSet.getUri();
  // uri looks like: mongodb://127.0.0.1:53410/?replicaSet=rs0
  // convert to:     mongodb://127.0.0.1:53410/tasknest?replicaSet=rs0
  const dbUri = uri.replace("/?", "/tasknest?");
  process.env.DATABASE_URL = dbUri;

  const { app } = await import("./app");
  const { env } = await import("./lib/env");

  app.listen(Number(env.PORT), () => {
    console.log(`TaskNest API running on port ${env.PORT}`);
    console.log(`In-memory MongoDB: ${dbUri}`);
  });
}

bootstrap();
