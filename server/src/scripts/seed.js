// Fills an empty database with sample data:   npm run seed
// Deletes everything first, then fills it:    npm run seed -- --reset
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { env } from "../config/env.js";
import { seedDatabase } from "./seedData.js";

try {
  await connectDB(env.mongoUri);
  const reset = process.argv.includes("--reset");
  const { default: User } = await import("../models/User.js");
  if (env.isProduction) throw new Error("Sample data is not allowed in production.");
  if (!reset && (await User.exists({}))) {
    throw new Error("The database already has data. Use `npm run seed -- --reset` to replace it.");
  }
  const password = process.env.SEED_PASSWORD || undefined;
  if (password && password.length < 8) throw new Error("SEED_PASSWORD must be at least 8 characters long.");
  await seedDatabase(password);
  console.log("Sample data added. See the README for the demo accounts.");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
