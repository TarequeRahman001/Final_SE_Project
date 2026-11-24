import Booking, { BLOCKING_STATUSES } from "../models/Booking.js";
import Gear from "../models/Gear.js";
import ApiError from "../utils/ApiError.js";
import { runInQueue } from "../utils/queue.js";
import { countDays, DAY_MS, peakUsage, toDay } from "../utils/dates.js";

const MAX_DAYS = 30;
const details = [
  { path: "gear", select: "name slug image" },
  { path: "renter", select: "name email phone" },
  { path: "owner", select: "name email phone" },
];
/** Which status can follow which, and who may make the change. */
const TRANSITIONS = {
  pending: { approved: "owner", rejected: "owner", cancelled: "renter" },
  approved: { active: "owner", cancelled: "renter" },
  active: { completed: "owner" },
};

const overlapping = (gear, start, end, except) =>
  Booking.find({
    gear,
    status: { $in: BLOCKING_STATUSES },
    startDate: { $lte: end },
    endDate: { $gte: start },
    ...(except && { _id: { $ne: except } }),
  }).select("startDate endDate");

async function reserve(gear, data) {
  const unavailable = new ApiError(409, "This gear is already booked for some of those dates.");
  const { startDate: start, endDate: end } = data;
  const isFull = async (except) =>
    peakUsage(await overlapping(gear._id, start, end, except), start, end) >= gear.quantity;
  if (await isFull()) throw unavailable;

  const booking = await Booking.create(data);
  // Checked again after saving, in case another server process booked the last unit meanwhile.
  if (await isFull(booking._id)) {
    await booking.deleteOne();
    throw unavailable;
  }
  return booking;
}

export async function createBooking(req, res) {
  const start = toDay(req.body.startDate);
  const end = toDay(req.body.endDate);
  const days = countDays(start, end);

  // Half a day of slack: "today" in the renter's time zone may still be yesterday in UTC.
  if (start.getTime() + DAY_MS <= Date.now() - DAY_MS / 2) throw new ApiError(400, "The start date is in the past.");
  if (days > MAX_DAYS) throw new ApiError(400, `Bookings can be at most ${MAX_DAYS} days long.`);

  const gear = await Gear.findOne({ _id: req.body.gear, isActive: true });
  if (!gear) throw new ApiError(404, "Gear not found.");
  if (gear.owner.equals(req.user._id)) throw new ApiError(400, "You cannot book your own gear.");

  // Requests for the same gear are handled in order, so the last unit cannot be booked twice.
  const booking = await runInQueue(gear.id, () =>
    reserve(gear, {
      gear: gear._id,
      renter: req.user._id,
      owner: gear.owner,
      startDate: start,
      endDate: end,
      days,
      pricePerDay: gear.pricePerDay,
      totalPrice: gear.pricePerDay * days,
      note: req.body.note,
    }),
  );

  await booking.populate(details);
  res.status(201).json({ success: true, message: "Booking requested.", data: { booking } });
}

export async function listMyBookings(req, res) {
  const bookings = await Booking.find({ renter: req.user._id }).sort("-createdAt").populate(details);
  res.json({ success: true, data: { bookings } });
}

export async function listReceivedBookings(req, res) {
  const filter = req.user.role === "admin" ? {} : { owner: req.user._id };
  const bookings = await Booking.find(filter).sort("-createdAt").populate(details);
  res.json({ success: true, data: { bookings } });
}

async function findVisible(id, user) {
  const booking = await Booking.findById(id);
  const isRenter = booking?.renter.equals(user._id);
  const isOwner = booking?.owner.equals(user._id) || user.role === "admin";
  if (!booking || (!isRenter && !isOwner)) throw new ApiError(404, "Booking not found.");
  return { booking, isRenter, isOwner };
}

export async function getBooking(req, res) {
  const { booking } = await findVisible(req.params.id, req.user);
  await booking.populate(details);
  res.json({ success: true, data: { booking } });
}

export async function updateBookingStatus(req, res) {
  const { booking, isRenter, isOwner } = await findVisible(req.params.id, req.user);
  const { status } = req.body;
  const allowedFor = TRANSITIONS[booking.status]?.[status];
  if (!allowedFor) throw new ApiError(409, `A booking that is ${booking.status} cannot become ${status}.`);
  if (allowedFor === "owner" ? !isOwner : !isRenter) {
    throw new ApiError(403, `Only the ${allowedFor} can do this.`);
  }

  // Matching on the old status stops two simultaneous changes from overwriting each other.
  const updated = await Booking.findOneAndUpdate(
    { _id: booking._id, status: booking.status },
    { status },
    { new: true },
  ).populate(details);
  if (!updated) throw new ApiError(409, "This booking was just changed. Please reload.");
  res.json({ success: true, message: `Booking ${status}.`, data: { booking: updated } });
}
