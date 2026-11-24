import mongoose from "mongoose";
import { schemaOptions } from "./options.js";

const favoriteSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    gear: { type: mongoose.Schema.Types.ObjectId, ref: "Gear", required: true },
  },
  schemaOptions,
);
favoriteSchema.index({ user: 1, gear: 1 }, { unique: true });

export default mongoose.model("Favorite", favoriteSchema);
