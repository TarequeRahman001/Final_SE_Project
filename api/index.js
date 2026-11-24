// Vercel runs this file for every /api request (see vercel.json). Locally the API
// is started by server/src/server.js instead.
import app from "../server/src/app.js";
import { connectDB } from "../server/src/config/db.js";
import { env } from "../server/src/config/env.js";

// Kept between requests while the function stays warm, so it connects only once.
let connecting = null;

export default async function handler(req, res) {
  try {
    connecting ??= connectDB(env.mongoUri);
    await connecting;
  } catch (error) {
    connecting = null; // The next request tries again.
    console.error("Database connection failed:", error.message);
    res.statusCode = 503;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ success: false, message: "The database is not available right now." }));
    return;
  }
  app(req, res);
}
