import mongoose from "mongoose";
import { schemaOptions } from "./options.js";

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true, maxlength: 40 },
    slug: { type: String, required: true, unique: true },
  },
  schemaOptions,
);

export default mongoose.model("Category", categorySchema);
