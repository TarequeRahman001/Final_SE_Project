import rateLimit from "express-rate-limit";

const limiter = (limit, message) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { success: false, message },
  });

/** Slows password guessing: only failed attempts are counted. */
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  skipSuccessfulRequests: true,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { success: false, message: "Too many failed attempts. Please try again in 15 minutes." },
});

export const formLimiter = limiter(60, "Too many requests. Please try again later.");
