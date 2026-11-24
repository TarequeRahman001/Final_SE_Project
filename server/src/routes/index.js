import { Router } from "express";
import * as admin from "../controllers/adminController.js";
import * as auth from "../controllers/authController.js";
import * as booking from "../controllers/bookingController.js";
import * as category from "../controllers/categoryController.js";
import * as favorite from "../controllers/favoriteController.js";
import * as gear from "../controllers/gearController.js";
import * as review from "../controllers/reviewController.js";
import { subscribe } from "../controllers/subscriberController.js";
import { allowRoles, protect } from "../middleware/auth.js";
import { formLimiter, loginLimiter } from "../middleware/rateLimit.js";
import { validate, validId } from "../middleware/validate.js";
import * as schema from "../validators/index.js";

const router = Router();
router.param("id", validId);
router.param("gearId", validId);

const isAdmin = [protect, allowRoles("admin")];
const isOwner = [protect, allowRoles("owner", "admin")];

router.get("/health", (_req, res) => res.json({ success: true, message: "GearUp API is running." }));

// Authentication
router.post("/auth/register", formLimiter, validate(schema.registerSchema), auth.register);
router.post("/auth/login", loginLimiter, validate(schema.loginSchema), auth.login);
router.post("/auth/refresh", auth.refresh);
router.post("/auth/logout", auth.logout);
router
  .route("/auth/me")
  .get(protect, auth.getMe)
  .patch(protect, validate(schema.profileSchema), auth.updateMe);
router.patch("/auth/password", loginLimiter, protect, validate(schema.passwordSchema), auth.changePassword);

// Categories
router
  .route("/categories")
  .get(category.listCategories)
  .post(isAdmin, validate(schema.categorySchema), category.createCategory);
router
  .route("/categories/:id")
  .patch(isAdmin, validate(schema.categorySchema), category.updateCategory)
  .delete(isAdmin, category.deleteCategory);

// Gear
router
  .route("/gear")
  .get(validate(schema.gearQuerySchema, "query"), gear.listGear)
  .post(isOwner, validate(schema.gearSchema), gear.createGear);
router.get("/gear/mine", isOwner, gear.listMyGear);
router.get("/gear/:slug", gear.getGear);
router
  .route("/gear/:id")
  .patch(isOwner, validate(schema.gearUpdateSchema), gear.updateGear)
  .delete(isOwner, gear.deleteGear);

// Reviews
router
  .route("/gear/:gearId/reviews")
  .get(review.listReviews)
  .post(protect, validate(schema.reviewSchema), review.createReview);
router.delete("/reviews/:id", protect, review.deleteReview);

// Bookings
router.post("/bookings", protect, validate(schema.bookingSchema), booking.createBooking);
router.get("/bookings/mine", protect, booking.listMyBookings);
router.get("/bookings/received", isOwner, booking.listReceivedBookings);
router.get("/bookings/:id", protect, booking.getBooking);
router.patch("/bookings/:id/status", protect, validate(schema.bookingStatusSchema), booking.updateBookingStatus);

// Favorites
router.get("/favorites", protect, favorite.listFavorites);
router
  .route("/favorites/:gearId")
  .post(protect, favorite.addFavorite)
  .delete(protect, favorite.removeFavorite);

// Admin
router.get("/admin/stats", isAdmin, admin.getStats);
router.get("/admin/users", isAdmin, admin.listUsers);
router.patch("/admin/users/:id", isAdmin, validate(schema.userUpdateSchema), admin.updateUser);

// Newsletter
router.post("/subscribers", formLimiter, validate(schema.subscribeSchema), subscribe);

export default router;
