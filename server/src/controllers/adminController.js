import Booking from "../models/Booking.js";
import Gear from "../models/Gear.js";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";

export async function getStats(_req, res) {
  const [users, gear, bookings, pending, revenue] = await Promise.all([
    User.countDocuments(),
    Gear.countDocuments({ isActive: true }),
    Booking.countDocuments(),
    Booking.countDocuments({ status: "pending" }),
    Booking.aggregate([
      { $match: { status: "completed" } },
      { $group: { _id: null, total: { $sum: "$totalPrice" } } },
    ]),
  ]);
  res.json({ success: true, data: { users, gear, bookings, pending, revenue: revenue[0]?.total ?? 0 } });
}

export async function listUsers(_req, res) {
  const users = await User.find().sort("-createdAt");
  res.json({ success: true, data: { users } });
}

export async function updateUser(req, res) {
  if (req.params.id === req.user.id) throw new ApiError(400, "You cannot change your own role or status.");
  const user = await User.findById(req.params.id);
  if (!user) throw new ApiError(404, "User not found.");
  user.set(req.body);
  // Deactivating or changing role ends the user's existing sessions.
  if (user.isModified()) user.tokenVersion += 1;
  await user.save();
  res.json({ success: true, message: "User updated.", data: { user } });
}
