import mongoose from "mongoose";
import { schemaOptions } from "./options.js";

export const BOOKING_STATUSES = ["pending", "approved", "rejected", "active", "completed", "cancelled"];
/** Statuses that keep a unit reserved. */
export const BLOCKING_STATUSES = ["pending", "approved", "active"];

const bookingSchema = new mongoose.Schema(
  {
    gear: { type: mongoose.Schema.Types.ObjectId, ref: "Gear", required: true },
    renter: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    days: { type: Number, required: true, min: 1 },
    // Price at the time of booking; later price changes do not affect it.
    pricePerDay: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    status: { type: String, enum: BOOKING_STATUSES, default: "pending" },
    note: { type: String, trim: true, default: "", maxlength: 300 },
  },
  schemaOptions,
);
bookingSchema.index({ gear: 1, status: 1, startDate: 1, endDate: 1 });

export default mongoose.model("Booking", bookingSchema);
