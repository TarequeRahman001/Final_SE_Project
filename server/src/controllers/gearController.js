import Booking, { BLOCKING_STATUSES } from "../models/Booking.js";
import Category from "../models/Category.js";
import Favorite from "../models/Favorite.js";
import Gear from "../models/Gear.js";
import Review from "../models/Review.js";
import ApiError from "../utils/ApiError.js";
import { slugify } from "../utils/slugify.js";

const SORTS = {
  newest: { createdAt: -1, _id: -1 },
  price: { pricePerDay: 1, _id: 1 },
  "-price": { pricePerDay: -1, _id: 1 },
  rating: { ratingAverage: -1, ratingCount: -1, _id: 1 },
};
const details = [
  { path: "category", select: "name slug" },
  { path: "owner", select: "name" },
];
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

async function uniqueSlug(name, ignoreId) {
  const base = slugify(name);
  let slug = base;
  for (let n = 2; await Gear.exists({ slug, _id: { $ne: ignoreId } }); n += 1) slug = `${base}-${n}`;
  return slug;
}

/** Owners manage their own gear; admins manage everything. */
async function findManageable(id, user) {
  const gear = await Gear.findById(id);
  if (!gear) throw new ApiError(404, "Gear not found.");
  if (user.role !== "admin" && !gear.owner.equals(user._id)) {
    throw new ApiError(403, "You can only change your own gear.");
  }
  return gear;
}

async function assertCategory(id) {
  if (id && !(await Category.exists({ _id: id }))) {
    throw new ApiError(400, "Please check the highlighted fields.", [
      { field: "category", message: "Choose a valid category." },
    ]);
  }
}

export async function listGear(req, res) {
  const { search, category, minPrice, maxPrice, sort, page, limit } = req.query;
  const filter = { isActive: true };
  if (search) filter.name = { $regex: escapeRegex(search), $options: "i" };
  if (category) filter.category = (await Category.findOne({ slug: category }))?._id ?? null;
  if (minPrice !== undefined) filter.pricePerDay = { $gte: minPrice };
  if (maxPrice !== undefined) filter.pricePerDay = { ...filter.pricePerDay, $lte: maxPrice };

  const [gear, total] = await Promise.all([
    Gear.find(filter).sort(SORTS[sort]).skip((page - 1) * limit).limit(limit).populate(details),
    Gear.countDocuments(filter),
  ]);
  res.json({ success: true, data: { gear, page, pages: Math.max(1, Math.ceil(total / limit)), total } });
}

export async function listMyGear(req, res) {
  const gear = await Gear.find({ owner: req.user._id }).sort("-createdAt").populate(details);
  res.json({ success: true, data: { gear } });
}

export async function getGear(req, res) {
  const gear = await Gear.findOne({ slug: String(req.params.slug), isActive: true }).populate(details);
  if (!gear) throw new ApiError(404, "Gear not found.");

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  // Only the dates are public; who booked is not.
  const bookings = await Booking.find({
    gear: gear._id,
    status: { $in: BLOCKING_STATUSES },
    endDate: { $gte: today },
  })
    .sort("startDate")
    .select("startDate endDate");
  res.json({
    success: true,
    data: { gear, bookedDates: bookings.map(({ startDate, endDate }) => ({ startDate, endDate })) },
  });
}

export async function createGear(req, res) {
  await assertCategory(req.body.category);
  const gear = await Gear.create({ ...req.body, owner: req.user._id, slug: await uniqueSlug(req.body.name) });
  await gear.populate(details);
  res.status(201).json({ success: true, message: "Gear listed.", data: { gear } });
}

export async function updateGear(req, res) {
  const gear = await findManageable(req.params.id, req.user);
  await assertCategory(req.body.category);
  if (req.body.name && req.body.name !== gear.name) gear.slug = await uniqueSlug(req.body.name, gear._id);
  gear.set(req.body);
  await gear.save();
  await gear.populate(details);
  res.json({ success: true, message: "Gear updated.", data: { gear } });
}

export async function deleteGear(req, res) {
  const gear = await findManageable(req.params.id, req.user);
  // Booking history must keep pointing at real gear, so used listings are hidden instead of deleted.
  if (await Booking.exists({ gear: gear._id })) {
    throw new ApiError(409, "This gear has bookings. Hide the listing instead of deleting it.");
  }
  await Promise.all([Favorite.deleteMany({ gear: gear._id }), Review.deleteMany({ gear: gear._id })]);
  await gear.deleteOne();
  res.json({ success: true, message: "Gear deleted." });
}
