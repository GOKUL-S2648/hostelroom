
import express from "express";

import {
  addRoom,
  getRooms,
  getRoomById,
  updateRoom,
  deleteRoom
} from "../controllers/roomController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", getRooms);
router.get("/:id", getRoomById);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  addRoom
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  updateRoom
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  deleteRoom
);

export default router;
