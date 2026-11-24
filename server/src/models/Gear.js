import mongoose from "mongoose";
import { schemaOptions } from "./options.js";

const gearSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true, trim: true, maxlength: 1000 },
    detail: { type: String, trim: true, default: "", maxlength: 60 },
    tag: { type: String, trim: true, default: "", maxlength: 24 },
    image: { type: String, required: true },
    pricePerDay: { type: Number, required: true, min: 1 },
    quantity: { type: Number, default: 1, min: 1 },
    isActive: { type: Boolean, default: true },
    ratingAverage: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
  },
  schemaOptions,
);

export default mongoose.model("Gear", gearSchema, "gear");
