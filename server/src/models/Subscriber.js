import mongoose from "mongoose";
import { schemaOptions } from "./options.js";

const subscriberSchema = new mongoose.Schema(
  { email: { type: String, required: true, unique: true, lowercase: true, trim: true } },
  schemaOptions,
);

export default mongoose.model("Subscriber", subscriberSchema);
