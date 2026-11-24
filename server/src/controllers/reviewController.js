import Booking from "../models/Booking.js";
import Gear from "../models/Gear.js";
import Review from "../models/Review.js";
import ApiError from "../utils/ApiError.js";

export async function listReviews(req, res) {
  const reviews = await Review.find({ gear: req.params.gearId }).sort("-createdAt").populate("user", "name");
  res.json({ success: true, data: { reviews } });
}

export async function createReview(req, res) {
  const gear = await Gear.findById(req.params.gearId);
  if (!gear) throw new ApiError(404, "Gear not found.");
  const hasRented = await Booking.exists({ gear: gear._id, renter: req.user._id, status: "completed" });
  if (!hasRented) throw new ApiError(403, "You can review gear after you complete a rental.");
  if (await Review.exists({ gear: gear._id, user: req.user._id })) {
    throw new ApiError(409, "You have already reviewed this gear.");
  }

  const review = await Review.create({ ...req.body, gear: gear._id, user: req.user._id });
  await Review.updateGearRating(gear._id);
  await review.populate("user", "name");
  res.status(201).json({ success: true, message: "Review added.", data: { review } });
}

export async function deleteReview(req, res) {
  const review = await Review.findById(req.params.id);
  if (!review) throw new ApiError(404, "Review not found.");
  if (req.user.role !== "admin" && !review.user.equals(req.user._id)) {
    throw new ApiError(403, "You can only delete your own reviews.");
  }
  await review.deleteOne();
  await Review.updateGearRating(review.gear);
  res.json({ success: true, message: "Review deleted." });
}
