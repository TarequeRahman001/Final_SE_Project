import ApiError from "../utils/ApiError.js";
import { verifyAccessToken } from "../utils/tokens.js";
import User from "../models/User.js";

async function userFromRequest(req) {
  const [scheme, token] = (req.headers.authorization || "").split(" ");
  if (scheme !== "Bearer" || !token) throw new ApiError(401, "Please log in to continue.");

  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch (error) {
    throw new ApiError(401, error.name === "TokenExpiredError" ? "Your session has expired." : "Invalid access token.");
  }

  // The account is re-read on every request, so role changes and deactivation apply at once.
  const user = await User.findById(payload.sub);
  if (!user || !user.isActive || user.tokenVersion !== payload.ver) {
    throw new ApiError(401, "Your session is no longer valid. Please log in again.");
  }
  return user;
}

/** Requires a valid access token. */
export async function protect(req, _res, next) {
  req.user = await userFromRequest(req);
  next();
}

/** Requires one of the given roles. Use after `protect`. */
export const allowRoles =
  (...roles) =>
  (req, _res, next) => {
    if (!roles.includes(req.user.role)) throw new ApiError(403, "You do not have permission to do this.");
    next();
  };
