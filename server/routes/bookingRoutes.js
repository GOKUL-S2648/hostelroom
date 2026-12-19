
import express from "express";

import {
  createBooking,
  getMyBookings,
  getAllBookings,
  approveBooking,
  rejectBooking
} from "../controllers/bookingController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Student routes
router.post(
  "/",
  authMiddleware,
  roleMiddleware("STUDENT"),
  createBooking
);

router.get(
  "/my",
  authMiddleware,
  roleMiddleware("STUDENT"),
  getMyBookings
);

// Admin routes
router.get(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getAllBookings
);

router.put(
  "/:id/approve",
  authMiddleware,
  roleMiddleware("ADMIN"),
  approveBooking
);

router.put(
  "/:id/reject",
  authMiddleware,
  roleMiddleware("ADMIN"),
  rejectBooking
);

export default router;
