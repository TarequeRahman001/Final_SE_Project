import app from "./app.js";
import { connectDB } from "./config/db.js";
import { env } from "./config/env.js";

try {
  await connectDB(env.mongoUri);
  app.listen(env.port, () => console.log(`GearUp API: http://localhost:${env.port}/api`));
} catch (error) {
  console.error("The server could not start:", error.message);
  process.exit(1);
}
