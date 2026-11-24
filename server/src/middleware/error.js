import { env } from "../config/env.js";
import ApiError from "../utils/ApiError.js";

export const notFound = (req) => {
  throw new ApiError(404, `Cannot ${req.method} ${req.originalUrl.split("?")[0]}`);
};

// Express recognises error handlers by their four arguments.
export const errorHandler = (err, _req, res, _next) => {
  let { status = 500, message, details } = err;

  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern ?? {})[0] ?? "value";
    status = 409;
    message = `That ${field} is already in use.`;
  } else if (err.name === "ValidationError") {
    status = 400;
    message = "Please check the highlighted fields.";
    details = Object.values(err.errors).map((e) => ({ field: e.path, message: e.message }));
  } else if (err.type === "entity.parse.failed") {
    status = 400;
    message = "The request body is not valid JSON.";
  }

  if (status >= 500) {
    console.error(err);
    if (env.isProduction || !message) message = "Something went wrong on our side.";
  }
  res.status(status).json({ success: false, message, ...(details && { errors: details }) });
};
