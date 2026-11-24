import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler, notFound } from "./middleware/error.js";
import routes from "./routes/index.js";

const app = express();
if (env.isProduction) app.set("trust proxy", 1);

app.use(helmet());
app.use(cors({ origin: env.clientUrls, credentials: true }));
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());
if (!env.isProduction) app.use(morgan("dev"));

app.use("/api", routes);
app.use(notFound);
app.use(errorHandler);

export default app;
