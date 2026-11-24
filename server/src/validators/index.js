import { z } from "zod";
import { ROLES } from "../models/User.js";

const email = z.string({ error: "Email is required." }).trim().toLowerCase().email("Enter a valid email address.");
const name = z.string({ error: "Name is required." }).trim().min(2, "Enter at least 2 characters.").max(60);
const phone = z.string().trim().max(20).regex(/^[+\d\s()-]*$/, "Enter a valid phone number.");
// bcrypt ignores everything after 72 bytes, so longer passwords are rejected.
const newPassword = z
  .string({ error: "Password is required." })
  .min(8, "Use at least 8 characters.")
  .refine((value) => Buffer.byteLength(value) <= 72, "Use at most 72 characters.")
  .refine((value) => /[a-z]/i.test(value) && /\d/.test(value), "Use at least one letter and one number.");
const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Choose a valid option.");
const day = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the format YYYY-MM-DD.")
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
  }, "Enter a real date.");
const password = z.string({ error: "Password is required." }).min(1, "Password is required.").max(200);

export const registerSchema = z.object({
  name,
  email,
  password: newPassword,
  phone: phone.optional(),
  // Admin accounts cannot be created through registration.
  role: z.enum(["customer", "owner"]).default("customer"),
});
export const loginSchema = z.object({ email, password });
export const profileSchema = z.object({ name: name.optional(), phone: phone.optional() });
export const passwordSchema = z.object({ currentPassword: password, newPassword });

export const categorySchema = z.object({ name: z.string().trim().min(2, "Enter at least 2 characters.").max(40) });

const gearFields = {
  name: z.string().trim().min(3, "Enter at least 3 characters.").max(80),
  category: objectId,
  description: z.string().trim().min(10, "Enter at least 10 characters.").max(1000),
  detail: z.string().trim().max(60).optional(),
  tag: z.string().trim().max(24).optional(),
  image: z.string().trim().url("Enter a valid image link.").refine((v) => /^https?:\/\//i.test(v), "Enter a valid image link."),
  pricePerDay: z.number({ error: "Enter a price." }).min(1, "The minimum is 1.").max(10000),
  quantity: z.number({ error: "Enter a quantity." }).int("Use a whole number.").min(1).max(100).optional(),
  isActive: z.boolean().optional(),
};
export const gearSchema = z.object(gearFields);
export const gearUpdateSchema = z.object(gearFields).partial();

export const gearQuerySchema = z.object({
  search: z.string().trim().max(80).optional(),
  category: z.string().trim().max(60).optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  sort: z.enum(["newest", "price", "-price", "rating"]).default("newest"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(48).default(12),
});

export const bookingSchema = z
  .object({ gear: objectId, startDate: day, endDate: day, note: z.string().trim().max(300).optional() })
  .refine((value) => value.endDate >= value.startDate, {
    path: ["endDate"],
    message: "The end date cannot be before the start date.",
  });
export const bookingStatusSchema = z.object({
  status: z.enum(["approved", "rejected", "active", "completed", "cancelled"]),
});

export const reviewSchema = z.object({
  rating: z.number({ error: "Choose a rating." }).int().min(1, "Choose a rating.").max(5),
  comment: z.string().trim().min(5, "Enter at least 5 characters.").max(500),
});

export const userUpdateSchema = z.object({ role: z.enum(ROLES).optional(), isActive: z.boolean().optional() });
export const subscribeSchema = z.object({ email });
