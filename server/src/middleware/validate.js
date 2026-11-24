import mongoose from "mongoose";
import ApiError from "../utils/ApiError.js";

/** Replaces req[source] with the parsed result, so controllers only see validated fields. */
export const validate =
  (schema, source = "body") =>
  (req, _res, next) => {
    const result = schema.safeParse(req[source] ?? {});
    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));
      throw new ApiError(400, "Please check the highlighted fields.", details);
    }
    // Express 5 makes req.query a getter, so it has to be redefined rather than assigned.
    Object.defineProperty(req, source, { value: result.data, writable: true, configurable: true });
    next();
  };

/** Rejects malformed ids before they reach the database. */
export const validId = (req, _res, next, value) => {
  if (!mongoose.isValidObjectId(value) || String(value).length !== 24) throw new ApiError(404, "Not found.");
  next();
};
