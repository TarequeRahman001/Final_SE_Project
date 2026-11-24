// Runs the API on a temporary in-memory MongoDB with sample data. Needs no database
// and no .env file. Everything is lost when it stops. For demonstrations only.
import crypto from "node:crypto";
import { MongoMemoryServer } from "mongodb-memory-server";

const mongo = await MongoMemoryServer.create({ instance: { dbName: "gearup" } });
process.env.NODE_ENV = "development";
process.env.MONGO_URI = mongo.getUri("gearup");
process.env.JWT_ACCESS_SECRET = crypto.randomBytes(48).toString("hex");
process.env.JWT_REFRESH_SECRET = crypto.randomBytes(48).toString("hex");

// Imported after the variables above are set.
const { connectDB } = await import("../config/db.js");
const { env } = await import("../config/env.js");
const { default: app } = await import("../app.js");
const { seedDatabase } = await import("./seedData.js");

await connectDB(env.mongoUri);
await seedDatabase();
app.listen(env.port, () => console.log(`GearUp demo API: http://localhost:${env.port}/api`));
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, async () => {
    await mongo.stop();
    process.exit(0);
  });
}
