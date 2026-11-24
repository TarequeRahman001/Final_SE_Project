import Favorite from "../models/Favorite.js";
import Gear from "../models/Gear.js";
import ApiError from "../utils/ApiError.js";

export async function listFavorites(req, res) {
  const favorites = await Favorite.find({ user: req.user._id })
    .sort("-createdAt")
    .populate({ path: "gear", match: { isActive: true }, populate: { path: "category", select: "name slug" } });
  res.json({ success: true, data: { gear: favorites.map((favorite) => favorite.gear).filter(Boolean) } });
}

export async function addFavorite(req, res) {
  if (!(await Gear.exists({ _id: req.params.gearId, isActive: true }))) throw new ApiError(404, "Gear not found.");
  const key = { user: req.user._id, gear: req.params.gearId };
  await Favorite.updateOne(key, { $setOnInsert: key }, { upsert: true });
  res.status(201).json({ success: true, message: "Saved to favorites." });
}

export async function removeFavorite(req, res) {
  await Favorite.deleteOne({ user: req.user._id, gear: req.params.gearId });
  res.json({ success: true, message: "Removed from favorites." });
}
