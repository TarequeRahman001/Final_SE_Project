import mongoose from "mongoose";
import Gear from "./Gear.js";
import { schemaOptions } from "./options.js";

const reviewSchema = new mongoose.Schema(
  {
    gear: { type: mongoose.Schema.Types.ObjectId, ref: "Gear", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true, maxlength: 500 },
  },
  schemaOptions,
);
reviewSchema.index({ gear: 1, user: 1 }, { unique: true });

/** Recalculates the rating summary stored on the gear document. */
reviewSchema.statics.updateGearRating = async function updateGearRating(gearId) {
  const [stats] = await this.aggregate([
    { $match: { gear: gearId } },
    { $group: { _id: "$gear", average: { $avg: "$rating" }, count: { $sum: 1 } } },
  ]);
  await Gear.updateOne(
    { _id: gearId },
    { ratingAverage: stats ? Math.round(stats.average * 10) / 10 : 0, ratingCount: stats?.count ?? 0 },
  );
};

export default mongoose.model("Review", reviewSchema);
