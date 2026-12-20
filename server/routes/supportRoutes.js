import express from "express";
import {
  createSupportTicket,
  getMySupportTickets,
  getAllSupportTickets,
  updateSupportTicket
} from "../controllers/supportController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, roleMiddleware("STUDENT"), createSupportTicket);
router.get("/my", authMiddleware, roleMiddleware("STUDENT"), getMySupportTickets);
router.get("/", authMiddleware, roleMiddleware("ADMIN"), getAllSupportTickets);
router.put("/:id", authMiddleware, roleMiddleware("ADMIN"), updateSupportTicket);

export default router;
